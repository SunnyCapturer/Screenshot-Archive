# Screenshot-Archive

<p align="right"><a href="README.md">English</a> · <a href="README.zh_CN.md">简体中文</a></p>

<p><img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-deployed-222?logo=githubpages&logoColor=white"> <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white"> <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white"> <img alt="bilingual" src="https://img.shields.io/badge/language-中文%20%7C%20English-6f42c1"></p>

> **Live archive.** Six generations of screenshot tools, from ShotX to SnipArc.

![Screenshot archive](assets/readme-archive.png)

## What's inside

- **SnipArc** — the active Windows screenshot and annotation tool
- **Shotera** — the v7.0 generation
- **SunnyCapturer** — 5.x: OCR, translation, recording and GIF
- **Sunny** — the 2.x generation with OCR and translation
- **Open-source works** — technical sharing and open projects from the SunnyCapturer organization
- **FLIPPED** — the annotation and pinning generation
- **ShotX** — the first minimal experiment

Each entry links to its project page, GitHub, releases and platform details. Download counts are read from the GitHub API in the browser. The open-source card links to the SunnyCapturer organization on GitHub.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Chinese homepage (editorial default style) |
| `en/` | English homepage |
| `<project>/` | Per-project archive pages |
| `preview-*.html` | Alternate visual styles for comparison |
| `home.css`, `styles.css` | Shared styles |
| `release-stats.js` | GitHub download and release counts |
| `assets/` | Logos, screenshots and brand icons |

## Local preview

```bash
python -m http.server 8000
# open http://localhost:8000/
```

## Deployment

Static files served by GitHub Pages from the `main` branch root, with the custom domain in `CNAME`.

## Links

| | |
| --- | --- |
| **Live site** | https://screenshot-archive.xmuli.tech/ |
| **SnipArc** | https://sniparc.mosuzo.com/ |
| **GitHub** | https://github.com/SunnyCapturer/Screenshot-Archive |

## Contact

- **Mosuzo Studio** — https://mosuzo.com/
- **GitHub** — https://github.com/XMuli
- **QQ group** — 418103279 · https://qm.qq.com/q/ff0xkauRdm
