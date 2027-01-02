"""Render the six 1200 × 630 link cards with Python Playwright and Chromium.

Run from the repo with python scripts/render-previews.py. Outputs are committed
so the normal site build does not depend on a browser.
"""
from base64 import b64encode
from html import escape
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "previews"

# Simple line drawings for each section, drawn in the site's accent color.
CARDS = {
    "home": ("Joongmin Shin", "I study how AI agents verify and reuse evidence from documents and videos.", ""),
    "about": ("About", "My research journey from dependency parsing to agent memory.", """
        <rect x="114" y="40" width="72" height="48" rx="10"/>
        <path d="M150 88v54H52v61m98-61h98v61m-98-61v61"/>
        <rect x="18" y="203" width="68" height="48" rx="10"/>
        <rect x="116" y="203" width="68" height="48" rx="10" class="solid"/>
        <rect x="214" y="203" width="68" height="48" rx="10"/>"""),
    "experience": ("Experience", "Research, teaching, and mentoring at Korea University and Pusan National University.", """
        <path d="M58 51v198M113 51h136M113 150h100M113 249h120"/>
        <circle cx="58" cy="51" r="18" class="solid"/>
        <circle cx="58" cy="150" r="18"/><circle cx="58" cy="249" r="18"/>"""),
    "projects": ("Projects", "Building systems for document AI, video understanding, and multilingual language modeling.", """
        <rect x="34" y="34" width="94" height="94" rx="17" class="solid"/>
        <rect x="172" y="34" width="94" height="94" rx="17"/>
        <rect x="34" y="172" width="94" height="94" rx="17"/>
        <path d="M219 182v74m-37-37h74"/>"""),
    "publications": ("Publications", "Research papers at CVPR, ACL, NeurIPS, and EMNLP on document structure and agent memory.", """
        <path d="M65 53H41v212h172v-25"/>
        <path d="M87 24h123l49 49v146H87zM210 24v49h49"/>
        <path d="M126 118h94m-94 41h61"/>"""),
    "writing": ("Writing", "Reflections on research, working with industry, and the questions behind the papers.", """
        <path d="M47 248l15-74L206 30q13-13 26 0l31 31q13 13 0 26L119 231zM179 57l57 57M62 174l57 57"/>
        <path d="M166 248h98"/>""")
}

TEMPLATE = """<!doctype html><html lang="en"><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;color:#211e1d;font-family:'Lato',sans-serif;background:#fff}
main{width:1200px;height:630px;border-top:14px solid #8c1515;padding:62px 76px 54px;
     display:grid;grid-template-rows:auto 1fr auto}
header,footer{display:flex;align-items:center;justify-content:space-between;font-size:28px;font-weight:700}
header{color:#8c1515}header span{font-weight:400;color:#655b54}
article{display:grid;grid-template-columns:1fr 308px;gap:60px;align-items:center}
h1{font-size:86px;letter-spacing:-3px;margin:0 0 24px;line-height:1.08;font-weight:900}
p{font-size:36px;line-height:1.34;color:#534d48;margin:0;text-wrap:pretty}
aside{display:grid;place-items:center;background:#f8efed;border-radius:50%;height:308px}
svg{width:222px;stroke:#8c1515;stroke-width:10;fill:#f8efed;stroke-linejoin:round;stroke-linecap:round}
.solid{fill:#8c1515}img{width:255px;height:328px;justify-self:center;border-radius:24px}
footer{border-top:2px solid #e8e3de;padding-top:24px;font-size:25px;color:#675f59}
</style><main><header>{header}<span>Korea University</span></header>
<article><div><h1>{title}</h1><p>{description}</p></div>{art}</article>
<footer>shinjm-maker.github.io</footer></main></html>"""

def render():
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1200, "height": 630})
        photo = b64encode((ROOT / "profile_picture.png").read_bytes()).decode("ascii")
        for key, (title, description, drawing) in CARDS.items():
            header = "Senior Researcher" if key == "home" else "Joongmin Shin"
            art = (f'<aside><svg viewBox="0 0 300 300">{drawing}</svg></aside>'
                   if drawing else f'<img alt="" src="data:image/png;base64,{photo}">')
            html = TEMPLATE.replace("{header}", header).replace("{title}", escape(title))
            page.set_content(html.replace("{description}", escape(description)).replace("{art}", art))
            page.evaluate("document.fonts.ready")
            if not page.evaluate("""document.body.scrollHeight === 630 &&
                  [...document.images].every(img => img.complete && img.naturalWidth > 0)"""):
                raise RuntimeError(f"Preview did not render at the expected size: {key}")
            page.screenshot(path=OUT / f"{key}.png")
        browser.close()

if __name__ == "__main__":
    render()
