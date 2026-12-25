"""Generate the 'Ink & Wash Field Journal' SVG illustrations for the bestiary.

Run:  python3 tools/make_art.py      (writes art/*.svg)

Every plate uses the same three layers so the bestiary reads as one book:
  1. wash   – flat colour shapes pushed through a turbulence filter (bleed + grain)
  2. hatch  – thin parallel lines clipped to a shape, for shadow
  3. ink    – sepia-black linework through a light wobble filter
"""
import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "art"
OUT.mkdir(exist_ok=True)

INK = "#2b1d14"
PAL = {
    "parch": "#efe6c8", "sepia": "#6b4a2f", "verd": "#5f8f87", "verdl": "#9cc4b8",
    "moss": "#7d8f5a", "ochre": "#d4a23a", "honey": "#e0b04a", "ox": "#8a3b2e",
    "slate": "#5d6b7a", "bone": "#e4d8b8", "iron": "#4a4038", "ghost": "#c9d6dc",
    "glow": "#f3e28a", "wood": "#8a6a48",
}

DEFS = f"""
<defs>
  <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="wash" x="-20%" y="-20%" width="140%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="11" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feGaussianBlur in="d" stdDeviation="1.4" result="b"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="3" result="g"/>
    <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.7 0.5" result="ga"/>
    <feComposite in="b" in2="ga" operator="in"/>
  </filter>
  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="7"/>
  </filter>
  <radialGradient id="halo">
    <stop offset="0" stop-color="{PAL['glow']}" stop-opacity="0.85"/>
    <stop offset="0.5" stop-color="{PAL['glow']}" stop-opacity="0.3"/>
    <stop offset="1" stop-color="{PAL['glow']}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="firehalo">
    <stop offset="0" stop-color="#ffcf6a" stop-opacity="0.9"/>
    <stop offset="0.55" stop-color="#e8743a" stop-opacity="0.35"/>
    <stop offset="1" stop-color="#c2582f" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="ghosthalo">
    <stop offset="0" stop-color="#e6f4f6" stop-opacity="0.95"/>
    <stop offset="1" stop-color="#9fd0d8" stop-opacity="0"/>
  </radialGradient>
</defs>
<style>
  .i{{fill:none;stroke:{INK};stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}}
  .t{{stroke-width:1.2}}
  .h{{fill:none;stroke:{INK};stroke-width:0.9;opacity:.55}}
</style>
"""


class Plate:
    def __init__(self, seed):
        self.wash_ = []
        self.hatch_ = []
        self.ink_ = []
        self.top_ = []
        self.clip_n = 0
        self.rng = random.Random(seed)

    # --- layers -----------------------------------------------------------
    def wash(self, d, color, op=0.55):
        self.wash_.append(f'<path d="{d}" fill="{PAL.get(color, color)}" opacity="{op}"/>')

    def washx(self, d, color, op=0.55, extra=""):
        self.wash_.append(f'<path d="{d}" fill="{PAL.get(color, color)}" opacity="{op}" {extra}/>')

    def wash_raw(self, el):
        self.wash_.append(el)

    def ink(self, d, cls="i", extra=""):
        self.ink_.append(f'<path class="{cls}" d="{d}" {extra}/>')

    def ink_raw(self, el):
        self.ink_.append(el)

    def top(self, el):
        self.top_.append(el)

    def hatch(self, d, angle=55, gap=6, bbox=(0, 0, 400, 400)):
        self.clip_n += 1
        cid = f"c{self.clip_n}"
        x0, y0, x1, y1 = bbox
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        r = math.hypot(x1 - x0, y1 - y0) / 2
        a = math.radians(angle)
        dx, dy = math.cos(a), math.sin(a)
        px, py = -dy, dx
        lines = []
        k = -r
        while k < r:
            sx, sy = cx + px * k - dx * r, cy + py * k - dy * r
            ex, ey = cx + px * k + dx * r, cy + py * k + dy * r
            lines.append(f"M{sx:.1f},{sy:.1f} L{ex:.1f},{ey:.1f}")
            k += gap
        self.hatch_.append(
            f'<clipPath id="{cid}"><path d="{d}"/></clipPath>'
            f'<path class="h" clip-path="url(#{cid})" d="{" ".join(lines)}"/>'
        )

    # --- helpers ------------------------------------------------------------
    def circle(self, x, y, r):
        return f"M{x - r},{y} a{r},{r} 0 1,0 {2 * r},0 a{r},{r} 0 1,0 {-2 * r},0 Z"

    def hexagon(self, x, y, s):
        pts = [(x + s * math.cos(math.radians(60 * k + 30)), y + s * math.sin(math.radians(60 * k + 30))) for k in range(6)]
        return "M" + " L".join(f"{a:.1f},{b:.1f}" for a, b in pts) + " Z"

    @staticmethod
    def spline(pts, n=10):
        """Catmull-Rom sample through pts."""
        out = []
        P = [pts[0]] + list(pts) + [pts[-1]]
        for i in range(1, len(P) - 2):
            p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
            for k in range(n):
                t = k / n
                t2, t3 = t * t, t * t * t
                out.append(tuple(
                    0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2
                           + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3) for j in (0, 1)))
        out.append(pts[-1])
        return out

    def tube(self, pts, w0, w1, n=10):
        """A tapering limb/tentacle/neck outline along a spline. Returns (outline d, centerline)."""
        c = self.spline(pts, n)
        L, R = [], []
        for i, (x, y) in enumerate(c):
            a = c[max(0, i - 1)]
            b = c[min(len(c) - 1, i + 1)]
            dx, dy = b[0] - a[0], b[1] - a[1]
            m = math.hypot(dx, dy) or 1
            nx, ny = -dy / m, dx / m
            w = (w0 + (w1 - w0) * i / (len(c) - 1)) / 2
            L.append((x + nx * w, y + ny * w))
            R.append((x - nx * w, y - ny * w))
        pts_ = L + R[::-1]
        d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts_) + " Z"
        return d, c

    def bee(self, x, y, rot=0, s=1.0):
        g = f'<g transform="translate({x},{y}) rotate({rot}) scale({s})">'
        body = (
            f'<ellipse cx="-3" cy="-6" rx="5" ry="3.2" fill="#ffffff" opacity=".55" stroke="{INK}" stroke-width=".8"/>'
            f'<ellipse cx="3" cy="-6" rx="5" ry="3.2" fill="#ffffff" opacity=".55" stroke="{INK}" stroke-width=".8"/>'
            f'<ellipse cx="0" cy="0" rx="7" ry="4.5" fill="{PAL["ochre"]}" stroke="{INK}" stroke-width="1.2"/>'
            f'<path d="M-2,-4.2 L-2,4.2 M2.2,-4.2 L2.2,4.2" stroke="{INK}" stroke-width="1.6"/>'
            f'<circle cx="-7.5" cy="0" r="2.2" fill="{INK}"/>'
        )
        self.top(g + body + "</g>")

    def drop(self, x, y, s=1.0, color="ochre"):
        d = f"M{x},{y} C{x + 4 * s},{y + 7 * s} {x + 5 * s},{y + 11 * s} {x},{y + 13 * s} C{x - 5 * s},{y + 11 * s} {x - 4 * s},{y + 7 * s} {x},{y} Z"
        self.wash(d, color, 0.8)
        self.ink(d, "i t")

    def save(self, name):
        svg = (
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="800" height="800">'
            + DEFS
            + '<g filter="url(#wash)">' + "".join(self.wash_) + "</g>"
            + "".join(self.hatch_)
            + '<g filter="url(#ink)">' + "".join(self.ink_) + "</g>"
            + "".join(self.top_)
            + "</svg>"
        )
        (OUT / name).write_text(svg)
        print("wrote", OUT / name)


# =============================================================================
# 1. Gelycanthrope — werewolf + gelatinous cube
# =============================================================================
def gelycanthrope():
    p = Plate(1)
    # moon
    p.wash(p.circle(330, 78, 44), "#f4ecd0", 0.95)
    p.ink(p.circle(330, 78, 44), "i t")
    p.ink("M314,66 a6,5 0 1,0 12,0 a6,5 0 1,0 -12,0 M338,92 a8,6 0 1,0 16,0 a8,6 0 1,0 -16,0", "i t", 'opacity=".5"')
    # moon hatching (dark side)
    p.hatch("M330,34 a44,44 0 0,1 0,88 a30,44 0 0,0 0,-88 Z", angle=-30, gap=5, bbox=(286, 34, 374, 122))
    # ground shadow + puddle
    p.wash("M40,352 C80,336 330,334 368,350 C330,368 80,370 40,352 Z", "sepia", 0.28)
    p.wash("M70,350 C90,342 140,342 160,350 C140,358 90,358 70,350 Z", "verd", 0.5)

    front = "M78,175 L262,175 L262,345 L78,345 Z"
    topf = "M78,175 L132,135 L316,135 L262,175 Z"
    right = "M262,175 L316,135 L316,305 L262,345 Z"
    p.wash(front, "verdl", 0.42)
    p.wash(topf, "verdl", 0.6)
    p.wash(right, "verd", 0.5)

    # the wolf, pulled up out of the jelly, howling at the moon
    wolf = ("M140,160 C133,118 148,88 168,70 L163,44 L184,60 L192,36 L201,58 "
            "C216,52 230,46 242,36 L270,20 L274,29 L252,46 L264,52 L240,64 "
            "C229,80 231,104 239,130 C243,145 243,155 241,162 Z")
    p.wash(wolf, "verdl", 0.62)
    p.wash("M150,160 C146,124 160,96 176,80 C190,92 210,98 230,76 C224,104 226,130 232,162 Z", "verd", 0.35)
    p.hatch(wolf, angle=70, gap=6, bbox=(130, 20, 280, 170))
    p.ink(wolf)
    # fur / jelly ripples on the neck
    for (x, y) in [(150, 120), (156, 104), (164, 92), (152, 138), (228, 112), (232, 132), (226, 92)]:
        p.ink(f"M{x},{y} q4,-6 9,-8", "i t")
    p.ink("M212,58 q6,-4 11,0 q-6,4 -11,0 Z", "i t", f'fill="{INK}"')  # eye
    p.ink("M266,24 l3,2", "i t")  # nostril
    # drips from the jaw
    p.drop(256, 54, 0.7, "verdl")
    p.drop(246, 66, 0.9, "verdl")

    # inside the cube: the old wolf skull, a sword, coins, bones, bubbles
    skull = "M150,252 C150,234 175,227 192,237 L222,247 L224,257 L201,264 C190,274 160,274 150,252 Z"
    p.wash_raw(f'<path d="{skull}" fill="{PAL["bone"]}" opacity=".85"/>')
    p.top(f'<circle cx="185" cy="252" r="30" fill="url(#halo)" opacity=".45"/>')
    p.ink(skull, "i t")
    p.ink("M172,248 a4,4 0 1,0 8,0 a4,4 0 1,0 -8,0 Z", "i t", f'fill="{INK}"')
    p.ink("M204,262 l2,5 M210,260 l2,5 M216,258 l2,5", "i t")
    # sword
    p.ink("M98,334 L162,214", "i")
    p.ink("M102,296 L128,309", "i")
    p.ink("M98,334 L92,346", "i", 'stroke-width="4"')
    p.wash("M98,334 L162,214 L166,216 L102,336 Z", "slate", 0.5)
    # ribs
    for k in range(4):
        x = 218 + k * 11
        p.ink(f"M{x},282 C{x - 12},292 {x - 10},306 {x + 2},314", "i t")
    p.ink("M214,280 L258,280", "i t")
    # coins
    for (x, y) in [(196, 330), (212, 334), (228, 329), (205, 323)]:
        p.wash_raw(f'<ellipse cx="{x}" cy="{y}" rx="7" ry="3" fill="{PAL["ochre"]}" opacity=".9"/>')
        p.ink_raw(f'<ellipse class="i t" cx="{x}" cy="{y}" rx="7" ry="3"/>')
    # bubbles
    rng = p.rng
    for _ in range(18):
        x, y, r = rng.uniform(88, 252), rng.uniform(185, 335), rng.uniform(1.5, 5)
        p.ink(p.circle(round(x, 1), round(y, 1), round(r, 1)), "i t", 'opacity=".7"')

    # cube edges: hidden (faint) then visible
    p.ink("M132,135 L132,305 L78,345 M132,305 L316,305", "i t", 'stroke-dasharray="4 5" opacity=".45"')
    p.hatch(right, angle=62, gap=7, bbox=(262, 135, 316, 345))
    p.ink(front)
    p.ink("M78,175 L132,135 L316,135 L262,175 M316,135 L316,305 L262,345")
    # jelly highlights
    p.top('<path d="M88,190 L88,240 M96,186 L120,186 M272,170 L300,150" stroke="#fffbe8" stroke-width="3" stroke-linecap="round" opacity=".75" fill="none"/>')
    # drips off the bottom edge
    for x in (110, 170, 236):
        p.drop(x, 343, 0.8, "verdl")
    p.save("gelycanthrope.svg")


# =============================================================================
# 2. Lanternmaw — mimic + will-o'-wisp
# =============================================================================
def lanternmaw():
    p = Plate(2)
    cx = 282
    # big warm halo
    p.top(f'<circle cx="{cx}" cy="182" r="135" fill="url(#halo)" opacity=".75"/>')
    # fen water
    water = "M0,332 Q100,320 200,334 T400,328 L400,400 L0,400 Z"
    p.wash(water, "slate", 0.38)
    p.hatch(water, angle=0, gap=7, bbox=(0, 320, 400, 400))
    for (x, y, w) in [(40, 350, 40), (150, 362, 55), (250, 352, 35), (320, 372, 50), (90, 384, 45)]:
        p.ink(f"M{x},{y} q{w / 2},-4 {w},0", "i t")
    # reflected glow on water
    p.wash("M250,338 C270,334 300,334 316,340 C300,352 268,352 250,338 Z", "glow", 0.8)
    # reeds
    rng = p.rng
    for base in list(range(14, 140, 11)) + list(range(330, 396, 12)):
        h = rng.uniform(70, 150)
        bend = rng.uniform(-14, 14)
        p.ink(f"M{base},{336} q{bend},{-h / 2} {bend * 1.6:.1f},{-h:.1f}", "i t")
        if rng.random() < 0.45:
            tx, ty = base + bend * 1.6, 336 - h
            p.wash_raw(f'<ellipse cx="{tx:.1f}" cy="{ty + 10:.1f}" rx="3.5" ry="10" fill="{PAL["sepia"]}" opacity=".85"/>')
            p.ink_raw(f'<ellipse class="i t" cx="{tx:.1f}" cy="{ty + 10:.1f}" rx="3.5" ry="10"/>')

    # crooked post + arm
    post = "M186,388 L182,92 L198,88 L204,388 Z"
    arm = "M188,96 L304,90 L305,101 L193,110 Z"
    p.wash(post, "wood", 0.7)
    p.wash(arm, "wood", 0.7)
    p.hatch(post, angle=80, gap=4, bbox=(180, 88, 206, 390))
    p.ink(post)
    p.ink(arm)
    p.ink("M190,140 q4,30 0,60 M196,230 q-3,40 2,80", "i t")  # wood grain
    p.ink("M188,130 L232,96", "i")  # brace
    # chain
    for k in range(3):
        y = 104 + k * 9
        p.ink_raw(f'<ellipse class="i t" cx="{cx}" cy="{y}" rx="3" ry="5"/>')

    # lantern cap
    cap = f"M{cx - 26},148 L{cx + 26},148 L{cx + 17},128 L{cx - 17},128 Z"
    p.wash(cap, "iron", 0.75)
    p.ink(cap)
    p.ink(p.circle(cx, 122, 5), "i t")
    # glass housing
    house = f"M{cx - 30},148 L{cx + 30},148 L{cx + 30},212 L{cx - 30},212 Z"
    p.wash(house, "glow", 0.55)
    p.ink(house)
    p.ink(f"M{cx - 10},148 L{cx - 10},212 M{cx + 10},148 L{cx + 10},212", "i t")
    # the wisp — a flame with one eye
    flame = f"M{cx},158 C{cx + 15},176 {cx + 16},196 {cx},206 C{cx - 16},196 {cx - 15},176 {cx},158 Z"
    p.top(f'<path d="{flame}" fill="#fff6c2" filter="url(#glow)" opacity=".95"/>')
    p.top(f'<path d="{flame}" fill="#fbeea0" opacity=".9" stroke="{INK}" stroke-width="1"/>')
    p.top(f'<path d="M{cx - 9},188 Q{cx},180 {cx + 9},188 Q{cx},196 {cx - 9},188 Z" fill="#fffdf0" stroke="{INK}" stroke-width="1.2"/>')
    p.top(f'<ellipse cx="{cx}" cy="188" rx="1.7" ry="5" fill="{INK}"/>')

    # upper jaw rim + teeth
    rim = f"M{cx - 34},212 L{cx + 34},212 L{cx + 34},220 L{cx - 34},220 Z"
    p.wash(rim, "iron", 0.8)
    p.ink(rim)
    # mouth gap
    gap = f"M{cx - 31},220 L{cx + 31},220 L{cx + 29},238 L{cx - 29},238 Z"
    p.wash(gap, "#3a1a14", 0.92)
    teeth_top = " ".join(f"M{x},220 L{x + 4},230 L{x + 8},220" for x in range(cx - 31, cx + 26, 8))
    p.wash_raw(f'<path d="{teeth_top} Z" fill="{PAL["bone"]}" opacity=".95"/>')
    p.ink(teeth_top, "i t")
    # lower jaw (dropped open)
    jaw = f"M{cx - 32},238 L{cx + 32},238 L{cx + 26},268 L{cx - 26},268 Z"
    p.wash(jaw, "iron", 0.75)
    p.hatch(jaw, angle=45, gap=4, bbox=(cx - 34, 236, cx + 34, 270))
    p.ink(jaw)
    teeth_bot = " ".join(f"M{x},238 L{x + 4},229 L{x + 8},238" for x in range(cx - 29, cx + 26, 8))
    p.wash_raw(f'<path d="{teeth_bot} Z" fill="{PAL["bone"]}" opacity=".95"/>')
    p.ink(teeth_bot, "i t")
    for x in (cx - 18, cx, cx + 18):
        p.ink(p.circle(x, 256, 2), "i t", f'fill="{INK}"')
    # tongue lashing out toward the viewer's left
    tongue = f"M{cx - 10},232 C{cx - 40},250 {cx - 62},236 {cx - 80},258 C{cx - 98},282 {cx - 70},302 {cx - 58},286 C{cx - 52},276 {cx - 64},270 {cx - 68},280"
    p.ink(tongue, "i", 'stroke-width="13"')
    p.top(f'<path d="{tongue}" fill="none" stroke="{PAL["ox"]}" stroke-width="8" stroke-linecap="round" opacity=".92"/>')
    p.drop(cx - 74, 296, 0.6, "ox")
    # moths + fireflies
    for (x, y, r) in [(208, 168, -20), (352, 136, 25), (360, 236, 10), (226, 120, 5)]:
        p.ink(f"M{x - 6},{y - 4} L{x},{y} L{x + 6},{y - 4}", "i t", f'transform="rotate({r} {x} {y})"')
    for _ in range(14):
        x, y = rng.uniform(20, 390), rng.uniform(60, 320)
        p.top(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="3.5" fill="#fff3a0" filter="url(#glow)"/><circle cx="{x:.0f}" cy="{y:.0f}" r="1.4" fill="#fffbe0"/>')
    p.save("lanternmaw.svg")


# =============================================================================
# 3. The Honeyed Dead — mummy + swarm of bees
# =============================================================================
def honeyed_dead():
    p = Plate(3)
    # floor
    p.wash("M30,368 C90,352 310,350 372,366 C310,384 90,386 30,368 Z", "sepia", 0.3)
    p.wash("M150,368 C170,360 240,360 262,368 C240,378 170,378 150,368 Z", "honey", 0.75)
    # a fallen chunk of comb
    for (x, y) in [(300, 358), (312, 351), (312, 365), (324, 358)]:
        h = p.hexagon(x, y, 7)
        p.wash(h, "ochre", 0.85)
        p.ink(h, "i t")

    head = "M172,82 C172,44 228,44 228,82 C228,112 214,122 200,122 C186,122 172,112 172,82 Z"
    torso = "M150,134 C166,125 234,125 250,134 L240,200 C236,226 232,246 228,262 L172,262 C168,246 164,226 160,200 Z"
    arm_l = "M152,138 C138,172 133,212 136,264 L152,264 C152,216 157,182 168,150 Z"
    arm_r = "M246,138 C262,150 280,162 290,174 L298,128 L313,131 L305,190 C299,198 287,196 280,188 C268,174 254,163 240,156 Z"
    leg_l = "M174,258 L166,368 L190,368 L198,262 Z"
    leg_r = "M202,262 L210,368 L234,368 L226,258 Z"
    neck = "M190,116 L210,116 L212,132 L188,132 Z"
    body = " ".join([head, neck, torso, arm_l, arm_r, leg_l, leg_r])

    for part in (head, neck, torso, arm_l, arm_r, leg_l, leg_r):
        p.wash(part, "bone", 0.88)
    p.wash(torso, "sepia", 0.18)
    # bandage wraps clipped to the body
    p.clip_n += 1
    cid = f"c{p.clip_n}"
    wraps = []
    for y in range(40, 372, 8):
        tilt = 5 if (y // 8) % 2 else -5
        wraps.append(f"M110,{y} Q200,{y + tilt + 6} 330,{y - tilt}")
    p.hatch_.append(
        f'<clipPath id="{cid}"><path d="{body}"/></clipPath>'
        f'<path clip-path="url(#{cid})" d="{" ".join(wraps)}" fill="none" stroke="{INK}" stroke-width="1.1" opacity=".6" filter="url(#ink)"/>'
    )
    p.hatch(arm_l, angle=80, gap=4, bbox=(130, 136, 170, 266))
    p.hatch(leg_l, angle=80, gap=4, bbox=(160, 256, 200, 370))
    for part in (head, neck, torso, arm_l, arm_r, leg_l, leg_r):
        p.ink(part)

    # the hive in its chest
    cavity = "M178,150 C190,144 215,146 224,156 C232,172 228,198 214,212 C200,220 184,214 177,200 C168,184 168,162 178,150 Z"
    p.wash(cavity, "#3a2a1a", 0.85)
    p.clip_n += 1
    cid = f"c{p.clip_n}"
    hexes = []
    s = 8
    for row in range(-1, 6):
        for col in range(-1, 5):
            x = 172 + col * s * 1.732 + (s * 0.866 if row % 2 else 0)
            y = 146 + row * s * 1.5
            hexes.append(p.hexagon(round(x, 1), round(y, 1), s - 0.8))
    p.hatch_.append(
        f'<clipPath id="{cid}"><path d="{cavity}"/></clipPath>'
        f'<g clip-path="url(#{cid})">'
        + "".join(
            f'<path d="{h}" fill="{PAL["ochre"] if i % 4 else PAL["honey"]}" opacity="{0.95 if i % 5 else 0.35}" stroke="{PAL["sepia"]}" stroke-width="1"/>'
            for i, h in enumerate(hexes)
        )
        + "</g>"
    )
    p.ink(cavity)
    # honey drips running down
    p.ink("M188,212 C188,226 190,236 189,244 M206,214 C207,232 205,246 207,256", "i t")
    p.wash("M184,210 L192,210 L191,244 L187,244 Z M202,212 L210,212 L209,256 L204,256 Z", "honey", 0.9)
    p.drop(189, 244, 0.6)
    p.drop(207, 256, 0.7)
    p.drop(204, 300, 0.6)

    # face: wraps + one glowing eye
    p.ink("M174,74 L226,88 M174,96 L226,80 M178,108 L222,104", "i t")
    p.top('<ellipse cx="211" cy="84" rx="12" ry="7" fill="#ffd36b" filter="url(#glow)"/>')
    p.top(f'<ellipse cx="211" cy="84" rx="5.5" ry="3" fill="#ffe9a3" stroke="{INK}" stroke-width="1"/>')
    # trailing bandage strips
    p.wash("M136,250 C126,276 136,300 120,326 L128,328 C142,304 134,280 146,254 Z", "bone", 0.85)
    p.ink("M136,250 C126,276 136,300 120,326 L128,328 C142,304 134,280 146,254", "i t")
    p.wash("M228,250 C246,268 250,286 268,298 L264,304 C246,290 240,272 224,258 Z", "bone", 0.85)
    p.ink("M228,250 C246,268 250,286 268,298 L264,304 C246,290 240,272 224,258", "i t")
    # raised hand: fingers
    p.ink("M300,130 L298,112 M305,130 L306,110 M310,131 L314,114", "i t")

    # bees streaming off the raised hand and circling
    p.ink("M306,108 C320,80 300,60 330,44 C350,34 370,52 356,70 M300,104 C280,70 250,60 232,40", "i t", 'stroke-dasharray="2 6" opacity=".7"')
    rng = p.rng
    spots = [(318, 92), (310, 66), (332, 46), (356, 58), (348, 84), (280, 78), (256, 56), (236, 40),
             (130, 120), (110, 170), (372, 120), (90, 92), (160, 40), (290, 30), (366, 168)]
    for (x, y) in spots:
        p.bee(x, y, rng.uniform(-60, 60), rng.uniform(0.7, 1.05))
    p.save("honeyed-dead.svg")


# =============================================================================
# 4. Mourngaze — banshee + basilisk
# =============================================================================
def mourngaze():
    p = Plate(4)
    # ground + salt crystals
    p.wash("M10,346 C80,326 330,326 392,344 C330,366 80,368 10,346 Z", "sepia", 0.25)
    rng = p.rng
    for _ in range(9):
        x, y, s = rng.uniform(20, 380), rng.uniform(334, 360), rng.uniform(4, 9)
        d = f"M{x:.0f},{y:.0f} L{x + s * .4:.0f},{y - s * 1.6:.0f} L{x + s:.0f},{y:.0f} Z"
        p.wash(d, "#ffffff", 0.9)
        p.ink(d, "i t")

    # a salt statue of a kneeling mourner, background left
    statue = ("M66,190 a13,13 0 1,0 26,0 a13,13 0 1,0 -26,0 Z "
              "M62,212 C70,202 90,202 98,212 L104,250 C110,262 112,280 106,296 L54,296 C50,282 52,262 58,250 Z")
    p.wash(statue, "#f1ede4", 0.95)
    p.hatch(statue, angle=40, gap=5, bbox=(48, 176, 114, 298))
    p.ink(statue)
    p.ink("M70,216 C76,226 84,226 90,216 L84,192", "i t")  # hands to face
    p.ink("M78,240 L86,262 L80,282 M64,258 L70,270", "i t")  # cracks
    p.wash("M44,296 L118,296 L112,308 L50,308 Z", "#e6e0d4", 0.9)
    p.ink("M44,296 L118,296 L112,308 L50,308 Z", "i t")

    # the spectral veil, flowing back from the crest
    veil = ("M334,234 C306,196 246,166 186,172 C146,176 114,158 92,136 C120,148 140,150 160,156 "
            "C134,140 122,118 118,96 C144,128 192,150 244,158 C284,166 316,190 342,230 Z")
    p.wash(veil, "ghost", 0.6)
    p.top(f'<path d="{veil}" fill="#e8f4f6" opacity=".25" filter="url(#glow)"/>')
    p.ink("M330,228 C300,196 250,174 200,176 M318,206 C280,178 230,162 170,160 M300,190 C250,160 190,146 140,124", "i t", 'opacity=".55"')

    # the basilisk body
    body = ("M28,332 C60,322 92,302 132,292 C160,262 220,250 270,258 C290,250 310,240 330,238 "
            "C350,236 368,244 380,256 L386,266 C374,276 354,282 338,280 C322,292 302,300 282,302 "
            "C242,312 182,314 142,310 C112,318 72,334 28,332 Z")
    belly = "M150,306 C190,312 250,310 282,300 C270,296 240,298 200,302 C176,304 160,304 150,306 Z"

    def leg(x, y, far=False):
        d = (f"M{x - 10},{y} C{x - 8},{y + 20} {x + 2},{y + 30} {x + 6},{y + 40} L{x + 20},{y + 42} "
             f"L{x + 18},{y + 36} C{x + 12},{y + 30} {x + 8},{y + 18} {x + 10},{y} Z")
        p.wash(d, "moss", 0.4 if far else 0.65)
        p.ink(d, "i t" if far else "i")
        p.ink(f"M{x + 8},{y + 41} l6,5 M{x + 14},{y + 42} l6,4 M{x + 20},{y + 42} l5,2", "i t")

    for x in (150, 210, 272):
        leg(x - 14, 290, far=True)
    p.wash(body, "moss", 0.62)
    p.wash(belly, "ochre", 0.45)
    p.hatch(body, angle=-60, gap=6, bbox=(28, 236, 388, 336))
    # scales
    p.clip_n += 1
    cid = f"c{p.clip_n}"
    scales = []
    for row, y in enumerate(range(250, 320, 9)):
        off = 0 if row % 2 else 7
        for x in range(30 + off, 380, 14):
            scales.append(f"M{x},{y} q7,7 14,0")
    p.hatch_.append(
        f'<clipPath id="{cid}"><path d="{body}"/></clipPath>'
        f'<path clip-path="url(#{cid})" d="{" ".join(scales)}" fill="none" stroke="{INK}" stroke-width=".8" opacity=".45"/>'
    )
    p.ink(body)
    for x in (150, 210, 272):
        leg(x, 298)
    # dorsal spines
    for k, x in enumerate(range(150, 330, 18)):
        t = (x - 150) / 180
        y = 274 - 22 * math.sin(t * math.pi * 0.9) - (t * 10)
        d = f"M{x - 6},{y + 4:.0f} L{x + 2},{y - 14:.0f} L{x + 8},{y + 4:.0f} Z"
        p.wash(d, "#56643e", 0.8)
        p.ink(d, "i t")
    # mouth + teeth
    p.ink("M384,266 C372,270 356,270 342,268", "i t")
    p.ink("M372,268 l2,6 M364,269 l2,6 M356,269 l2,5", "i t")
    p.ink("M378,252 l3,2", "i t")  # nostril
    # glowing grieving eye + tears
    p.top('<circle cx="350" cy="252" r="16" fill="url(#ghosthalo)"/>')
    p.top(f'<ellipse cx="350" cy="252" rx="6" ry="4.5" fill="#eaffff" stroke="{INK}" stroke-width="1.2"/>')
    p.top(f'<ellipse cx="350" cy="252" rx="1.4" ry="4" fill="{INK}"/>')
    p.ink("M346,258 C344,268 345,276 342,286 M352,258 C353,270 351,282 352,296", "i t")
    for (x, y, s) in [(342, 290, 0.5), (352, 300, 0.6), (348, 318, 0.55)]:
        p.drop(x, y, s, "ghost")
    p.save("mourngaze.svg")


# =============================================================================
# 5. Owlbark — owlbear + treant
# =============================================================================
def owlbark():
    p = Plate(6)
    bark, barkd = "#7a5a3c", "#5a3f28"
    p.wash("M30,356 C90,338 310,338 372,354 C310,374 90,376 30,356 Z", "sepia", 0.3)
    # roots spreading across the ground
    for pts in ([(150, 346), (110, 356), (70, 352), (40, 362)], [(250, 346), (296, 356), (336, 350), (370, 360)],
                [(200, 350), (196, 366), (210, 380)]):
        d, _ = p.tube(pts, 10, 2)
        p.wash(d, bark, 0.75)
        p.ink(d, "i t")

    # branches growing from the shoulders (behind body)
    branches = [
        [(146, 196), (124, 160), (100, 126), (92, 78)],
        [(104, 128), (82, 112), (62, 92)],
        [(96, 96), (108, 66), (106, 40)],
        [(254, 196), (276, 160), (300, 126), (308, 82)],
        [(296, 132), (320, 116), (342, 98)],
        [(304, 100), (292, 70), (296, 46)],
    ]
    for i, pts in enumerate(branches):
        d, _ = p.tube(pts, 12 if i % 3 == 0 else 7, 3)
        p.wash(d, bark, 0.8)
        p.ink(d, "i t")
    # leaf clusters
    rng = p.rng
    for (cx, cy) in [(92, 70), (60, 88), (106, 36), (310, 76), (344, 94), (298, 40), (78, 120), (326, 124)]:
        for _ in range(7):
            x, y = cx + rng.uniform(-16, 16), cy + rng.uniform(-12, 12)
            a = rng.uniform(0, 180)
            p.wash_raw(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="8" ry="4" transform="rotate({a:.0f} {x:.0f} {y:.0f})" fill="{PAL["moss"]}" opacity=".7"/>')
            if rng.random() < 0.5:
                p.ink_raw(f'<ellipse class="i t" cx="{x:.0f}" cy="{y:.0f}" rx="8" ry="4" transform="rotate({a:.0f} {x:.0f} {y:.0f})"/>')

    body = "M120,350 C100,290 108,220 140,190 C160,172 240,172 260,190 C292,220 300,290 280,350 Z"
    belly = "M160,232 C170,210 230,210 240,232 C250,272 245,320 200,336 C155,320 150,272 160,232 Z"
    p.wash(body, bark, 0.72)
    p.hatch(body, angle=75, gap=6, bbox=(100, 170, 300, 352))
    # bark grain
    p.clip_n += 1
    cid = f"c{p.clip_n}"
    grain = " ".join(f"M{x},180 C{x - 6},230 {x + 6},280 {x - 2},352" for x in range(108, 300, 11))
    p.hatch_.append(f'<clipPath id="{cid}"><path d="{body}"/></clipPath>'
                    f'<path clip-path="url(#{cid})" d="{grain}" fill="none" stroke="{INK}" stroke-width="1" opacity=".55" filter="url(#ink)"/>')
    p.wash(belly, "bone", 0.8)
    # feather chevrons on the belly
    p.clip_n += 1
    cid = f"c{p.clip_n}"
    chev = []
    for row, y in enumerate(range(222, 336, 12)):
        for x in range(150 + (6 if row % 2 else 0), 252, 12):
            chev.append(f"M{x - 4},{y} L{x},{y + 4} L{x + 4},{y}")
    p.hatch_.append(f'<clipPath id="{cid}"><path d="{belly}"/></clipPath>'
                    f'<path clip-path="url(#{cid})" d="{" ".join(chev)}" fill="none" stroke="{PAL["sepia"]}" stroke-width="1.1" opacity=".8"/>')
    p.ink(body)
    p.ink(belly, "i t")
    # moss on the shoulders
    p.wash("M128,200 C140,184 170,180 182,188 C170,196 150,204 128,212 Z M272,200 C260,184 230,180 218,188 C230,196 250,204 272,212 Z", "moss", 0.85)

    # arms ending in root-claws
    for arm, claws in (
        ("M134,212 C108,252 104,300 112,340 L136,342 C132,300 138,264 158,232 Z", "M112,340 L92,362 M118,342 L106,368 M128,343 L128,370 M134,342 L150,366"),
        ("M266,212 C292,252 296,300 288,340 L264,342 C268,300 262,264 242,232 Z", "M288,340 L308,362 M282,342 L294,368 M272,343 L272,370 M266,342 L250,366"),
    ):
        p.wash(arm, barkd, 0.8)
        p.hatch(arm, angle=80, gap=4, bbox=(100, 210, 300, 345))
        p.ink(arm)
        p.ink(claws, "i", 'stroke-width="3"')

    # head with owl facial disc
    head = "M140,140 C140,90 170,72 200,72 C230,72 260,90 260,140 C260,175 232,194 200,194 C168,194 140,175 140,140 Z"
    p.wash(head, bark, 0.75)
    p.ink(head)
    # twig ear-tufts
    p.ink("M156,94 L142,62 L128,44 M142,62 L120,60 M244,94 L258,62 L272,44 M258,62 L280,60", "i")
    for cx in (172, 228):
        disc = p.circle(cx, 132, 25)
        p.wash(disc, "bone", 0.9)
        p.ink(disc, "i t")
        for k in range(10):
            a = math.radians(k * 36)
            p.ink(f"M{cx + 14 * math.cos(a):.1f},{132 + 14 * math.sin(a):.1f} L{cx + 23 * math.cos(a):.1f},{132 + 23 * math.sin(a):.1f}", "i t", 'opacity=".5"')
        p.top(f'<circle cx="{cx}" cy="132" r="11" fill="#e8a83a" stroke="{INK}" stroke-width="1.4"/>'
              f'<circle cx="{cx}" cy="132" r="5.5" fill="{INK}"/><circle cx="{cx - 3}" cy="129" r="1.8" fill="#fffbe8"/>')
    beak = "M188,150 L212,150 L200,180 Z"
    p.wash(beak, "#3f3428", 0.9)
    p.ink(beak)

    # a small owl roosting on the right branch
    owl = "M318,114 C310,114 306,104 310,96 L308,86 L315,92 L321,92 L328,86 L326,96 C330,104 326,114 318,114 Z"
    p.wash(owl, "#9a7a58", 0.85)
    p.ink(owl, "i t")
    p.top(f'<circle cx="314" cy="98" r="2.6" fill="#f1c45a" stroke="{INK}" stroke-width=".6"/><circle cx="322" cy="98" r="2.6" fill="#f1c45a" stroke="{INK}" stroke-width=".6"/>')
    # mushrooms at the base
    for (x, y, s) in [(96, 350, 1.0), (106, 356, 0.7), (300, 352, 0.9)]:
        cap = f"M{x - 9 * s},{y} C{x - 9 * s},{y - 9 * s} {x + 9 * s},{y - 9 * s} {x + 9 * s},{y} Z"
        p.wash(cap, "ox", 0.85)
        p.ink(cap, "i t")
        p.ink(f"M{x - 2 * s},{y} L{x - 2 * s},{y + 7 * s} L{x + 2 * s},{y + 7 * s} L{x + 2 * s},{y}", "i t")
    p.save("owlbark.svg")


# =============================================================================
# 6. Brinechest — mimic + kraken spawn
# =============================================================================
def brinechest():
    p = Plate(7)
    rng = p.rng
    wood, woodd = "#8a6a48", "#5a4430"
    # deep water + light shafts
    p.wash("M24,70 C80,24 330,24 376,70 L384,330 L16,330 Z", "verd", 0.28)
    for x in (90, 170, 260):
        p.wash(f"M{x},30 L{x + 30},30 L{x + 90},320 L{x + 40},320 Z", "#fffbe8", 0.3)
    # seabed
    sand = "M0,318 C80,300 320,300 400,316 L400,372 C300,388 100,388 0,372 Z"
    p.wash(sand, "#d9c08a", 0.7)
    p.hatch(sand, angle=10, gap=8, bbox=(0, 300, 400, 390))
    # seaweed
    for (x, h, sway) in [(36, 150, 14), (56, 110, -10), (346, 160, -14), (368, 120, 10), (322, 90, 8)]:
        d, _ = p.tube([(x, 330), (x + sway, 330 - h * 0.35), (x - sway, 330 - h * 0.7), (x + sway * 0.6, 330 - h)], 9, 2)
        p.wash(d, "moss", 0.75)
        p.ink(d, "i t")

    # chest body
    side = "M282,222 L316,204 L310,300 L276,318 Z"
    front = "M118,222 L282,222 L276,318 L124,318 Z"
    p.wash(side, woodd, 0.8)
    p.wash(front, wood, 0.78)
    p.hatch(side, angle=70, gap=5, bbox=(276, 200, 318, 320))
    # planks
    p.ink("M120,250 L280,250 M122,284 L278,284", "i t")
    # iron bands + rivets
    for x in (146, 246):
        band = f"M{x},222 L{x + 14},222 L{x + 13},318 L{x + 1},318 Z"
        p.wash(band, "iron", 0.85)
        p.ink(band, "i t")
        for y in (232, 262, 296):
            p.ink(p.circle(x + 7, y, 1.8), "i t", f'fill="{INK}"')
    # barnacles
    for _ in range(16):
        x, y = rng.choice([(rng.uniform(122, 160), rng.uniform(290, 314)), (rng.uniform(262, 308), rng.uniform(210, 250))])
        r = rng.uniform(2, 4.5)
        p.wash(p.circle(round(x, 1), round(y, 1), round(r, 1)), "#e6e0d4", 0.95)
        p.ink(p.circle(round(x, 1), round(y, 1), round(r, 1)), "i t")
    # keyhole eye
    p.top('<ellipse cx="200" cy="270" rx="16" ry="10" fill="#ffe38a" filter="url(#glow)" opacity=".9"/>')
    p.top(f'<path d="M188,270 Q200,261 212,270 Q200,279 188,270 Z" fill="#fff4c4" stroke="{INK}" stroke-width="1.3"/><ellipse cx="200" cy="270" rx="1.8" ry="6" fill="{INK}"/>')

    # the dark opening + open lid
    opening = "M118,222 L282,222 L316,204 L152,204 Z"
    p.wash(opening, "#1f2a2e", 0.92)
    lid_out = "M152,204 L316,204 L324,108 C302,90 182,94 160,112 Z"
    lid_in = "M160,198 L308,198 L314,118 C296,104 186,106 166,120 Z"
    p.wash(lid_out, wood, 0.78)
    p.wash(lid_in, "#6a2a22", 0.8)
    p.ink(lid_out)
    p.ink(lid_in, "i t")
    # teeth: down from the lid's free edge, up from the box rim
    lid_teeth = " ".join(f"M{x},{116 - (x - 166) * 0.02:.1f} L{x + 5},{132:.0f} L{x + 10},{116 - (x - 166) * 0.02:.1f}" for x in range(170, 306, 11))
    rim_teeth = " ".join(f"M{x},222 L{x + 5},208 L{x + 10},222" for x in range(122, 276, 11))
    for t in (lid_teeth, rim_teeth):
        p.wash_raw(f'<path d="{t}" fill="{PAL["bone"]}" opacity=".95"/>')
        p.ink(t, "i t")
    # coins spilling out
    for (x, y) in [(150, 214), (168, 216), (236, 214), (112, 326), (128, 334), (96, 338), (290, 330)]:
        p.wash_raw(f'<ellipse cx="{x}" cy="{y}" rx="7" ry="3" fill="{PAL["ochre"]}" opacity=".95"/>')
        p.ink_raw(f'<ellipse class="i t" cx="{x}" cy="{y}" rx="7" ry="3"/>')

    # tentacles reaching out of the hoard
    tents = [
        ([(186, 214), (130, 186), (84, 204), (62, 246), (86, 268), (100, 252)], 18, 3),
        ([(232, 212), (276, 160), (338, 150), (364, 182), (348, 204), (336, 192)], 18, 3),
        ([(208, 212), (198, 150), (222, 96), (252, 64), (244, 42)], 15, 3),
        ([(162, 218), (118, 252), (96, 300), (110, 318)], 12, 2),
    ]
    for pts, w0, w1 in tents:
        d, c = p.tube(pts, w0, w1)
        p.wash(d, "#b0584a", 0.85)
        p.ink(d, "i t")
        for i in range(4, len(c) - 4, 4):
            x, y = c[i]
            r = max(1.2, (w0 - (w0 - w1) * i / len(c)) * 0.18)
            p.top(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="#f0d8c8" stroke="{INK}" stroke-width=".7"/>')
    # bubbles
    for _ in range(14):
        x, y, r = rng.uniform(60, 340), rng.uniform(40, 200), rng.uniform(2, 6)
        p.ink(p.circle(round(x, 1), round(y, 1), round(r, 1)), "i t", 'opacity=".75"')
    p.save("brinechest.svg")


# =============================================================================
# 7. Kilnweaver — giant spider + clay golem
# =============================================================================
def kilnweaver():
    p = Plate(8)
    clay, clayd = "#b0683f", "#8a4a2c"
    # webs in the corners
    for (cx, cy, a0, a1) in [(14, 14, 0, 90), (386, 14, 90, 180)]:
        rays = []
        for k in range(7):
            a = math.radians(a0 + (a1 - a0) * k / 6)
            rays.append(f"M{cx},{cy} L{cx + 130 * math.cos(a):.0f},{cy + 130 * math.sin(a):.0f}")
        p.ink(" ".join(rays), "i t", 'opacity=".45"')
        for rr in range(24, 130, 20):
            pts = [(cx + rr * math.cos(math.radians(a0 + (a1 - a0) * k / 6)), cy + rr * math.sin(math.radians(a0 + (a1 - a0) * k / 6))) for k in range(7)]
            d = "M" + " Q".join(
                (f"{pts[0][0]:.0f},{pts[0][1]:.0f}" if i == 0 else f"{(pts[i - 1][0] + pts[i][0]) / 2 + (cx - (pts[i - 1][0] + pts[i][0]) / 2) * 0.08:.0f},{(pts[i - 1][1] + pts[i][1]) / 2 + (cy - (pts[i - 1][1] + pts[i][1]) / 2) * 0.08:.0f} {pts[i][0]:.0f},{pts[i][1]:.0f}")
                for i in range(7))
            p.ink(d, "i t", 'opacity=".4"')
    # ground + shards
    p.wash("M20,352 C90,334 310,334 380,350 C310,372 90,372 20,352 Z", "sepia", 0.3)
    for (x, y, s) in [(70, 360, 9), (300, 362, 7), (330, 352, 10), (52, 344, 6)]:
        d = f"M{x},{y} L{x + s},{y - s * 0.8} L{x + s * 1.7},{y + 2} Z"
        p.wash(d, clay, 0.85)
        p.ink(d, "i t")

    # glass silk strand + a hanging glass cocoon
    p.top('<path d="M342,214 C350,170 352,120 352,30" fill="none" stroke="#bfe6ee" stroke-width="5" filter="url(#glow)" opacity=".9"/>')
    p.ink("M342,214 C350,170 352,120 352,30", "i t")
    cocoon = "M352,58 C372,62 376,104 352,126 C328,104 332,62 352,58 Z"
    p.wash(cocoon, "#bfe6ee", 0.7)
    for d, col in (("M352,58 C360,72 360,88 352,94 C344,88 344,72 352,58 Z", "#d4a23a"),
                   ("M340,96 L364,96 L352,126 Z", "#8a3b2e")):
        p.wash(d, col, 0.55)
    p.ink(cocoon, "i t")
    p.ink("M338,80 L366,80 M336,96 L368,96 M352,58 L352,126", "i t", 'opacity=".7"')

    legs_far = [[(205, 232), (300, 120), (380, 334)], [(200, 248), (330, 210), (352, 346)]]
    legs_near = [[(140, 238), (84, 150), (34, 300)], [(146, 254), (70, 222), (58, 338)],
                 [(160, 270), (112, 280), (108, 352)], [(186, 276), (192, 300), (204, 356)],
                 [(236, 262), (272, 296), (288, 352)]]
    for pts in legs_far:
        d, _ = p.tube(pts, 12, 4, n=8)
        p.wash(d, clayd, 0.55)
        p.ink(d, "i t")

    abdomen = "M188,214 C190,160 250,140 300,150 C350,160 372,200 356,244 C340,282 270,296 222,276 C196,264 186,240 188,214 Z"
    p.wash(abdomen, clay, 0.82)
    p.hatch(abdomen, angle=60, gap=6, bbox=(186, 140, 372, 296))
    # glaze bands
    p.ink("M214,176 C250,200 300,210 352,200 M200,236 C250,262 300,262 350,240", "i t")
    p.wash("M214,176 C250,200 300,210 352,200 L356,214 C300,226 250,216 206,190 Z", "#d9a05a", 0.6)
    p.ink(abdomen)
    # kiln door with fire behind the grate
    door = "M262,212 L262,190 C262,174 296,174 296,190 L296,212 Z"
    p.top(f'<circle cx="279" cy="198" r="24" fill="url(#firehalo)"/>')
    p.top(f'<path d="{door}" fill="#ffb347" opacity=".85"/>')
    p.ink(door, "i")
    p.ink("M270,184 L270,212 M279,180 L279,212 M288,184 L288,212", "i t")
    # glowing cracks
    cracks = "M212,240 L226,250 L224,262 M318,168 L326,182 L340,186 M330,236 L318,252 L322,268 M240,160 L248,172"
    p.top(f'<path d="{cracks}" fill="none" stroke="#ff9a3a" stroke-width="5" filter="url(#glow)"/>')
    p.top(f'<path d="{cracks}" fill="none" stroke="#ffe08a" stroke-width="1.6"/>')

    ceph = "M126,250 C126,222 150,208 172,212 C198,216 214,236 208,262 C202,286 172,294 150,286 C134,280 126,266 126,250 Z"
    p.wash(ceph, clay, 0.85)
    p.hatch(ceph, angle=60, gap=5, bbox=(124, 206, 212, 292))
    p.ink(ceph)
    # rune marks
    p.ink("M170,226 L176,238 L182,226 M186,250 L196,250 M191,245 L191,256", "i t")
    # fangs
    p.wash("M136,276 C132,288 136,298 144,302 C140,292 142,284 146,280 Z M154,284 C152,296 156,304 164,306 C160,298 160,290 164,286 Z", "bone", 0.95)
    p.ink("M136,276 C132,288 136,298 144,302 C140,292 142,284 146,280 M154,284 C152,296 156,304 164,306 C160,298 160,290 164,286", "i t")
    # eight ember eyes
    for (x, y, r) in [(140, 238, 4), (152, 232, 4.5), (146, 250, 3), (158, 246, 3), (134, 248, 2.5), (164, 236, 2.5), (138, 258, 2), (152, 258, 2)]:
        p.top(f'<circle cx="{x}" cy="{y}" r="{r + 3}" fill="#ffb347" filter="url(#glow)"/><circle cx="{x}" cy="{y}" r="{r}" fill="#ffe7a0" stroke="{INK}" stroke-width=".8"/>')

    for pts in legs_near:
        d, c = p.tube(pts, 14, 4, n=8)
        p.wash(d, clay, 0.85)
        p.ink(d)
        kx, ky = pts[1]
        p.ink(p.circle(kx, ky, 6), "i t")
        p.wash(p.circle(kx, ky, 6), clayd, 0.9)
    p.save("kilnweaver.svg")


# =============================================================================
# 8. Pyrehydra — hydra + firebird
# =============================================================================
def pyrehydra():
    p = Plate(9)
    rng = p.rng
    ember, emberd, flame = "#b8452a", "#7e2a1a", "#e8843a"
    # scorched ground with lava cracks
    ground = "M14,350 C80,330 320,330 386,348 C320,374 80,376 14,350 Z"
    p.wash(ground, "#3a2a22", 0.55)
    p.top('<path d="M60,352 L110,346 L140,356 M220,350 L268,344 L300,354 L330,348" fill="none" stroke="#ff8a3a" stroke-width="3" filter="url(#glow)"/>'
          '<path d="M60,352 L110,346 L140,356 M220,350 L268,344 L300,354 L330,348" fill="none" stroke="#ffd27a" stroke-width="1.2"/>')
    p.top('<circle cx="200" cy="230" r="170" fill="url(#firehalo)" opacity=".55"/>')

    # wings of flame (left drawn, right mirrored)
    wing = ("M178,236 C126,206 64,176 20,116 C50,126 62,124 72,116 C50,100 44,84 46,62 C72,92 92,98 112,94 "
            "C102,78 102,60 110,44 C132,92 162,144 196,206 Z")
    for extra in ("", 'transform="translate(400,0) scale(-1,1)"'):
        p.washx(wing, flame, 0.7, extra)
        p.washx("M178,236 C140,210 100,186 70,150 C100,160 130,170 160,180 Z", "#ffd27a", 0.6, extra)
        p.ink(wing, "i", extra)
        p.ink("M170,226 L60,130 M176,214 L96,100 M186,206 L118,60", "i t", extra + ' opacity=".6"')

    # tail flames
    tail = "M250,300 C300,312 340,300 372,330 C340,326 330,342 352,362 C312,342 280,342 248,322 Z"
    p.wash(tail, flame, 0.75)
    p.ink(tail, "i t")

    # necks
    necks = [
        [(170, 240), (140, 196), (112, 154), (98, 116)],
        [(200, 228), (206, 176), (194, 126), (200, 86)],
        [(232, 240), (262, 196), (290, 156), (302, 118)],
    ]
    for pts in necks:
        d, _ = p.tube(pts, 26, 15)
        p.wash(d, ember, 0.82)
        p.hatch(d, angle=30, gap=6)
        p.ink(d)
        # neck scale ridges
        c = p.spline(pts, 6)
        for i in range(2, len(c) - 1, 2):
            x, y = c[i]
            p.ink(f"M{x - 6:.1f},{y:.1f} q6,4 12,0", "i t", 'opacity=".6"')
    # a burnt stump sprouting two new heads of fire
    d, _ = p.tube([(244, 258), (282, 250), (310, 258)], 20, 16)
    p.wash(d, emberd, 0.85)
    p.ink(d)
    for (x, y, s) in [(316, 246, 1.0), (322, 262, 0.8)]:
        fl = f"M{x},{y} C{x + 10 * s},{y - 6 * s} {x + 14 * s},{y - 18 * s} {x + 8 * s},{y - 28 * s} C{x + 20 * s},{y - 18 * s} {x + 24 * s},{y - 2 * s} {x + 12 * s},{y + 6 * s} Z"
        p.top(f'<path d="{fl}" fill="#ffd27a" filter="url(#glow)"/>')
        p.top(f'<path d="{fl}" fill="#ffb347" stroke="{INK}" stroke-width="1"/>')

    # body
    body = "M140,300 C128,250 160,222 200,222 C240,222 272,250 260,300 C250,332 150,332 140,300 Z"
    p.wash(body, ember, 0.85)
    p.wash("M168,262 C180,248 220,248 232,262 C236,290 220,310 200,312 C180,310 164,290 168,262 Z", "#e8a060", 0.7)
    p.hatch(body, angle=60, gap=6, bbox=(126, 220, 274, 330))
    p.ink(body)
    for row, y in enumerate(range(262, 312, 10)):
        for x in range(176 + (5 if row % 2 else 0), 228, 10):
            p.ink(f"M{x - 4},{y} q4,5 8,0", "i t", 'opacity=".55"')
    # taloned feet
    p.ink("M170,322 L162,344 M162,344 L150,350 M162,344 L160,356 M162,344 L172,354 "
          "M228,322 L236,344 M236,344 L248,350 M236,344 L238,356 M236,344 L226,354", "i", 'stroke-width="3"')

    # heads: bird-like, beaked, with flame crests
    head = "M-16,6 C-16,-10 2,-16 16,-8 L38,0 L16,6 C8,16 -10,16 -16,6 Z"
    crest = "M-12,-6 C-18,-20 -10,-30 -4,-36 C-2,-26 2,-22 6,-20 C6,-30 12,-36 18,-38 C14,-28 16,-18 10,-8 Z"
    for (x, y, rot, flip) in [(96, 108, -20, True), (200, 78, -70, False), (304, 110, -25, False)]:
        tr = f'transform="translate({x},{y}) rotate({rot}) scale({-1 if flip else 1},1)"' if not flip else f'transform="translate({x},{y}) scale(-1,1) rotate({rot})"'
        p.top(f'<path d="{crest}" {tr} fill="#ffd27a" filter="url(#glow)"/>')
        p.washx(crest, flame, 0.9, tr)
        p.ink(crest, "i t", tr)
        p.washx(head, ember, 0.95, tr)
        p.ink(head, "i", tr)
        p.ink("M16,-1 L36,0", "i t", tr)
        p.top(f'<g {tr}><circle cx="2" cy="-2" r="5" fill="#ffd27a" filter="url(#glow)"/><circle cx="2" cy="-2" r="2.6" fill="#fff4c4" stroke="{INK}" stroke-width=".8"/></g>')

    # drifting embers and smoke
    p.wash("M120,40 C150,20 190,30 200,14 C220,30 260,24 280,40 C250,46 220,40 200,50 C180,40 150,48 120,40 Z", "#8a8078", 0.35)
    for _ in range(26):
        x, y = rng.uniform(20, 380), rng.uniform(20, 330)
        r = rng.uniform(1.2, 2.6)
        p.top(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r * 2.2:.1f}" fill="#ff9a3a" filter="url(#glow)"/><circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="#ffe7a0"/>')
    p.save("pyrehydra.svg")


# =============================================================================
# 9. Tissuhotep — mummy + wet wipes (My Bestiary)
# =============================================================================
def tissuhotep():
    p = Plate(10)
    rng = p.rng
    wipe, aqua, brick = "#f6f8f4", "#bfe3de", "#9a6a4e"
    # sewer arch
    outer = "M36,346 L36,172 A164,152 0 0,1 364,172 L364,346 Z"
    inner = "M70,346 L70,182 A130,124 0 0,1 330,182 L330,346 Z"
    p.wash(outer, brick, 0.55)
    p.wash(inner, "#2f3a3a", 0.55)
    p.wash("M70,346 L70,250 C140,236 260,236 330,250 L330,346 Z", "#1f2828", 0.35)  # deeper shadow low in the tunnel
    p.ink(outer)
    p.ink(inner, "i t")
    bricks = []
    for k in range(0, 13):
        a = math.radians(180 - k * 15)
        bricks.append(f"M{200 + 130 * math.cos(a):.0f},{182 - 124 * math.sin(a):.0f} L{200 + 164 * math.cos(a):.0f},{172 - 152 * math.sin(a):.0f}")
    for y in range(196, 346, 18):
        bricks.append(f"M36,{y} L70,{y} M330,{y} L364,{y}")
        off = 0 if (y // 18) % 2 else 17
        bricks.append(f"M{36 + off},{y} L{36 + off},{y + 18} M{330 + off},{y} L{330 + off},{y + 18}")
    p.ink(" ".join(bricks), "i t", 'opacity=".7"')
    # a grate on the left wall
    p.ink("M8,236 L30,236 L30,286 L8,286 Z M13,236 L13,286 M19,236 L19,286 M25,236 L25,286", "i t")

    # quilted-wipe texture pattern + figure
    p.hatch_.append(
        '<defs><pattern id="quilt" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
        f'<circle cx="3.5" cy="3.5" r="0.9" fill="{PAL["slate"]}" opacity=".55"/></pattern></defs>')
    head = "M172,96 C172,58 228,58 228,96 C228,126 214,136 200,136 C186,136 172,126 172,96 Z"
    neck = "M190,130 L210,130 L212,146 L188,146 Z"
    torso = "M150,148 C166,139 234,139 250,148 L240,214 C236,240 232,260 228,276 L172,276 C168,260 164,240 160,214 Z"
    arm_l = "M152,152 C138,186 133,226 136,276 L152,276 C152,230 157,196 168,164 Z"
    arm_r = "M246,152 C268,164 290,182 302,206 L288,214 C278,196 262,182 240,170 Z"
    leg_l = "M174,272 L168,350 L192,350 L198,276 Z"
    leg_r = "M202,276 L208,350 L232,350 L226,272 Z"
    parts = (head, neck, torso, arm_l, arm_r, leg_l, leg_r)
    body = " ".join(parts)
    for part in parts:
        p.wash(part, wipe, 0.95)
    p.wash(torso, aqua, 0.35)
    # overlapping rectangular wipes, clipped to the body
    p.clip_n += 1
    cid = f"c{p.clip_n}"
    rects = []
    for y in range(52, 352, 20):
        for x in range(120, 310, 28):
            rx, ry = x + rng.uniform(-6, 6), y + rng.uniform(-5, 5)
            rot = rng.uniform(-18, 18)
            rects.append(f'<rect x="{rx:.0f}" y="{ry:.0f}" width="34" height="24" rx="2" transform="rotate({rot:.0f} {rx + 17:.0f} {ry + 12:.0f})" '
                         f'fill="url(#quilt)" stroke="{INK}" stroke-width=".8" stroke-opacity=".55"/>')
    p.hatch_.append(f'<clipPath id="{cid}"><path d="{body}"/></clipPath><g clip-path="url(#{cid})" filter="url(#ink)">{"".join(rects)}</g>')
    p.hatch(arm_l, angle=80, gap=5, bbox=(130, 150, 170, 278))
    p.hatch(leg_l, angle=80, gap=5, bbox=(164, 270, 200, 352))
    for part in parts:
        p.ink(part)

    # pop-up dispenser slot in the chest, one wipe poking out
    p.wash_raw(f'<ellipse cx="200" cy="200" rx="17" ry="6" fill="#3a4848" opacity=".9"/>')
    p.ink_raw('<ellipse class="i" cx="200" cy="200" rx="17" ry="6"/>')
    pop = "M190,200 C184,184 192,168 204,164 C216,170 214,186 210,200 Z"
    p.wash(pop, wipe, 1)
    p.top(f'<path d="{pop}" fill="url(#quilt)"/>')
    p.ink(pop, "i t")

    # face: one glowing eye, the colour of 'fresh scent'
    p.ink("M174,90 L226,102 M174,110 L226,94 M178,122 L222,118", "i t")
    p.top('<ellipse cx="211" cy="98" rx="12" ry="7" fill="#8fe8d6" filter="url(#glow)"/>')
    p.top(f'<ellipse cx="211" cy="98" rx="5.5" ry="3" fill="#e6fff8" stroke="{INK}" stroke-width="1"/>')

    # a wipe dangling from the outstretched hand
    dangle = "M286,208 L306,202 L314,254 L294,262 Z"
    p.wash(dangle, wipe, 1)
    p.top(f'<path d="{dangle}" fill="url(#quilt)"/>')
    p.ink(dangle, "i t")
    p.ink("M296,206 L292,196 M302,204 L304,194", "i t")  # fingers
    # trailing strip from the left arm
    trail = "M138,262 C126,286 134,306 118,330 L127,333 C143,309 135,289 148,266 Z"
    p.wash(trail, wipe, 1)
    p.ink(trail, "i t")

    # drips everywhere
    for (x, y, s) in [(300, 262, 0.7), (306, 284, 0.55), (150, 278, 0.6), (184, 280, 0.5), (226, 282, 0.55), (122, 334, 0.5)]:
        p.drop(x, y, s, aqua)
    # 'freshness' wafting off her
    p.ink("M156,138 c-6,-10 6,-16 0,-26 c-6,-10 6,-16 0,-26 M246,138 c6,-10 -6,-16 0,-26 c6,-10 -6,-16 0,-26 M264,118 c-4,-8 4,-12 0,-20",
          "i t", f'stroke="#4fa99a" opacity=".8"')

    # sewer water
    water = "M0,334 Q100,324 200,336 T400,330 L400,400 L0,400 Z"
    p.wash(water, "#6f7f52", 0.55)
    p.hatch(water, angle=0, gap=7, bbox=(0, 324, 400, 400))
    for (x, y, w) in [(30, 352, 40), (140, 366, 60), (240, 356, 40), (320, 376, 50), (80, 388, 40), (176, 346, 50)]:
        p.ink(f"M{x},{y} q{w / 2},-4 {w},0", "i t")
    # a floating cucumber slice and a rubber duck
    p.wash(p.circle(92, 350, 11), "#7d9a4a", 0.95)
    p.wash(p.circle(92, 350, 8), "#dfe8b8", 0.95)
    p.ink(p.circle(92, 350, 11), "i t")
    for k in range(6):
        a = math.radians(k * 60)
        p.ink(p.circle(round(92 + 4 * math.cos(a), 1), round(350 + 4 * math.sin(a), 1), 0.8), "i t", f'fill="{INK}"')
    duck = "M300,352 C300,342 312,338 322,342 C324,332 338,330 340,340 C342,344 340,348 336,350 C338,356 330,362 316,362 C304,362 300,358 300,352 Z"
    p.wash(duck, "#f2c94c", 0.95)
    p.ink(duck, "i t")
    p.wash("M340,338 L350,340 L340,343 Z", "#e07a2e", 1)
    p.ink("M340,338 L350,340 L340,343", "i t")
    p.ink(p.circle(333, 337, 1.2), "i t", f'fill="{INK}"')
    p.save("tissuhotep.svg")


# =============================================================================
# 10. Solarstein — Frankenstein's monster + solar panel (My Bestiary)
# =============================================================================
def solarstein():
    p = Plate(11)
    rng = p.rng
    navy, rust = "#2f4f7a", "#a0522d"
    skins = ["#8fa07a", "#a3ab8a", "#7f9474", "#98a48a", "#b0b494"]

    def panel(d, grid):
        p.wash(d, navy, 0.85)
        p.ink(d)
        p.ink(grid, "i t", 'stroke="#c9d8ea" opacity=".9"')

    # the sun, with rays reaching the panels
    p.top('<circle cx="338" cy="62" r="60" fill="url(#halo)"/>')
    p.wash(p.circle(338, 62, 32), "#f3d36a", 0.95)
    p.ink(p.circle(338, 62, 32), "i t")
    p.ink(" ".join(f"M{338 + 40 * math.cos(math.radians(a)):.0f},{62 + 40 * math.sin(math.radians(a)):.0f} "
                   f"L{338 + 54 * math.cos(math.radians(a)):.0f},{62 + 54 * math.sin(math.radians(a)):.0f}" for a in range(0, 360, 30)), "i t")
    p.top('<path d="M308,84 L234,140 M314,94 L280,210 M300,74 L222,72" stroke="#f3d36a" stroke-width="2" stroke-dasharray="3 6" opacity=".9" fill="none"/>')

    # meadow + sunflowers that all face the sun too
    meadow = "M0,322 C90,306 310,306 400,320 L400,400 L0,400 Z"
    p.wash(meadow, "moss", 0.6)
    for x in range(8, 400, 9):
        h = rng.uniform(6, 14)
        p.ink(f"M{x},{332 + rng.uniform(-6, 30):.0f} l{rng.uniform(-3, 3):.0f},{-h:.0f}", "i t", 'opacity=".6"')
    for (x, y, h) in [(34, 330, 96), (62, 336, 70), (360, 334, 80)]:
        p.ink(f"M{x},{y} C{x - 4},{y - h / 2} {x + 4},{y - h * 0.8} {x + 6},{y - h}", "i t")
        cx, cy = x + 8, y - h - 4
        for k in range(12):
            a = math.radians(k * 30)
            pet = f"M{cx},{cy} L{cx + 15 * math.cos(a - 0.2):.1f},{cy + 15 * math.sin(a - 0.2):.1f} L{cx + 15 * math.cos(a + 0.2):.1f},{cy + 15 * math.sin(a + 0.2):.1f} Z"
            p.wash(pet, "#e8b830", 0.9)
        p.wash(p.circle(cx, cy, 7), "sepia", 0.95)
        p.ink(p.circle(cx, cy, 7), "i t")
        p.ink(f"M{x + 2},{y - h * 0.5} q10,-8 16,-2 q-8,6 -16,2", "i t")

    # big solar "wings" on a mast behind the shoulders
    panel("M52,112 L150,146 L150,222 L52,192 Z",
          "M84,123 L84,202 M117,134 L117,212 M52,152 L150,184")
    panel("M336,112 L238,146 L238,222 L336,192 Z",
          "M304,123 L304,202 M271,134 L271,212 M336,152 L238,184")
    p.top('<path d="M64,124 L96,135 M324,124 L292,135" stroke="#ffffff" stroke-width="3" opacity=".7" stroke-linecap="round"/>')

    # power cable trailing from its back to a useless plug in the grass
    cable, _ = p.tube([(236, 236), (268, 270), (250, 312), (292, 350), (330, 356)], 5, 5)
    p.wash(cable, "#2b2b2b", 0.9)
    p.ink(cable, "i t")
    p.wash("M330,350 L346,350 L346,364 L330,364 Z", "#3a3a3a", 1)
    p.ink("M330,350 L346,350 L346,364 L330,364 Z M346,353 L354,353 M346,361 L354,361", "i t")

    # arms raised to the sun, like a sunflower
    for pts, hand in (([(138, 176), (110, 132), (100, 84)], (100, 74)), ([(246, 176), (276, 132), (290, 84)], (292, 74))):
        d, c = p.tube(pts, 32, 24)
        p.wash(d, skins[0], 0.85)
        p.hatch(d, angle=70, gap=5)
        p.ink(d)
        mx, my = c[len(c) // 2]
        p.ink(f"M{mx - 14},{my + 4} L{mx + 14},{my - 4}", "i t")
        p.ink(" ".join(f"M{mx - 12 + k * 6},{my - 2 + (-k * 1.2):.0f} l0,8" for k in range(5)), "i t")
        hx, hy = hand
        fist = f"M{hx - 15},{hy + 12} L{hx - 15},{hy - 8} C{hx - 15},{hy - 16} {hx + 15},{hy - 16} {hx + 15},{hy - 8} L{hx + 15},{hy + 12} Z"
        p.wash(fist, skins[2], 0.9)
        p.ink(fist)
        p.ink(f"M{hx - 7},{hy - 12} L{hx - 7},{hy - 2} M{hx},{hy - 13} L{hx},{hy - 2} M{hx + 7},{hy - 12} L{hx + 7},{hy - 2}", "i t")

    # legs and heavy boots
    for leg, boot in (("M146,270 L140,336 L178,336 L186,272 Z", "M134,334 L182,334 L184,352 L128,352 Z"),
                      ("M198,272 L206,336 L244,336 L238,270 Z", "M202,334 L250,334 L256,352 L200,352 Z")):
        p.wash(leg, "#5a5048", 0.85)
        p.hatch(leg, angle=75, gap=4, bbox=(130, 266, 250, 340))
        p.ink(leg)
        p.wash(boot, "#2f2a26", 0.95)
        p.ink(boot)

    # patchwork torso
    torso = "M126,164 L258,164 L244,276 L140,276 Z"
    p.wash(torso, skins[1], 0.88)
    p.clip_n += 1
    cid = f"c{p.clip_n}"
    patches = []
    for i, (x0, y0, x1, y1) in enumerate([(120, 160, 190, 214), (186, 160, 262, 206), (120, 210, 178, 280), (174, 202, 262, 280)]):
        patches.append(f'<path d="M{x0},{y0} L{x1},{y0 + 3} L{x1 - 2},{y1} L{x0 + 2},{y1 - 3} Z" fill="{skins[(i + 1) % len(skins)]}" opacity=".75"/>')
    p.hatch_.append(f'<clipPath id="{cid}"><path d="{torso}"/></clipPath><g clip-path="url(#{cid})" filter="url(#wash)">{"".join(patches)}</g>')
    p.hatch(torso, angle=60, gap=6, bbox=(126, 164, 258, 276))
    p.ink(torso)
    # stitched seams
    for (x0, y0, x1, y1) in [(126, 212, 258, 204), (186, 164, 176, 276)]:
        p.ink(f"M{x0},{y0} L{x1},{y1}", "i t")
        n = 10
        for k in range(1, n):
            x, y = x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n
            dx, dy = (y1 - y0), -(x1 - x0)
            m = math.hypot(dx, dy)
            p.ink(f"M{x - dx / m * 5:.1f},{y - dy / m * 5:.1f} L{x + dx / m * 5:.1f},{y + dy / m * 5:.1f}", "i t")
    # chest battery gauge: fully charged
    p.wash("M200,226 L238,226 L238,248 L200,248 Z", "#2b2b2b", 0.9)
    p.ink("M200,226 L238,226 L238,248 L200,248 Z M238,232 L242,232 L242,242 L238,242", "i t")
    for k in range(3):
        p.top(f'<rect x="{204 + k * 11}" y="230" width="8" height="14" fill="#7ddc6a" stroke="{INK}" stroke-width=".6"/>')
    # shoulder panels
    panel("M108,156 L152,156 L148,176 L104,176 Z", "M130,156 L126,176")
    panel("M232,156 L276,156 L280,176 L236,176 Z", "M254,156 L258,176")

    # neck with rusted bolts dripping rust
    p.wash("M178,148 L206,148 L208,166 L176,166 Z", skins[3], 0.9)
    p.ink("M178,148 L206,148 L208,166 L176,166 Z", "i t")
    for (x, side) in [(166, -1), (218, 1)]:
        shaft = f"M{x - 8 * side},154 L{x},154 L{x},162 L{x - 8 * side},162 Z" if side > 0 else f"M{x + 8},154 L{x},154 L{x},162 L{x + 8},162 Z"
        p.wash(shaft, rust, 0.9)
        p.ink(shaft, "i t")
        hexd = " ".join([])
        hx = x + 5 * side
        hexd = p.hexagon(hx, 158, 7)
        p.wash(hexd, rust, 0.95)
        p.ink(hexd, "i t")
        p.ink(f"M{hx - 2},{164} C{hx - 3},{172} {hx + 1},{180} {hx - 1},{190}", "i t", f'stroke="{rust}" stroke-width="2"')
    # knee bolts
    for (x, y) in [(162, 304), (222, 304)]:
        p.wash(p.hexagon(x, y, 6), rust, 0.95)
        p.ink(p.hexagon(x, y, 6), "i t")
        p.ink(f"M{x},{y + 6} l1,12", "i t", f'stroke="{rust}" stroke-width="1.6"')

    # blocky head with a solar panel for a flat top
    head = "M160,92 L224,92 L226,150 L158,150 Z"
    p.wash(head, skins[4], 0.9)
    p.hatch(head, angle=70, gap=5, bbox=(156, 90, 228, 152))
    p.ink(head)
    panel("M144,92 L240,92 L226,68 L158,68 Z", "M176,68 L170,92 M192,68 L192,92 M208,68 L214,92 M151,80 L233,80")
    p.top('<path d="M164,72 L184,72" stroke="#ffffff" stroke-width="3" opacity=".75" stroke-linecap="round"/>')
    # face
    p.ink("M166,110 L188,106 M198,106 L220,110", "i", 'stroke-width="3.2"')  # heavy brow
    p.top(f'<circle cx="178" cy="117" r="4.5" fill="#fff6c4" stroke="{INK}" stroke-width="1"/><circle cx="178" cy="117" r="2" fill="{INK}"/>'
          f'<circle cx="208" cy="117" r="3.5" fill="#fff6c4" stroke="{INK}" stroke-width="1"/><circle cx="208" cy="117" r="1.6" fill="{INK}"/>')
    p.ink("M176,138 C186,143 198,143 208,138", "i t")  # contented smile
    p.ink("M180,134 l0,8 M188,136 l0,8 M196,136 l0,8 M204,134 l0,8", "i t")
    p.ink("M164,100 L182,96 M168,95 l2,6 M174,94 l2,6 M180,93 l2,6", "i t")  # forehead stitches
    p.save("solarstein.svg")



# --- shared vampire bits ------------------------------------------------------
def garlic_bulb(p, x, y, s=1.0, rot=0):
    """A garlic bulb (cloves, papery skin, root tuft, neck)."""
    t = f'transform="rotate({rot} {x} {y})"'
    bulb = (f"M{x},{y - 14 * s} C{x + 4 * s},{y - 8 * s} {x + 15 * s},{y - 6 * s} {x + 14 * s},{y + 4 * s} "
            f"C{x + 13 * s},{y + 12 * s} {x - 13 * s},{y + 12 * s} {x - 14 * s},{y + 4 * s} "
            f"C{x - 15 * s},{y - 6 * s} {x - 4 * s},{y - 8 * s} {x},{y - 14 * s} Z")
    p.washx(bulb, "#f3ecdc", 0.98, t)
    p.washx(bulb, "#c9a6c4", 0.25, t)
    p.ink(bulb, "i t", t)
    p.ink(f"M{x},{y - 12 * s} C{x - 4 * s},{y - 2 * s} {x - 4 * s},{y + 6 * s} {x - 1 * s},{y + 11 * s} "
          f"M{x + 1 * s},{y - 12 * s} C{x + 6 * s},{y - 2 * s} {x + 6 * s},{y + 6 * s} {x + 4 * s},{y + 11 * s}", "i t", t + ' opacity=".7"')
    p.ink(f"M{x - 3 * s},{y + 12 * s} l-2,4 M{x},{y + 12 * s} l0,5 M{x + 3 * s},{y + 12 * s} l2,4", "i t", t)


def vamp_face(p, cx, cy, eyes="open"):
    """Pale vampire head with slicked hair and widow's peak. Returns nothing."""
    head = f"M{cx - 22},{cy - 6} C{cx - 22},{cy - 38} {cx + 22},{cy - 38} {cx + 22},{cy - 6} L{cx + 20},{cy + 18} C{cx + 14},{cy + 34} {cx - 14},{cy + 34} {cx - 20},{cy + 18} Z"
    p.wash(head, "#ece8dc", 0.97)
    p.wash(head, "#b9c4c8", 0.25)
    p.ink(head)
    hair = f"M{cx - 24},{cy - 4} C{cx - 26},{cy - 42} {cx + 26},{cy - 42} {cx + 24},{cy - 4} L{cx + 14},{cy - 18} L{cx},{cy - 6} L{cx - 14},{cy - 18} Z"
    p.wash(hair, "#1f1a22", 0.95)
    p.ink(hair)
    p.ink(f"M{cx - 12},{cy - 26} q8,-6 16,-4 M{cx + 2},{cy - 30} q8,-2 14,4", "i t", 'stroke="#8a8a9a"')
    # pointed ears
    p.wash(f"M{cx - 21},{cy} L{cx - 32},{cy - 12} L{cx - 22},{cy + 12} Z M{cx + 21},{cy} L{cx + 32},{cy - 12} L{cx + 22},{cy + 12} Z", "#ece8dc", 0.97)
    p.ink(f"M{cx - 21},{cy} L{cx - 32},{cy - 12} L{cx - 22},{cy + 12} M{cx + 21},{cy} L{cx + 32},{cy - 12} L{cx + 22},{cy + 12}", "i t")


def high_collar(p, cx, cy, w=60, h=46, color="ox"):
    collar = f"M{cx - w / 2},{cy} L{cx - w / 2 - 18},{cy - h} L{cx - w / 4},{cy - h * 0.45} L{cx},{cy - h * 0.6} L{cx + w / 4},{cy - h * 0.45} L{cx + w / 2 + 18},{cy - h} L{cx + w / 2},{cy} Z"
    p.wash(collar, color, 0.9)
    p.ink(collar)


# =============================================================================
# 11. Count Garlicula — vampire + garlic
# =============================================================================
def count_garlicula():
    p = Plate(12)
    rng = p.rng
    # night sky, moon, manor
    p.wash("M0,0 L400,0 L400,250 L0,250 Z", "#3b3f5a", 0.35)
    p.wash(p.circle(320, 70, 34), "#f4ecd0", 0.95)
    p.ink(p.circle(320, 70, 34), "i t")
    manor = "M20,250 L20,170 L44,170 L44,140 L56,122 L68,140 L68,170 L96,170 L96,190 L110,190 L110,250 Z"
    p.wash(manor, "#2b2530", 0.85)
    p.ink(manor, "i t")
    p.top('<rect x="50" y="150" width="8" height="12" fill="#f3d36a"/><rect x="80" y="196" width="8" height="12" fill="#f3d36a"/>')
    # garlic field rows
    field = "M0,250 C100,240 300,240 400,250 L400,400 L0,400 Z"
    p.wash(field, "#8c8a5a", 0.55)
    for row, y in enumerate(range(262, 400, 22)):
        for x in range(6 + (11 if row % 2 else 0), 400, 22):
            h = 10 + (y - 250) * 0.12
            p.ink(f"M{x},{y} l-5,{-h:.0f} M{x},{y} l0,{-h * 1.2:.0f} M{x},{y} l5,{-h:.0f}", "i t", f'stroke="#4e6a2e" opacity=".85"')

    # cape and lining
    cape = "M200,128 C146,136 104,210 84,360 L316,360 C296,210 254,136 200,128 Z"
    p.wash(cape, "#2d2233", 0.92)
    p.hatch(cape, angle=70, gap=6, bbox=(84, 128, 316, 360))
    p.ink(cape)
    lining = "M200,150 C172,160 150,230 138,360 L262,360 C250,230 228,160 200,150 Z"
    p.wash(lining, "ox", 0.85)
    p.ink(lining, "i t")
    # shirt + waistcoat
    vest = "M176,144 L224,144 L232,340 L168,340 Z"
    p.wash(vest, "#4a2a36", 0.9)
    p.ink(vest)
    p.wash("M190,144 L210,144 L204,220 L196,220 Z", "#f3efe4", 0.95)
    p.ink("M190,144 L210,144 L204,220 L196,220 Z", "i t")
    p.ink("M200,232 a2,2 0 1,0 0.1,0 M200,256 a2,2 0 1,0 0.1,0 M200,280 a2,2 0 1,0 0.1,0", "i t", f'fill="{INK}"')
    # medallion
    p.wash(p.circle(200, 176, 9), "ochre", 0.95)
    p.ink(p.circle(200, 176, 9), "i t")

    high_collar(p, 200, 140, w=64, h=60)
    # garlic braid mantle over the shoulders
    for k, t in enumerate([i / 9 for i in range(10)]):
        x = 140 + 120 * t
        y = 152 + 30 * math.sin(t * math.pi) - 4
        garlic_bulb(p, round(x, 1), round(y, 1), 0.62, rng.uniform(-25, 25))
    p.ink("M140,150 C170,186 230,186 260,150", "i t", 'stroke="#b89a6a" stroke-width="2"')

    # head, sneezing
    vamp_face(p, 200, 92)
    p.ink("M184,90 q6,-6 12,0 M204,90 q6,-6 12,0", "i")  # squeezed-shut eyes
    p.ink("M182,82 l14,4 M218,82 l-14,4", "i t")  # scrunched brows
    p.top(f'<ellipse cx="200" cy="102" rx="5" ry="4" fill="#d97a6a" stroke="{INK}" stroke-width="1"/>')  # red nose
    p.top(f'<path d="M190,112 C194,122 206,122 210,112 Z" fill="#5a1f24" stroke="{INK}" stroke-width="1.2"/>'
          f'<path d="M193,112 l2,5 l2,-5 M203,112 l2,5 l2,-5" fill="#ffffff" stroke="{INK}" stroke-width=".6"/>')
    # garlic sprouting from his hair
    for (x, y, sc, r) in [(184, 52, 0.7, -20), (204, 46, 0.85, 5), (222, 56, 0.65, 25)]:
        p.ink(f"M{x},{y - 8} C{x - 4},{y - 24} {x + 6},{y - 30} {x + 2},{y - 40}", "i t", 'stroke="#4e6a2e" stroke-width="2"')
        garlic_bulb(p, x, y, sc, r)
    # the sneeze: a spray cloud with stink squiggles
    p.wash("M222,108 C250,90 300,96 316,120 C326,140 300,156 276,150 C256,160 232,146 226,128 Z", "#c9d9a0", 0.55)
    for _ in range(26):
        x, y = rng.uniform(228, 320), rng.uniform(96, 156)
        p.top(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rng.uniform(0.8, 2.2):.1f}" fill="#7d9a4a" opacity=".8"/>')
    p.ink("M300,100 c4,-8 -4,-12 0,-20 M318,122 c6,-6 0,-12 6,-18 M286,158 c6,4 10,-2 16,2", "i t", 'stroke="#6a8a3a"')
    p.top('<text x="268" y="196" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="22" fill="#2b1d14" transform="rotate(-8 268 196)">Achoo!</text>')
    # handkerchief hand
    p.ink("M246,190 C252,160 244,140 232,130", "i", 'stroke-width="10" stroke="#2d2233"')
    hanky = "M224,118 L250,112 L256,138 L232,146 Z"
    p.wash(hanky, "#ffffff", 0.95)
    p.ink(hanky, "i t")
    p.ink("M226,124 l24,-6 M230,140 l24,-6", "i t", 'stroke-dasharray="1 3"')
    p.save("count-garlicula.svg")


# =============================================================================
# 12. Count SPF — vampire + sunscreen
# =============================================================================
def count_spf():
    p = Plate(13)
    rng = p.rng
    # sun, sea, sand
    p.top('<circle cx="344" cy="54" r="64" fill="url(#halo)"/>')
    p.wash(p.circle(344, 54, 30), "#f3d36a", 0.95)
    p.ink(p.circle(344, 54, 30), "i t")
    sea = "M0,196 L400,196 L400,262 C300,254 100,254 0,262 Z"
    p.wash(sea, "#6fa6b8", 0.6)
    p.hatch(sea, angle=0, gap=6, bbox=(0, 196, 400, 262))
    p.ink("M0,196 L400,196", "i t")
    for (x, y) in [(40, 214), (300, 222), (120, 240), (360, 246)]:
        p.ink(f"M{x},{y} q8,-5 16,0 q8,5 16,0", "i t")
    sand = "M0,262 C100,254 300,254 400,262 L400,400 L0,400 Z"
    p.wash(sand, "#e6cf98", 0.8)
    for _ in range(60):
        x, y = rng.uniform(0, 400), rng.uniform(268, 398)
        p.top(f'<circle cx="{x:.0f}" cy="{y:.0f}" r=".9" fill="#a8885a" opacity=".7"/>')
    # seagulls
    p.ink("M60,60 q8,-8 16,0 q8,-8 16,0 M110,90 q6,-6 12,0 q6,-6 12,0", "i t")
    # a sandcastle shaped like a vampire's castle, with a bat flag
    castle = "M26,350 L26,318 L34,318 L34,310 L42,310 L42,318 L52,318 L52,300 L60,292 L68,300 L68,318 L78,318 L78,310 L86,310 L86,318 L94,318 L94,350 Z"
    p.wash(castle, "#d9b878", 0.95)
    p.hatch(castle, angle=60, gap=4, bbox=(24, 290, 96, 352))
    p.ink(castle, "i t")
    p.ink("M60,292 L60,272", "i t")
    p.wash("M60,272 L72,268 L68,274 L74,278 L60,280 Z", "#2d2233", 0.95)
    # shade under the parasol
    p.wash("M120,366 C160,352 280,352 320,366 C280,380 160,380 120,366 Z", "#8a6a48", 0.45)

    # cape behind the body
    cape = "M172,150 C146,180 140,260 150,330 L250,330 C260,260 254,180 228,150 Z"
    p.wash(cape, "#2d2233", 0.92)
    p.wash("M180,160 C164,200 160,260 166,322 L234,322 C240,260 236,200 220,160 Z", "ox", 0.7)
    p.ink(cape)
    # legs + flip-flops
    for leg, ff in (("M184,290 L180,356 L194,356 L198,290 Z", "M172,356 L198,356 L198,362 L170,362 Z"),
                    ("M204,290 L208,356 L222,356 L218,290 Z", "M204,356 L230,356 L232,362 L204,362 Z")):
        p.wash(leg, "#ece8dc", 0.97)
        p.ink(leg, "i t")
        p.wash(ff, "#3a8a9a", 0.95)
        p.ink(ff, "i t")
    # bare pale torso
    torso = "M176,160 L224,160 L228,262 L172,262 Z"
    p.wash(torso, "#ece8dc", 0.97)
    p.wash(torso, "#b9c4c8", 0.25)
    p.ink(torso)
    p.ink("M190,190 q10,6 20,0 M200,206 l0,30", "i t", 'opacity=".5"')
    # striped swim trunks
    trunks = "M172,258 L228,258 L224,298 L204,298 L200,282 L196,298 L176,298 Z"
    p.wash(trunks, "#c8453a", 0.92)
    p.clip_n += 1
    cid = f"c{p.clip_n}"
    p.hatch_.append(f'<clipPath id="{cid}"><path d="{trunks}"/></clipPath>'
                    f'<path clip-path="url(#{cid})" d="{" ".join(f"M{x},250 L{x},300" for x in range(176, 230, 8))}" stroke="#ffffff" stroke-width="3.5"/>')
    p.ink(trunks)
    high_collar(p, 200, 160, w=56, h=40, color="ox")
    # arms: one holds the parasol pole, one the bottle
    p.ink("M224,170 C246,186 250,206 246,222", "i", 'stroke-width="11" stroke="#ece8dc"')
    p.ink("M224,170 C246,186 250,206 246,222", "i t")
    p.ink("M176,170 C160,190 156,214 168,232", "i", 'stroke-width="11" stroke="#ece8dc"')
    p.ink("M176,170 C160,190 156,214 168,232", "i t")
    # the parasol
    p.ink("M246,226 L214,60", "i", 'stroke-width="3"')
    canopy = "M100,104 C118,36 300,22 330,82 Z"
    p.clip_n += 1
    cid = f"c{p.clip_n}"
    wedges = []
    pts = [(100 + k * 23, 104 - k * 2.2) for k in range(11)]
    for k in range(10):
        (x0, y0), (x1, y1) = pts[k], pts[k + 1]
        col = "#c8453a" if k % 2 == 0 else "#f6f1e6"
        wedges.append(f'<path d="M214,46 L{x0:.0f},{y0:.0f} L{x1:.0f},{y1:.0f} Z" fill="{col}" opacity=".95"/>')
    p.hatch_.append(f'<clipPath id="{cid}"><path d="{canopy}"/></clipPath><g clip-path="url(#{cid})" filter="url(#wash)">{"".join(wedges)}</g>')
    p.ink(canopy)
    p.ink("M100,104 q11,8 23,-2 q11,8 23,-2 q11,8 23,-2 q11,8 23,-2 q11,8 23,-2 q11,8 23,-2 q11,8 23,-2 q11,8 23,-2 q11,8 23,-2 q11,8 23,-2", "i t")
    # the bottle
    bottle = "M160,214 L178,214 L180,252 L158,252 Z"
    p.wash(bottle, "#f3d36a", 0.95)
    p.wash("M164,206 L174,206 L174,214 L164,214 Z", "#c8453a", 0.95)
    p.ink(bottle, "i t")
    p.ink("M164,206 L174,206 L174,214 L164,214 Z", "i t")
    p.top('<text x="169" y="236" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#2b1d14">SPF</text>'
          '<text x="169" y="245" text-anchor="middle" font-family="Georgia, serif" font-size="6.5" fill="#2b1d14">1000</text>')
    # head with sunglasses and a zinc-white nose
    vamp_face(p, 200, 118)
    p.top(f'<path d="M180,112 L198,112 L196,124 C192,128 184,128 182,124 Z M202,112 L220,112 L218,124 C216,128 208,128 204,124 Z" fill="#1f1a22" stroke="{INK}" stroke-width="1"/>'
          f'<path d="M198,114 L202,114" stroke="{INK}" stroke-width="2"/><path d="M184,115 l6,0" stroke="#ffffff" stroke-width="1.6" opacity=".7"/>')
    p.top('<path d="M197,126 L203,126 L202,134 L198,134 Z" fill="#ffffff" stroke="#cfcfcf" stroke-width=".6"/>'
          '<path d="M184,132 l8,-1 M208,131 l8,1" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>')
    p.top(f'<path d="M188,140 C194,146 206,146 212,140" fill="none" stroke="{INK}" stroke-width="1.4"/>'
          f'<path d="M192,141 l1.5,4 l1.5,-4 M205,141 l1.5,4 l1.5,-4" fill="#ffffff" stroke="{INK}" stroke-width=".6"/>')
    # the missed spot on the back of the neck: smoking
    p.top('<ellipse cx="222" cy="146" rx="6" ry="4" fill="#e0603a" opacity=".85"/>')
    p.ink("M224,140 c-4,-8 4,-12 0,-20 c-4,-8 4,-12 0,-20 M232,144 c4,-8 -4,-12 0,-20", "i t", 'stroke="#8a8078" opacity=".8"')
    p.save("count-spf.svg")


# =============================================================================
# 13. Slothferatu — vampire + sloth
# =============================================================================
def slothferatu():
    p = Plate(14)
    rng = p.rng
    fur, furd = "#8a7a5e", "#6a5a42"
    # night sky turning to dawn at the bottom right: it's late again
    p.wash("M0,0 L400,0 L400,300 L0,300 Z", "#3b3f5a", 0.4)
    p.top('<circle cx="400" cy="400" r="190" fill="url(#firehalo)" opacity=".7"/>')
    p.wash(p.circle(70, 66, 30), "#f4ecd0", 0.95)
    p.ink(p.circle(70, 66, 30), "i t")
    for _ in range(14):
        x, y = rng.uniform(10, 300), rng.uniform(10, 160)
        p.top(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="1.2" fill="#fffbe8" opacity=".9"/>')
    # hill with the coffin, far away, and a signpost
    hill = "M0,340 C120,316 260,300 400,310 L400,400 L0,400 Z"
    p.wash(hill, "moss", 0.6)
    p.ink("M0,340 C120,316 260,300 400,310", "i t")
    coffin = "M330,298 L338,286 L350,286 L356,298 L350,318 L338,318 Z"
    p.wash(coffin, "#4a3324", 0.95)
    p.ink(coffin, "i t")
    p.ink("M340,296 L348,296 M344,292 L344,304", "i t", 'stroke="#d4a23a"')
    p.ink("M280,318 L280,290", "i t")
    sign = "M266,286 L300,286 L306,293 L300,300 L266,300 Z"
    p.wash(sign, "wood", 0.9)
    p.ink(sign, "i t")
    p.top('<text x="284" y="296.5" text-anchor="middle" font-family="Georgia, serif" font-size="6.5" fill="#2b1d14">COFFIN 200 yds</text>')

    # the branch
    branch, _ = p.tube([(0, 74), (120, 80), (260, 84), (400, 70)], 22, 16)
    p.wash(branch, "wood", 0.9)
    p.hatch(branch, angle=80, gap=5, bbox=(0, 56, 400, 100))
    p.ink(branch)
    for (x, y) in [(40, 66), (330, 70), (150, 96)]:
        p.wash(f"M{x},{y} C{x + 8},{y - 10} {x + 22},{y - 8} {x + 26},{y} Z", "moss", 0.85)
    # a snail overtaking him on the branch
    p.wash(p.circle(318, 56, 8), "#c9a46a", 0.95)
    p.ink(p.circle(318, 56, 8), "i t")
    p.ink("M318,56 m-4,0 a4,4 0 1,1 4,4", "i t")
    p.wash("M304,64 L330,64 C334,64 334,60 330,58 L324,58", "#b8a88a", 0.9)
    p.ink("M304,64 L332,64 M330,58 l4,-8 M332,58 l7,-6", "i t")
    p.ink("M290,58 l-10,0 M292,64 l-14,0", "i t", 'opacity=".6"')  # speed lines, for the snail

    # cape hanging down behind (it's upside down)
    cape = "M168,236 C140,280 126,330 120,380 L280,380 C274,330 260,280 232,236 Z"
    p.wash(cape, "#2d2233", 0.92)
    p.wash("M178,246 C160,290 150,330 146,374 L254,374 C250,330 240,290 222,246 Z", "ox", 0.7)
    p.ink(cape)

    # limbs up to the branch
    for pts in ([(176, 140), (160, 110), (150, 84)], [(224, 140), (240, 110), (252, 86)],
                [(176, 222), (128, 180), (110, 88)], [(224, 222), (274, 180), (292, 86)]):
        d, _ = p.tube(pts, 24, 16)
        p.wash(d, fur, 0.9)
        p.hatch(d, angle=70, gap=5)
        p.ink(d)
        hx, hy = pts[-1]
        p.ink(f"M{hx - 6},{hy + 4} C{hx - 8},{hy - 10} {hx + 2},{hy - 18} {hx + 8},{hy - 8} "
              f"M{hx},{hy + 4} C{hx},{hy - 12} {hx + 10},{hy - 18} {hx + 14},{hy - 6} "
              f"M{hx + 6},{hy + 4} C{hx + 8},{hy - 10} {hx + 18},{hy - 14} {hx + 20},{hy - 2}", "i", 'stroke-width="2.6"')
    # body
    body = "M200,116 C238,116 258,150 256,186 C254,222 236,246 200,246 C164,246 146,222 144,186 C142,150 162,116 200,116 Z"
    p.wash(body, fur, 0.9)
    p.hatch(body, angle=-60, gap=6, bbox=(144, 116, 256, 246))
    for _ in range(40):
        x, y = rng.uniform(154, 246), rng.uniform(126, 238)
        p.ink(f"M{x:.0f},{y:.0f} l{rng.uniform(-2, 2):.0f},6", "i t", 'opacity=".55"')
    p.wash("M160,150 C176,140 196,150 190,170 C180,180 164,172 160,150 Z M222,196 C236,190 246,204 238,216 C226,220 218,208 222,196 Z", "#6f8a4a", 0.75)
    p.ink(body)

    high_collar(p, 200, 262, w=64, h=-38, color="ox")
    # head hanging at the bottom, face turned to us
    head = p.circle(200, 266, 33)
    p.wash(head, fur, 0.95)
    p.ink(head)
    mask = "M174,262 C174,242 226,242 226,262 C226,290 174,290 174,262 Z"
    p.wash(mask, "#e8dcc0", 0.95)
    p.ink(mask, "i t")
    # sloth eye-stripes with sleepy half-lidded eyes
    for sx in (-1, 1):
        stripe = f"M{200 + sx * 6},{258} C{200 + sx * 14},{250} {200 + sx * 30},{252} {200 + sx * 34},{264} C{200 + sx * 26},{268} {200 + sx * 14},{266} {200 + sx * 6},{262} Z"
        p.wash(stripe, "#3a2c20", 0.95)
        ex = 200 + sx * 17
        p.top(f'<ellipse cx="{ex}" cy="259" rx="4.5" ry="3" fill="#f2e6b8" stroke="{INK}" stroke-width=".8"/>'
              f'<path d="M{ex - 5},258 L{ex + 5},258" stroke="{INK}" stroke-width="2"/>')
    p.top(f'<ellipse cx="200" cy="270" rx="5" ry="3.5" fill="#2b1d14"/>')
    p.top(f'<path d="M186,280 C194,288 206,288 214,280" fill="none" stroke="{INK}" stroke-width="1.4"/>'
          f'<path d="M193,282 l1.5,6 l1.5,-6 M205,282 l1.5,6 l1.5,-6" fill="#ffffff" stroke="{INK}" stroke-width=".6"/>')
    # 'zzz', drifting upward
    p.top('<text x="246" y="236" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="14" fill="#2b1d14">z</text>'
          '<text x="256" y="222" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="18" fill="#2b1d14">z</text>'
          '<text x="270" y="204" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="22" fill="#2b1d14">z</text>')
    p.save("slothferatu.svg")



# --- shared werewolf bits ------------------------------------------------------
def fluff(cx, cy, r, n=22, amp=5, rng=None):
    """A scalloped, fluffy circle."""
    pts = []
    for k in range(n + 1):
        a = 2 * math.pi * k / n
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    d = f"M{pts[0][0]:.1f},{pts[0][1]:.1f}"
    for k in range(n):
        a = 2 * math.pi * (k + 0.5) / n
        rr = r + amp * (rng.uniform(0.7, 1.3) if rng else 1)
        d += f" Q{cx + rr * math.cos(a):.1f},{cy + rr * math.sin(a):.1f} {pts[k + 1][0]:.1f},{pts[k + 1][1]:.1f}"
    return d + " Z"


def bg_lines(p, d, op=0.3, w=1.2):
    """Background linework that sits in the wash layer, so figures cover it."""
    p.wash_raw(f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w}" opacity="{op}"/>')


def night_sky(p, h=300, op=0.4):
    p.wash(f"M0,0 L400,0 L400,{h} L0,{h} Z", "#3b3f5a", op)


# =============================================================================
# 14. The Werewoof — werewolf + pomeranian
# =============================================================================
def werewoof():
    p = Plate(15)
    rng = p.rng
    steel = "#9aa3ab"
    # stone wall, window, moon
    p.wash("M0,0 L400,0 L400,300 L0,300 Z", "#a39d90", 0.5)
    bricks = []
    for row, y in enumerate(range(24, 300, 26)):
        bricks.append(f"M0,{y} L400,{y}")
        for x in range(0 if row % 2 else 28, 400, 56):
            bricks.append(f"M{x},{y - 26} L{x},{y}")
    bg_lines(p, " ".join(bricks), 0.18)
    window = "M282,140 L282,62 C282,22 362,22 362,62 L362,140 Z"
    p.wash(window, "#2e3350", 0.9)
    p.wash(p.circle(322, 72, 22), "#f4ecd0", 0.97)
    p.ink(window)
    p.ink("M322,26 L322,140 M282,92 L362,92", "i", 'stroke-width="3"')
    # light beam from the window across the floor
    p.wash("M282,140 L362,140 L330,300 L170,300 Z", "#f4ecd0", 0.18)
    # the HUGE wolf shadow he believes he casts
    shadow = ("M30,300 C34,250 60,214 96,198 C92,170 98,140 116,122 L112,72 L140,104 L156,58 L168,104 "
              "C196,106 224,122 246,146 L270,160 C266,170 252,174 240,172 L236,180 C226,186 214,182 206,176 "
              "C198,214 196,256 204,300 Z")
    p.wash(shadow, "#2f2a36", 0.5)
    p.top('<ellipse cx="196" cy="132" rx="7" ry="3.5" fill="#d9473a" opacity=".85" transform="rotate(14 196 132)"/>')
    # floor
    p.wash("M0,300 L400,300 L400,400 L0,400 Z", "#7a6450", 0.6)
    bg_lines(p, "M0,300 L400,300 M0,334 L400,334 M0,372 L400,372 M80,300 L72,334 M240,334 L236,372 M150,372 L146,400 M330,300 L326,334", 0.3)
    p.wash("M170,300 L330,300 L320,400 L160,400 Z", "#f4ecd0", 0.15)

    # dropped armor: breastplate, giant sword, giant helmet
    bp = "M58,346 C58,312 140,312 140,346 L132,378 L66,378 Z"
    p.wash(bp, steel, 0.92)
    p.hatch(bp, angle=70, gap=5, bbox=(56, 310, 142, 380))
    p.ink(bp)
    p.ink("M99,318 L99,376 M70,330 C86,340 112,340 128,330", "i t")
    blade = "M20,388 L268,380 L270,390 L22,396 Z"
    p.wash(blade, "#c3cad0", 0.95)
    p.ink(blade, "i t")
    p.ink("M30,392 L262,385", "i t", 'opacity=".5"')
    guard = "M268,370 L278,370 L278,400 L268,400 Z"
    p.wash(guard, "ochre", 0.95)
    p.ink(guard, "i t")
    grip = "M278,380 L330,378 L330,390 L278,390 Z"
    p.wash(grip, "#5a3a24", 0.95)
    p.ink(grip, "i t")
    p.wash(p.circle(336, 384, 7), "ochre", 0.95)
    p.ink(p.circle(336, 384, 7), "i t")
    helm = "M186,358 C186,292 314,292 314,358 Z"
    p.wash(helm, steel, 0.92)
    p.hatch(helm, angle=60, gap=5, bbox=(184, 290, 316, 360))
    p.ink(helm)
    p.ink("M186,358 L314,358 M250,309 L250,358 M206,336 L232,336 L232,344 L206,344 Z M268,336 L294,336 L294,344 L268,344 Z", "i t")
    plume = "M300,330 C330,320 354,330 366,352 C344,344 326,346 312,350 Z"
    p.wash(plume, "#c8453a", 0.92)
    p.ink(plume, "i t")

    # the pomeranian, standing on the helmet like a conqueror
    orange, cream = "#e08a3a", "#f2c27a"
    tail = fluff(222, 262, 15, n=14, amp=5, rng=rng)
    p.wash(tail, cream, 0.95)
    p.ink(tail, "i t")
    for (x0, x1) in [(236, 238), (248, 250), (262, 262), (274, 272)]:
        leg = f"M{x0 - 4},290 L{x0 + 4},290 L{x1 + 4},307 L{x1 - 4},307 Z"
        p.wash(leg, orange, 0.95)
        p.ink(leg, "i t")
    body = fluff(254, 276, 26, n=20, amp=6, rng=rng)
    p.wash(body, orange, 0.95)
    p.wash(fluff(262, 282, 14, n=12, amp=4, rng=rng), cream, 0.9)
    p.ink(body)
    # spiked collar (the captain's arm-band)
    p.top(f'<path d="M256,250 C264,258 280,258 288,250" fill="none" stroke="#3a2b24" stroke-width="5"/>'
          + "".join(f'<path d="M{x},{y} l-2,-5 l4,0 Z" fill="#d0d6da" stroke="{INK}" stroke-width=".5" transform="rotate(180 {x} {y + 2})"/>' for (x, y) in [(262, 256), (272, 258), (282, 256)]))
    head = fluff(272, 234, 19, n=16, amp=5, rng=rng)
    p.wash(head, orange, 0.97)
    p.ink(head)
    for ex in (-1, 1):
        ear = f"M{272 + ex * 8},{220} L{272 + ex * 16},{200} L{272 + ex * 18},{222} Z"
        p.wash(ear, "#c46a24", 0.95)
        p.ink(ear, "i t")
    # furious little face
    p.top(f'<circle cx="266" cy="232" r="3" fill="{INK}"/><circle cx="280" cy="232" r="3" fill="{INK}"/>'
          f'<circle cx="267" cy="231" r="1" fill="#ffffff"/><circle cx="281" cy="231" r="1" fill="#ffffff"/>'
          f'<path d="M260,224 L270,228 M286,224 L276,228" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>'
          f'<ellipse cx="282" cy="242" rx="9" ry="6" fill="{cream}" stroke="{INK}" stroke-width=".8"/>'
          f'<circle cx="289" cy="240" r="2.4" fill="{INK}"/>'
          f'<path d="M276,246 L290,246 L288,250 L278,250 Z" fill="#7a2a24" stroke="{INK}" stroke-width=".8"/>'
          f'<path d="M278,246 l1.5,2.5 l1.5,-2.5 M284,246 l1.5,2.5 l1.5,-2.5" fill="#ffffff" stroke="{INK}" stroke-width=".4"/>')
    # YIP!
    p.ink("M298,236 l12,-6 M300,244 l14,0 M298,252 l12,6", "i t")
    p.top('<text x="318" y="226" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="26" fill="#2b1d14" transform="rotate(-10 318 226)">Yip!</text>')
    p.save("werewoof.svg")


# =============================================================================
# 15. Gary — wolf + middle-aged accountant (the werehuman)
# =============================================================================
def gary():
    p = Plate(16)
    rng = p.rng
    gray = "#8e8c88"
    night_sky(p, 300, 0.45)
    p.wash(p.circle(330, 62, 28), "#f4ecd0", 0.97)
    p.ink(p.circle(330, 62, 28), "i t")
    for _ in range(12):
        p.top(f'<circle cx="{rng.uniform(10, 390):.0f}" cy="{rng.uniform(10, 150):.0f}" r="1.1" fill="#fffbe8" opacity=".85"/>')
    # pines (wash only, so nothing draws over the figures)
    for (x, base, h, w) in [(20, 300, 170, 50), (70, 296, 130, 40), (120, 300, 190, 54), (262, 296, 150, 46), (320, 300, 200, 58), (380, 298, 140, 44)]:
        tree = " ".join(f"M{x - w * (1 - k * 0.22):.0f},{base - k * h * 0.26:.0f} L{x},{base - k * h * 0.26 - h * 0.36:.0f} L{x + w * (1 - k * 0.22):.0f},{base - k * h * 0.26:.0f} Z" for k in range(3))
        p.wash(tree, "#2f3a34", 0.7)
    ground = "M0,300 C120,290 280,290 400,300 L400,400 L0,400 Z"
    p.wash(ground, "moss", 0.65)
    bg_lines(p, " ".join(f"M{x},{rng.uniform(306, 396):.0f} l{rng.uniform(-3, 3):.0f},-8" for x in range(6, 400, 11)), 0.35)

    # stump with his mug of tea
    stump = "M40,322 L104,322 L100,372 L44,372 Z"
    p.wash(stump, "wood", 0.92)
    p.hatch(stump, angle=88, gap=5, bbox=(38, 320, 106, 374))
    p.ink(stump)
    p.wash("M40,322 C40,312 104,312 104,322 C104,332 40,332 40,322 Z", "#c9a46a", 0.95)
    p.ink("M40,322 C40,312 104,312 104,322 C104,332 40,332 40,322 Z M60,322 C60,318 84,318 84,322 C84,326 60,326 60,322 Z", "i t")
    mug = "M62,290 L84,290 L82,318 L64,318 Z"
    p.wash(mug, "#f6f1e6", 0.97)
    p.ink(mug + " M84,296 C94,296 94,310 83,310", "i t")
    p.top('<text x="73" y="306" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="6.5" fill="#8a3b2e">#1</text>'
          '<text x="73" y="314" text-anchor="middle" font-family="Georgia, serif" font-size="5.5" fill="#8a3b2e">ALPHA</text>')
    p.ink("M68,284 c-3,-6 3,-8 0,-14 M78,284 c-3,-6 3,-8 0,-14", "i t", 'opacity=".6"')

    # the terrified pack, hiding behind a bush
    for (x, y, flip) in [(314, 312, 1), (364, 318, 1)]:
        body = f"M{x - 30},{y} C{x - 30},{y - 20} {x + 30},{y - 22} {x + 34},{y - 2} C{x + 36},{y + 12} {x - 28},{y + 14} {x - 30},{y} Z"
        p.wash(body, gray, 0.92)
        p.hatch(body, angle=60, gap=5, bbox=(x - 32, y - 24, x + 38, y + 16))
        p.ink(body)
        hx, hy = x - 34, y - 6
        head = f"M{hx + 12},{hy - 12} C{hx + 2},{hy - 16} {hx - 8},{hy - 10} {hx - 12},{hy - 2} L{hx - 24},{hy + 4} C{hx - 22},{hy + 10} {hx - 10},{hy + 12} {hx},{hy + 10} C{hx + 12},{hy + 8} {hx + 16},{hy - 4} {hx + 12},{hy - 12} Z"
        p.wash(head, gray, 0.95)
        p.ink(head)
        p.ink(f"M{hx + 2},{hy - 12} L{hx + 18},{hy - 18} L{hx + 8},{hy - 8}", "i t")  # ears flat back
        p.top(f'<circle cx="{hx - 4}" cy="{hy - 4}" r="3.4" fill="#fffbe8" stroke="{INK}" stroke-width=".8"/><circle cx="{hx - 5}" cy="{hy - 4}" r="1.2" fill="{INK}"/>'
              f'<circle cx="{hx - 24}" cy="{hy + 4}" r="2" fill="{INK}"/>')
        p.drop(hx + 4, hy - 20, 0.5, "#9fc7d8")
    bush = "M276,350 C270,326 290,314 306,322 C312,306 338,306 344,322 C360,314 384,320 382,340 C396,346 396,364 384,370 L280,370 C266,366 266,354 276,350 Z"
    # the bush goes in the top layer so it hides the wolves' bodies, outlines included
    p.top(f'<g filter="url(#wash)"><path d="{bush}" fill="#4f6a3a"/></g>'
          f'<path d="{bush}" fill="none" stroke="{INK}" stroke-width="1.6" filter="url(#ink)"/>'
          f'<path d="M300,340 q8,-6 14,0 M336,334 q8,-6 14,0 M352,354 q8,-6 14,0" fill="none" stroke="{INK}" stroke-width="1" opacity=".5"/>')

    # tail poking out of his trousers
    tail = "M168,276 C146,282 132,300 136,322 C146,308 160,298 176,292 Z"
    p.wash(tail, gray, 0.95)
    p.hatch(tail, angle=40, gap=4, bbox=(130, 274, 180, 326))
    p.ink(tail)
    # legs, shoes
    for leg, shoe in (("M172,286 L168,368 L194,368 L198,290 Z", "M160,366 L196,366 L196,378 L156,378 Z"),
                      ("M202,290 L206,368 L232,368 L228,286 Z", "M204,366 L240,366 L244,378 L204,378 Z")):
        p.wash(leg, "#a8946a", 0.92)
        p.ink(leg)
        p.wash(shoe, "#5a3a24", 0.95)
        p.ink(shoe)
    # torso: shirt, tie, cardigan, comfortable belly
    shirt = "M180,170 L220,170 L226,292 L174,292 Z"
    p.wash(shirt, "#b9cfe0", 0.95)
    p.ink(shirt, "i t")
    p.wash("M196,176 L204,176 L208,240 L200,250 L192,240 Z", "#8a3b2e", 0.95)
    p.ink("M196,176 L204,176 L208,240 L200,250 L192,240 Z", "i t")
    for side in (-1, 1):
        card = f"M{200 + side * 12},168 L{200 + side * 46},178 C{200 + side * 56},220 {200 + side * 54},262 {200 + side * 36},296 L{200 + side * 22},296 C{200 + side * 26},250 {200 + side * 20},200 {200 + side * 12},168 Z"
        p.wash(card, "#cdbb94", 0.95)
        p.hatch(card, angle=90 + side * 20, gap=4)
        p.ink(card)
    p.ink("M174,290 L226,290", "i", 'stroke="#5a3a24" stroke-width="5"')
    p.top("".join(f'<circle cx="{221 - (y - 190) * 0.02:.0f}" cy="{y}" r="2.2" fill="#8a6a48" stroke="{INK}" stroke-width=".6"/>' for y in (196, 224, 252, 278)))
    # arms: hand on his lower back; clipboard held out
    p.ink("M156,182 C140,210 140,250 164,272", "i", 'stroke-width="16" stroke="#cdbb94"')
    p.ink("M156,182 C140,210 140,250 164,272", "i t")
    p.ink("M244,182 C262,210 262,226 244,236", "i", 'stroke-width="16" stroke="#cdbb94"')
    p.ink("M244,182 C262,210 262,226 244,236", "i t")
    clip = "M206,206 L252,200 L258,262 L212,268 Z"
    p.wash(clip, "#b08a5a", 0.95)
    p.ink(clip)
    p.wash("M212,212 L248,207 L253,258 L217,263 Z", "#f6f1e6", 0.97)
    p.ink("M224,202 L238,200 L239,208 L225,210 Z", "i t", 'fill="#9aa3ab"')
    p.top('<text x="232" y="222" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="7" fill="#2b1d14" transform="rotate(-6 232 222)">AGENDA</text>'
          + "".join(f'<path d="M{220},{232 + k * 8} l26,-3" stroke="{INK}" stroke-width=".8" transform="rotate(-1 232 232)"/>' for k in range(4))
          + '<path d="M218,229 l3,3 l4,-6 M218,237 l3,3 l4,-6" stroke="#4a7a3a" stroke-width="1.2" fill="none"/>')
    p.wash(p.circle(244, 238, 8), "#e3bf98", 0.97)
    p.ink(p.circle(244, 238, 8), "i t")

    # head: balding, glasses, mustache, leftover wolf ears
    for ex in (-1, 1):
        ear = f"M{200 + ex * 26},{118} L{200 + ex * 38},{88} L{200 + ex * 30},{128} Z"
        p.wash(ear, gray, 0.95)
        p.ink(ear, "i t")
    neck = "M188,150 L212,150 L214,172 L186,172 Z"
    p.wash(neck, "#e3bf98", 0.97)
    head = "M200,84 C226,84 234,104 232,126 C230,150 218,162 200,162 C182,162 170,150 168,126 C166,104 174,84 200,84 Z"
    p.wash(head, "#e3bf98", 0.97)
    p.wash("M168,120 C166,106 172,98 178,96 L180,118 Z M232,120 C234,106 228,98 222,96 L220,118 Z", "#a8a6a2", 0.95)
    p.ink(head)
    p.ink("M186,92 C194,88 206,88 214,92", "i t", 'opacity=".5"')
    p.top(f'<circle cx="188" cy="122" r="9" fill="#ffffff" fill-opacity=".35" stroke="{INK}" stroke-width="1.6"/>'
          f'<circle cx="212" cy="122" r="9" fill="#ffffff" fill-opacity=".35" stroke="{INK}" stroke-width="1.6"/>'
          f'<path d="M197,122 L203,122 M179,120 L170,116 M221,120 L230,116" stroke="{INK}" stroke-width="1.4"/>'
          f'<circle cx="189" cy="123" r="2.2" fill="{INK}"/><circle cx="213" cy="123" r="2.2" fill="{INK}"/>'
          f'<path d="M180,108 q8,-6 16,0 M204,108 q8,-6 16,0" fill="none" stroke="{INK}" stroke-width="1.6"/>'
          f'<path d="M188,142 C192,136 208,136 212,142 C206,140 194,140 188,142 Z" fill="#8a8680" stroke="{INK}" stroke-width=".8"/>'
          f'<ellipse cx="200" cy="149" rx="6" ry="4" fill="#6a2a24" stroke="{INK}" stroke-width=".8"/>')
    # speech bubble
    bubble = "M28,40 C28,22 150,22 150,40 L150,74 C150,90 108,90 96,90 L82,108 L84,90 C40,90 28,88 28,74 Z"
    p.wash(bubble, "#fffbe8", 0.97)
    p.ink(bubble, "i t")
    p.top('<text x="89" y="54" text-anchor="middle" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="15" fill="#2b1d14">Got a minute?</text>'
          '<text x="89" y="74" text-anchor="middle" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="11" fill="#2b1d14">It’s about the den.</text>')
    p.ink("M150,72 C164,82 168,96 172,104", "i t", 'stroke-dasharray="2 4"')
    p.save("gary.svg")


# =============================================================================
# 16. The Brie-canthrope — werewolf + cheese
# =============================================================================
def brie_canthrope():
    p = Plate(17)
    rng = p.rng
    fur, furd = "#7d6a58", "#5e4e40"
    cheese, rind, hole = "#f2d56a", "#d9a640", "#d4ad48"
    night_sky(p, 340, 0.45)
    for _ in range(14):
        p.top(f'<circle cx="{rng.uniform(10, 390):.0f}" cy="{rng.uniform(10, 200):.0f}" r="1.1" fill="#fffbe8" opacity=".85"/>')
    # the moon is (obviously) a cheese, with a wedge missing
    cx, cy, r = 300, 92, 62
    a0, a1 = math.radians(-20), math.radians(20)
    moon = (f"M{cx},{cy} L{cx + r * math.cos(a1):.1f},{cy + r * math.sin(a1):.1f} "
            f"A{r},{r} 0 1,1 {cx + r * math.cos(a0):.1f},{cy + r * math.sin(a0):.1f} Z")
    p.top(f'<circle cx="{cx}" cy="{cy}" r="{r + 26}" fill="url(#halo)"/>')
    p.wash(moon, cheese, 0.97)
    for (hx, hy, hr) in [(268, 70, 10), (292, 124, 8), (318, 60, 6), (262, 108, 5), (334, 128, 6), (284, 90, 4)]:
        p.wash(p.circle(hx, hy, hr), hole, 0.95)
        p.ink(p.circle(hx, hy, hr), "i t", 'opacity=".6"')
    p.ink(moon)

    # the hill, sloping down to the right, with wheels rolling away
    hill = "M0,300 C120,296 240,318 400,356 L400,400 L0,400 Z"
    p.wash(hill, "moss", 0.65)
    p.ink("M0,300 C120,296 240,318 400,356", "i t")
    bg_lines(p, " ".join(f"M{x},{rng.uniform(320, 396):.0f} l{rng.uniform(-3, 3):.0f},-7" for x in range(4, 400, 10)), 0.3)
    for (wx, wy, wr) in [(300, 316, 16), (368, 336, 12)]:
        p.wash(p.circle(wx, wy, wr), rind, 0.97)
        p.wash(p.circle(wx, wy, wr * 0.72), cheese, 0.97)
        p.ink(p.circle(wx, wy, wr))
        p.ink(p.circle(wx, wy, wr * 0.72), "i t")
        p.ink(f"M{wx - wr - 6},{wy - 6} l-14,-3 M{wx - wr - 4},{wy + 2} l-18,-2 M{wx - wr - 6},{wy + 10} l-12,-1", "i t")
    # a little festival banner
    p.ink("M352,250 L352,300 M392,250 L392,304", "i t")
    flagd = "M352,252 L392,252 L392,272 L352,272 Z"
    p.wash(flagd, "#f6f1e6", 0.95)
    p.ink(flagd, "i t")
    p.top('<text x="372" y="260" text-anchor="middle" font-family="Georgia, serif" font-size="5.6" fill="#2b1d14">CHEESE</text>'
          '<text x="372" y="268" text-anchor="middle" font-family="Georgia, serif" font-size="5.6" fill="#2b1d14">ROLL</text>')

    # the werewolf, howling at the cheese moon
    tail = "M108,250 C78,248 58,264 50,288 C70,276 88,272 110,272 Z"
    p.wash(tail, fur, 0.95)
    p.hatch(tail, angle=30, gap=4, bbox=(48, 244, 112, 292))
    p.ink(tail)
    for pts, foot in (([(124, 262), (106, 288), (116, 312)], (116, 312)), ([(160, 262), (176, 286), (170, 314)], (170, 314))):
        d, _ = p.tube(pts, 26, 16)
        p.wash(d, fur, 0.95)
        p.hatch(d, angle=70, gap=5)
        p.ink(d)
        fx, fy = foot
        fd = f"M{fx - 10},{fy - 4} L{fx + 16},{fy - 4} L{fx + 20},{fy + 6} L{fx - 12},{fy + 6} Z"
        p.wash(fd, furd, 0.95)
        p.ink(fd)
        p.ink(f"M{fx + 12},{fy + 6} l3,4 M{fx + 6},{fy + 6} l2,4 M{fx},{fy + 6} l1,4", "i t")
    torso = "M112,150 C96,180 100,236 116,272 L168,272 C182,236 186,184 168,148 Z"
    p.wash(torso, fur, 0.95)
    p.hatch(torso, angle=-60, gap=6, bbox=(96, 146, 186, 274))
    p.ink(torso)
    # cheesemonger's striped apron
    apron = "M116,188 L166,188 L172,280 L110,280 Z"
    p.wash(apron, "#f6f1e6", 0.97)
    p.clip_n += 1
    cid = f"c{p.clip_n}"
    p.hatch_.append(f'<clipPath id="{cid}"><path d="{apron}"/></clipPath>'
                    f'<path clip-path="url(#{cid})" d="{" ".join(f"M{x},180 L{x + 4},290" for x in range(112, 176, 10))}" stroke="#5a7aa0" stroke-width="3"/>')
    p.ink(apron)
    p.ink("M116,190 L128,160 M166,190 L156,160", "i t")
    p.top('<path d="M128,226 L154,226 L150,246 L132,246 Z" fill="#f6f1e6" stroke="#2b1d14" stroke-width=".8"/>'
          '<text x="141" y="239" text-anchor="middle" font-family="Georgia, serif" font-size="6" fill="#2b1d14">F.C.</text>')
    # one arm hugs a wedge of cheese, the other reaches for the moon
    d, _ = p.tube([(116, 168), (98, 200), (126, 214)], 18, 14)
    p.wash(d, fur, 0.95)
    p.ink(d)
    wedge = "M120,200 L156,206 L150,224 Z"
    p.wash(wedge, cheese, 0.97)
    p.wash(p.circle(140, 210, 2.5) + " " + p.circle(148, 216, 2), hole, 0.95)
    p.ink(wedge, "i t")
    d, c = p.tube([(166, 162), (196, 140), (226, 116)], 18, 13)
    p.wash(d, fur, 0.95)
    p.hatch(d, angle=50, gap=5)
    p.ink(d)
    p.ink("M226,108 l12,-8 M230,114 l14,-4 M230,122 l12,2", "i", 'stroke-width="2.4"')
    # head thrown back, howling up at the moon
    head = ("M118,150 C106,128 112,104 132,94 L128,66 L146,88 C156,84 168,84 176,86 "
            "L214,62 L220,72 L188,98 L222,86 L218,98 C200,112 184,124 170,136 C156,150 136,158 118,150 Z")
    p.wash(head, fur, 0.97)
    p.hatch(head, angle=40, gap=5, bbox=(104, 60, 224, 160))
    p.ink(head)
    p.wash("M178,92 L212,68 L190,98 L216,90 L186,104 Z", "#5a1f24", 0.95)
    p.ink("M178,92 L212,68 M190,98 L216,90", "i t")
    p.top(f'<path d="M196,84 l2,5 l2,-6 M206,78 l2,5 l2,-6 M200,96 l2,-5 l2,5" fill="#ffffff" stroke="{INK}" stroke-width=".5"/>'
          f'<circle cx="214" cy="66" r="3.2" fill="{INK}"/>'
          f'<ellipse cx="156" cy="100" rx="5" ry="3.4" fill="#f2d56a" stroke="{INK}" stroke-width="1" transform="rotate(-30 156 100)"/>'
          f'<circle cx="157" cy="99" r="1.6" fill="{INK}"/>')
    p.ink("M136,96 L140,72 L144,90", "i t")
    # the howl
    p.ink("M224,58 q8,-8 16,-4 M230,50 q12,-12 24,-6 M236,42 q14,-14 28,-8", "i t")
    p.top('<text x="120" y="48" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="22" fill="#fffbe8" transform="rotate(-8 120 48)">Awooo-gouda!</text>')
    # drool
    p.ink("M188,108 C190,116 186,122 189,128", "i t", 'stroke="#9fc7d8" stroke-width="2"')
    p.save("brie-canthrope.svg")



# --- shared zombie bits ---------------------------------------------------------
ZSKIN = "#9bb08a"


def zombie_head(p, cx, cy, mouth="moan", hair=True):
    """Lumpy green head: one goggly eye, one droopy, stitches, open mouth."""
    head = (f"M{cx - 24},{cy} C{cx - 27},{cy - 30} {cx + 27},{cy - 34} {cx + 24},{cy - 2} "
            f"C{cx + 25},{cy + 22} {cx + 12},{cy + 33} {cx},{cy + 33} C{cx - 14},{cy + 33} {cx - 25},{cy + 20} {cx - 24},{cy} Z")
    p.wash(head, ZSKIN, 0.97)
    p.wash(f"M{cx + 6},{cy - 22} C{cx + 14},{cy - 24} {cx + 20},{cy - 18} {cx + 18},{cy - 12} C{cx + 12},{cy - 12} {cx + 6},{cy - 16} {cx + 6},{cy - 22} Z", "#7d9468", 0.9)
    p.ink(head)
    # a bite out of one ear
    p.wash(f"M{cx + 23},{cy - 2} C{cx + 32},{cy - 6} {cx + 34},{cy + 10} {cx + 24},{cy + 12} Z", ZSKIN, 0.97)
    p.ink(f"M{cx + 23},{cy - 2} C{cx + 32},{cy - 6} {cx + 30},{cy + 2} {cx + 28},{cy + 2} C{cx + 30},{cy + 6} {cx + 30},{cy + 10} {cx + 24},{cy + 12}", "i t")
    if hair:
        p.ink(f"M{cx - 10},{cy - 26} c-2,-8 4,-12 2,-18 M{cx - 2},{cy - 28} c2,-6 -2,-10 2,-14 M{cx + 8},{cy - 28} c4,-4 2,-10 6,-12", "i t")
    p.ink(f"M{cx - 16},{cy - 16} L{cx + 2},{cy - 20} M{cx - 12},{cy - 21} l2,6 M{cx - 6},{cy - 22} l2,6 M{cx},{cy - 23} l2,6", "i t")
    # eyes: dark sockets, one goggly, one droopy
    p.top(f'<ellipse cx="{cx - 10}" cy="{cy - 2}" rx="8" ry="7" fill="#5e6e52" opacity=".7"/>'
          f'<ellipse cx="{cx + 10}" cy="{cy - 1}" rx="7" ry="6" fill="#5e6e52" opacity=".7"/>'
          f'<circle cx="{cx - 10}" cy="{cy - 3}" r="6" fill="#f2efd8" stroke="{INK}" stroke-width="1"/>'
          f'<circle cx="{cx - 9}" cy="{cy - 2}" r="1.8" fill="{INK}"/>'
          f'<circle cx="{cx + 10}" cy="{cy}" r="4.6" fill="#f2efd8" stroke="{INK}" stroke-width="1"/>'
          f'<path d="M{cx + 5},{cy - 1} L{cx + 15},{cy + 1}" stroke="{INK}" stroke-width="1.6"/>'
          f'<circle cx="{cx + 11}" cy="{cy + 2}" r="1.5" fill="{INK}"/>')
    if mouth == "moan":
        p.top(f'<path d="M{cx - 9},{cy + 14} C{cx - 8},{cy + 30} {cx + 8},{cy + 30} {cx + 9},{cy + 14} C{cx + 4},{cy + 11} {cx - 4},{cy + 11} {cx - 9},{cy + 14} Z" fill="#3a2a2a" stroke="{INK}" stroke-width="1.2"/>'
              f'<path d="M{cx - 6},{cy + 14} l2,4 l2,-4 M{cx + 2},{cy + 13} l2,5 l2,-5" fill="#e8e2c8" stroke="{INK}" stroke-width=".5"/>')
    elif mouth == "sneer":
        p.top(f'<path d="M{cx - 10},{cy + 18} C{cx - 4},{cy + 15} {cx + 4},{cy + 15} {cx + 10},{cy + 13}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
              f'<path d="M{cx + 6},{cy + 14} l1,3 l2,-3.6" fill="#e8e2c8" stroke="{INK}" stroke-width=".5"/>')
    else:  # grin
        p.top(f'<path d="M{cx - 12},{cy + 14} C{cx - 6},{cy + 26} {cx + 6},{cy + 26} {cx + 12},{cy + 14} Z" fill="#3a2a2a" stroke="{INK}" stroke-width="1.2"/>'
              f'<path d="M{cx - 10},{cy + 15} L{cx + 10},{cy + 15} L{cx + 8},{cy + 19} L{cx - 8},{cy + 19} Z" fill="#e8e2c8" stroke="{INK}" stroke-width=".5"/>')


def wheat_head(x, y, h=14):
    """Path for a wheat ear on a stalk ending at (x, y)."""
    d = f"M{x},{y + 30} L{x},{y}"
    for k in range(4):
        yy = y - k * h / 4
        d += f" M{x},{yy} q-5,-2 -4,-6 M{x},{yy} q5,-2 4,-6"
    return d


# =============================================================================
# 17. The Grain Dead — zombie + vegan
# =============================================================================
def the_grain_dead():
    p = Plate(18)
    rng = p.rng
    robe, apron = "#7a5a40", "#f3efe4"
    # dusk sky and a windmill
    p.wash("M0,0 L400,0 L400,260 L0,260 Z", "#e9b46a", 0.38)
    p.top('<circle cx="80" cy="200" r="80" fill="url(#firehalo)" opacity=".6"/>')
    p.wash(p.circle(80, 200, 24), "#f3d36a", 0.9)
    p.wash("M330,256 L342,150 L364,150 L376,256 Z", "wood", 0.75)
    p.wash("M338,150 L353,130 L368,150 Z", "#5a3a24", 0.85)
    bg_lines(p, "M330,256 L342,150 L364,150 L376,256 M353,140 L300,104 M353,140 L392,92 M353,140 L404,184 M353,140 L314,196", 0.6, 1.6)
    for (a, b) in [((353, 140), (300, 104)), ((353, 140), (392, 92)), ((353, 140), (404, 184)), ((353, 140), (314, 196))]:
        mx, my = (a[0] + 2 * b[0]) / 3, (a[1] + 2 * b[1]) / 3
        p.wash(f"M{mx - 6:.0f},{my - 6:.0f} L{b[0] - 4},{b[1] - 4} L{b[0] + 4},{b[1] + 4} L{mx + 6:.0f},{my + 6:.0f} Z", "#efe0c0", 0.8)
    # crows
    p.ink("M150,60 q7,-7 14,0 q7,-7 14,0 M200,40 q5,-5 10,0 q5,-5 10,0", "i t")
    # wheat field (background stalks in the wash layer)
    p.wash("M0,252 C140,244 260,246 400,256 L400,400 L0,400 Z", "#d9b25a", 0.62)
    bg_lines(p, " ".join(wheat_head(x + rng.uniform(-3, 3), 256 + rng.uniform(-4, 30), 12) for x in range(6, 400, 13)), 0.35)

    # robe
    body = "M164,150 L236,150 C250,200 256,270 262,350 L138,350 C144,270 150,200 164,150 Z"
    p.wash(body, robe, 0.92)
    p.hatch(body, angle=75, gap=6, bbox=(138, 148, 262, 352))
    p.ink(body)
    p.ink("M138,350 l8,-12 l8,12 l8,-10 l10,10 l8,-12 l10,12 l8,-8 l10,8 l8,-12 l10,12 l8,-10 l8,10 l8,-12 l8,12", "i t")  # tattered hem
    ap = "M172,190 L228,190 L240,330 L160,330 Z"
    p.wash(ap, apron, 0.95)
    p.ink(ap)
    p.wash("M176,232 C190,226 204,240 218,232 C214,248 190,252 176,232 Z M184,286 C198,282 214,296 226,288 C220,304 196,304 184,286 Z", "#e0c89a", 0.8)
    p.ink("M172,192 L162,154 M228,192 L238,154", "i t")
    p.ink("M160,240 L240,240", "i", 'stroke="#5a3a24" stroke-width="4"')
    # a bread basket on the belt
    bask = "M228,244 L268,244 L262,270 L234,270 Z"
    p.wash(bask, "#b08a50", 0.95)
    p.hatch(bask, angle=45, gap=4, bbox=(226, 242, 270, 272))
    p.ink(bask)
    for (x, y) in [(238, 240), (252, 238)]:
        p.wash(f"M{x - 8},{y + 4} C{x - 8},{y - 6} {x + 8},{y - 6} {x + 8},{y + 4} Z", "#c88a40", 0.95)
        p.ink(f"M{x - 8},{y + 4} C{x - 8},{y - 6} {x + 8},{y - 6} {x + 8},{y + 4} M{x - 3},{y - 2} l2,4 M{x + 2},{y - 2} l2,4", "i t")
    # arms: one reaching out, one holding a baguette aloft like a trophy
    for pts in ([(170, 168), (132, 190), (96, 186)], [(230, 166), (266, 140), (282, 98)]):
        d, _ = p.tube(pts, 22, 16)
        p.wash(d, robe, 0.92)
        p.ink(d)
    p.wash(p.circle(90, 186, 9), ZSKIN, 0.97)
    p.ink(p.circle(90, 186, 9), "i t")
    p.ink("M82,180 l-8,-4 M81,186 l-9,0 M82,192 l-8,4", "i", 'stroke-width="3" stroke="#7d9468"')
    p.ink("M82,180 l-8,-4 M81,186 l-9,0 M82,192 l-8,4", "i t")
    bag = "M262,108 L320,22 C326,16 334,22 330,28 L276,116 C270,122 258,116 262,108 Z"
    p.wash(bag, "#c88a40", 0.97)
    p.ink(bag)
    p.ink("M280,84 l10,4 M292,66 l10,4 M304,48 l10,4", "i t")
    p.wash(p.circle(282, 102, 9), ZSKIN, 0.97)
    p.ink(p.circle(282, 102, 9), "i t")
    # head
    p.wash("M188,140 L212,140 L212,156 L188,156 Z", ZSKIN, 0.97)
    zombie_head(p, 200, 112, "moan")
    # a monk's tonsure of wheat
    p.ink(" ".join(wheat_head(x, 82, 8) for x in (188, 200, 212)), "i t", 'stroke="#a07a2a"')
    # flour puffs
    for (x, y, r) in [(150, 212, 7), (246, 300, 8), (176, 340, 9)]:
        p.top(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffffff" opacity=".55"/>')
    # foreground wheat in front of the hem
    for x in range(-4, 404, 9):
        y = 360 + rng.uniform(0, 26)
        p.top(f'<path d="{wheat_head(x + rng.uniform(-3, 3), y, 12)}" fill="none" stroke="#8a6a2a" stroke-width="1.3"/>')
    p.top('<text x="22" y="74" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="30" fill="#2b1d14" transform="rotate(-6 22 74)">GRAAAINS…</text>')
    p.save("the-grain-dead.svg")


# =============================================================================
# 18. The Brain Snob — zombie + food critic
# =============================================================================
def the_brain_snob():
    p = Plate(19)
    rng = p.rng
    tux = "#26222a"
    # burgundy dining room
    p.wash("M0,0 L400,0 L400,300 L0,300 Z", "#6a2e38", 0.5)
    bg_lines(p, "M0,210 L400,210 M0,216 L400,216 " + " ".join(f"M{x},216 L{x},300" for x in range(0, 400, 50)), 0.35)
    # framed portrait of himself, alive, on the wall
    frame = "M290,40 L366,40 L366,138 L290,138 Z"
    p.wash(frame, "ochre", 0.9)
    p.wash("M298,48 L358,48 L358,130 L298,130 Z", "#4a3a3a", 0.9)
    p.wash("M314,130 C314,98 342,98 342,130 Z", "#d9b48a", 0.95)
    p.wash(p.circle(328, 84, 12), "#e3bf98", 0.97)
    p.ink(frame + " M298,48 L358,48 L358,130 L298,130 Z", "i t")
    p.ink("M322,82 a3,3 0 1,0 0.1,0 M320,92 q8,4 16,0", "i t")
    # candles
    for x in (40, 100):
        p.wash(f"M{x - 4},230 L{x + 4},230 L{x + 4},296 L{x - 4},296 Z", "#f3efe4", 0.95)
        p.ink(f"M{x - 4},230 L{x + 4},230 L{x + 4},296 L{x - 4},296 Z", "i t")
        p.top(f'<circle cx="{x}" cy="220" r="14" fill="url(#firehalo)"/><path d="M{x},212 C{x + 5},220 {x + 3},228 {x},228 C{x - 3},228 {x - 5},220 {x},212 Z" fill="#f3b03a"/>')

    # tuxedo torso, behind the table
    tor = "M140,166 L260,166 C272,210 274,260 270,302 L130,302 C126,260 128,210 140,166 Z"
    p.wash(tor, tux, 0.95)
    p.ink(tor)
    shirt = "M184,166 L216,166 L210,302 L190,302 Z"
    p.wash(shirt, "#f3efe4", 0.97)
    p.ink(shirt, "i t")
    p.ink("M184,166 L176,236 L190,302 M216,166 L224,236 L210,302", "i t")
    # napkin tucked in the collar
    nap = "M180,170 L220,170 L200,214 Z"
    p.wash(nap, "#ffffff", 0.97)
    p.ink(nap, "i t")
    p.top(f'<path d="M188,166 L200,172 L212,166 L212,178 L200,172 L188,178 Z" fill="#8a1f2a" stroke="{INK}" stroke-width="1"/>')
    p.top("".join(f'<circle cx="200" cy="{y}" r="2" fill="{INK}"/>' for y in (232, 254, 276)))
    # arms: one holding the fork up, one holding the scorecard
    for pts in ([(146, 180), (112, 214), (104, 174)], [(254, 180), (290, 220), (300, 186)]):
        d, _ = p.tube(pts, 26, 18)
        p.wash(d, tux, 0.95)
        p.ink(d)
    p.wash("M96,178 L112,178 L114,168 L94,168 Z", "#f3efe4", 0.97)
    p.ink("M96,178 L112,178 L114,168 L94,168 Z", "i t")
    p.wash(p.circle(104, 160, 9), ZSKIN, 0.97)
    p.ink(p.circle(104, 160, 9), "i t")
    p.ink("M104,150 L100,92 M94,96 L94,80 M100,94 L100,78 M106,94 L106,80 M94,96 C94,102 106,102 106,94", "i", 'stroke="#c3cad0" stroke-width="2.4"')
    p.ink("M104,150 L100,92 M94,96 L94,80 M100,94 L100,78 M106,94 L106,80", "i t")
    card = "M286,112 L336,104 L344,170 L294,178 Z"
    p.wash(card, "#fffbe8", 0.97)
    p.ink(card)
    p.wash(p.circle(300, 182, 9), ZSKIN, 0.97)
    p.ink(p.circle(300, 182, 9), "i t")
    p.top('<g transform="rotate(-8 314 140)"><text x="315" y="132" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="#8a1f2a">1/10</text>'
          '<text x="315" y="150" text-anchor="middle" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="9.5" fill="#2b1d14">too simple</text>'
          '<path d="M296,156 L334,156" stroke="#8a1f2a" stroke-width="1.2"/></g>')
    # head with monocle
    p.wash("M188,140 L212,140 L212,170 L188,170 Z", ZSKIN, 0.97)
    zombie_head(p, 200, 112, "sneer", hair=False)
    p.ink("M178,88 C186,80 204,80 214,84", "i", 'stroke="#2b2b2b" stroke-width="5"')  # slicked hair
    p.top(f'<circle cx="190" cy="109" r="9" fill="#ffffff" fill-opacity=".25" stroke="#d4a23a" stroke-width="2"/>'
          f'<path d="M181,112 C170,130 172,150 180,166" fill="none" stroke="#d4a23a" stroke-width="1"/>'
          f'<path d="M180,98 L196,96" stroke="{INK}" stroke-width="2"/>')

    # the table
    table = "M0,300 L400,300 L400,400 L0,400 Z"
    p.wash(table, "#f3efe4", 0.97)
    p.ink("M0,300 L400,300", "i")
    bg_lines(p, "M60,300 C64,340 56,370 62,400 M180,300 C186,340 178,370 184,400 M300,300 C306,340 298,370 304,400", 0.25)
    # plate, the rejected brain, the cloche
    p.wash("M130,326 C130,310 270,310 270,326 C270,342 130,342 130,326 Z", "#ffffff", 0.97)
    p.ink("M130,326 C130,310 270,310 270,326 C270,342 130,342 130,326 Z M150,326 C150,316 250,316 250,326 C250,336 150,336 150,326 Z", "i t")
    brain = "M174,322 C170,306 186,298 196,304 C202,296 220,298 224,308 C234,310 232,326 222,328 L180,330 C172,330 170,326 174,322 Z"
    p.wash(brain, "#e0a0a0", 0.97)
    p.ink(brain, "i t")
    p.ink("M186,312 c4,-4 8,2 12,-2 M196,322 c4,-6 10,0 14,-4 M206,308 c2,4 8,4 10,0", "i t")
    p.top('<g transform="rotate(-24 296 294)"><path d="M262,300 C262,266 330,266 330,300 Z" fill="#c3cad0" stroke="#2b1d14" stroke-width="1.6"/>'
          '<circle cx="296" cy="270" r="4" fill="#c3cad0" stroke="#2b1d14" stroke-width="1.2"/>'
          '<path d="M256,300 L336,300" stroke="#2b1d14" stroke-width="2"/><path d="M274,286 C276,278 284,274 292,272" stroke="#ffffff" stroke-width="2" fill="none" opacity=".8"/></g>')
    # a glass of wine
    p.top('<path d="M38,322 C38,344 66,344 66,322 Z" fill="#8a1f2a" opacity=".85"/>'
          '<path d="M34,306 C32,350 70,350 68,306 Z M51,346 L51,372 M38,374 L64,374" fill="none" stroke="#2b1d14" stroke-width="1.4"/>')
    p.top('<text x="200" y="384" text-anchor="middle" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="18" fill="#2b1d14">“A barbarian? Send it back.”</text>')
    p.save("the-brain-snob.svg")


# =============================================================================
# 19. The Brainstormer — zombie + consultant
# =============================================================================
def the_brainstormer():
    p = Plate(20)
    rng = p.rng
    notes = ["#f6e06a", "#f4a6b8", "#9fd6c8", "#f6c06a"]
    # office wall and carpet
    p.wash("M0,0 L400,0 L400,300 L0,300 Z", "#d8d2c0", 0.55)
    p.wash("M0,300 L400,300 L400,400 L0,400 Z", "#8a8f94", 0.55)
    bg_lines(p, "M0,300 L400,300", 0.6)
    # whiteboard (all wash / top so the zombie never gets drawn over)
    p.wash("M16,36 L244,36 L244,236 L16,236 Z", "#9aa3ab", 0.95)
    p.wash("M24,44 L236,44 L236,228 L24,228 Z", "#ffffff", 0.97)
    p.wash("M16,236 L244,236 L244,244 L16,244 Z", "#9aa3ab", 0.95)
    bg_lines(p, "M16,36 L244,36 L244,244 L16,244 Z M24,44 L236,44 L236,228 L24,228 Z", 0.8, 1.4)
    p.top('<text x="130" y="82" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="30" fill="#c8453a">BRAINS</text>'
          '<text x="190" y="78" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="20" fill="#3a6aa0" transform="rotate(-10 190 78)">torm!</text>'
          '<path d="M70,90 C110,98 160,98 200,88" stroke="#3a6aa0" stroke-width="2" fill="none"/>'
          '<path d="M60,120 L96,164 M60,164 L96,120" stroke="#2b1d14" stroke-width="1.2" opacity=".0"/>'
          '<path d="M128,104 C140,120 150,130 168,140" stroke="#2b1d14" stroke-width="1.4" fill="none" marker-end=""/>'
          '<path d="M162,134 L168,140 L160,142" stroke="#2b1d14" stroke-width="1.4" fill="none"/>')
    labels = [("SYNERGY", 46, 108, -6), ("PIVOT?", 168, 144, 5), ("EAT", 40, 170, 4), ("BRAINS", 102, 182, -3), ("Q3", 186, 190, -8), ("LEVERAGE", 92, 130, 3)]
    for i, (txt, x, y, r) in enumerate(labels):
        c = notes[i % len(notes)]
        p.top(f'<g transform="rotate({r} {x + 22} {y + 16})"><rect x="{x}" y="{y}" width="46" height="34" fill="{c}" stroke="#2b1d14" stroke-width=".7"/>'
              f'<text x="{x + 23}" y="{y + 21}" text-anchor="middle" font-family="Georgia, serif" font-size="{9 if len(txt) > 6 else 10}" fill="#2b1d14">{txt}</text></g>')
    p.top('<path d="M56,126 L80,178 M86,206 L140,214" stroke="#2b1d14" stroke-width="1" stroke-dasharray="3 3" fill="none"/>')
    # wilted office plant
    pot = "M356,340 L386,340 L382,376 L360,376 Z"
    p.wash(pot, "#b86a3a", 0.95)
    p.ink(pot)
    p.ink("M371,340 C370,320 366,310 356,306 M371,340 C374,320 380,314 392,316 M371,340 C371,326 372,316 368,300", "i t", 'stroke="#6a7a3a" stroke-width="2"')

    # the zombie consultant
    for leg, shoe in (("M272,286 L266,370 L290,370 L294,290 Z", "M258,368 L292,368 L292,380 L254,380 Z"),
                      ("M304,290 L308,370 L332,370 L326,286 Z", "M306,368 L340,368 L344,380 L306,380 Z")):
        p.wash(leg, "#4a4e5a", 0.95)
        p.ink(leg)
        p.wash(shoe, "#3a2a20", 0.97)
        p.ink(shoe)
    shirt = "M260,166 L340,166 C350,210 348,260 342,294 L258,294 C252,260 250,210 260,166 Z"
    p.wash(shirt, "#a8c4dc", 0.95)
    p.hatch(shirt, angle=90, gap=7, bbox=(250, 164, 350, 296))
    p.ink(shirt)
    p.ink("M258,288 L342,288", "i", 'stroke="#2b2b2b" stroke-width="5"')
    p.wash("M296,170 L304,170 L308,250 L300,262 L292,250 Z", "#c8453a", 0.95)
    p.ink("M296,170 L304,170 L308,250 L300,262 L292,250 Z", "i t")
    p.ink("M280,168 L300,184 L320,168", "i t")
    # lanyard + badge
    p.ink("M276,170 L292,236 M324,170 L308,236", "i t", 'stroke="#3a6aa0" stroke-width="2"')
    badge = "M286,236 L314,236 L314,262 L286,262 Z"
    p.wash(badge, "#ffffff", 0.97)
    p.ink(badge, "i t")
    p.top('<rect x="286" y="236" width="28" height="8" fill="#c8453a"/>'
          '<text x="300" y="242.5" text-anchor="middle" font-family="Georgia, serif" font-size="5" fill="#ffffff">HELLO</text>'
          '<text x="300" y="255" text-anchor="middle" font-family="Georgia, serif" font-size="7.5" fill="#2b1d14">BRENT</text>')
    # arms: one pointing the marker at the board, one on his hip
    d, _ = p.tube([(264, 180), (238, 160), (256, 120)], 22, 16)
    p.wash(d, "#a8c4dc", 0.95)
    p.ink(d)
    p.wash(p.circle(258, 112, 9), ZSKIN, 0.97)
    p.ink(p.circle(258, 112, 9), "i t")
    p.top('<g transform="rotate(-30 252 98)"><rect x="248" y="78" width="8" height="26" rx="2" fill="#3a6aa0" stroke="#2b1d14" stroke-width="1"/><path d="M249,78 L252,72 L255,78 Z" fill="#2b1d14"/></g>')
    d, _ = p.tube([(336, 180), (362, 222), (338, 262)], 22, 16)
    p.wash(d, "#a8c4dc", 0.95)
    p.ink(d)
    p.wash(p.circle(336, 264, 9), ZSKIN, 0.97)
    p.ink(p.circle(336, 264, 9), "i t")
    # head
    p.wash("M288,140 L312,140 L312,170 L288,170 Z", ZSKIN, 0.97)
    zombie_head(p, 300, 112, "grin")
    # sticky notes stuck to him
    for (txt, x, y, r, c) in [("IDEA!", 280, 70, -12, notes[0]), ("ACTION ITEM", 318, 196, 10, notes[1]), ("CIRCLE BACK", 260, 302, -6, notes[2])]:
        p.top(f'<g transform="rotate({r} {x + 16} {y + 12})"><rect x="{x}" y="{y}" width="32" height="24" fill="{c}" stroke="#2b1d14" stroke-width=".7"/>'
              f'<text x="{x + 16}" y="{y + 15}" text-anchor="middle" font-family="Georgia, serif" font-size="{6.5 if len(txt) < 7 else 4.6}" fill="#2b1d14">{txt}</text></g>')
    # notes fluttering on the floor
    for _ in range(6):
        x, y, r = rng.uniform(20, 240), rng.uniform(318, 384), rng.uniform(-40, 40)
        p.top(f'<rect x="{x:.0f}" y="{y:.0f}" width="16" height="12" fill="{rng.choice(notes)}" stroke="#2b1d14" stroke-width=".6" transform="rotate({r:.0f} {x + 8:.0f} {y + 6:.0f})"/>')
    p.save("the-brainstormer.svg")



# =============================================================================
# 20. The Timeshare Ship — ghost ship + timeshare salesman
# =============================================================================
def the_timeshare_ship():
    p = Plate(21)
    rng = p.rng
    ghost, ghost_d, sail = "#9fd0c6", "#6fa8a0", "#e2f2ec"
    night_sky(p, 300, 0.55)
    p.wash(p.circle(54, 54, 20), "#f4ecd0", 0.9)
    for _ in range(14):
        p.top(f'<circle cx="{rng.uniform(80, 390):.0f}" cy="{rng.uniform(10, 120):.0f}" r="1.1" fill="#fffbe8" opacity=".8"/>')
    # sea
    sea = "M0,292 L400,292 L400,400 L0,400 Z"
    p.wash(sea, "#2f4f5e", 0.75)
    bg_lines(p, " ".join(f"M{x},{y} q8,-5 16,0 q8,5 16,0" for (x, y) in [(20, 330), (230, 316), (300, 352), (120, 378), (340, 386), (190, 360)]), 0.45)
    p.top('<ellipse cx="220" cy="220" rx="190" ry="130" fill="url(#ghosthalo)" opacity=".9"/>')

    # the ghost ship (translucent, so overlapping lines are fine: it's a ghost)
    hull = "M96,250 L372,244 C366,270 352,292 330,304 L136,306 C118,292 104,272 96,250 Z"
    p.wash(hull, ghost_d, 0.6)
    p.hatch(hull, angle=0, gap=7, bbox=(96, 242, 374, 308))
    p.ink(hull, "i", 'opacity=".8"')
    p.ink("M96,250 L84,232 L110,250 M372,244 L390,226 L382,250", "i t", 'opacity=".8"')
    for x in range(150, 340, 34):
        p.top(f'<circle cx="{x}" cy="276" r="5" fill="#f6d77a" opacity=".9" stroke="{INK}" stroke-width=".8"/>')
    for mx, top in [(176, 70), (290, 50)]:
        p.ink(f"M{mx},248 L{mx},{top}", "i", 'stroke-width="3" opacity=".85"')
        p.ink(f"M{mx - 46},{top + 22} L{mx + 46},{top + 22} M{mx - 40},{top + 104} L{mx + 40},{top + 104}", "i t", 'opacity=".8"')
        tat = " ".join(f"L{mx + 40 - k * 10},{top + 160 + (6 if k % 2 else -4)}" for k in range(9))
        sl = f"M{mx - 44},{top + 24} L{mx + 44},{top + 24} L{mx + 40},{top + 160} {tat} Z"
        p.wash(sl, sail, 0.5)
        p.ink(sl, "i t", 'opacity=".7"')
        p.wash(p.circle(mx - 12, top + 70, 8) + " " + p.circle(mx + 18, top + 120, 6), "#2f4f5e", 0.55)  # holes in the sails
    # pirate flag with a sales twist
    p.top(f'<path d="M290,50 L290,26 L336,26 L336,50 Z" fill="#1f1a22" stroke="{INK}" stroke-width="1"/>'
          '<text x="313" y="36" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#ffffff">0%</text>'
          '<text x="313" y="46" text-anchor="middle" font-family="Georgia, serif" font-size="6.5" fill="#ffffff">DOWN</text>')
    # banner strung between the masts
    p.ink("M176,128 C210,140 256,140 290,124", "i t")
    p.top(f'<path d="M184,128 C214,140 252,140 282,126 L282,150 C252,164 214,164 184,152 Z" fill="#fffbe8" opacity=".95" stroke="{INK}" stroke-width="1"/>'
          '<text x="233" y="148" text-anchor="middle" font-family="IM Fell English, Georgia, serif" font-style="italic" font-weight="bold" font-size="14" fill="#8a1f2a">FREE CRUISE!</text>')
    # gangplank with a red carpet and the sign
    p.wash("M340,268 L392,330 L384,336 L330,276 Z", "#8a1f2a", 0.75)
    p.ink("M340,268 L392,330 M330,276 L384,336", "i t")
    p.ink("M356,340 L356,372", "i t")
    p.top(f'<path d="M324,300 L392,300 L392,342 L324,342 Z" fill="#fffbe8" stroke="{INK}" stroke-width="1.2" transform="rotate(4 358 321)"/>'
          '<g transform="rotate(4 358 321)"><text x="358" y="318" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#2b1d14">NO</text>'
          '<text x="358" y="329" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#2b1d14">OBLIGATION*</text>'
          '<text x="358" y="338" text-anchor="middle" font-family="Georgia, serif" font-size="3.6" fill="#2b1d14">*see clause 47(b)</text></g>')

    # the ghost captain, floating out over the water with his hand out
    tail = "M86,292 C70,320 96,336 80,362 C104,348 96,324 118,306 C126,330 116,346 134,358 C132,332 140,316 132,292 Z"
    p.wash(tail, ghost, 0.75)
    p.ink(tail, "i t")
    coat = "M74,210 C66,240 70,276 84,300 L136,300 C148,276 152,240 144,210 C128,202 90,202 74,210 Z"
    p.wash(coat, "#5f8f8a", 0.85)
    p.hatch(coat, angle=70, gap=5, bbox=(64, 200, 152, 302))
    p.ink(coat)
    p.ink("M109,206 L109,300", "i t")
    p.top("".join(f'<circle cx="114" cy="{y}" r="2.2" fill="#e6c25a" stroke="{INK}" stroke-width=".5"/>' for y in (228, 248, 268)))
    # arm out for the handshake
    d, _ = p.tube([(140, 220), (170, 232), (196, 230)], 18, 14)
    p.wash(d, "#5f8f8a", 0.85)
    p.ink(d)
    hand = "M196,222 L212,224 C218,226 218,236 212,238 L196,238 Z"
    p.wash(hand, "#d9ede8", 0.95)
    p.ink(hand + " M200,229 L214,230", "i t")
    p.top('<path d="M222,214 l6,-6 M226,228 l9,0 M222,242 l6,6" stroke="#fffbe8" stroke-width="1.6"/>')
    # other arm holds the brochure
    d, _ = p.tube([(78, 220), (58, 250), (70, 270)], 18, 14)
    p.wash(d, "#5f8f8a", 0.85)
    p.ink(d)
    p.top(f'<g transform="rotate(-12 52 262)"><path d="M30,244 L70,244 L70,284 L30,284 Z" fill="#fffbe8" stroke="{INK}" stroke-width="1"/>'
          '<path d="M30,244 L70,244 L70,262 L30,262 Z" fill="#6fb0c8"/><circle cx="50" cy="256" r="5" fill="#f6d77a"/>'
          '<text x="50" y="273" text-anchor="middle" font-family="Georgia, serif" font-size="5.4" fill="#2b1d14">CORAL LOCKER</text>'
          '<text x="50" y="280" text-anchor="middle" font-family="Georgia, serif" font-size="4.4" fill="#2b1d14">resort &amp; spa</text></g>')
    # head: grinning ghost with an eye patch, gold tooth and a tricorn
    head = "M88,178 C88,152 132,152 132,178 C132,200 122,210 110,210 C98,210 88,200 88,178 Z"
    p.wash(head, "#d9ede8", 0.95)
    p.ink(head)
    p.top(f'<path d="M92,168 L104,176 M112,168 L126,166" stroke="{INK}" stroke-width="1.2"/>'
          f'<ellipse cx="102" cy="178" rx="5" ry="4" fill="{INK}"/>'
          f'<circle cx="120" cy="176" r="3.6" fill="#fffbe8" stroke="{INK}" stroke-width="1"/><circle cx="121" cy="176" r="1.6" fill="{INK}"/>'
          f'<path d="M98,192 C104,202 118,202 124,190 Z" fill="#2b3a3a" stroke="{INK}" stroke-width="1"/>'
          f'<path d="M100,193 L122,192 L121,196 L101,197 Z" fill="#fffbe8"/><rect x="112" y="192" width="4" height="4.5" fill="#e6c25a"/>'
          f'<path d="M100,188 C106,184 112,186 110,190 M110,190 C112,186 120,184 124,188" fill="none" stroke="{INK}" stroke-width="1.4"/>')
    hat = "M76,160 C86,140 98,148 110,134 C122,148 134,140 144,160 C126,152 94,152 76,160 Z"
    p.wash(hat, "#2f3a40", 0.95)
    p.ink(hat)
    p.top(f'<path d="M100,150 l4,-4 l4,4 l-4,3 Z" fill="#e6c25a" stroke="{INK}" stroke-width=".5"/>')
    p.top('<text x="22" y="132" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="13" fill="#fffbe8" transform="rotate(-6 22 132)">Do you have ninety minutes?</text>')
    # brochures floating in the water
    for (x, y, r) in [(180, 344, 10), (250, 372, -14), (40, 380, 6)]:
        p.top(f'<g transform="rotate({r} {x} {y})"><rect x="{x - 12}" y="{y - 7}" width="24" height="14" fill="#fffbe8" stroke="{INK}" stroke-width=".7" opacity=".9"/><rect x="{x - 12}" y="{y - 7}" width="24" height="6" fill="#6fb0c8" opacity=".9"/></g>')
    p.save("the-timeshare-ship.svg")



# --- shared AI-construct bits ------------------------------------------------------
from xml.sax.saxutils import escape as _xesc
BRASS, TIN = "#c9a24a", "#b8c0c6"


def T(p, x, y, txt, size=12, color=INK, font="Georgia, serif", italic=False, bold=False, anchor="middle", rot=0):
    """Text in the top layer."""
    st = ' font-style="italic"' if italic else ""
    wt = ' font-weight="bold"' if bold else ""
    tr = f' transform="rotate({rot} {x} {y})"' if rot else ""
    p.top(f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{font}" font-size="{size}" fill="{color}"{st}{wt}{tr}>{_xesc(txt)}</text>')


HAND = "IM Fell English, Georgia, serif"


def rivets(p, pts, r=2.2):
    p.top("".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#8a6a2a" stroke="{INK}" stroke-width=".5"/>' for (x, y) in pts))


def cobweb(p, cx, cy, sx, sy, r=60):
    """Corner cobweb radiating from (cx, cy) into the quadrant given by signs sx, sy."""
    import math as _m
    d = []
    for k in range(5):
        a = _m.radians(k * 22.5)
        d.append(f"M{cx},{cy} L{cx + sx * r * _m.cos(a):.0f},{cy + sy * r * _m.sin(a):.0f}")
    for rr in (18, 34, 50):
        pts = [(cx + sx * rr * _m.cos(_m.radians(k * 22.5)), cy + sy * rr * _m.sin(_m.radians(k * 22.5))) for k in range(5)]
        d.append("M" + " Q".join(f"{(pts[i][0] + pts[i + 1][0]) / 2 + sx * 0:.0f},{(pts[i][1] + pts[i + 1][1]) / 2:.0f} {pts[i + 1][0]:.0f},{pts[i + 1][1]:.0f}" if i else f"{pts[0][0]:.0f},{pts[0][1]:.0f}" for i in range(len(pts) - 1)))
    bg_lines(p, " ".join(d), 0.45, 0.8)


# =============================================================================
# 21. The Outdated Oracle — automaton + 300-year-old almanac
# =============================================================================
def the_outdated_oracle():
    p = Plate(22)
    p.wash("M0,0 L400,0 L400,320 L0,320 Z", "#8f8676", 0.5)
    bricks = []
    for row, y in enumerate(range(28, 320, 30)):
        bricks.append(f"M0,{y} L400,{y}")
        for x in range(0 if row % 2 else 32, 400, 64):
            bricks.append(f"M{x},{y - 30} L{x},{y}")
    bg_lines(p, " ".join(bricks), 0.16)
    p.wash("M0,320 L400,320 L400,400 L0,400 Z", "#6a5e50", 0.6)
    bg_lines(p, "M0,320 L400,320", 0.5)
    cobweb(p, 0, 0, 1, 1, 80)
    cobweb(p, 400, 320, -1, -1, 60)
    # the calendar on the wall
    cal = "M306,40 L372,40 L372,118 L306,118 Z"
    p.wash(cal, "#efe3c0", 0.97)
    p.wash("M306,40 L372,40 L372,58 L306,58 Z", "#8a1f2a", 0.9)
    p.ink(cal + " M306,58 L372,58", "i t")
    T(p, 339, 53, "YEAR", 9, "#fffbe8", bold=True)
    T(p, 339, 96, "412", 30, INK, bold=True)
    T(p, 339, 112, "(probably)", 7, INK, font=HAND, italic=True)
    p.ink("M314,40 l0,-6 M364,40 l0,-6", "i t")

    # the 'hallucination': a modern adventurer it can't see, drawn in dotted outline
    p.top('<g opacity=".55" fill="none" stroke="#2b1d14" stroke-width="1.4" stroke-dasharray="3 3">'
          '<circle cx="338" cy="212" r="13"/><path d="M322,232 L354,232 L358,292 L318,292 Z M326,292 L324,340 M350,292 L352,340 M354,240 L376,214"/></g>')
    T(p, 338, 190, "?", 18, INK, font=HAND, bold=True)

    # legs and feet
    for leg, foot in (("M138,296 L136,360 L164,360 L166,296 Z", "M124,358 L168,358 L170,376 L120,376 Z"),
                      ("M196,296 L198,360 L226,360 L224,296 Z", "M194,358 L238,358 L242,376 L192,376 Z")):
        p.wash(leg, BRASS, 0.9)
        p.hatch(leg, angle=90, gap=5, bbox=(118, 294, 244, 378))
        p.ink(leg)
        p.wash(foot, "#8a6a2a", 0.95)
        p.ink(foot)
    # torso
    tor = "M116,170 L246,170 L238,300 L124,300 Z"
    p.wash(tor, BRASS, 0.93)
    p.hatch(tor, angle=60, gap=6, bbox=(114, 168, 248, 302))
    p.ink(tor)
    rivets(p, [(126, 180), (236, 180), (130, 290), (232, 290)])
    dial = p.circle(181, 214, 22)
    p.wash(dial, "#efe3c0", 0.97)
    p.ink(dial)
    p.ink("M181,214 L181,198 M181,214 L192,220", "i", 'stroke-width="2"')
    p.ink(" ".join(f"M{181 + 18 * math.cos(math.radians(a)):.1f},{214 + 18 * math.sin(math.radians(a)):.1f} L{181 + 21 * math.cos(math.radians(a)):.1f},{214 + 21 * math.sin(math.radians(a)):.1f}" for a in range(0, 360, 30)), "i t")
    drawer = "M150,252 L212,252 L212,276 L150,276 Z"
    p.wash(drawer, "#8a6a2a", 0.9)
    p.ink(drawer, "i t")
    T(p, 181, 268, "ALMANAC", 8.5, "#fffbe8", bold=True)
    # arms: one raised in proclamation, one holding the open almanac
    d, _ = p.tube([(240, 182), (282, 150), (296, 102)], 26, 18)
    p.wash(d, BRASS, 0.92)
    p.ink(d)
    p.ink("M296,96 L298,76 M290,96 L286,86 M302,96 L306,88", "i", 'stroke-width="5" stroke="#8a6a2a"')
    p.ink("M296,96 L298,76 M290,96 L286,86 M302,96 L306,88", "i t")
    d, _ = p.tube([(122, 182), (88, 214), (96, 250)], 26, 18)
    p.wash(d, BRASS, 0.92)
    p.ink(d)
    book = "M50,236 L96,228 L142,236 L142,268 L96,262 L50,268 Z"
    p.wash(book, "#efe3c0", 0.97)
    p.ink(book + " M96,228 L96,262", "i t")
    p.ink(" ".join(f"M{56},{242 + k * 6} L{90},{238 + k * 6} M{102},{238 + k * 6} L{136},{242 + k * 6}" for k in range(4)), "i t", 'opacity=".5"')
    p.ink("M50,236 C40,240 36,256 50,268", "i t", 'opacity=".6"')  # cobweb on the book
    # head: dome with a monocle-eye and a speaking horn
    neck = "M168,152 L194,152 L194,172 L168,172 Z"
    p.wash(neck, "#8a6a2a", 0.95)
    p.ink(neck, "i t")
    head = "M142,152 C142,104 220,104 220,152 Z"
    p.wash(head, BRASS, 0.95)
    p.hatch(head, angle=45, gap=6, bbox=(140, 100, 222, 154))
    p.ink(head)
    p.wash(p.circle(181, 132, 13), "#f6d77a", 0.95)
    p.ink(p.circle(181, 132, 13), "i")
    p.top(f'<circle cx="181" cy="132" r="5" fill="{INK}"/><circle cx="183" cy="130" r="1.6" fill="#ffffff"/>')
    horn = "M206,112 L232,84 C240,76 252,84 246,92 L214,120 Z"
    p.wash(horn, "#8a6a2a", 0.95)
    p.ink(horn)
    p.ink("M246,90 l10,-10 M250,98 l14,-4 M240,82 l4,-14", "i t")
    p.ink("M146,152 C140,140 132,140 128,152 M216,104 C226,96 236,98 240,92", "i t", 'opacity=".5"')  # cobwebs
    T(p, 106, 50, "Long live King Aldric", 20, INK, font=HAND, italic=True, rot=-4)
    T(p, 106, 74, "the Third!", 20, INK, font=HAND, italic=True, rot=-4)
    p.save("the-outdated-oracle.svg")


# =============================================================================
# 22. The Hallucinatron — golem + tavern tall tales
# =============================================================================
def the_hallucinatron():
    p = Plate(23)
    rng = p.rng
    p.wash("M0,0 L400,0 L400,320 L0,320 Z", "#8a6a48", 0.45)
    bg_lines(p, " ".join(f"M{x},0 L{x},320" for x in range(0, 400, 40)), 0.2)
    p.wash("M0,320 L400,320 L400,400 L0,400 Z", "#5a4030", 0.6)
    bg_lines(p, "M0,320 L400,320 M0,356 L400,356", 0.4)
    # barrel and mug at left
    barrel = "M24,270 C20,300 20,340 24,370 L84,370 C88,340 88,300 84,270 Z"
    p.wash(barrel, "wood", 0.9)
    p.ink(barrel + " M22,300 L86,300 M22,340 L86,340", "i t")
    mug = "M40,246 L66,246 L64,270 L42,270 Z"
    p.wash(mug, "#b08a50", 0.95)
    p.wash("M38,246 C38,236 68,236 68,246 Z", "#ffffff", 0.95)
    p.ink(mug + " M66,250 C76,250 76,264 65,264", "i t")

    # tin golem storyteller, arms flung wide
    for leg, foot in (("M168,300 L164,366 L186,366 L188,300 Z", "M156,364 L190,364 L190,378 L150,378 Z"),
                      ("M212,300 L214,366 L236,366 L232,300 Z", "M210,364 L244,364 L250,378 L210,378 Z")):
        p.wash(leg, TIN, 0.92)
        p.ink(leg)
        p.wash(foot, "#7a8288", 0.95)
        p.ink(foot)
    tor = "M156,186 L244,186 L238,304 L162,304 Z"
    p.wash(tor, TIN, 0.94)
    p.hatch(tor, angle=60, gap=6, bbox=(154, 184, 246, 306))
    p.ink(tor)
    grill = "M178,214 L222,214 L222,252 L178,252 Z"
    p.wash(grill, "#5a6268", 0.9)
    p.ink(grill + " " + " ".join(f"M{182 + k * 7},216 L{182 + k * 7},250" for k in range(6)), "i t")
    rivets(p, [(164, 194), (236, 194), (168, 296), (232, 296)])
    for pts in ([(160, 198), (118, 176), (84, 142)], [(240, 198), (282, 178), (318, 148)]):
        d, _ = p.tube(pts, 20, 15)
        p.wash(d, TIN, 0.92)
        p.ink(d)
        hx, hy = pts[-1]
        p.wash(p.circle(hx, hy, 9), "#7a8288", 0.95)
        p.ink(p.circle(hx, hy, 9), "i t")
    head = "M164,118 L236,118 L234,180 L166,180 Z"
    p.wash(head, TIN, 0.95)
    p.ink(head)
    p.top(f'<circle cx="185" cy="144" r="10" fill="#fff6c4" stroke="{INK}" stroke-width="1.2"/><circle cx="185" cy="144" r="4" fill="{INK}"/>'
          f'<circle cx="215" cy="144" r="10" fill="#fff6c4" stroke="{INK}" stroke-width="1.2"/><circle cx="215" cy="144" r="4" fill="{INK}"/>'
          f'<path d="M180,162 L220,162 L216,174 L184,174 Z" fill="#3a3a3a" stroke="{INK}" stroke-width="1"/>'
          f'<path d="M186,162 l0,12 M193,162 l0,12 M200,162 l0,12 M207,162 l0,12 M214,162 l0,12" stroke="#b8c0c6" stroke-width="1"/>')
    # bard's cap with a feather
    cap = "M156,122 C160,96 228,92 244,118 C220,112 180,112 156,122 Z"
    p.wash(cap, "#4f7a3a", 0.95)
    p.ink(cap)
    feather = "M226,104 C250,70 286,60 300,52 C290,74 262,96 232,112 Z"
    p.wash(feather, "#c8453a", 0.92)
    p.ink(feather + " M232,110 C256,86 278,70 298,54", "i t")

    # its 'facts', floating around it
    bub = "M30,22 L250,22 C262,22 262,70 250,70 L120,70 L100,92 L104,70 L30,70 C18,70 18,22 30,22 Z"
    p.wash(bub, "#fffbe8", 0.97)
    p.ink(bub, "i t")
    T(p, 140, 44, "Trolls are allergic", 15, INK, font=HAND, italic=True)
    T(p, 140, 62, "to Tuesdays.", 15, INK, font=HAND, italic=True)
    T(p, 330, 92, "(Source: trust me)", 10, "#fffbe8", font=HAND, italic=True, rot=-6)
    # cheese sword
    p.top(f'<g transform="rotate(-30 340 200)"><path d="M318,194 L370,194 L376,200 L370,206 L318,206 Z" fill="#f2d56a" stroke="{INK}" stroke-width="1.2"/>'
          f'<circle cx="334" cy="199" r="2" fill="#d4ad48"/><circle cx="350" cy="202" r="2.4" fill="#d4ad48"/><circle cx="362" cy="198" r="1.6" fill="#d4ad48"/>'
          f'<path d="M314,188 L318,188 L318,212 L314,212 Z M300,198 L314,198 L314,202 L300,202 Z" fill="#8a6a2a" stroke="{INK}" stroke-width="1"/></g>')
    # a fish with wings
    p.top(f'<g transform="translate(300 264)"><path d="M0,0 C10,-12 34,-12 44,0 C34,12 10,12 0,0 Z M44,0 L56,-10 L56,10 Z" fill="#9fc7d8" stroke="{INK}" stroke-width="1.2"/>'
          f'<path d="M16,-6 C14,-26 30,-30 34,-20 C30,-14 24,-10 22,-6 Z" fill="#ffffff" stroke="{INK}" stroke-width="1"/><circle cx="10" cy="-2" r="1.8" fill="{INK}"/></g>')
    # the moon is an owl
    p.top(f'<g transform="translate(110 222)"><circle r="20" fill="#f4ecd0" stroke="{INK}" stroke-width="1.2"/>'
          f'<circle cx="-7" cy="-3" r="5" fill="#fffbe8" stroke="{INK}" stroke-width="1"/><circle cx="7" cy="-3" r="5" fill="#fffbe8" stroke="{INK}" stroke-width="1"/>'
          f'<circle cx="-7" cy="-3" r="2" fill="{INK}"/><circle cx="7" cy="-3" r="2" fill="{INK}"/><path d="M-3,4 L0,9 L3,4 Z" fill="#d4a23a"/>'
          f'<path d="M-14,-16 L-10,-24 L-6,-17 M14,-16 L10,-24 L6,-17" fill="none" stroke="{INK}" stroke-width="1"/></g>')
    for (x, y) in [(96, 190), (128, 196), (284, 232), (330, 236), (350, 170)]:
        p.top(f'<path d="M{x},{y} l3,-6 l3,6 l6,3 l-6,3 l-3,6 l-3,-6 l-6,-3 Z" fill="#fff6c4" opacity=".9"/>')
    p.save("the-hallucinatron.svg")


# =============================================================================
# 23. The Rumor Mill — windmill construct + town crier
# =============================================================================
def the_rumor_mill():
    p = Plate(24)
    rng = p.rng
    p.wash("M0,0 L400,0 L400,300 L0,300 Z", "#a9c6d0", 0.45)
    bg_lines(p, "M300,40 c20,-6 40,6 60,0 M20,110 c24,-8 48,8 72,0 M250,250 c20,-6 40,6 60,0", 0.4)
    hill = "M0,330 C100,290 260,270 400,300 L400,400 L0,400 Z"
    p.wash(hill, "moss", 0.65)
    p.ink("M0,330 C100,290 260,270 400,300", "i t")
    # the village below, at the left
    for (x, y, w, h, c) in [(12, 330, 40, 34, "#d9b88a"), (56, 322, 36, 30, "#c8a070"), (20, 362, 46, 30, "#e0c49a"), (70, 356, 40, 32, "#d9b88a")]:
        house = f"M{x},{y} L{x + w},{y} L{x + w},{y + h} L{x},{y + h} Z"
        roof = f"M{x - 4},{y} L{x + w / 2},{y - 18} L{x + w + 4},{y} Z"
        p.wash(house, c, 0.95)
        p.wash(roof, "ox", 0.9)
        p.ink(house + " " + roof, "i t")
        p.ink(f"M{x + w / 2 - 4},{y + h} L{x + w / 2 - 4},{y + h - 12} L{x + w / 2 + 4},{y + h - 12} L{x + w / 2 + 4},{y + h}", "i t")
    # the mill tower with a face
    tower = "M196,370 L214,150 L274,150 L292,370 Z"
    p.wash(tower, "wood", 0.92)
    p.hatch(tower, angle=88, gap=6, bbox=(194, 148, 294, 372))
    p.ink(tower)
    capd = "M204,154 C210,108 278,108 284,154 Z"
    p.wash(capd, "#5a3a24", 0.95)
    p.ink(capd)
    p.top(f'<ellipse cx="228" cy="252" rx="9" ry="12" fill="#fff6c4" stroke="{INK}" stroke-width="1.4"/><circle cx="230" cy="254" r="4" fill="{INK}"/>'
          f'<ellipse cx="262" cy="252" rx="9" ry="12" fill="#fff6c4" stroke="{INK}" stroke-width="1.4"/><circle cx="260" cy="254" r="4" fill="{INK}"/>'
          f'<path d="M218,236 L238,242 M272,236 L252,242" stroke="{INK}" stroke-width="2.4"/>'
          f'<path d="M226,306 C226,278 266,278 266,306 L266,344 L226,344 Z" fill="#2a1a14" stroke="{INK}" stroke-width="1.4"/>')
    # brass megaphone shouting at the village
    horn = "M218,300 L140,256 C128,250 120,286 132,288 L214,320 Z"
    p.wash(horn, BRASS, 0.95)
    p.ink(horn)
    p.ink("M132,264 C126,270 126,280 132,286", "i t")
    p.ink("M116,250 l-14,-10 M112,272 l-18,0 M116,294 l-14,10", "i t")
    # newspaper sails
    hub = (244, 128)
    for k, (ang, head) in enumerate([(-45, "EXTRA!"), (45, "SCANDAL"), (135, "SHOCKING"), (225, "GOSSIP")]):
        p.top(f'<g transform="rotate({ang} {hub[0]} {hub[1]})">'
              f'<path d="M{hub[0]},{hub[1] - 4} L{hub[0] + 130},{hub[1] - 4} L{hub[0] + 130},{hub[1] + 4} L{hub[0]},{hub[1] + 4} Z" fill="#5a3a24" stroke="{INK}" stroke-width="1"/>'
              f'<path d="M{hub[0] + 30},{hub[1] - 26} L{hub[0] + 128},{hub[1] - 22} L{hub[0] + 126},{hub[1] + 24} L{hub[0] + 32},{hub[1] + 26} Z" fill="#f6f1e6" stroke="{INK}" stroke-width="1.3"/>'
              f'<text x="{hub[0] + 79}" y="{hub[1] - 8 if not 90 < ang < 270 else hub[1] + 18}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="13" fill="#8a1f2a"'
              + (f' transform="rotate(180 {hub[0] + 79} {hub[1] + 13})"' if 90 < ang < 270 else "") + f'>{head}</text>'
              + "".join(f'<path d="M{hub[0] + 38},{hub[1] + 2 + j * 6} L{hub[0] + 120},{hub[1] + 2 + j * 6}" stroke="{INK}" stroke-width=".8" opacity=".5"/>' for j in range(4))
              + '</g>')
    p.top(f'<circle cx="{hub[0]}" cy="{hub[1]}" r="9" fill="#8a6a2a" stroke="{INK}" stroke-width="1.4"/>')
    # pamphlets fluttering over the village
    for (x, y, r, t) in [(60, 200, -14, "EXTRA!"), (120, 150, 10, "!!"), (36, 270, 8, "LIES?"), (150, 300, -10, "EXTRA!")]:
        p.top(f'<g transform="rotate({r} {x} {y})"><rect x="{x - 20}" y="{y - 12}" width="40" height="26" fill="#f6f1e6" stroke="{INK}" stroke-width="1"/>'
              f'<text x="{x}" y="{y + 2}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="8" fill="#8a1f2a">{t}</text>'
              f'<path d="M{x - 14},{y + 7} L{x + 14},{y + 7}" stroke="{INK}" stroke-width=".7" opacity=".5"/></g>')
    p.save("the-rumor-mill.svg")



def kitten(x, y, s=1.0, color="#e08a3a", rot=0):
    """A small cat face (top-layer SVG group)."""
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">'
            f'<path d="M-12,-4 L-12,-18 L-4,-10 L4,-10 L12,-18 L12,-4 C12,8 -12,8 -12,-4 Z" fill="{color}" stroke="{INK}" stroke-width="1.2"/>'
            f'<circle cx="-5" cy="-3" r="1.8" fill="{INK}"/><circle cx="5" cy="-3" r="1.8" fill="{INK}"/>'
            f'<path d="M-2,1 L0,3 L2,1 M-12,0 l-6,-2 M-12,3 l-6,1 M12,0 l6,-2 M12,3 l6,1" fill="none" stroke="{INK}" stroke-width=".8"/></g>')


def bbox_label(p, x0, y0, x1, y1, label, color):
    p.top(f'<path d="M{x0},{y0} L{x1},{y0} L{x1},{y1} L{x0},{y1} Z" fill="none" stroke="{color}" stroke-width="2" stroke-dasharray="6 3"/>'
          f'<rect x="{x0}" y="{y0 - 14}" width="{len(label) * 6.6 + 8:.0f}" height="14" fill="{color}"/>'
          f'<text x="{x0 + 4}" y="{y0 - 3}" font-family="Georgia, serif" font-weight="bold" font-size="10" fill="#ffffff">{_xesc(label)}</text>')


# =============================================================================
# 24. The Catcognizer — guardian golem + cat pictures
# =============================================================================
def the_catcognizer():
    p = Plate(25)
    steel = "#8a929a"
    p.wash("M0,0 L400,0 L400,320 L0,320 Z", "#4a4e56", 0.55)
    bg_lines(p, " ".join(f"M{x},0 L{x},320" for x in range(0, 400, 50)) + " M0,160 L400,160", 0.18)
    # vault door at the back
    p.wash(p.circle(320, 130, 70), "#6a7078", 0.9)
    p.wash(p.circle(320, 130, 50), "#5a6068", 0.9)
    bg_lines(p, p.circle(320, 130, 70) + " " + p.circle(320, 130, 50) + " " + " ".join(f"M{320 + 18 * math.cos(math.radians(a)):.0f},{130 + 18 * math.sin(math.radians(a)):.0f} L{320 + 44 * math.cos(math.radians(a)):.0f},{130 + 44 * math.sin(math.radians(a)):.0f}" for a in range(0, 360, 60)), 0.6, 1.4)
    p.wash("M0,320 L400,320 L400,400 L0,400 Z", "#3a3e44", 0.6)
    # gold pile with a sleeping cat on top
    gold = "M290,400 C300,350 330,330 352,330 C376,330 396,350 400,370 L400,400 Z"
    p.wash(gold, "ochre", 0.95)
    p.ink(gold, "i t")
    p.top("".join(f'<ellipse cx="{x}" cy="{y}" rx="6" ry="3" fill="#f2c94a" stroke="{INK}" stroke-width=".6"/>' for (x, y) in [(310, 380), (330, 362), (352, 352), (372, 366), (390, 384), (342, 386), (318, 396)]))
    p.top(f'<path d="M332,332 C332,316 372,316 374,332 Z" fill="#7a7a7a" stroke="{INK}" stroke-width="1.2"/>' + kitten(366, 328, 0.8, "#7a7a7a", 10)
          + f'<path d="M334,330 C322,330 320,320 328,318" fill="none" stroke="{INK}" stroke-width="2"/>'
          + f'<text x="380" y="304" font-family="{HAND}" font-style="italic" font-size="11" fill="#fffbe8">z</text>')

    # the golem: a boxy steel guardian with one big lens
    for leg, foot in (("M78,300 L74,362 L104,362 L106,300 Z", "M62,360 L108,360 L110,378 L58,378 Z"),
                      ("M146,300 L148,362 L178,362 L174,300 Z", "M144,360 L190,360 L196,378 L144,378 Z")):
        p.wash(leg, steel, 0.92)
        p.ink(leg)
        p.wash(foot, "#5a6068", 0.95)
        p.ink(foot)
    tor = "M50,150 L206,150 L200,304 L56,304 Z"
    p.wash(tor, steel, 0.94)
    p.hatch(tor, angle=60, gap=6, bbox=(48, 148, 208, 306))
    p.ink(tor)
    rivets(p, [(60, 160), (196, 160), (64, 294), (192, 294)])
    plate_ = "M84,236 L172,236 L172,270 L84,270 Z"
    p.wash(plate_, "#e8e2c8", 0.95)
    p.ink(plate_, "i t")
    T(p, 128, 251, "TRAINING DATA:", 7.5, INK, bold=True)
    T(p, 128, 264, "10,000 CATS", 9, "#8a1f2a", bold=True)
    for pts in ([(56, 170), (30, 220), (40, 282)], [(200, 170), (224, 214), (214, 270)]):
        d, _ = p.tube(pts, 26, 20)
        p.wash(d, steel, 0.92)
        p.ink(d)
    head = "M74,70 L182,70 L182,150 L74,150 Z"
    p.wash(head, steel, 0.95)
    p.ink(head)
    p.wash(p.circle(128, 110, 28), "#2a2e34", 0.95)
    p.ink(p.circle(128, 110, 28))
    p.top(f'<circle cx="128" cy="110" r="16" fill="#c8453a" stroke="{INK}" stroke-width="1"/><circle cx="128" cy="110" r="7" fill="#ffb0a0"/><circle cx="122" cy="104" r="3" fill="#ffffff" opacity=".8"/>')
    p.ink("M92,70 L92,56 M164,70 L164,56", "i t")
    p.top('<circle cx="92" cy="54" r="4" fill="#c8453a"/><circle cx="164" cy="54" r="4" fill="#4a9a5a"/>')
    # the scanning beam
    p.top('<path d="M150,118 L296,250 L232,350 Z" fill="#c8453a" opacity=".16"/>')

    # the rogue passing as a cat
    cloak = "M236,300 C230,270 250,250 270,250 C292,250 304,272 300,300 L304,350 L232,350 Z"
    p.wash(cloak, "#3f4a3a", 0.95)
    p.ink(cloak)
    p.wash(p.circle(268, 262, 18), "#e3bf98", 0.97)
    p.ink(p.circle(268, 262, 18))
    p.top(f'<path d="M252,252 L254,232 L264,246 Z M272,246 L284,232 L286,252 Z" fill="#2b2b2b" stroke="{INK}" stroke-width="1"/>'
          f'<path d="M258,268 l-14,-2 M258,272 l-14,2 M278,268 l14,-2 M278,272 l14,2" stroke="{INK}" stroke-width="1"/>'
          f'<circle cx="262" cy="260" r="2" fill="{INK}"/><circle cx="274" cy="260" r="2" fill="{INK}"/>'
          f'<path d="M264,270 q4,4 8,0" fill="none" stroke="{INK}" stroke-width="1"/>'
          f'<ellipse cx="248" cy="350" rx="10" ry="6" fill="#e3bf98" stroke="{INK}" stroke-width="1"/><ellipse cx="290" cy="350" rx="10" ry="6" fill="#e3bf98" stroke="{INK}" stroke-width="1"/>')
    T(p, 318, 276, "meow.", 13, "#fffbe8", font=HAND, italic=True)
    bbox_label(p, 226, 226, 312, 362, "CAT 61%", "#4a9a5a")
    bbox_label(p, 326, 312, 384, 340, "CAT 99%", "#4a9a5a")
    p.save("the-catcognizer.svg")


# =============================================================================
# 25. The Deepfake — doppelganger + portrait golem
# =============================================================================
def the_deepfake():
    p = Plate(26)
    gown = "#5a3a6a"
    p.wash("M0,0 L400,0 L400,330 L0,330 Z", "#3f5a4a", 0.5)
    bg_lines(p, " ".join(f"M{x},0 L{x},330" for x in range(0, 400, 28)), 0.12)
    p.wash("M0,330 L400,330 L400,400 L0,400 Z", "#6a4a34", 0.6)
    bg_lines(p, "M0,330 L400,330", 0.5)
    # the portrait she learned from
    frame = "M24,40 L176,40 L176,232 L24,232 Z"
    p.wash(frame, "ochre", 0.95)
    p.wash("M36,52 L164,52 L164,220 L36,220 Z", "#2f3a4a", 0.95)
    p.wash("M54,220 C54,170 146,170 146,220 Z", gown, 0.95)
    p.wash(p.circle(100, 130, 28), "#efd6b8", 0.97)
    p.wash("M76,104 L84,84 L92,98 L100,80 L108,98 L116,84 L124,104 Z", "#e6c25a", 0.97)
    p.ink(frame + " M36,52 L164,52 L164,220 L36,220 Z", "i t")
    p.ink(p.circle(100, 130, 28) + " M76,104 L84,84 L92,98 L100,80 L108,98 L116,84 L124,104", "i t")
    p.ink("M90,128 a2,2 0 1,0 .1,0 M110,128 a2,2 0 1,0 .1,0 M92,142 q8,5 16,0", "i t")
    p.ink("M26,236 L174,236", "i t")
    T(p, 100, 250, "Her Majesty, Queen Ysolde", 9, "#fffbe8", font=HAND, italic=True)

    # the Deepfake, wearing the queen
    body = "M214,190 C206,250 196,310 186,380 L344,380 C334,310 324,250 316,190 Z"
    p.wash(body, gown, 0.95)
    p.hatch(body, angle=75, gap=6, bbox=(184, 188, 346, 382))
    p.ink(body)
    p.wash("M232,186 L298,186 L292,220 L238,220 Z", "#efe6d0", 0.95)
    p.ink("M232,186 L298,186 L292,220 L238,220 Z", "i t")
    # wet paint dripping from the hem
    p.top('<path d="M206,378 C204,390 210,394 208,400 M262,380 C264,388 258,394 262,400 M316,378 C318,388 314,392 316,398" fill="none" stroke="#5a3a6a" stroke-width="3" stroke-linecap="round"/>')
    # raised waving hand: count the fingers
    d, _ = p.tube([(306, 206), (338, 180), (348, 140)], 20, 16)
    p.wash(d, gown, 0.95)
    p.ink(d)
    palm = "M334,136 C332,120 364,118 364,136 L362,150 L336,150 Z"
    p.wash(palm, "#efd6b8", 0.97)
    p.ink(palm)
    for k, (dx, h) in enumerate([(-14, 18), (-8, 26), (-2, 30), (4, 28), (10, 24), (16, 16)]):
        fx = 349 + dx
        p.wash(f"M{fx - 2.6},{136} L{fx - 2.6},{136 - h} C{fx - 2.6},{136 - h - 4} {fx + 2.6},{136 - h - 4} {fx + 2.6},{136 - h} L{fx + 2.6},{136} Z", "#efd6b8", 0.97)
        p.ink(f"M{fx - 2.6},{136} L{fx - 2.6},{136 - h} C{fx - 2.6},{136 - h - 4} {fx + 2.6},{136 - h - 4} {fx + 2.6},{136 - h} L{fx + 2.6},{136}", "i t")
    T(p, 340, 90, "1, 2, 3, 4, 5... 6?", 11, "#fffbe8", font=HAND, italic=True, rot=-8)
    # head, with a too-wide smile and glitch slices
    head = p.circle(265, 152, 30)
    p.wash(head, "#efd6b8", 0.97)
    p.ink(head)
    p.wash("M235,124 L245,98 L255,116 L265,94 L275,116 L285,98 L295,124 Z", "#e6c25a", 0.97)
    p.ink("M235,124 L245,98 L255,116 L265,94 L275,116 L285,98 L295,124 Z", "i t")
    p.top(f'<circle cx="254" cy="148" r="3.4" fill="{INK}"/><circle cx="276" cy="148" r="3.4" fill="{INK}"/>'
          f'<circle cx="255" cy="147" r="1" fill="#ffffff"/><circle cx="277" cy="147" r="1" fill="#ffffff"/>'
          f'<path d="M244,162 C252,174 278,174 286,162 C278,168 252,168 244,162 Z" fill="#ffffff" stroke="{INK}" stroke-width="1.1"/>'
          + "".join(f'<path d="M{x},163.5 l0,5" stroke="{INK}" stroke-width=".5"/>' for x in range(248, 284, 3))
          + '<rect x="232" y="140" width="64" height="5" fill="#ff4fa0" opacity=".35" transform="translate(5 0)"/>'
          + '<rect x="232" y="166" width="64" height="4" fill="#4fd0ff" opacity=".4" transform="translate(-6 0)"/>'
          + '<rect x="240" y="128" width="50" height="3" fill="#4fd0ff" opacity=".35"/>')
    # palette and brush on the floor
    pal = "M60,360 C60,340 120,336 132,352 C140,366 120,378 96,378 C72,378 60,372 60,360 Z"
    p.wash(pal, "#c8a070", 0.95)
    p.ink(pal)
    p.top('<circle cx="80" cy="356" r="5" fill="#5a3a6a"/><circle cx="98" cy="350" r="5" fill="#efd6b8"/><circle cx="114" cy="356" r="5" fill="#e6c25a"/><circle cx="104" cy="368" r="4" fill="#4fd0ff"/>')
    p.ink("M136,374 L176,340", "i", 'stroke-width="3" stroke="#8a6a48"')
    p.save("the-deepfake.svg")


# =============================================================================
# 26. Autocorrectus — spellbook construct + autocorrect
# =============================================================================
def autocorrectus():
    p = Plate(27)
    rng = p.rng
    p.wash("M0,0 L400,0 L400,330 L0,330 Z", "#6a4a34", 0.45)
    for row, y in enumerate((20, 110, 200, 290)):
        bg_lines(p, f"M0,{y + 80} L400,{y + 80}", 0.5, 2)
        x = rng.uniform(0, 10)
        while x < 400:
            w = rng.uniform(10, 18)
            h = rng.uniform(56, 76)
            col = rng.choice(["#8a3b2e", "#3f5a4a", "#2f4f7a", "#b08a50", "#5a3a6a"])
            p.wash(f"M{x:.0f},{y + 80 - h:.0f} L{x + w:.0f},{y + 80 - h:.0f} L{x + w:.0f},{y + 80} L{x:.0f},{y + 80} Z", col, 0.55)
            x += w + 1.5
    p.wash("M0,330 L400,330 L400,400 L0,400 Z", "#5a4030", 0.6)
    p.wash("M0,0 L400,0 L400,400 L0,400 Z", "#efe6c8", 0.25)  # haze so the shelves stay in the background

    # a fireball from off-panel that has turned into falling kittens
    p.top('<path d="M0,40 C40,30 80,40 110,60" fill="none" stroke="#e0603a" stroke-width="8" stroke-linecap="round" opacity=".7"/>'
          '<path d="M0,40 C40,30 80,40 110,60" fill="none" stroke="#f3d36a" stroke-width="3" stroke-linecap="round"/>')
    p.top(f'<circle cx="118" cy="64" r="14" fill="#f3b03a" stroke="{INK}" stroke-width="1"/>')
    for (x, y, sc, c, r) in [(160, 90, 0.9, "#e08a3a", -10), (210, 60, 0.8, "#7a7a7a", 12), (250, 104, 1.0, "#f2e6d0", -6), (300, 70, 0.85, "#3a3a3a", 18), (340, 120, 0.9, "#e08a3a", -14), (190, 136, 0.7, "#f2e6d0", 8)]:
        p.top(kitten(x, y, sc, c, r) + f'<path d="M{x},{y - 22} l0,-10 M{x - 6},{y - 22} l-2,-8 M{x + 6},{y - 22} l2,-8" stroke="{INK}" stroke-width=".8" opacity=".5"/>')

    # the book: open, floating, with brass quill-arms and googly eyes
    p.top('<ellipse cx="200" cy="318" rx="70" ry="8" fill="#2b1d14" opacity=".2"/>')
    cover = "M120,196 L200,206 L280,196 L284,272 L200,284 L116,272 Z"
    p.wash(cover, "#8a1f2a", 0.95)
    p.ink(cover)
    pages = "M126,190 L200,202 L274,190 L276,262 L200,274 L124,262 Z"
    p.wash(pages, "#fbf4e0", 0.98)
    p.ink(pages + " M200,202 L200,274", "i")
    p.ink(" ".join(f"M132,{222 + k * 9} L194,{230 + k * 9} M206,{230 + k * 9} L268,{222 + k * 9}" for k in range(4)), "i t", 'opacity=".35"')
    T(p, 162, 214, "Fireball", 12, INK, rot=6)
    p.top('<path d="M136,212 L190,218" stroke="#8a1f2a" stroke-width="2"/>')
    T(p, 238, 216, "Furball", 13, "#2f4f7a", font=HAND, italic=True, bold=True, rot=-6)
    p.top('<path d="M210,222 q4,3 8,0 t8,0 t8,0 t8,0 t8,0" fill="none" stroke="#c8453a" stroke-width="1.2"/>')
    p.top(f'<circle cx="178" cy="186" r="11" fill="#ffffff" stroke="{INK}" stroke-width="1.2"/><circle cx="181" cy="189" r="4.6" fill="{INK}"/>'
          f'<circle cx="222" cy="186" r="11" fill="#ffffff" stroke="{INK}" stroke-width="1.2"/><circle cx="219" cy="183" r="4.6" fill="{INK}"/>')
    for pts in ([(278, 230), (316, 212), (330, 176)], [(122, 236), (88, 222), (74, 192)]):
        p.ink(" ".join(f"{'M' if i == 0 else 'L'}{x},{y}" for i, (x, y) in enumerate(pts)), "i", f'stroke="{BRASS}" stroke-width="6"')
        p.ink(" ".join(f"{'M' if i == 0 else 'L'}{x},{y}" for i, (x, y) in enumerate(pts)), "i t")
        rivets(p, [pts[1]], 3)
    quill = "M330,176 C344,150 360,128 370,110 C364,134 352,158 336,180 Z"
    p.wash(quill, "#f6f1e6", 0.97)
    p.ink(quill + " M332,180 L326,192", "i t")
    p.ink("M74,192 L66,176 M74,192 L82,178", "i", 'stroke-width="3" stroke="#8a6a2a"')
    # the 'did you mean' popup
    pop = "M248,140 L376,140 L376,168 L262,168 L254,178 L254,168 L248,168 Z"
    p.wash(pop, "#ffffff", 0.97)
    p.ink(pop, "i t")
    T(p, 312, 158, "Did you mean: Furball?", 10, INK, font="Georgia, serif", italic=True)
    # other corrections on the floor: a wombat and a parsnip
    wom = "M40,370 C40,346 96,344 100,366 C102,380 44,384 40,370 Z"
    p.wash(wom, "#8a6a48", 0.95)
    p.ink(wom)
    p.top(f'<circle cx="92" cy="358" r="1.8" fill="{INK}"/><path d="M84,348 l4,-6 l3,6 M94,348 l4,-6 l3,6" fill="#8a6a48" stroke="{INK}" stroke-width="1"/><ellipse cx="100" cy="364" rx="3" ry="2" fill="{INK}"/>')
    T(p, 70, 396, "(Cure Wombats)", 9, INK, font=HAND, italic=True)
    pars = "M300,372 C312,360 352,360 372,368 C352,376 312,382 300,372 Z"
    p.wash(pars, "#f2e6c0", 0.97)
    p.ink(pars + " M300,372 l-10,-8 M300,372 l-12,-2 M300,372 l-8,6", "i t")
    T(p, 336, 396, "(Hold Parsnip)", 9, INK, font=HAND, italic=True)
    p.save("autocorrectus.svg")



# =============================================================================
# 27. The Safety Sentinel — guardian golem + safety manuals
# =============================================================================
def the_safety_sentinel():
    p = Plate(28)
    pad = "#f2e6b0"
    p.wash("M0,0 L400,0 L400,320 L0,320 Z", "#d0c8b4", 0.55)
    p.wash("M0,320 L400,320 L400,400 L0,400 Z", "#9a9488", 0.6)
    # hazard stripe along the wall
    p.wash("M0,296 L400,296 L400,316 L0,316 Z", "#e8c040", 0.9)
    p.wash(" ".join(f"M{x},316 L{x + 10},296 L{x + 20},296 L{x + 10},316 Z" for x in range(-10, 400, 20)), "#2b2b2b", 0.85)
    # warning signs on the wall, away from the golem
    for (x, y, t1, t2) in [(12, 196, "CAUTION", "WALLS"), (322, 96, "NO", "RUNNING")]:
        p.wash(f"M{x},{y} L{x + 66},{y} L{x + 66},{y + 50} L{x},{y + 50} Z", "#f6f1e6", 0.97)
        p.wash(f"M{x},{y} L{x + 66},{y} L{x + 66},{y + 14} L{x},{y + 14} Z", "#e8c040", 0.97)
        bg_lines(p, f"M{x},{y} L{x + 66},{y} L{x + 66},{y + 50} L{x},{y + 50} Z", 0.8, 1.2)
        T(p, x + 33, y + 11, "WARNING", 7.5, INK, bold=True)
        T(p, x + 33, y + 30, t1, 10, INK, bold=True)
        T(p, x + 33, y + 44, t2, 10, INK, bold=True)
    # wet floor sign and cones
    wf = "M30,380 L52,322 L74,380 Z"
    p.wash(wf, "#e8c040", 0.97)
    p.ink(wf)
    T(p, 52, 360, "WET", 8, INK, bold=True)
    T(p, 52, 370, "FLOOR", 6.5, INK, bold=True)
    for x in (300, 340):
        cone = f"M{x - 14},384 L{x},344 L{x + 14},384 Z"
        p.wash(cone, "#e0603a", 0.97)
        p.ink(cone + f" M{x - 9},370 L{x + 9},370", "i t", 'stroke-width="1.2"')
        p.top(f'<path d="M{x - 9},370 L{x + 9},370 L{x + 7},364 L{x - 7},364 Z" fill="#ffffff"/>')
    # lost & found bin with a confiscated sword
    binp = "M330,262 L392,262 L386,330 L336,330 Z"
    p.wash(binp, "#4a6a8a", 0.95)
    p.ink(binp)
    T(p, 361, 288, "LOST &", 8, "#fffbe8", bold=True)
    T(p, 361, 299, "FOUND", 8, "#fffbe8", bold=True)
    p.ink("M352,262 L372,212 M346,240 L364,250", "i", 'stroke-width="3" stroke="#9aa3ab"')
    p.ink("M352,262 L372,212 M346,240 L364,250", "i t")

    # the padded golem
    for leg in ("M140,300 C128,300 126,372 146,374 L176,374 C188,372 186,300 176,300 Z",
                "M214,300 C204,300 202,372 214,374 L246,374 C262,372 260,300 248,300 Z"):
        p.wash(leg, pad, 0.95)
        p.ink(leg)
    body = "M120,150 C100,150 96,300 124,312 L266,312 C294,300 290,150 270,150 Z"
    p.wash(body, pad, 0.96)
    p.ink(body)
    p.ink("M120,200 C160,210 230,210 280,200 M114,250 C160,260 230,260 286,250 M195,152 L195,310", "i t", 'opacity=".5"')
    p.ink(" ".join(f"M{x},{y} l2,2" for x in range(130, 270, 20) for y in range(170, 300, 25)), "i t", 'opacity=".35"')
    belt = "M108,276 L282,276 L284,296 L106,296 Z"
    p.wash(belt, "#e8c040", 0.97)
    p.wash(" ".join(f"M{x},296 L{x + 8},276 L{x + 16},276 L{x + 8},296 Z" for x in range(108, 280, 16)), "#2b2b2b", 0.85)
    p.ink(belt, "i t")
    # arms: holding up a stop sign, and the 'are you sure?' hand
    for pts in ([(120, 170), (82, 150), (70, 108)], [(272, 176), (300, 204), (318, 230)]):
        d, _ = p.tube(pts, 30, 26)
        p.wash(d, pad, 0.95)
        p.ink(d)
    p.ink("M70,108 L70,64", "i", 'stroke-width="3"')
    stop = " ".join([])
    oct_ = "M58,24 L82,24 L96,38 L96,62 L82,76 L58,76 L44,62 L44,38 Z"
    p.wash(oct_, "#c8453a", 0.97)
    p.ink(oct_)
    T(p, 70, 55, "STOP", 12, "#ffffff", bold=True)
    p.wash(p.circle(70, 104, 13), pad, 0.97)
    p.ink(p.circle(70, 104, 13), "i t")
    p.wash(p.circle(320, 234, 13), pad, 0.97)
    p.ink(p.circle(320, 234, 13), "i t")
    # head: a round padded helmet with a visor and a beacon
    head = "M150,146 C146,90 246,90 242,146 Z"
    p.wash(head, pad, 0.97)
    p.ink(head)
    visor = "M162,112 C176,104 216,104 230,112 L228,136 C212,140 180,140 164,136 Z"
    p.wash(visor, "#2f4f7a", 0.95)
    p.ink(visor)
    p.top(f'<ellipse cx="182" cy="122" rx="5" ry="7" fill="#9fd6ff"/><ellipse cx="210" cy="122" rx="5" ry="7" fill="#9fd6ff"/>'
          f'<path d="M182,130 C190,136 202,136 210,130" fill="none" stroke="#9fd6ff" stroke-width="2"/>'
          f'<circle cx="196" cy="84" r="22" fill="url(#firehalo)"/><path d="M188,92 L188,80 C188,72 204,72 204,80 L204,92 Z" fill="#f3b03a" stroke="{INK}" stroke-width="1.2"/>')
    bub = "M222,10 L392,10 C400,10 400,56 392,56 L270,56 L252,74 L258,56 L222,56 C214,56 214,10 222,10 Z"
    p.wash(bub, "#fffbe8", 0.97)
    p.ink(bub, "i t")
    T(p, 306, 30, "I can't open that door.", 12, INK, font=HAND, italic=True)
    T(p, 306, 48, "Doors can be dangerous.", 12, INK, font=HAND, italic=True)
    p.save("the-safety-sentinel.svg")


# =============================================================================
# 28. The Doomscroll — living scroll + endless headlines
# =============================================================================
def the_doomscroll():
    p = Plate(29)
    rng = p.rng
    paper = "#f3ead2"
    p.wash("M0,0 L400,0 L400,400 L0,400 Z", "#2e2a30", 0.6)
    for y in (90, 190, 290):
        bg_lines(p, f"M0,{y} L400,{y}", 0.5, 2)
        x = rng.uniform(0, 8)
        while x < 400:
            w, h = rng.uniform(9, 16), rng.uniform(50, 70)
            p.wash(f"M{x:.0f},{y - h:.0f} L{x + w:.0f},{y - h:.0f} L{x + w:.0f},{y} L{x:.0f},{y} Z", rng.choice(["#5a3a3a", "#3a4a5a", "#4a4a3a"]), 0.6)
            x += w + 1.5
    p.wash("M0,330 L400,330 L400,400 L0,400 Z", "#3a3030", 0.7)
    p.top('<ellipse cx="250" cy="200" rx="150" ry="190" fill="url(#ghosthalo)" opacity=".55"/>')

    # the endless scroll: hanging from a roller, pooling across the floor toward the reader
    sc = "M200,46 L320,46 C318,120 326,200 318,290 C312,330 280,346 230,348 L80,352 L80,330 L226,326 C262,322 286,308 290,280 C298,200 292,120 296,64 L200,64 Z"
    sheet = "M200,46 L320,46 L318,300 C316,330 290,344 250,346 L70,352 L72,330 L240,324 C272,320 290,306 292,280 L294,64 L200,64 Z"
    main = "M206,50 L314,50 L312,300 L206,300 Z"
    p.wash(main, paper, 0.97)
    p.hatch(main, angle=0, gap=9, bbox=(206, 50, 314, 300))
    p.ink(main)
    tail = "M206,300 L312,300 C308,330 286,346 250,348 L60,352 L62,332 L236,326 C200,322 206,312 206,300 Z"
    p.wash(tail, paper, 0.97)
    p.ink(tail)
    roller = "M192,36 L328,36 L328,52 L192,52 Z"
    p.wash(roller, "#6a4a30", 0.97)
    p.ink(roller)
    p.wash(p.circle(190, 44, 9) + " " + p.circle(330, 44, 9), "ochre", 0.97)
    p.ink(p.circle(190, 44, 9) + " " + p.circle(330, 44, 9), "i t")
    heads = [("DOOM", 20, 84), ("WORSE", 17, 128), ("EVEN WORSE", 13, 168), ("ALSO, TAXES", 12, 206), ("WORST YET", 15, 244), ("MORE DOOM", 13, 282)]
    for (t, sz, y) in heads:
        T(p, 260, y, t, sz, "#8a1f2a", bold=True)
        p.top(f'<path d="M218,{y + 8} L302,{y + 8}" stroke="{INK}" stroke-width=".7" opacity=".45"/>')
    T(p, 150, 344, "…and then it got worse…", 9, INK, font=HAND, italic=True)
    # two eyes peeping out of the paper
    p.top(f'<ellipse cx="236" cy="58" rx="6" ry="4" fill="#fff6c4" stroke="{INK}" stroke-width=".8"/><circle cx="236" cy="58" r="2" fill="{INK}"/>'
          f'<ellipse cx="288" cy="58" rx="6" ry="4" fill="#fff6c4" stroke="{INK}" stroke-width=".8"/><circle cx="288" cy="58" r="2" fill="{INK}"/>')

    # the hunched scholar, lit by the glow, who cannot look away
    stool = "M60,330 L120,330 L116,340 L64,340 Z M68,340 L64,380 M112,340 L116,380"
    p.ink(stool, "i t")
    robe = "M58,332 C46,300 56,248 92,236 C122,236 136,262 132,300 L126,334 Z"
    p.wash(robe, "#4a5a7a", 0.95)
    p.hatch(robe, angle=70, gap=5, bbox=(46, 234, 138, 336))
    p.ink(robe)
    face = p.circle(126, 234, 16)
    p.wash(face, "#e8e0c0", 0.97)
    p.ink(face)
    beard = "M118,240 C110,270 120,300 134,320 C140,296 146,268 138,244 Z"
    p.wash(beard, "#efefef", 0.97)
    p.ink(beard, "i t")
    p.top(f'<circle cx="132" cy="230" r="2" fill="{INK}"/><circle cx="133" cy="229" r=".8" fill="#ffffff"/>'
          '<path d="M128,222 l8,0" stroke="#2b1d14" stroke-width="1.4"/>')
    hat = "M104,224 L116,190 L146,222 Z"
    p.wash(hat, "#4a5a7a", 0.97)
    p.ink(hat, "i t")
    p.ink("M116,190 C108,182 98,184 92,176 M116,190 C110,178 118,170 112,162", "i t", 'opacity=".5"')
    d, _ = p.tube([(110, 266), (140, 290), (168, 316)], 12, 10)
    p.wash(d, "#4a5a7a", 0.95)
    p.ink(d)
    # cold tea
    cup = "M28,374 L48,374 L46,392 L30,392 Z"
    p.wash(cup, "#f6f1e6", 0.97)
    p.ink(cup + " M48,378 C56,378 56,388 47,388", "i t")
    T(p, 40, 366, "(cold)", 8, "#fffbe8", font=HAND, italic=True)
    T(p, 92, 196, "just one more…", 12, "#fffbe8", font=HAND, italic=True, rot=-6)
    p.save("the-doomscroll.svg")


# =============================================================================
# 29. The Clickbaiter — mimic + headline
# =============================================================================
def the_clickbaiter():
    p = Plate(30)
    rng = p.rng
    p.wash("M0,0 L400,0 L400,280 L0,280 Z", "#c8d8c0", 0.45)
    for (x, h, w) in [(20, 220, 60), (90, 180, 50), (330, 230, 64), (385, 170, 44)]:
        tree = " ".join(f"M{x - w * (1 - k * 0.24):.0f},{290 - k * h * 0.26:.0f} L{x},{290 - k * h * 0.26 - h * 0.38:.0f} L{x + w * (1 - k * 0.24):.0f},{290 - k * h * 0.26:.0f} Z" for k in range(3))
        p.wash(tree, "#3f5a3a", 0.75)
    ground = "M0,280 C140,270 260,270 400,282 L400,400 L0,400 Z"
    p.wash(ground, "moss", 0.62)
    p.wash("M150,400 C170,350 190,310 196,280 L216,280 C220,310 250,350 280,400 Z", "#c8a878", 0.75)
    # pile of belongings under the sign
    p.wash("M120,350 C126,336 150,334 158,346 Z", "#8a929a", 0.95)
    p.ink("M120,350 C126,336 150,334 158,346 Z M118,350 L160,350", "i t")
    boot = "M238,356 L250,356 L252,338 L262,338 L262,360 L238,362 Z"
    p.wash(boot, "#5a3a24", 0.95)
    p.ink(boot, "i t")
    p.top("".join(f'<ellipse cx="{x}" cy="{y}" rx="5" ry="2.6" fill="#f2c94a" stroke="{INK}" stroke-width=".6"/>' for (x, y) in [(172, 362), (184, 366), (198, 360), (216, 366), (206, 372)]))
    # sticky residue
    p.wash("M150,334 C180,326 236,326 262,334 C236,340 180,342 150,334 Z", "#9fc77a", 0.5)

    # the post and the sign-mimic
    post = "M198,170 L214,170 L216,336 L196,336 Z"
    p.wash(post, "wood", 0.95)
    p.hatch(post, angle=88, gap=4, bbox=(194, 168, 218, 338))
    p.ink(post)
    board = "M64,40 L348,30 L352,188 L60,198 Z"
    p.wash(board, "#e8d4a0", 0.97)
    p.hatch(board, angle=2, gap=14, bbox=(58, 28, 354, 200))
    p.ink(board)
    T(p, 206, 72, "10 TREASURES WIZARDS", 18, INK, bold=True, rot=-2)
    T(p, 206, 98, "DON'T WANT YOU TO FIND!", 18, INK, bold=True, rot=-2)
    T(p, 206, 140, "#7 WILL SHOCK YOU!", 22, "#c8453a", bold=True, rot=-2)
    # teeth along the bottom edge, a tongue, and eyes peeking over the top
    teeth = "M66,196 " + " ".join(f"L{70 + k * 14:.0f},{208 - (k % 2) * 0 + 6:.0f} L{77 + k * 14:.0f},{196 - k * 0.5:.0f}" for k in range(20))
    p.top(f'<path d="{teeth}" fill="#fffbe8" stroke="{INK}" stroke-width="1.2" stroke-linejoin="round"/>')
    p.top(f'<path d="M150,200 C146,236 178,252 186,224 C190,214 180,204 176,200 Z" fill="#d9707a" stroke="{INK}" stroke-width="1.2"/>'
          f'<path d="M166,206 C166,218 168,230 170,236" fill="none" stroke="{INK}" stroke-width=".8" opacity=".6"/>')
    for x in (100, 312):
        p.top(f'<ellipse cx="{x}" cy="36" rx="12" ry="9" fill="#fff6c4" stroke="{INK}" stroke-width="1.2"/><circle cx="{x + 2}" cy="38" r="4.4" fill="{INK}"/>'
              f'<path d="M{x - 13},30 C{x - 6},22 {x + 6},22 {x + 13},30" fill="none" stroke="{INK}" stroke-width="1.6"/>')
    # pop-up mini signs
    for (x, y, r, t1, t2) in [(42, 250, -8, "ONE WEIRD", "TRICK!"), (330, 236, 7, "YOU WON'T", "BELIEVE IT!"), (300, 300, -5, "LOOK", "HERE →")]:
        p.top(f'<g transform="rotate({r} {x} {y})"><rect x="{x - 40}" y="{y - 18}" width="80" height="36" fill="#fff6c4" stroke="{INK}" stroke-width="1.2"/>'
              f'<rect x="{x + 26}" y="{y - 18}" width="14" height="10" fill="#c8453a"/><text x="{x + 33}" y="{y - 10}" text-anchor="middle" font-family="Georgia, serif" font-size="8" fill="#ffffff">×</text>'
              f'<text x="{x - 6}" y="{y - 1}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#2b1d14">{_xesc(t1)}</text>'
              f'<text x="{x - 6}" y="{y + 11}" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="9" fill="#c8453a">{_xesc(t2)}</text></g>')
    p.save("the-clickbaiter.svg")


if __name__ == "__main__":
    gelycanthrope()
    lanternmaw()
    honeyed_dead()
    mourngaze()
    owlbark()
    brinechest()
    kilnweaver()
    pyrehydra()
    tissuhotep()
    solarstein()
    count_garlicula()
    count_spf()
    slothferatu()
    werewoof()
    gary()
    brie_canthrope()
    the_grain_dead()
    the_brain_snob()
    the_brainstormer()
    the_timeshare_ship()
    the_outdated_oracle()
    the_hallucinatron()
    the_rumor_mill()
    the_catcognizer()
    the_deepfake()
    autocorrectus()
    the_safety_sentinel()
    the_doomscroll()
    the_clickbaiter()
