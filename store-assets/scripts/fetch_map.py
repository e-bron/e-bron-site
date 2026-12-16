"""Stitch a small OpenStreetMap area around central Baku for the map screenshot.

Light use of tile.openstreetmap.org (30 tiles, once); the screenshot carries
the required "© OpenStreetMap" attribution.
"""
import io, json, math, sys, time, urllib.request
from pathlib import Path
from PIL import Image

Z = 14
CENTER = (40.3870, 49.8460)  # lat, lng
COLS, ROWS = 5, 6
OUT = Path(sys.argv[1])

def world_px(lat, lng, z=Z):
    n = 256 * 2 ** z
    x = (lng + 180) / 360 * n
    s = math.sin(math.radians(lat))
    y = (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n
    return x, y

cx, cy = world_px(*CENTER)
tx0 = int(cx // 256) - COLS // 2
ty0 = int(cy // 256) - ROWS // 2
img = Image.new("RGB", (COLS * 256, ROWS * 256))
for j in range(ROWS):
    for i in range(COLS):
        url = f"https://tile.openstreetmap.org/{Z}/{tx0 + i}/{ty0 + j}.png"
        req = urllib.request.Request(url, headers={"User-Agent": "e-bron-store-screenshots/1.0"})
        with urllib.request.urlopen(req, timeout=30) as r:
            img.paste(Image.open(io.BytesIO(r.read())).convert("RGB"), (i * 256, j * 256))
        time.sleep(0.2)
img.save(OUT / "map.png")
# where the stitched image's top-left sits in world pixels, for placing pins
(OUT / "map.json").write_text(json.dumps({"z": Z, "x0": tx0 * 256, "y0": ty0 * 256,
                                         "w": COLS * 256, "h": ROWS * 256}))
print("ok", img.size)
