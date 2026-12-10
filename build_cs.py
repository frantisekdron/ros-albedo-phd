#!/usr/bin/env python3
"""Česká verze stránky: z index.html + papers.js a překladů i18n/cs_index.json, i18n/cs_papers.json
sestaví cs.html + papers.cs.js (přepínač EN | CS v horní liště).

Spouštět po KAŽDÉ úpravě anglické verze, před commitem:
    python3 build_cs.py
Skončí chybou, když některý anglický text z překladů ve zdroji už není (byl upraven) –
pak v i18n/*.json opravit "en" a doplnit "cs". Na konci vypíše podezřelé zbytky angličtiny.
"""
import json, os, re, sys

H = os.path.dirname(os.path.abspath(__file__))
STOP = re.compile(r"\b(the|and|with|from|which|that|of|is|are|for|to|in|on|by|than|before|after)\b")


def load(name):
    return json.load(open(os.path.join(H, "i18n", name), encoding="utf-8"))


def apply(src, pairs, name):
    errs = []
    for p in pairs:
        n = src.count(p["en"])
        if n == 0 or (n > 1 and not p.get("all")):
            errs.append(f"{name}: {n}× „{p['en'][:80]}“")
    out = src
    for p in sorted(pairs, key=lambda p: -len(p["en"])):
        out = out.replace(p["en"], p["cs"]) if p.get("all") else out.replace(p["en"], p["cs"], 1)
    return out, errs


def fixed(out, pairs, name, errs):
    for a, b, allx in pairs:
        if a not in out:
            errs.append(f"{name}: pevná náhrada nenalezena „{a[:60]}“")
        out = out.replace(a, b) if allx else out.replace(a, b, 1)
    return out


def leftovers(text, name):
    segs = re.findall(r">([^<>{}]{25,})<", text)
    segs += re.findall(r"(?:data-tip|aria-label|placeholder|title)=\"([^\"]{25,})\"", text)
    segs += re.findall(r"'([^'\n]{30,})'", text) + re.findall(r"`([^`]{30,})`", text)
    hits = [s.strip() for s in segs if len(STOP.findall(s)) >= 3 and "function" not in s and "=>" not in s]
    for s in hits[:40]:
        print(f"  ? {name}: {s[:110]}")
    return len(hits)


def main():
    idx = open(os.path.join(H, "index.html"), encoding="utf-8").read()
    pap = open(os.path.join(H, "papers.js"), encoding="utf-8").read()
    cs_idx, e1 = apply(idx, load("cs_index.json"), "index.html")
    cs_pap, e2 = apply(pap, load("cs_papers.json"), "papers.js")
    errs = e1 + e2
    cs_idx = fixed(cs_idx, [
        ('<html lang="en">', '<html lang="cs">', False),
        ("'en-GB'", "'cs-CZ'", True),
        ('src="papers.js?', 'src="papers.cs.js?', False),
        ('aria-label="Language"', 'aria-label="Jazyk"', False),
        ('<b aria-current="true">EN</b><a href="cs.html" hreflang="cs" lang="cs" data-tip="Česká verze stránky">CS</a>',
         '<a href="index.html" hreflang="en" lang="en" data-tip="English version of this page">EN</a><b aria-current="true">CS</b>', False),
    ], "index.html", errs)
    open(os.path.join(H, "cs.html"), "w", encoding="utf-8").write(cs_idx)
    open(os.path.join(H, "papers.cs.js"), "w", encoding="utf-8").write(cs_pap)
    print("cs.html + papers.cs.js zapsány")
    body = re.sub(r"<style>.*?</style>", "", cs_idx, flags=re.S)
    n = leftovers(body, "cs.html") + leftovers(cs_pap.split("const ART=", 1)[-1], "papers.cs.js")
    print(f"podezřelé zbytky angličtiny: {n}")
    if errs:
        print("CHYBY v překladech (anglický text se ve zdroji změnil):")
        for e in errs:
            print("  -", e)
        sys.exit(1)


if __name__ == "__main__":
    main()
