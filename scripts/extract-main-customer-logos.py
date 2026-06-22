from pathlib import Path

from PIL import Image


source = Path("public/assets/brief/catalog/main-customer-06.png")
output_dir = Path("public/assets/brief/customers")
output_dir.mkdir(parents=True, exist_ok=True)

image = Image.open(source).convert("RGB")

crops = {
    "volvo": (455, 555, 765, 855),
    "ningbo-xiecheng": (760, 470, 1090, 690),
    "ford": (1310, 695, 1665, 965),
    "midea": (1640, 555, 1970, 805),
    "zhongding-group": (405, 1065, 880, 1195),
    "zeekr": (1455, 1045, 2165, 1175),
}

for name, box in crops.items():
    crop = image.crop(box)
    canvas = Image.new("RGB", (crop.width + 80, crop.height + 60), "white")
    canvas.paste(crop, (40, 30))
    target = output_dir / f"{name}.png"
    canvas.save(target, optimize=True)
    print(f"{target.as_posix()} {canvas.size[0]}x{canvas.size[1]}")
