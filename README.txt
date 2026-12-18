悦妳莱·科技美肤空间 — 官方网站
================================================================

线上地址
  https://www.yuenilai.com
  裸域 yuenilai.com 会 301 跳转到 www.yuenilai.com。

仓库说明
  纯静态品牌官网，当前为 7 个独立 HTML 页面。使用原生 HTML5 + CSS + JavaScript，
  无构建步骤、无运行时依赖，推送版本 Tag 后由 GitHub Actions 发布。

  面向开发者与 AI 协作的约定见 AGENTS.md。


一、页面结构与路由
----------------------------------------------------------------
  /                          index.html          首页
  /about/                    about/              品牌介绍
  /services/                 services/           服务总览（含 #skin/#tech/#science）
  /gallery/                  gallery/            门店环境及案例
  /reviews/                  reviews/            客户评价
  /contact/                  contact/            联系我们
  /blog/                     blog/               美容知识

  每个地址对应一个目录，目录内为 index.html。
  站内链接全部使用相对路径（如 ../services/index.html#skin），
  因此既能部署到服务器，也能直接双击根目录 index.html 本地浏览。


二、目录结构
----------------------------------------------------------------
  index.html                       首页
  about/ index.html                品牌介绍
  services/ index.html             服务总览与服务锚点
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
  VERSION                          当前仓库版本号；正式发布时由 release.ps1 更新
  deploy/nginx/home.conf           腾讯云 Nginx 站点配置参考
  .github/workflows/deploy.yml     仅在 v* Tag 推送时执行的部署流水线
  _redirects                       旧 Cloudflare/Netlify 兼容文件；腾讯云 Nginx 不使用

  说明：.wrangler/、.screenshots/、.trae-html-share-packages/ 为本地工具产物，
  不参与发布，也不应提交版本库。


三、本地预览
----------------------------------------------------------------
  方式一：启动本地静态服务器（推荐，路径与线上一致）

      python -m http.server 5173
      然后访问 http://127.0.0.1:5173

  方式二：直接双击 index.html 用浏览器打开。
  页面内链接均指向具体的 index.html，因此 file:// 协议下也能正常跳转。


四、版本发布与 CI/CD
----------------------------------------------------------------
  生产环境：腾讯云 Lighthouse /opt/homepage
  访问域名：https://www.yuenilai.com

  日常修改先正常提交并推送到 main。普通 push 不会部署生产；只有运行发布脚本
  并推送 v* Tag 时，GitHub Actions 才会部署对应 Tag 的代码。

  发布新版本（在仓库根目录执行）：

      powershell -ExecutionPolicy Bypass -File .\scripts\release.ps1 -Version 1.0.0

  也可以省略 -Version，脚本会根据最近的 v* Tag 提示下一个补丁版本号。

  release.ps1 会自动完成：
    1. 校验当前位于 main、工作区干净、本地与 origin/main 一致；
    2. 更新 VERSION；
    3. 更新全部 HTML 页脚中的 <span data-site-version>；
    4. 提交版本变更；
    5. 创建 annotated tag，例如 v1.0.0；
    6. 推送 main 与该 Tag。

  GitHub Actions 收到 v* Tag 后：
    - 校验 VERSION 与页面中的版本标记；
    - 通过 rsync 同步公网文件到 ubuntu@43.143.37.93:/opt/homepage；
    - 检查 https://www.yuenilai.com/ 首页页脚版本号和裸域跳转。

  网站版本号显示在每个页面最底部页脚右侧，格式为 v1.0.0；
  也可以查看仓库根目录 VERSION 文件。

  Nginx 配置参考：deploy/nginx/home.conf。服务器实际路径为
  /etc/nginx/conf.d/home.conf；修改后需执行：
      sudo nginx -t && sudo systemctl reload nginx

  旧 Cloudflare Pages 项目 ynl-homepage 已删除，不要再使用 wrangler pages deploy。


五、内容维护
----------------------------------------------------------------
  1. 门店信息（地址 / 电话 / 营业时间）
     当前信息：
       地址      上海市松江区广富林街道云清路 59 号
       预约电话  133 7025 9131
       营业时间  周一至周日 · 10:00 – 22:00
     出现位置：
       - 每个页面底部的页脚
       - 每个页面的移动端菜单底部
       - contact/index.html 的门店信息、表单未接入提示、地图链接
       - services/index.html 中服务方向与常见问题提示
     修改时请全局搜索旧文本，确保所有页面同步，并更新 tel: 链接。

  2. 服务项目与时长
     services/index.html 中的 menu-list / process 区块，以及
     #skin、#tech、#science 锚点对应内容。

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
     contact/index.html 的表单为前端演示：会做必填校验；完整填写后显示
     “预约提交功能暂未接入”和电话预约入口，但不会发送数据。接入真实预约时，
     请修改 assets/js/main.js 中 data-contact-form 的 submit 处理逻辑，
     或对接门店 CRM / 表单服务。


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
  [ ] 表单空提交有错误提示，完整填写后显示未接入与电话预约提示
  [ ] 门店地址、电话、营业时间在全部页面一致
  [ ] 浏览器控制台无报错


八、已知事项
----------------------------------------------------------------
  - 预约表单不发送真实数据，需接后端后才能实际收单。
  - 门店微信、停车说明等为展示性文案，上线前可按实际运营情况调整。
  - 页面图片来自品牌素材库，版权归品牌方所有。
  - 生产域名与 HTTPS 已在腾讯云 Nginx + Let's Encrypt 配置；证书由 certbot 自动续期。


最近更新：2026-12-18
