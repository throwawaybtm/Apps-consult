"""JPEG copies of the screenshots the SOP uses (Chromium keeps JPEG as-is in the PDF, so it stays small)."""
import pathlib, re
from PIL import Image
here = pathlib.Path(__file__).parent
out = here / 'img'; out.mkdir(exist_ok=True)
for name in re.findall(r'\]\(img/([\w-]+)\.jpg\)', (here / 'sop-penggunaan.md').read_text(encoding='utf8')):
    im = Image.open(here.parent / 'presentation' / 'assets' / f'{name}.webp').convert('RGB')
    if name == 'dashboard': im = im.crop((0, 0, im.width, 1450))
    im.thumbnail((1500, 1800))
    im.save(out / f'{name}.jpg', 'JPEG', quality=82, optimize=True)
    print(name, im.size)
