from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1200, 630
SANS = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf"
MONO = "/usr/share/fonts/pickle-hwp/NotoSansMonoCJKkr-Regular.ttf"

def f(size, path=SANS):
    return ImageFont.truetype(path, size)

def bold(d, xy, text, font, fill, sw=1):
    d.text(xy, text, font=font, fill=fill, stroke_width=sw, stroke_fill=fill)

img = Image.new("RGB", (W, H), "#0C0C0A")
glow = Image.new("RGB", (W, H), "#0C0C0A")
gd = ImageDraw.Draw(glow)
gd.ellipse([-260, -420, 620, 460], fill=(38, 46, 12))
gd.ellipse([760, 320, 1500, 1000], fill=(46, 18, 12))
glow = glow.filter(ImageFilter.GaussianBlur(140))
img = Image.blend(img, glow, 0.95)
d = ImageDraw.Draw(img)

# ---- left copy
d.text((80, 118), "D D A K S A N G   S T O R E", font=f(19, MONO), fill="#D8FF3E")
bold(d, (78, 156), "2026", f(84), "#F8F4EA", 2)
bold(d, (78, 252), "나의 떡상 영수증", f(78), "#F8F4EA", 2)

d.text((80, 372), "2025년 연말 결산 · 2026년 내 인생 청구서", font=f(27), fill=(176, 170, 154))
d.text((80, 418), "8문항 30초, 나의 떡상 확률은 몇 %?", font=f(27), fill=(176, 170, 154))

pill = Image.new("RGBA", (336, 58), (0, 0, 0, 0))
pd = ImageDraw.Draw(pill)
pd.rounded_rectangle([0, 0, 335, 57], radius=28, fill=(216, 255, 62, 255))
img.paste(pill, (80, 492), pill)
d.text((108, 507), "지금 무료로 발급받기 →", font=f(25), fill="#10120A")

# ---- receipt mock
rx, ry, rw, rh = 792, 62, 328, 462
paper = Image.new("RGBA", (rw, rh + 12), (0, 0, 0, 0))
pdx = ImageDraw.Draw(paper)
pdx.rectangle([0, 0, rw - 1, rh], fill=(248, 244, 234, 255))
tooth = 12
x = 0
pts = []
while x < rw:
    pts.append((x + tooth / 2, rh + 11))
    pts.append((x + tooth, rh))
    x += tooth
pdx.polygon([(0, rh)] + pts + [(rw, rh)], fill=(248, 244, 234, 255))
img.paste(paper, (rx, ry), paper)
d = ImageDraw.Draw(img)

pad = 26
cw = rw - pad * 2
ox, oy = rx + pad, ry + 24
d.text((ox, oy), "DDAKSANG STORE", font=f(12, MONO), fill="#8B8677")
d.text((ox + cw - 96, oy), "NO. 2026-1217", font=f(11, MONO), fill="#8B8677")
d.line([(ox, oy + 24), (ox + cw, oy + 24)], fill=(206, 200, 185), width=1)

bold(d, (ox, oy + 40), "2026 나의 떡상 영수증", f(22), "#12120E", 0)
d.text((ox, oy + 74), "2025 연말 결산 · 2026 인생 청구서", font=f(12), fill=(126, 121, 106))

d.text((ox, oy + 110), "유형", font=f(11, MONO), fill=(152, 147, 132))
bold(d, (ox, oy + 128), "도파민 과다 지출형 탕진러", f(18), "#12120E", 0)
d.text((ox, oy + 156), "#즉시지출  #새벽배달  #카드값폭탄", font=f(11), fill=(110, 106, 92))

d.text((ox, oy + 190), "2026 떡상 확률", font=f(11, MONO), fill=(152, 147, 132))
bold(d, (ox, oy + 206), "88.7%", f(42, MONO), "#12120E", 0)

bx, by = ox, oy + 264
on = 19
for i in range(24):
    d.rectangle([bx + i * 11, by, bx + i * 11 + 8, by + 9],
                fill=(18, 18, 14) if i < on else (224, 219, 206))

d.line([(ox, oy + 290), (ox + cw, oy + 290)], fill=(206, 200, 185), width=1)
rows = [("즉시지출", "128,000"), ("새벽배달", "46,500"), ("카드값폭탄", "88,900")]
for i, (label, val) in enumerate(rows):
    yy = oy + 302 + i * 21
    d.text((ox, yy), label, font=f(12), fill=(60, 57, 48))
    d.text((ox + cw - 58, yy), val, font=f(12, MONO), fill=(60, 57, 48))

bold(d, (ox, oy + 372), "합계  263,400원", f(15), "#12120E", 0)

bx2 = ox
seed = 7
while True:
    seed = (seed * 1103515245 + 12345) & 0x7FFFFFFF
    w = 1 + seed % 3
    if bx2 + w > ox + cw:
        break
    d.rectangle([bx2, oy + 396, bx2 + w, oy + 424], fill=(18, 18, 14))
    bx2 += w + 2

d.text((rx + pad, ry + rh + 20), "channe9079-lab.github.io/2026-receipt", font=f(13, MONO), fill=(124, 120, 108))

img.save("work/2026-receipt-web/assets/og.png", optimize=True)
print("saved", img.size)
