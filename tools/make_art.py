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


if __name__ == "__main__":
    gelycanthrope()
    lanternmaw()
    honeyed_dead()
    mourngaze()
