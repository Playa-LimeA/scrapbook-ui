"""Rebuild the offline picker from the Markdown index and the trusted SVG files."""
import json
import re
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "references/icon-library.md"
PAGE = INDEX.with_suffix(".html")
ROW = re.compile(r"\| \[([^\]]+)\]\(\.\./(assets/[a-z0-9/-]+\.svg)\) \| ([^|]+?) \| ([^|]+?) \|")
START = '<script id="catalog" type="application/json">'


def collect():
    catalog, seen = [], set()
    for number, line in enumerate(INDEX.read_text(encoding="utf-8").splitlines(), 1):
        if not line.startswith("| ["):
            continue
        match = ROW.fullmatch(line.strip())
        if not match:
            raise ValueError(f"第 {number} 行格式有误")
        name, path, group, terms = match.groups()
        if path in seen:
            raise ValueError(f"重复登记 {path}")
        seen.add(path)
        svg = (ROOT / path).read_text(encoding="utf-8")
        root = ElementTree.fromstring(svg)
        if root.tag != "{http://www.w3.org/2000/svg}svg" or not root.get("viewBox"):
            raise ValueError(f"请检查 SVG 根元素和 viewBox  {path}")
        for el in root.iter():
            if el.tag.split("}")[-1] in {"script", "foreignObject"}:
                raise ValueError(f"仅收录静态 SVG  {path}")
            for key, value in el.attrib.items():
                key = key.split("}")[-1].lower()
                if key.startswith("on") or (key in {"href", "src"} and not value.startswith("#")):
                    raise ValueError(f"请移除事件或外部引用  {path}")
        catalog.append(dict(name=name, path=path, group=group, terms=terms, svg=svg))
    actual = {f.relative_to(ROOT).as_posix() for f in (ROOT / "assets").rglob("*.svg")}
    if actual != seen or not catalog:
        raise ValueError(f"请核对素材和索引  {sorted(actual ^ seen)}")
    return catalog


def main():
    catalog = collect()
    data = json.dumps(catalog, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
    html = PAGE.read_text(encoding="utf-8")
    head, start, rest = html.partition(START)
    _, end, tail = rest.partition("</script>")
    if not start or not end or html.count(START) != 1:
        raise ValueError("无法定位唯一的 catalog 数据块")
    updated = head + start + data + end + tail
    if updated != html:
        tmp = PAGE.with_suffix(".html.tmp")
        tmp.write_bytes(updated.encode("utf-8"))
        tmp.replace(PAGE)
    print(f"已核对 {len(catalog)} 个图形，{len({x['group'] for x in catalog})} 个分类。")


if __name__ == "__main__":
    main()
