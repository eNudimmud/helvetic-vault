#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Images de partage Helvetic Vault — direction « Plan ».
Aucune photo : grille modulaire, marque, bande d'états préparé/observé/vérifié.

  og.png                1200 × 630  — aperçu Open Graph (Linktree, X, WhatsApp…)
  thumbnail.png         1200 × 1200 — vignette carrée à téléverser dans Linktree
  apple-touch-icon.png   180 × 180  — icône d'accueil iOS
  favicon-32x32.png       32 × 32   — repli pour les navigateurs sans SVG
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

# Sorties toujours dans public/ du dépôt, quel que soit le dossier d'appel.
OUT = Path(__file__).resolve().parent.parent / 'public'

FOREST = (20, 67, 47)
LIGHT = (232, 235, 228)
MUTED = (148, 166, 140)
GRID = (255, 255, 255, 16)

ST = [(138, 150, 131), (216, 173, 78), (163, 181, 101)]  # préparé, observé, vérifié

SANS_B = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
SANS_R = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'
MONO = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'


def font(path, size):
    """Police obligatoire : sans elle les images seraient fausses, on s'arrête net."""
    try:
        return ImageFont.truetype(path, size)
    except OSError as error:
        raise SystemExit(
            f"Police introuvable : {path}\n"
            f"  {error}\n"
            "  Installe-la (Debian/Ubuntu : apt install fonts-liberation fonts-dejavu-core) "
            "ou corrige le chemin en tête de ce script."
        ) from error


def save(img, name, size=None):
    """Écrit dans public/ et signale l'échec au lieu de le laisser passer."""
    OUT.mkdir(parents=True, exist_ok=True)
    out = img.convert('RGB')
    if size:
        out = out.resize((size, size), Image.LANCZOS)
    try:
        out.save(OUT / name, 'PNG', optimize=True)
    except OSError as error:
        raise SystemExit(f"Écriture impossible dans {OUT / name} : {error}") from error
    print(f"✓ public/{name}")


def grid(img, unit):
    """Grille modulaire, très discrète — le repère de l'architecte."""
    layer = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for x in range(0, img.size[0], unit):
        d.line([(x, 0), (x, img.size[1])], fill=GRID, width=1)
    for y in range(0, img.size[1], unit):
        d.line([(0, y), (img.size[0], y)], fill=GRID, width=1)
    img.alpha_composite(layer)


def mark(d, x, y, size, color=LIGHT, dot=None):
    """La marque : un H dans un cadre, avec le point central."""
    s = size / 32.0
    w = max(2, int(1.6 * s))
    d.rounded_rectangle(
        [x + 1.5 * s, y + 1.5 * s, x + 30.5 * s, y + 30.5 * s],
        radius=3 * s, outline=color, width=w,
    )
    d.line([(x + 8 * s, y + 8 * s), (x + 8 * s, y + 24 * s)], fill=color, width=w)
    d.line([(x + 24 * s, y + 8 * s), (x + 24 * s, y + 24 * s)], fill=color, width=w)
    d.line([(x + 8 * s, y + 16 * s), (x + 24 * s, y + 16 * s)], fill=color, width=w)
    r = 2.6 * s
    d.ellipse(
        [x + 16 * s - r, y + 16 * s - r, x + 16 * s + r, y + 16 * s + r],
        fill=dot or ST[2],
    )


def tracked(d, xy, text, f, fill, spacing):
    """Texte avec interlettrage — le registre « annotation de plan »."""
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=f, fill=fill)
        x += d.textlength(ch, font=f) + spacing
    return x


def states(d, x, y, w, labels, f):
    """Bande signature : trois pastilles reliées, préparé → observé → vérifié."""
    step = w / (len(labels) - 1)
    d.line([(x, y), (x + w, y)], fill=(255, 255, 255, 60), width=2)
    for i, label in enumerate(labels):
        cx = x + i * step
        d.ellipse([cx - 11, y - 11, cx + 11, y + 11], fill=ST[i])
        tw = d.textlength(label, font=f)
        d.text((cx - tw / 2, y + 26), label, font=f, fill=MUTED)


# ───────────────────────── og.png — 1200 × 630 ─────────────────────────
og = Image.new('RGBA', (1200, 630), FOREST + (255,))
d = ImageDraw.Draw(og)
grid(og, 64)
d = ImageDraw.Draw(og)

mark(d, 72, 64, 56)
d.text((146, 74), 'Helvetic Vault', font=font(SANS_B, 38), fill=LIGHT)

tracked(d, (74, 186), '01 — AUTOMATISATION AGENTIQUE', font(MONO, 21), MUTED, 2.6)

f_big = font(SANS_B, 76)
d.text((70, 236), 'Vos tâches répétitives,', font=f_big, fill=LIGHT)
d.text((70, 322), 'automatisées.', font=f_big, fill=LIGHT)

d.text((74, 430), 'Un humain nommé signe chaque livrable.', font=font(SANS_R, 30), fill=MUTED)

states(d, 78, 528, 420, ['préparé', 'observé', 'vérifié'], font(MONO, 19))

f_note = font(MONO, 20)
note = 'PME SUISSES · VAUD'
d.text((1200 - 72 - d.textlength(note, font=f_note), 540), note, font=f_note, fill=MUTED)

save(og, 'og.png')

# ──────────────────── thumbnail.png — 1200 × 1200 ────────────────────
th = Image.new('RGBA', (1200, 1200), FOREST + (255,))
grid(th, 100)
d = ImageDraw.Draw(th)

mark(d, 390, 300, 420)

f_word = font(MONO, 44)
w = sum(d.textlength(c, font=f_word) + 8 for c in 'HELVETIC VAULT') - 8
tracked(d, ((1200 - w) / 2, 810), 'HELVETIC VAULT', f_word, LIGHT, 8)

for i, c in enumerate(ST):
    cx = 510 + i * 90
    d.ellipse([cx - 17, 950 - 17, cx + 17, 950 + 17], fill=c)

save(th, 'thumbnail.png')

# ─────────────────── icônes — 180 × 180 et 32 × 32 ───────────────────
for size, name in ((180, 'apple-touch-icon.png'), (32, 'favicon-32x32.png')):
    ico = Image.new('RGBA', (512, 512), FOREST + (255,))
    d = ImageDraw.Draw(ico)
    mark(d, 96, 96, 320)
    save(ico, name, size)
