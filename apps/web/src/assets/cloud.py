from PIL import Image
im = Image.open("hero-bg.png").convert("RGB")
w, h = im.size

def bright(p):
    return p[0] > 215 and p[1] > 225 and p[2] > 235

# leftmost / rightmost cloud-ish pixel per row band
for y in range(0, h, 128):
    row = [im.getpixel((x, y)) for x in range(w)]
    xs = [x for x, p in enumerate(row) if bright(p)]
    if xs:
        print("row", y, "clouds x:", xs[0], "-", xs[-1], "| margins L", xs[0], "R", w - 1 - xs[-1])

cols = []
for x in range(w):
    found = False
    for y in range(0, h, 8):
        if bright(im.getpixel((x, y))):
            found = True
            break
    cols.append(found)
print("first cloud column:", cols.index(True), "last:", len(cols) - 1 - cols[::-1].index(True))

# hero box: page max 1440 wide, height 836
for cw in (1137, 1285, 1355, 1425, 1440):
    scale = max(cw / w, 836 / h)
    disp_w = w * scale
    crop = (disp_w - cw) / 2
    print(f"hero {cw}px -> scale {scale:.4f}, rendered {disp_w:.0f}px, crop each side {crop:.0f}px, cloud margin after crop {cols.index(True)*scale - crop:.0f}px")
