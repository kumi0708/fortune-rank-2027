# 2027 Fortune Rank Checker
[日本語](README.md) · [Open web app](https://kumi0708.github.io/fortune-rank-2027/)

Enter your birth date to look up your animal year, Western zodiac sign and 2027 fortune rank among 144 combinations. Share only the result to X; birth dates are neither submitted nor stored.

![Lookup flow](docs/flow.svg)

[Responsive browser smoke test](https://kumi0708.github.io/fortune-rank-2027/tools/ui-smoke.html): 320/390/1360px.

## Live screenshots

![Desktop](docs/desktop.jpg)

<img src="docs/mobile.jpg" width="320" alt="Mobile result">

33 browser assertions passed, zero failed, across 320/390/1360px.

## Implementation
- Static HTML, CSS and JavaScript, no backend, API or build dependencies.
- Gregorian calendar year modulo 12; conventional fixed-date zodiac boundaries; 12 × 12 direct rank lookup.
- Run `node test.js` for permutation, leap year, invalid dates and zodiac boundary tests.
- Run `python3 -m http.server 8000` for local preview.
- Original console-inspired design based on [Anime Design Skills](https://github.com/TakuroFukamizu/anime-design-skills).

## Attribution
Unofficial fan-made tool. Source ranking: [Ueda to Onna ga Hoeru Yoru official 2027 post](https://x.com/hoeruyoru_ntv/status/2138830067690074253), checked against the three supplied images on January 1, 2027. No program logo or original images are redistributed. Ranking rights remain with their respective holders. For entertainment only; zodiac cusp conventions can vary.
