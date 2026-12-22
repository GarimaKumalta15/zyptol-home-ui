"""Run before submitting: python scripts/preflight.py"""
import pathlib, re, sys
cfg = pathlib.Path("src/config.ts").read_text()
errors = [f"Missing image {p}" for p in re.findall(r'image: "/(.+?)"', cfg) if not pathlib.Path("public", p).exists()]
if not re.search(r'whatsapp: "\d{11,15}"', cfg):
    errors.append("Set store.whatsapp in src/config.ts (country code + number)")
if '"/og.png"' in pathlib.Path("index.html").read_text():
    errors.append("After deploying, make og:image a full https:// URL in index.html")
print("\n".join(errors) or "All checks passed")
sys.exit(bool(errors))
