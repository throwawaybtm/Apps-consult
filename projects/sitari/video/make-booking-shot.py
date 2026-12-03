"""Crops the room-booking part of the NOTIFIKASI tab for scene S7Notifikasi."""
import pathlib
from PIL import Image
here = pathlib.Path(__file__).parent
im = Image.open(here.parent / 'presentation/assets/visit-notifikasi-crop.webp').convert('RGB')
w, h = im.size
top = Image.new('RGB', (w, int(h * 0.22)), 'white')
top.paste(im.crop((0, 0, w, int(h * 0.22))))
im.crop((0, int(h * 0.50), w, h)).save(here / 'public/shots/visit-booking.webp', 'WEBP', quality=90)
