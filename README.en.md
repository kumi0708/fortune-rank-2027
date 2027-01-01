# 2027 Fortune Rank Checker — unified edition

[日本語](README.md) · [Open the app](https://kumi0708.github.io/fortune-rank-2027/)

Two independent, unofficial ranking lookup modes in one repository.

| Mode | Combinations | Input |
| --- | ---: | --- |
| [TV show edition](https://kumi0708.github.io/fortune-rank-2027/tv/) | 144 | Birth date |
| [Modelpress edition](https://kumi0708.github.io/fortune-rank-2027/modelpress/) | 576 | Birth date and blood type (unknown supported) |

Choose an edition on the home page, enter input and see the corresponding published rank. The switcher returns to the home or opens the other edition. Optional X sharing links to the respective mode. Birth dates are neither submitted nor stored.

![Unified architecture](docs/integration-flow.svg)

## Original lookup screens

TV edition, before adding the common switcher:

![TV desktop](docs/desktop.jpg)

<img src="docs/mobile.jpg" width="320" alt="TV mobile">

Modelpress edition, before adding the common switcher:

![Modelpress desktop](docs/modelpress/desktop.jpg)

<img src="docs/modelpress/mobile.jpg" width="320" alt="Modelpress mobile">

## Architecture

![TV lookup flow](docs/flow.svg)

![Modelpress lookup flow](docs/modelpress/data-flow.svg)

- Static HTML/CSS/JavaScript; no backend, APIs, account registration or analytics.
- Calendar-year animal index modulo 12, conventional fixed-date Western zodiac boundaries, direct numeric rank lookup in separate 12×12 and 12×12×4 matrices.
- Unknown blood type displays four rankings in the Modelpress edition.
- Responsive console UI based on [Anime Design Skills](https://github.com/TakuroFukamizu/anime-design-skills).
- Run `python3 -m http.server 8000` for a local preview and `node test.js` for both logic suites (144 rank coverage plus 1,785 Modelpress assertions).
- [Unified browser smoke test](https://kumi0708.github.io/fortune-rank-2027/tools/ui-smoke.html) covers home and both modes across 320/390/1360px (**75 passed, 0 failed**, verified on the live site); original per-mode tests remain available.

## Attribution

- [TV show official 2027 post](https://x.com/hoeruyoru_ntv/status/2138830067690074253), checked using three supplied images on January 1, 2027.
- [Modelpress official article](https://mdpr.jp/column/detail/4902668) and [official X post](https://x.com/modelpress/status/2138651414897332633), checked January 1, 2027.

This independent tool is not endorsed by or operated by the source publishers. Their original images, article text, photos and logos are not redistributed. Ranking information is attributed to the respective source. Conventional calendar boundaries are approximate. For entertainment, not scientific prediction.

The old Modelpress-only repository has been merged here; old links point to the new dedicated mode.
