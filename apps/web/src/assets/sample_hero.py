from PIL import Image
im = Image.open("hero-bg.png").convert("RGB")
w, h = im.size
print("size", w, h, "aspect", round(w/h, 4))
print("bottom rows:")
for y in (h-1, h-4, h-10, h-30):
    row = [im.getpixel((x, y)) for x in (0, w//4, w//2, 3*w//4, w-1)]
    print(y, row)
print("left col x=0..80 at mid height:")
print([im.getpixel((x, h//2)) for x in (0, 10, 20, 30, 40, 50, 60, 70, 80)])
print("right col:")
print([im.getpixel((x, h//2)) for x in (w-1, w-10, w-20, w-30, w-40, w-50, w-60, w-70, w-80)])
