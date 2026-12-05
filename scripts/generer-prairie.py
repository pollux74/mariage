"""Usage : python3 scripts/generer-prairie.py img/prairie.svg

Génère img/prairie.svg : une prairie de fleurs des champs dessinée
(style aquarelle léger), plus haute sur les côtés, basse au centre."""
import math
import random
import sys

random.seed(12)
W, H = 1200, 320
SOL = H  # les tiges partent du bas

# Couleurs (fleurs uniquement, validées le 05/12/2026)
VERT = ["#6F8F4E", "#86A862", "#5B7A3F", "#9DB97A"]
JAUNE, JAUNE_F, COEUR = "#F6C744", "#E9A929", "#D9822B"
COQUELICOT, COQ_F = "#E8603F", "#C94A2E"
ROSE, ROSE_F = "#F2A7AC", "#E0848C"
MYOSOTIS, MYO_F = "#8FB8E0", "#6A9BCB"
BLANC_F = "#FBF3E4"

out = []


def f(x):
    return f"{x:.1f}"


def hauteur(x):
    """Hauteur maximale de la végétation selon la position."""
    t = abs(x - W / 2) / (W / 2)  # 0 au centre, 1 aux bords
    return 50 + 230 * (t ** 1.6)


def tige(x0, y0, x1, y1, courbe, couleur, ep=2.2):
    cx = (x0 + x1) / 2 + courbe
    cy = (y0 + y1) / 2
    out.append(f'<path d="M{f(x0)} {f(y0)}Q{f(cx)} {f(cy)} {f(x1)} {f(y1)}" '
               f'stroke="{couleur}" stroke-width="{ep}" fill="none" stroke-linecap="round"/>')


def feuille(x, y, longueur, angle, couleur, largeur=0.32):
    l, w = longueur, longueur * largeur
    out.append(f'<path d="M0 0Q{f(l*0.45)} {f(-w)} {f(l)} 0Q{f(l*0.45)} {f(w)} 0 0Z" '
               f'fill="{couleur}" opacity=".9" transform="translate({f(x)} {f(y)}) rotate({f(angle)})"/>')


def marguerite(x, y, r):
    g = [f'<g transform="translate({f(x)} {f(y)}) rotate({f(random.uniform(0, 30))})">']
    n = 13
    for i in range(n):
        a = 360 * i / n
        c = JAUNE if i % 3 else JAUNE_F
        g.append(f'<ellipse cx="{f(r*0.62)}" cy="0" rx="{f(r*0.5)}" ry="{f(r*0.17)}" '
                 f'fill="{c}" opacity=".92" transform="rotate({f(a)})"/>')
    g.append(f'<circle r="{f(r*0.3)}" fill="{COEUR}"/>')
    g.append(f'<circle r="{f(r*0.16)}" cx="{f(-r*0.06)}" cy="{f(-r*0.06)}" fill="{JAUNE_F}" opacity=".7"/>')
    g.append("</g>")
    out.append("".join(g))


def coquelicot(x, y, r):
    g = [f'<g transform="translate({f(x)} {f(y)}) rotate({f(random.uniform(-25, 25))})">']
    for a in (-60, 0, 60, 180):
        g.append(f'<path d="M0 0C{f(-r*0.9)} {f(-r*0.3)} {f(-r*0.7)} {f(-r*1.15)} 0 {f(-r*1.05)}'
                 f'C{f(r*0.7)} {f(-r*1.15)} {f(r*0.9)} {f(-r*0.3)} 0 0Z" fill="{COQUELICOT}" '
                 f'opacity=".88" transform="rotate({a})"/>')
    g.append(f'<path d="M0 0C{f(-r*0.5)} {f(-r*0.2)} {f(-r*0.4)} {f(-r*0.8)} 0 {f(-r*0.75)}" '
             f'stroke="{COQ_F}" stroke-width="1.2" fill="none" opacity=".6"/>')
    g.append(f'<circle r="{f(r*0.2)}" fill="#4A3B2A"/>')
    g.append("</g>")
    out.append("".join(g))


def eglantine(x, y, r):
    g = [f'<g transform="translate({f(x)} {f(y)}) rotate({f(random.uniform(0, 72))})">']
    for i in range(5):
        a = 72 * i
        g.append(f'<path d="M0 0C{f(-r*0.75)} {f(-r*0.35)} {f(-r*0.7)} {f(-r*1.1)} {f(-r*0.15)} {f(-r*1.0)}'
                 f'L0 {f(-r*0.9)}L{f(r*0.15)} {f(-r*1.0)}C{f(r*0.7)} {f(-r*1.1)} {f(r*0.75)} {f(-r*0.35)} 0 0Z" '
                 f'fill="{ROSE}" opacity=".9" transform="rotate({a})"/>')
        g.append(f'<path d="M0 {f(-r*0.2)}L0 {f(-r*0.6)}" stroke="{ROSE_F}" stroke-width="1.2" '
                 f'transform="rotate({a})" opacity=".7"/>')
    g.append(f'<circle r="{f(r*0.25)}" fill="{JAUNE}"/>')
    for i in range(8):
        a = math.radians(45 * i)
        g.append(f'<circle cx="{f(math.cos(a)*r*0.3)}" cy="{f(math.sin(a)*r*0.3)}" r="1.4" fill="{COEUR}"/>')
    g.append("</g>")
    out.append("".join(g))


def myosotis(x, y, r):
    g = [f'<g transform="translate({f(x)} {f(y)})">']
    for i in range(5):
        a = math.radians(72 * i + 15)
        c = MYOSOTIS if i % 2 else MYO_F
        g.append(f'<circle cx="{f(math.cos(a)*r*0.55)}" cy="{f(math.sin(a)*r*0.55)}" r="{f(r*0.45)}" '
                 f'fill="{c}" opacity=".9"/>')
    g.append(f'<circle r="{f(r*0.25)}" fill="{JAUNE}"/>')
    g.append("</g>")
    out.append("".join(g))


def bouquet_myosotis(x, y_haut):
    tige(x, SOL, x + random.uniform(-10, 10), y_haut, random.uniform(-15, 15), VERT[1], 1.6)
    for _ in range(random.randint(4, 7)):
        myosotis(x + random.uniform(-14, 14), y_haut + random.uniform(-10, 14), random.uniform(5.5, 8))


def herbe(x, h):
    xt = x + random.uniform(-25, 25)
    tige(x, SOL, xt, SOL - h, random.uniform(-20, 20), random.choice(VERT), random.uniform(1.2, 2))


def brindille(x, h):
    """Tige fine avec de petites feuilles alternées (comme une fougère)."""
    xt = x + random.uniform(-30, 30)
    couleur = random.choice(VERT)
    tige(x, SOL, xt, SOL - h, random.uniform(-15, 15), couleur, 1.5)
    n = int(h / 16)
    for i in range(1, n):
        t = i / n
        px = x + (xt - x) * t
        py = SOL - h * t
        cote = 1 if i % 2 else -1
        feuille(px, py, 12 * (1 - t * 0.5), -90 + cote * 50, couleur, 0.4)


def plante(x, h, fleur):
    xt = x + random.uniform(-20, 20)
    yt = SOL - h
    tige(x, SOL, xt, yt, random.uniform(-18, 18), VERT[2], 2.4)
    for _ in range(random.randint(1, 3)):
        t = random.uniform(0.2, 0.6)
        cote = random.choice((-1, 1))
        feuille(x + (xt - x) * t, SOL - h * t, random.uniform(28, 46),
                -90 + cote * random.uniform(35, 65), random.choice(VERT))
    fleur(xt, yt, random.uniform(0.85, 1.15))


# --- Composition --------------------------------------------------------

# 1. Fond d'herbes fines sur toute la largeur
for x in range(0, W, 14):
    herbe(x + random.uniform(-5, 5), hauteur(x) * random.uniform(0.2, 0.55))

# 1 bis. Touffes de feuilles au pied
for x in range(0, W, 24):
    xx = x + random.uniform(-8, 8)
    for _ in range(3):
        feuille(xx, SOL + 4, random.uniform(26, 44) * (0.7 + hauteur(xx) / 400),
                -90 + random.uniform(-70, 70), random.choice(VERT), 0.28)

# 2. Brindilles feuillues
for x in range(10, W, 70):
    xx = x + random.uniform(-15, 15)
    brindille(xx, hauteur(xx) * random.uniform(0.5, 0.95))

# 3. Myosotis en petites touffes
for x in range(30, W, 90):
    xx = x + random.uniform(-20, 20)
    bouquet_myosotis(xx, SOL - hauteur(xx) * random.uniform(0.35, 0.7))

# 4. Grandes fleurs : plus nombreuses et plus hautes sur les côtés
grandes = [
    (40, 0.95, "rose"), (95, 0.7, "marg"), (150, 0.85, "coq"), (205, 0.55, "marg"),
    (250, 0.5, "rose"), (330, 0.75, "coq"), (420, 0.7, "marg"), (520, 0.6, "coq"),
    (600, 0.65, "rose"), (690, 0.7, "marg"), (780, 0.6, "coq"), (870, 0.8, "marg"),
    (950, 0.55, "rose"), (1000, 0.6, "coq"), (1050, 0.75, "marg"), (1110, 0.9, "rose"),
    (1160, 0.7, "coq"),
]
for x, k, sorte in grandes:
    h = hauteur(x) * k
    if sorte == "marg":
        plante(x, h, lambda a, b, s: marguerite(a, b, 30 * s))
    elif sorte == "coq":
        plante(x, h, lambda a, b, s: coquelicot(a, b, 24 * s))
    else:
        plante(x, h, lambda a, b, s: eglantine(a, b, 28 * s))

# 5. Quelques boutons blancs
for x in range(60, W, 140):
    xx = x + random.uniform(-30, 30)
    h = hauteur(xx) * random.uniform(0.3, 0.55)
    tige(xx, SOL, xx + 6, SOL - h, 8, VERT[0], 1.4)
    out.append(f'<ellipse cx="{f(xx+6)}" cy="{f(SOL-h)}" rx="5" ry="7" fill="{BLANC_F}" '
               f'stroke="{VERT[0]}" stroke-width="1"/>')

svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
    f'preserveAspectRatio="xMidYMax meet">'
    '<defs><filter id="aquarelle" x="-5%" y="-5%" width="110%" height="110%">'
    '<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/>'
    '<feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></defs>'
    '<g filter="url(#aquarelle)">' + "".join(out) + "</g></svg>\n"
)
open(sys.argv[1], "w").write(svg)
print(len(svg), "octets")
