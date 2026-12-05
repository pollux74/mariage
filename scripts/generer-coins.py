"""Usage : python3 scripts/generer-coins.py img/

Génère img/coin-haut.svg et img/coin-bas.svg : deux petits bouquets
qui sortent des angles des sections (haut gauche et bas droit), avec
les mêmes fleurs que la prairie de l'accueil (generer-prairie.py)."""
import math
import os
import random
import sys

# Reprend les couleurs et les fleurs de la prairie (tout ce qui précède
# sa composition), sans la redessiner.
ici = os.path.dirname(os.path.abspath(__file__))
source = open(os.path.join(ici, "generer-prairie.py")).read()
exec(source.split("# --- Composition")[0])

T = 240  # le dessin fait T × T, l'angle de la section est en (0, 0)


def rameau(angle, longueur, fleur, taille):
    """Une tige qui part de l'angle, avec feuilles et une fleur au bout."""
    a = math.radians(angle)
    x1, y1 = math.cos(a) * longueur, math.sin(a) * longueur
    tige(-6, -6, x1, y1, random.uniform(-14, 14), VERT[2], 2.2)
    for t in (0.35, 0.6):
        cote = random.choice((-1, 1))
        feuille(x1 * t, y1 * t, random.uniform(20, 30),
                angle + cote * random.uniform(35, 60), random.choice(VERT))
    fleur(x1, y1, taille)


def coin(graine):
    random.seed(graine)
    out.clear()
    # Herbes fines et brindilles en éventail
    for _ in range(22):
        a = math.radians(random.uniform(8, 82))
        l = random.uniform(80, 200)
        tige(-4, -4, math.cos(a) * l, math.sin(a) * l, random.uniform(-14, 14),
             random.choice(VERT), random.uniform(1.1, 1.8))
    for _ in range(10):
        a = random.uniform(10, 80)
        l = random.uniform(50, 150)
        feuille(math.cos(math.radians(a)) * l * .5, math.sin(math.radians(a)) * l * .5,
                random.uniform(22, 36), a + random.choice((-1, 1)) * random.uniform(25, 55),
                random.choice(VERT))
    # Touffes de myosotis
    for a in (12, 47, 80):
        a2 = math.radians(a + random.uniform(-5, 5))
        l = random.uniform(120, 165)
        x, y = math.cos(a2) * l, math.sin(a2) * l
        tige(-4, -4, x, y, 8, VERT[1], 1.4)
        for _ in range(6):
            myosotis(x + random.uniform(-13, 13), y + random.uniform(-13, 13), random.uniform(5, 7))
    # Grandes fleurs, assez loin des bords pour ne pas être coupées
    fleurs_coin = [(25, 175, marguerite, 22), (62, 175, coquelicot, 19),
                   (42, 125, eglantine, 21), (18, 105, coquelicot, 16),
                   (72, 110, marguerite, 17), (35, 205, eglantine, 16)]
    random.shuffle(fleurs_coin)
    for angle, longueur, fleur, taille in fleurs_coin:
        rameau(angle + random.uniform(-4, 4), longueur * random.uniform(.92, 1.05), fleur, taille)
    return "".join(out)


def ecrire(nom, dessin, retourne):
    # Le coin du bas est le même principe, tourné d'un demi-tour
    g = f'<g transform="rotate(180 {T/2} {T/2})">' if retourne else "<g>"
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {T} {T}">'
           '<defs><filter id="aquarelle" x="-5%" y="-5%" width="110%" height="110%">'
           '<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/>'
           '<feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></defs>'
           f'{g}<g filter="url(#aquarelle)">{dessin}</g></g></svg>\n')
    open(os.path.join(sys.argv[1], nom), "w").write(svg)
    print(nom, len(svg), "octets")


ecrire("coin-haut.svg", coin(3), False)
ecrire("coin-bas.svg", coin(8), True)
