#!/usr/bin/env python3
"""Build a searchable Pages hub and preserve every website under its slug URL."""
import html
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "public-site"
PROJECT_ROOTS = ((ROOT / "websites", "Website", "websites"), (ROOT / "applications", "Application", "applications"))

def main():
    if DEST.exists():
        shutil.rmtree(DEST)
    DEST.mkdir(parents=True)
    cards = []
    projects = []
    for base, category, prefix in PROJECT_ROOTS:
        for project in sorted(base.glob("day-*")):
            metadata = project / "project.json"
            index = project / "index.html"
            if not metadata.is_file() or not index.is_file():
                continue
            data = json.loads(metadata.read_text(encoding="utf-8"))
            slug = re.sub(r"[^a-z0-9-]", "", str(data.get("slug", project.name.split("-", 2)[-1])).lower())
            if not slug:
                continue
            route = f"{prefix}/{slug}"
            shutil.copytree(project, DEST / route)
            title = html.escape(str(data.get("project_name", slug)))
            description = html.escape(str(data.get("problem", "")))
            projects.append((route, title, category))
            cards.append(f'<article class="card" data-search="{title.lower()} {description.lower()} {category.lower()}"><p class="tag">{category}</p><h2>{title}</h2><p>{description}</p><a class="button" href="{html.escape(route)}/">Open live demo</a></article>')
    for index, (route, title, category) in enumerate(projects):
        nav = ['<a href="../../">All projects</a>']
        if index:
            prev_route, prev_title, _ = projects[index - 1]
            nav.append(f'<a href="../../{html.escape(prev_route)}/">← Previous: {prev_title}</a>')
        if index + 1 < len(projects):
            next_route, next_title, _ = projects[index + 1]
            nav.append(f'<a href="../../{html.escape(next_route)}/">Next: {next_title} →</a>')
        target = DEST / route / "index.html"
        markup = '<nav class="portfolio-nav" aria-label="Project navigation">' + "".join(nav) + "</nav>"
        page = target.read_text(encoding="utf-8")
        if "</body>" in page.lower():
            match = re.search(r"</body\s*>", page, re.I)
            page = page[:match.start()] + markup + page[match.start():]
        target.write_text(page, encoding="utf-8")
    document = '''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Amala's collection of useful websites."><title>Amala | Website Studio</title><style>
:root{font-family:Inter,system-ui,sans-serif;color:#18352e;background:#f5f3ec}*{box-sizing:border-box}body{margin:0}.hero{padding:4rem max(6vw,1rem);color:#fff;background:linear-gradient(130deg,#075b45,#0b8f69 65%,#eda45f)}h1{font-size:clamp(2.5rem,7vw,5rem);margin:.5rem 0}.hero p{max-width:620px;font-size:1.15rem}.wrap{width:min(1100px,90%);margin:-1.5rem auto 4rem;position:relative}.search{width:100%;padding:1rem;border:1px solid #cad5cc;border-radius:.9rem;font-size:1rem;box-shadow:0 .5rem 2rem #1232}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:1.1rem;margin-top:1.5rem}.card{background:white;border:1px solid #dae1d9;border-radius:1rem;padding:1.4rem;box-shadow:0 .5rem 2rem #1231}.tag{font-size:.75rem;text-transform:uppercase;letter-spacing:.12em;color:#087f5b;font-weight:800}.card p{line-height:1.55}.button{display:inline-block;padding:.7rem 1rem;border-radius:.6rem;background:#087f5b;color:white;text-decoration:none;font-weight:800}.empty{padding:2rem;text-align:center}@media(max-width:600px){.hero{padding-top:3rem}}
</style></head><body><header class="hero"><p>AMALA · DAILY BUILDS</p><h1>Small ideas.<br>Useful websites.</h1><p>A growing collection of simple tools built to solve everyday problems. Choose one to open its live demo.</p></header><main class="wrap"><label for="search">Find a project</label><input id="search" class="search" type="search" placeholder="Search websites..."><section class="grid" id="projects">__CARDS__</section><p id="empty" class="empty" hidden>No matching websites yet.</p></main><script>const search=document.querySelector('#search'),cards=[...document.querySelectorAll('.card')],empty=document.querySelector('#empty');search.addEventListener('input',()=>{const q=search.value.trim().toLowerCase();let n=0;for(const card of cards){const show=card.dataset.search.includes(q);card.hidden=!show;if(show)n++}empty.hidden=n>0});</script></body></html>'''.replace("__CARDS__", "\n".join(cards) if cards else '<p>No websites published yet.</p>')
    (DEST / "index.html").write_text(document, encoding="utf-8")

if __name__ == "__main__":
    main()
