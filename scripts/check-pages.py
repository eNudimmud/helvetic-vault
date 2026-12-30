"""Check the rendered site, including links in closed disclosures. No npm plugin required."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
import xml.etree.ElementTree as ET
import os
import json
import re

dist = Path("dist")
site = os.getenv("SITE_URL", "https://enudimmud.github.io").rstrip("/")
base = os.getenv("BASE_PATH", "/helvetic-vault").rstrip("/") + "/"
root = site + base
pages = {}


class Scan(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = []
        self.graph = []
        self.feed(path.read_text())

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def handle_data(self, data):
        if (
            self.tags
            and self.tags[-1][1].get("type") == "application/ld+json"
            and data.strip()
        ):
            self.graph = json.loads(data)["@graph"]

    def values(self, tag, attr):
        return [a[attr] for t, a in self.tags if t == tag and attr in a]

    def links(self, rel):
        return {
            a.get("hreflang"): a["href"]
            for t, a in self.tags
            if t == "link" and a.get("rel") == rel
        }


for path in dist.rglob("*.html"):
    url = root + str(path.relative_to(dist)).removesuffix("index.html")
    pages[url] = Scan(path)

assert pages[root].links("canonical")[None] == root + "fr/"
assert root + "fr/" in [urljoin(root, a) for a in pages[root].values("a", "href")]
sitemap = ET.parse(dist / "sitemap.xml")
urls = {
    item.findtext("{*}loc"): {
        a.get("hreflang"): a.get("href") for a in item.findall("{*}link")
    }
    for item in sitemap.findall("{*}url")
}
assert len(urls) >= 45 and len(urls) % 3 == 0
assert root + "sitemap.xml" in (dist / "robots.txt").read_text()
manuals = {root + lang + "/academy.txt" for lang in ["fr", "de", "en"]}
index = re.findall(r"\]\((https?://[^)]+)\)", (dist / "llms.txt").read_text())
assert len(set(index)) == 24 and manuals <= set(index) <= set(urls) | manuals
courses = []
titles = set()
for url, page in pages.items():
    if url in urls:
        meta = {
            a.get("property", a.get("name")): a.get("content")
            for t, a in page.tags
            if t == "meta"
        }
        assert meta["og:url"] == url and meta["og:description"] == meta["description"]
        assert meta["og:title"] not in titles and meta["og:title"].strip()
        titles.add(meta["og:title"])
        assert (
            meta["og:image"].startswith(root)
            and (dist / meta["og:image"][len(root) :]).is_file()
        )
        org, web = page.graph
        assert org["@id"] == web["publisher"]["@id"]
        assert web["url"] == url and web["inLanguage"] == page.values("html", "lang")[0]
        assert (
            web["name"] == meta["og:title"]
            and web["description"] == meta["description"]
        )
        item = web.get("mainEntity", {})
        if item.get("@type") == "Course":
            courses.append(url)
            assert item["isAccessibleForFree"] and len(item["hasPart"]) == 9
            course = (dist / url[len(root) :].split("/")[0] / "academy.txt").read_text()
            for n, part in enumerate(item["hasPart"], 1):
                section = f"ch-{n:02}"
                assert (
                    section in page.values("h2", "id")
                    and part["url"] == url + "#" + section
                )
                assert part["url"] in course and part["name"] in course
        langs = page.links("alternate")
        assert (
            set(langs) == {"fr-CH", "en", "de-CH", "x-default"} and langs == urls[url]
        ), url
        assert langs["x-default"] == langs["fr-CH"]
        assert (
            langs[page.values("html", "lang")[0]]
            == url
            == page.links("canonical")[None]
        ), url
        assert all(pages[x].links("alternate") == langs for x in langs.values())
        assert sum(t == "h1" for t, _ in page.tags) == 1, url
    else:
        assert url in [root, root + "404.html"] or url.endswith("/diagnostic/"), url
        if url.endswith("/diagnostic/"):
            assert page.links("canonical")[None] in urls
    for tag, attr in [
        ("a", "href"),
        ("link", "href"),
        ("img", "src"),
        ("script", "src"),
    ]:
        for link in page.values(tag, attr):
            full = urljoin(url, link)
            if not full.startswith(site + "/"):
                continue
            target = urlsplit(full)
            assert target.path.startswith(base), (url, link)
            path = unquote(target.path[len(base) :])
            if path.endswith("/") or not path:
                dest = site + target.path
                assert dest in pages, (url, link)
                if target.fragment:
                    assert any(
                        a.get("id") == unquote(target.fragment)
                        for t, a in pages[dest].tags
                    ), (url, link)
            else:
                assert (dist / path).is_file(), (url, link)
assert set(urls) <= set(pages) and len(courses) == 3
print(
    f"{len(pages)} HTML, {len(urls)} canonical, alternates, fragments and assets OK ({root})"
)
