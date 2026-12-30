"""Owner operations. All inputs are validated independently from the HTML form."""

import secrets
import time
from datetime import date, datetime

from engine import (
    LANGS,
    ZONE,
    Problem,
    audit,
    clean,
    number,
    policy,
    queue,
    save,
    slots,
    visit,
    write,
)


def clock(value):
    if value == "24:00":
        return 1440
    try:
        t = datetime.strptime(value, "%H:%M")
    except (TypeError, ValueError):
        raise Problem()
    return t.hour * 60 + t.minute


def day(s):
    try:
        return date.fromisoformat(s).isoformat()
    except (TypeError, ValueError):
        raise Problem()


def when(t):
    return datetime.fromtimestamp(t, ZONE).strftime("%d.%m.%Y · %H:%M")


def overview(db, args):
    rows = lambda table: db.execute(
        "SELECT * FROM " + table + " ORDER BY id"
    ).fetchall()
    edit = visit(db, args["edit"]) if args.get("edit") else None
    selected = (
        db.execute(
            "SELECT * FROM services WHERE id=? AND enabled=1",
            (number(args["type"], 1),),
        ).fetchone()
        if args.get("type")
        else None
    )
    return dict(
        services=rows("services"),
        windows=rows("windows"),
        cfg=policy(db),
        edit=edit,
        selected=selected,
        available=slots(db, selected, exclude=edit["id"] if edit else "")
        if selected
        else [],
        visits=db.execute("SELECT * FROM visits ORDER BY starts").fetchall(),
        now=int(time.time()),
        when=when,
        jobs=db.execute("""SELECT id,event,audience,status,due,attempts FROM outbox
                    WHERE status!='obsolete' ORDER BY status='failed' DESC,id DESC LIMIT 100""").fetchall(),
        logs=db.execute(
            "SELECT at,action FROM audit ORDER BY rowid DESC LIMIT 30"
        ).fetchall(),
        request_id=secrets.token_hex(16),
    )


def change(db, f):
    op = f.get("op")
    if op in ("book", "cancel"):
        key = f.get("id") or None
        if op == "cancel" and (not key or not f.get("confirm")):
            raise Problem()
        save(
            db,
            f,
            key=key,
            version=number(f.get("version", 0)),
            cancel=op == "cancel",
            owner=True,
        )
        return
    with write(db):
        if op == "service":
            titles = [clean(f.get(k), 80) for k in LANGS]
            price = clean(f.get("price", ""), 40, False)
            if any("\n" in t for t in titles + [price]):
                raise Problem()
            values = (
                *titles,
                number(f.get("duration"), 5, 480),
                number(f.get("gap"), 0, 180),
                price,
                int("enabled" in f),
            )
            if f.get("id"):
                db.execute(
                    "UPDATE services SET fr=?,de=?,en=?,duration=?,gap=?,price=?,enabled=? WHERE id=?",
                    (*values, number(f["id"], 1)),
                )
            else:
                db.execute(
                    "INSERT INTO services(fr,de,en,duration,gap,price,enabled) VALUES(?,?,?,?,?,?,?)",
                    values,
                )
        elif op == "policy":
            cfg = (
                number(f.get("lead"), 0, 720),
                number(f.get("horizon"), 1, 180),
                number(f.get("remind"), 0, 168),
                int("owner" in f),
            )
            db.execute(
                "UPDATE policy SET lead_hours=?,horizon=?,remind_hours=?,owner_notify=?",
                cfg,
            )
            db.execute("DELETE FROM outbox WHERE event='reminder' AND status='waiting'")
            if cfg[2]:
                db.execute(
                    """INSERT OR IGNORE INTO outbox(visit,version,event,audience,due)
                    SELECT id,version,'reminder','guest',starts-? FROM visits WHERE state='confirmed' AND starts>?""",
                    (cfg[2] * 3600, int(time.time()) + cfg[2] * 3600),
                )
        elif op == "window":
            kind = f.get("kind")
            if kind not in ("weekly", "extra", "closed"):
                raise Problem()
            first = last = weekday = None
            if kind == "weekly":
                weekday = number(f.get("weekday"), 0, 6)
            else:
                first = day(f.get("first"))
                last = day(f.get("last") or first)
                if first > last:
                    raise Problem()
            a, b = clock(f.get("begins")), clock(f.get("ends"))
            if a >= b:
                raise Problem()
            db.execute(
                "INSERT INTO windows(kind,weekday,first,last,begins,ends) VALUES(?,?,?,?,?,?)",
                (kind, weekday, first, last, a, b),
            )
        elif op == "remove":
            if not f.get("confirm"):
                raise Problem()
            db.execute("DELETE FROM windows WHERE id=?", (number(f.get("id"), 1),))
        elif op == "retry":
            db.execute(
                "UPDATE outbox SET due=0,attempts=0,status='waiting' WHERE status='failed' AND id=?",
                (number(f.get("id"), 1),),
            )
        elif op == "renew":
            v = visit(db, f.get("id"))
            if v["state"] != "confirmed" or v["starts"] <= time.time():
                raise Problem()
            db.execute("UPDATE visits SET version=version+1 WHERE id=?", (v["id"],))
            queue(db, visit(db, v["id"]), "confirmed", int(time.time()))
        else:
            raise Problem()
        audit(db, "admin-" + op)
