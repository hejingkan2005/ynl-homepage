# AGENTS.md

面向在本仓库工作的 AI 代理与开发者。开始修改前请完整阅读。

## 项目定位

悦妳莱·科技美肤空间的静态品牌官网，当前为 7 个独立 HTML 页面，面向女性美容护理客群。
线上地址：https://www.yuenilai.com

## 技术事实

- 原生 HTML5 + CSS + JavaScript，无框架、无构建步骤、无 npm 依赖。
- 不做打包。修改源文件后直接部署。
- 页面为独立 HTML，共享样式 `assets/css/style.css` 与脚本 `assets/js/main.js`。
- 字体来自 Google Fonts（Cormorant Garamond、Noto Serif SC、Noto Sans SC），并配置了系统字体回退。
- 所有页面通过相对路径互相链接，路由即目录（例如 `/about/` → `about/index.html`）；原面部护理与皮肤管理子页已合并到 `services/index.html` 的对应锚点。

## 常用命令

本地预览（仓库根目录）：

```powershell
python -m http.server 5173
```

发布版本并部署到腾讯云 Lighthouse：

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\release.ps1 -Version 1.0.0
```

`release.ps1` 会更新 `VERSION` 与全部页脚的 `data-site-version`，提交后创建并推送 `v<版本号>` 标签。GitHub Actions 仅在收到 `v*` tag 时部署到 `/opt/homepage`，普通 push 到 `main` 不直接发布生产。

不要提交 `.wrangler/`、任何 Token 或本地工具缓存。Cloudflare Pages 旧项目 `ynl-homepage` 已删除，不再作为生产部署目标。

## 结构约定

| 路径 | 职责 |
|-|-|
| `index.html` | 首页：hero、品牌释义、初心、理念、服务、空间、评价、知识、CTA |
| `about/index.html` | 品牌故事、坚持、空间哲学、时间线 |
| `services/index.html` | 服务总览、皮肤管理/科技美肤/科学代谢锚点与空间介绍 |
| `gallery/index.html` | 图片筛选 + 灯箱 |
| `reviews/index.html` | 评分概览与评价卡片 |
| `contact/index.html` | 门店信息、地图卡片、预约表单 |
| `blog/index.html` | 文章列表，使用 `<details>` 展开 |
| `assets/css/style.css` | 设计令牌与所有组件样式 |
| `assets/js/main.js` | 导航、滚动动效、轮播、筛选、灯箱、表单校验 |
| `assets/images/` | 页面图片与 Logo |

## 修改规则

1. 样式只写入 `assets/css/style.css`，沿用现有 CSS 变量（`--cream`、`--ink`、`--rose` 等），不要在页面里新增内联样式，除非是 `--d` 动画延迟这类一次性变量。
2. 交互只写入 `assets/js/main.js`，通过 `data-*` 属性挂载，保持渐进增强：没有 JS 时页面仍可阅读与导航。
3. 页面结构共享但未模板化。修改导航、页脚、地址、电话、营业时间或版本标记时，必须同步全部现有 HTML 页面。
4. 新增页面时：
   - 创建 `<route>/index.html`，复制现有页面的 header/footer；
   - 按目录深度修正相对路径（根目录 `assets/...`、二级 `../assets/...`、三级 `../../assets/...`）；
   - 在导航与移动端菜单中加入入口，并在当前页设置 `aria-current="page"`；
   - 更新首页或相关页面的入口链接。
5. 文案使用简体中文，语气克制、温和，不写夸大疗效或医疗承诺。
6. 图片放入 `assets/images/`，使用语义化英文文件名，JPG 最长边 ≤1800px、质量约 82；不要提交 PSD、原始超大图或未使用素材。
7. 保持无障碍：图片有 `alt`，交互控件有可读标签，键盘可操作，尊重 `prefers-reduced-motion`。
8. 门店电话必须同步 `tel:` 链接（当前为 `tel:13370259131`）。

## 禁止事项

- 不引入 React/Vue/Tailwind 等框架或构建工具。
- 不随意重命名或删除仍被导航、站点地图或外部链接使用的路由目录；如合并路由，必须先同步站内链接并处理旧入口跳转。
- 不把预约表单描述为“已接入后端”；它目前会提示功能未接入并引导电话预约。
- 不提交 `.wrangler/`、`.screenshots/`、`.trae-html-share-packages/`、`node_modules/`、日志或任何凭据。
- 不擅自替换品牌 Logo、品牌色或核心价值观文案。

## 验收清单

修改后在 390px、768px、1440px 三种宽度下检查：

- 无横向滚动，图片与文字不溢出。
- 控制台无报错，所有本地资源返回 200。
- 移动端菜单可打开、跳转后关闭。
- 画廊筛选与灯箱、评价轮播、FAQ / 文章折叠正常。
- 表单空提交出现错误提示，填写完整后出现“暂未接入/电话预约”提示。
- 地址、电话、营业时间在页脚、移动菜单、联系页保持一致。

发布成功后确认 `https://www.yuenilai.com` 已更新，页脚版本号与推送的 `v*` tag 一致。

## 相关文档

- `README.txt`：项目说明、部署命令、内容维护与发布自检。
- 设计令牌位于 `assets/css/style.css` 的 `:root`。
