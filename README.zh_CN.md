# Screenshot-Archive

<p align="right"><a href="README.zh_CN.md">简体中文</a> · <a href="README.md">English</a></p>

<p><img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-deployed-222?logo=githubpages&logoColor=white"> <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white"> <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white"> <img alt="中英双语" src="https://img.shields.io/badge/language-中文%20%7C%20English-6f42c1"></p>

> **在线作品档案。** 从 ShotX 到 SnipArc，六代截图工具。

![截图工具作品档案](assets/readme-archive.png)

## 内容

- **SnipArc** — 持续维护的 Windows 截图与标注工具
- **Shotera** — v7.0 阶段
- **SunnyCapturer** — 5.x：OCR、翻译、录屏与 GIF
- **Sunny** — 支持 OCR 与翻译的 2.x 一代
- **开源作品** — 技术公开分享与 SunnyCapturer 组织下的开源项目
- **FLIPPED** — 标注与贴图的一代
- **ShotX** — 最早的极简实验

每个条目都链接到项目页、GitHub、历史发布与平台信息；下载量在浏览器中通过 GitHub API 读取；开源作品卡片指向 SunnyCapturer 组织的 GitHub 主页。

## 目录结构

| 路径 | 用途 |
| --- | --- |
| `index.html` | 中文首页（极简杂志默认风格） |
| `en/` | 英文首页 |
| `<project>/` | 各作品档案页 |
| `preview-*.html` | 用于对比的备选视觉风格 |
| `home.css`、`styles.css` | 共享样式 |
| `release-stats.js` | GitHub 下载与版本统计 |
| `assets/` | logo、截图与品牌图标 |

## 本地预览

```bash
python -m http.server 8000
# 打开 http://localhost:8000/
```

## 部署

由 GitHub Pages 从 `main` 分支根目录发布，自定义域名写在 `CNAME`。

## 链接

| | |
| --- | --- |
| **在线站点** | https://screenshot-archive.xmuli.tech/ |
| **SnipArc** | https://sniparc.mosuzo.com/ |
| **GitHub** | https://github.com/SunnyCapturer/Screenshot-Archive |

## 联系

- **Mosuzo 工作室** — https://mosuzo.com/
- **个人 GitHub** — https://github.com/XMuli
- **QQ 反馈群** — 418103279 · https://qm.qq.com/q/ff0xkauRdm
