# 圣诞九日敬礼

[打开祈祷页](https://yanlvlab.github.io/christmas-novena/)

网站按访客设备的本地日期选择当日祈祷。标准模式为 12 月 17 日至 25 日，平安夜模式为 12 月 16 日至 24 日。其他日期可预览任意一日。选择蜡烛即可进入经文，点击段落或「下一段」可逐段诵读。完成后可点亮蜡烛，生成纪念卡。

进度、字号与模式保存在浏览器本地。两种日期模式沿用相同的年度进度，例如 `christmas_novena_2026`。背景音乐默认关闭，点击音符可播放或停止本地合成的《平安夜》。

顶部语言菜单支持简体中文、繁體中文和 English，三种语言共用进度。英文祷文依据本项目中文原文翻译，供个人敬礼参考。点烛时会显示火焰动画，系统开启减少动态效果时改用静态提示。

## 运行与发布

纯静态站点，无需构建。可在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 <http://127.0.0.1:8000/>。直接打开本地 HTML 时，纪念卡使用不带插画的版本。

GitHub Pages 从 `main` 分支根目录发布。部署时请保留 `index.html`、`novena.css`、`translations.js`、`english.js`、`assets/` 和 `.nojekyll`。

- `assets/nativity.webp` 为本项目生成的圣诞夜插画。
- `assets/novena.woff2` 为 Noto Serif SC 的网页子集，授权见 [OFL.txt](assets/OFL.txt)。新增文字缺少字形时，浏览器会使用系统字体。
