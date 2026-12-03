"""JPEG copies of the screenshots used by the deck (see build-deck.cjs)."""
import pathlib, re
from PIL import Image
here = pathlib.Path(__file__).parent
ids = dict(re.findall(r'`([0-9a-f]{32})` \| `assets/([^`]+)`', (here / 'README.md').read_text(encoding='utf8')))
out = here / 'img'; out.mkdir(exist_ok=True)
for f in (here / 'deck/project/slides').glob('*.html'):
    for h in re.findall(r'/_blob/([0-9a-f]{32})', f.read_text(encoding='utf8')):
        im = Image.open(here / 'assets' / ids[h]).convert('RGB'); im.thumbnail((1600, 1800))
        im.save(out / (pathlib.Path(ids[h]).stem + '.jpg'), 'JPEG', quality=84, optimize=True)
