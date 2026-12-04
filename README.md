# Fan Yang: Academic Homepage

一个简洁、英文、响应式的学术个人主页。内容依据 `Yang_Fan_CV.pdf` 整理，采用暖白、石墨灰和陶土色配色与左侧分栏排版，同时使用常规、克制的 Roboto 与 Roboto Serif 字体。

## 页面结构

- **About**: 个人简介、研究兴趣
- **Research**: 研究方向、工作论文摘要、项目荣誉与会议报告，以及进行中的研究
- **Education**: 教育经历、学术荣誉、工具与语言
- **Teaching**: 在清华大学担任助教的课程
- **Beyond Research**: 钢琴与音乐技术工程辅修经历
- **Contact**: 邮箱、地址、院系与项目信息

主页不包含 Latest news、Publications、Updates 等独立板块。两个 working paper 的摘要来自论文手稿；*Navigating an Ambivalent Advantage* 的摘要依据 proposal 更新，*IPR Fragmentation and the Value of Coordination* 的摘要依据 MLC 论文更新，*Polishing the Extremes* 的摘要依据 book chapter 的结论与章节 framing 更新，可在 `index.html` 中随时替换。

## 本地预览

```bash
cd D:/webpage
python -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 文件结构

```
.
├── index.html                主页
├── assets/
│   ├── styles.css            页面样式
│   ├── main.js               导航与滚动高亮
│   ├── favicon.svg           浏览器图标
│   ├── Yang_Fan_CV.pdf       原始 CV
│   ├── profile.jpg           个人照片
│   └── fonts/
│       ├── roboto-latin.woff2
│       ├── roboto-serif-latin.woff2
│       ├── roboto-LICENSE.txt
│       └── roboto-serif-OFL.txt
└── README.md
```

字体已本地化，不依赖 Google Fonts，因此在国内网络环境下也能正常显示。

## 更新内容

页面内容全部直接写在 `index.html` 中：

- **个人信息、研究简介**：`<section class="hero">`
- **研究方向与项目**：`<section id="research">`，包含研究概述、工作论文、项目荣誉、会议报告与进行中的研究
- **教学经历**：`<section id="teaching">` 中的 `course-list`
- **教育、荣誉、技能**：`<section id="education">`
- **个人兴趣**：`<section id="beyond">`
- **联系方式**：`<section id="contact">`
- **CV 链接**：搜索 `assets/Yang_Fan_CV.pdf`，页头与首屏各有一处

如果 CV 有更新，只需用新 PDF 覆盖 `assets/Yang_Fan_CV.pdf`。页面中的 CV 链接会自动指向新版本。

### 更换头像

首屏照片位于 `assets/profile.jpg`，页面中显示为 3:4 竖版比例。更换时直接用同名的新照片覆盖即可；建议先裁剪成 3:4 比例，并将宽度控制在 900px 左右。

## 样式

主要颜色定义在 `assets/styles.css` 顶部：

```css
--paper: #f7f7f4;
--ink: #222628;
--forest: #3b4340;
--accent: #9e4e34;
```

- 标题字体：Roboto Serif（常规字重，不使用斜体）
- 正文与界面字体：Roboto
- 字体文件位于 `assets/fonts/`，随附许可证文本

## 功能

- 吸顶导航与移动端折叠菜单
- 滚动位置对应的导航高亮
- 键盘焦点样式、跳转链接与语义化标题层级
- 响应式布局，适配桌面与手机
- 简洁的打印样式

## 部署

纯静态网站，不需要构建步骤，可直接部署到 GitHub Pages、Netlify、Vercel 或任意静态托管服务。
