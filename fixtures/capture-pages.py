"""Write two small, deterministic PNGs for the raw upload suite."""
import pathlib
import re
import struct
import zlib


def chunk(name, data):
    return struct.pack(">I", len(data)) + name + data + struct.pack(">I", zlib.crc32(name + data))


output = pathlib.Path("screenshots")
output.mkdir(exist_ok=True)
badge = pathlib.Path(__file__).with_name("StatusBadge.jsx").read_text()
for state in ("ready", "waiting"):
    color = bytes.fromhex(re.search(rf'{state}Color = "#([0-9a-f]{{6}})"', badge)[1])
    width, height = 96, 48
    header = struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0)
    rows = (b"\x00" + color * width) * height
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(rows)) + chunk(b"IEND", b"")
    (output / f"{state}.png").write_bytes(png)
