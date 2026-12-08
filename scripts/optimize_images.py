from pathlib import Path
from PIL import Image

image_dir = Path(__file__).resolve().parents[1] / "public" / "images"
source_dir = Path(__file__).resolve().parents[2] / "image-sources"
source_dir.mkdir(exist_ok=True)

for source in sorted(image_dir.glob("*.jpg")):
    target = source.with_suffix(".webp")
    with Image.open(source) as image:
        image.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
        image.save(target, "WEBP", quality=82, method=6)
    source.replace(source_dir / source.name)
    print(f"{target.name}: {target.stat().st_size // 1024} KB")
