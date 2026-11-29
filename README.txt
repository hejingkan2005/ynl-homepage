悦妳莱 · ONDA · 修丽可 · 科技美肤 — 官方网站
================================================================

线上地址
  https://ynl-homepage.pages.dev
  Cloudflare Pages 项目名：ynl-homepage

仓库说明
  纯静态品牌官网，共 9 个页面。使用原生 HTML5 + CSS + JavaScript，
  无构建步骤、无运行时依赖，上传源文件即可发布。

  面向开发者与 AI 协作的约定见 AGENTS.md。


一、页面结构与路由
----------------------------------------------------------------
  /                          index.html          首页
  /about/                    about/              品牌介绍
  /services/                 services/           美容服务总览
  /services/facial/          services/facial/    面部护理
  /services/skin/            services/skin/      皮肤管理
  /gallery/                  gallery/            门店环境及案例
  /reviews/                  reviews/            客户评价
  /contact/                  contact/            联系我们
  /blog/                     blog/               美容知识

  每个地址对应一个目录，目录内为 index.html。
  站内链接全部使用相对路径（如 ../../services/facial/index.html），
  因此既能部署到服务器，也能直接双击根目录 index.html 本地浏览。


二、目录结构
----------------------------------------------------------------
  index.html                       首页
  about/ index.html                品牌介绍
  services/ index.html             服务总览
  services/facial/ index.html      面部护理
  services/skin/ index.html        皮肤管理
  gallery/ index.html              空间与案例（含筛选与灯箱）
  reviews/ index.html              客户评价
  contact/ index.html              联系我们（含预约表单）
  blog/ index.html                 美容知识（可展开文章）

  assets/css/style.css             全站设计系统与组件样式
  assets/js/main.js                全部交互脚本
  assets/favicon.ico               站点图标
  assets/images/                   页面图片与品牌 Logo
    logo.svg                       品牌标志（首页品牌区使用）
    logo.png                       品牌标志位图备用
    hero-treatment.jpg             首页主视觉
    ...                            其余图片按内容语义命名

  README.txt                       本文件
  AGENTS.md                        开发与协作约定
  .gitignore                       忽略本地工具与缓存
  _redirects                       Cloudflare Pages 规则：屏蔽仓库文档与本地缓存路径

  说明：.wrangler/、.screenshots/、.trae-html-share-packages/ 为本地工具产物，
  不参与发布，也不应提交版本库。


三、本地预览
----------------------------------------------------------------
  方式一：启动本地静态服务器（推荐，路径与线上一致）

      python -m http.server 5173
      然后访问 http://127.0.0.1:5173

  方式二：直接双击 index.html 用浏览器打开。
  页面内链接均指向具体的 index.html，因此 file:// 协议下也能正常跳转。


四、部署到 Cloudflare Pages
----------------------------------------------------------------
  前置条件：Node.js 18+；首次使用需登录 Cloudflare（会打开浏览器授权）。

      npx wrangler@latest login

  项目已创建，通常无需重复执行以下命令：

      npx wrangler@latest pages project create ynl-homepage --production-branch main

  日常发布（在仓库根目录执行）：

      npx wrangler pages deploy . --project-name ynl-homepage --branch main --commit-dirty=true

  说明：
    - 发布内容为当前目录下的静态文件，无需先构建。
    - --branch main 对应生产分支，成功后 https://ynl-homepage.pages.dev 自动更新。
    - --commit-dirty=true 用于当前目录不是 Git 仓库或存在未提交改动的情况。
    - 命令输出中的 https://<hash>.ynl-homepage.pages.dev 为本次部署的预览地址。
    - 查看部署历史：
        npx wrangler pages deployment list --project-name ynl-homepage
    - Pages 会原样上传目录内容。发布前请确认根目录没有本地工具缓存
      （如 .trae-html-share-packages/、.screenshots/），这类文件不应对外发布。
      .wrangler/ 由 Wrangler 自动忽略。

  安全提示：不要将 .wrangler/ 目录、OAuth Token 或 API Token 提交到版本库。


五、内容维护
----------------------------------------------------------------
  1. 门店信息（地址 / 电话 / 营业时间）
     当前信息：
       地址      上海市松江区广富林街道云清路 59 号
       预约电话  021-6188 6188
       营业时间  10:00 – 22:00
     出现位置：
       - 每个页面底部的页脚
       - 每个页面的移动端菜单底部
       - contact/index.html 的门店信息、表单成功提示、地图链接
       - services/facial/index.html 的常见问题提示
     修改时请全局搜索旧文本，确保所有页面同步，并更新 tel: 链接。

  2. 服务项目与时长
     services/index.html、services/facial/index.html、services/skin/index.html
     中的 menu-list / process 区块。

  3. 客户评价
     reviews/index.html 的评价卡片，以及首页的评价轮播（quote-slide）。
     评价姓名为化名，替换时请确保已获得客户授权。

  4. 美容知识
     blog/index.html 使用原生 <details> 实现展开阅读。
     首页文章卡片的锚点（#barrier、#autumn、#aftercare）对应文章 id。

  5. 图片替换
     - 统一放在 assets/images/，文件名使用语义化英文。
     - 建议 JPG 最长边不超过 1800px、质量 82，单张控制在 600KB 内。
     - 不要上传 PSD 或原始超大图；发布会把目录内所有文件上传。
     - 替换 Logo 时保持 assets/images/logo.svg 路径不变。

  6. 配色与字体
     assets/css/style.css 顶部 :root 中集中定义：
       --cream / --bone / --sand    背景色阶
       --ink / --muted              文字色
       --rose / --blush / --gold    品牌点缀色
       --serif / --sans             字体栈
     修改配色只需调整变量，避免在组件中写死颜色。

  7. 预约表单
     contact/index.html 的表单为前端演示：会做必填校验并显示成功提示，
     但不会发送数据。接入真实预约时，请修改 assets/js/main.js 中
     data-contact-form 的 submit 处理逻辑，或对接门店 CRM / 表单服务。


六、交互与可访问性
----------------------------------------------------------------
  - 移动端全屏菜单（data-menu / .menu-toggle），关闭时使用 inert 避免焦点误入。
  - 滚动渐显：.reveal / .reveal-img，由 IntersectionObserver 触发。
  - 首页评价轮播：data-slider，自动播放，鼠标悬停暂停。
  - 画廊筛选与灯箱：data-filter-bar、data-lightbox，支持方向键与 Esc。
  - 折叠内容：原生 details/summary（FAQ、文章）。
  - 已处理 prefers-reduced-motion，并保留键盘焦点样式与跳过导航链接。

  兼容性：现代 Chrome / Edge / Safari / Firefox；
  字体通过 Google Fonts 加载，失败时回退到系统宋体与无衬线字体。


七、发布前自检
----------------------------------------------------------------
  [ ] 所有页面在 390px / 768px / 1440px 下无横向滚动
  [ ] 图片无 404，Logo 与 favicon 正常显示
  [ ] 导航与页脚链接可跳转，当前页有 aria-current
  [ ] 移动端菜单可打开、跳转后自动关闭
  [ ] 画廊筛选、灯箱、评价轮播、FAQ 展开正常
  [ ] 表单空提交有错误提示，填写后可显示成功提示
  [ ] 门店地址、电话、营业时间在全部页面一致
  [ ] 浏览器控制台无报错


八、已知事项
----------------------------------------------------------------
  - 预约表单不发送真实数据，需接后端后才能实际收单。
  - 门店微信、停车说明等为展示性文案，上线前可按实际运营情况调整。
  - 页面图片来自品牌素材库，版权归品牌方所有。
  - 当前未配置自定义域名与 CDN 缓存规则，可在 Cloudflare 控制台补充。


最近更新：2026-11-29
