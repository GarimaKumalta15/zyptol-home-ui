"""Draws the original mandala ornament. Run: python scripts/motifs.py"""
import pathlib

def ring(count, shape):
    return "".join(f'<g transform="rotate({i * 360 / count:.2f})">{shape}</g>' for i in range(count))

art = (ring(32, '<path d="M0-196C12-182 12-170 0-160C-12-170-12-182 0-196Z"/>')
       + '<circle r="158"/><circle r="150" stroke-dasharray="2 7"/>'
       + ring(16, '<path d="M0-146C30-122 26-96 0-82C-26-96-30-122 0-146ZM0-130C13-116 12-102 0-93C-12-102-13-116 0-130Z"/>')
       + '<circle r="80"/>' + ring(12, '<path d="M0-76C16-56 14-36 0-24C-14-36-16-56 0-76Z"/><circle cy="-70" cx="18" r="3"/>')
       + '<circle r="22"/><circle r="10"/>')
pathlib.Path("public/mandala.svg").write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -200 400 400" fill="none" stroke="#b8842f" stroke-width="1.6">{art}</svg>')
