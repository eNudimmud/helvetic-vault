#!/usr/bin/env bash
# Trois correctifs d'intégrité — E-NKI-Engine
set -e
cd "$(dirname "$0")"

python3 - <<'PY'
import pathlib, re

# ── 1. La tête de chaîne se relit depuis le FICHIER, pas depuis l'objet ──
p = pathlib.Path('core/audit.ts'); s = p.read_text(encoding='utf-8')
old = """export class AuditLog {
  private head = '0'.repeat(64); // genesis local au fichier

  constructor(private readonly ledgerDir: string, private readonly secret: string = '') {}"""
new = """export class AuditLog {
  private head: string;

  constructor(private readonly ledgerDir: string, private readonly secret: string = '') {
    // La tête se relit depuis le fichier : la chaîne survit au redémarrage.
    const last = this.last();
    this.head = last ? hashEntry(last) : '0'.repeat(64);
  }"""
assert s.count(old) == 1, 'audit.ts : bloc constructeur introuvable'
s = s.replace(old, new)

# ── 1 bis. Pas de signature si aucun secret : mieux vaut rien qu'un faux sceau ──
old2 = """    if (full.state === 'verified' && full.signedBy) {
      const { sig, ...unsigned } = full;
      full.sig = signEntry(unsigned, this.secret);
    }"""
new2 = """    if (full.state === 'verified' && full.signedBy && this.secret) {
      const { sig, ...unsigned } = full;
      full.sig = signEntry(unsigned, this.secret);
    }"""
assert s.count(old2) == 1, 'audit.ts : bloc signature introuvable'
s = s.replace(old2, new2)

old3 = """      if (e.state === 'verified' && e.signedBy) {
        const { sig, ...unsigned } = e;
        const expected = signEntry(unsigned, this.secret);
        if (sig !== expected) return { ok: false, badSigAt: i };
      }"""
new3 = """      if (e.state === 'verified' && e.signedBy && this.secret) {
        const { sig, ...unsigned } = e;
        const expected = signEntry(unsigned, this.secret);
        if (sig !== expected) return { ok: false, badSigAt: i };
      }"""
assert s.count(old3) == 1, 'audit.ts : bloc verifyChain introuvable'
s = s.replace(old3, new3)
p.write_text(s, encoding='utf-8'); print('✓ 1 — tête de chaîne relue depuis le fichier')
print('✓ 1 bis — aucune signature émise si le secret est vide')

# ── 2. confine() : liste noire sur le chemin RÉSOLU, .kill ET .ledger ──
p = pathlib.Path('core/confine.ts'); s = p.read_text(encoding='utf-8')
old = """  // Une skill ne peut pas toucher au kill-switch (racine .kill ou basename .kill)
  if (basename(candidate) === '.kill' || candidate.endsWith('/.kill') || candidate === '.kill') {
    throw new KillSwitchTamper(candidate);
  }
  const baseReal = realpathSync(base);"""
new = """  const baseReal = realpathSync(base);"""
assert s.count(old) == 1, 'confine.ts : bloc kill introuvable'
s = s.replace(old, new)

old = """  if (real !== baseReal && !real.startsWith(baseReal + sep)) {
    throw new ConfinementViolation(candidate);
  }
  return real;"""
new = """  if (real !== baseReal && !real.startsWith(baseReal + sep)) {
    throw new ConfinementViolation(candidate);
  }
  // Liste noire sur le chemin RÉSOLU : un lien symbolique ne contourne rien.
  const first = real === baseReal ? '' : real.slice(baseReal.length + 1).split(sep)[0];
  if (RESERVED.has(first)) throw new KillSwitchTamper(candidate);
  return real;"""
assert s.count(old) == 1, 'confine.ts : bloc retour introuvable'
s = s.replace(old, new)
s = s.replace("export class ConfinementViolation",
  "/** Dossiers d'instance qu'une skill ne peut jamais toucher. */\nconst RESERVED = new Set(['.kill', '.ledger']);\n\nexport class ConfinementViolation")
p.write_text(s, encoding='utf-8'); print('✓ 2 — .kill et .ledger interdits, contrôle sur le chemin résolu')

# ── 3. Le double append de l'entrée OBSERVED ──
p = pathlib.Path('core/runtime.ts'); s = p.read_text(encoding='utf-8')
old = """  const observedResult = observed;
  audit.append(observed);
"""
new = """  const observedResult = observed;
"""
assert s.count(old) == 1, 'runtime.ts : double append introuvable'
s = s.replace(old, new)

# ── 3 bis. Le secret vient de l'environnement, jamais du dossier d'instance ──
old = "  const audit = new AuditLog(ledgerDirFor(ctx.instancesRoot, ctx.client), ctx.cfg.secret ?? '');"
new = """  // Le secret ne vit PAS dans le dossier d'instance : une skill pourrait l'y lire.
  const audit = new AuditLog(
    ledgerDirFor(ctx.instancesRoot, ctx.client),
    process.env.ENKI_LEDGER_SECRET ?? '',
  );"""
assert s.count(old) == 1, 'runtime.ts : construction AuditLog introuvable'
s = s.replace(old, new)
p.write_text(s, encoding='utf-8'); print('✓ 3 — double append supprimé')
print('✓ 3 bis — secret lu depuis ENKI_LEDGER_SECRET')
PY
echo
echo "Terminé. Vérifie avec :  npm test"
