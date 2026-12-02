---
title: "第 2 讲 · 静态网站全局架构：浏览器渲染链路、目录工程与 CSS 盒模型布局"
description: "从浏览器加载 URL 的完整渲染流水线出发，结合课程个人与小组网站实例，掌握 HTML/CSS/JS 三层分离、相对路径寻址、选择器优先级、盒模型计算及 Flex 响应式布局"
date: 2026-08-27
updated: 2026-12-03
---

第一次动手做课程个人网站时，很多人会遇到一连串让人摸不着头脑的状况：在自己电脑桌面上双击打开网页明明图文并茂，打包发给助教或组员后图片全变成了裂开的小图标；明明给左右两栏分别设了 `300px` 和 `700px` 想塞进 `1000px` 的容器，结果右栏莫名其妙掉到了下一行；改了一行 CSS 颜色，页面却纹丝不动。

这些卡壳全是因为脑子里还没有建立起**浏览器是怎么找文件、怎么算优先级、怎么给每个元素量尺寸排座次**的全局模型。在进入具体标签字典和脚本算法之前，这一讲结合课程往年个人网站（《鬼灭之刃》三页站点）与小组网站（《健康建议》多页响应式站点）以及技术研讨课的博客实战案例，把静态网站的工程骨架与 CSS 布局底层机制一次跑通。

---

## 一、浏览器打开一个网页时，底层究竟发生了什么

### 1.1 静态网站与动态网站的精确分界

课程个人项目要求独立完成一个**多页静态网站（Static Website）**。很多初学者误以为“页面上有轮播图动画、鼠标悬停变色、点按钮能弹框”就叫动态网站，其实在 Web 工程中，“静态”与“动态”划分的是**服务端生成网页的方式**，而非画面会不会动：

| 对比维度 | 静态网站（Static Website） | 动态网站（Dynamic Website） |
| --- | --- | --- |
| **文件存储与返回机制** | 服务器磁盘上预先存好了写死的 `.html`、`.css`、`.js` 与图片文件，收到请求后直接原样发给浏览器 | 后端程序（如 Python/Java/Node.js）收到请求后，先连接**数据库**查询读写，再按当前用户身份实时拼装数据或 HTML 返回 |
| **不同人看到的内容** | 同一 URL 下所有人拿到的源文件完全一致（仅可在本地浏览器靠 JS 做纯前端计算，刷新即还原） | 同一 URL 下千人千面（如登录教务系统后每个人看到自己的成绩单，发帖后别人刷新也能看见） |
| **运行依赖** | 无需后台数据库进程，甚至离线直接用浏览器打开本地 `index.html`（`file://` 协议）即可浏览 | 必须启动后端应用服务与数据库服务，仅双击本地 HTML 无法完成真实的注册入库与跨设备同步 |

课程第 01 讲课件专门提到：个人项目阶段人人都能用纯前端技术做出完整的静态网站；到了团队项目阶段，如果想实现真正的跨设备用户注册与历史记录保存，就需要后端与数据库配合——静态网站正是踏入完整全栈 Web 系统的第一级台阶。

### 1.2 从输入 URL 到像素上屏的五步流水线

无论你是在浏览器地址栏输入 `https://lidongjun.com/index.html`（走网络 HTTP/HTTPS 请求—响应协议），还是在文件夹里双击打开 `index.html`（走本地文件系统读取），浏览器把一堆纯文本代码变成可视化页面都严格经历以下五步：

1. **读取入口 HTML 文档**：浏览器拿到主文档 `index.html` 的字节流，按 `<meta charset="utf-8">` 声明的 UTF-8 编码解码成字符。
2. **顺藤摸瓜拉取子资源**：解析器从上往下扫描 HTML，一看到 `<link rel="stylesheet" href="css/style.css">` 就去请求样式表；看到 `<img src="images/banner1.jpg">` 就去加载图片；看到 `<script src="js/login.js"></script>` 就加载并执行脚本（注意普通 `<script>` 会阻塞后续 HTML 解析，因此通常放在 `</body>` 闭合前或加上 `defer` 属性）。
3. **构建双树（DOM 树 + CSSOM 树）**：HTML 标签嵌套关系被解析成内存中的**文档对象模型树（DOM Tree）**，CSS 样式规则被解析成 **CSS 对象模型树（CSSOM Tree）**。
4. **合成渲染树与盒模型布局（Layout / Reflow）**：浏览器把 DOM 与 CSSOM 合并成只包含可见元素的**渲染树（Render Tree）**（像 `<head>` 或设了 `display: none` 的节点不会进入渲染树），然后精确算出每个元素盒子在视口中的宽高与 $(x, y)$ 坐标。
5. **分层绘制与合成上屏（Paint & Composite）**：把文字、颜色、边框、阴影和解码后的位图绘制成像素呈现出来。

---

## 二、三层职责解耦与多页网站目录工程

### 2.1 结构、表现、行为为什么要彻底分家

早期网页曾流行把颜色、字号和点击逻辑全塞进 HTML 标签属性里，页面一多就彻底没法改。现代前端工程强制把职责拆成正交的三层：

- **HTML（结构层 Structure）**：只回答“页面上有什么内容、各自扮演什么语义角色”——这是主标题、这是导航栏、这是角色介绍列表。
- **CSS（表现层 Presentation）**：只回答“这些元素长什么样、摆在哪里”——导航栏背景用深红 `#cf2212`、主容器宽 `1000px` 居中、双栏并排显示。
- **JavaScript（行为层 Behavior）**：只回答“用户点击、输入或定时器触发后页面状态怎么变”——点击登录按钮展开弹窗、输入身高体重实时算出 BMI 建议。

为什么要把公共样式抽进独立的 `css/style.css`？看课程参考作品《健康建议》小组网站：全站共有 `index.html`、`BMI1.html`～`BMI3.html`、`RFM1.html`～`RFM5.html` 共 **9 个页面**。因为 9 个页面的 `<head>` 都通过 `<link href="css/style.css" rel="stylesheet">` 引用了同一份外部样式表，当团队答辩前决定把全站导航栏字号统一调大 `2px` 时，**只需改 `css/style.css` 里的 1 行代码，9 个页面瞬间同步生效**；如果当初把样式复制粘贴在 9 个 HTML 里，漏改一页就会在演示时穿帮。

### 2.2 多页站点目录规范与相对路径寻址铁律

对比课程往年个人网站与小组网站的真实工程结构，标准的多页静态站点始终以根目录下的 **`index.html`** 作为默认首页入口（Web 服务器访问目录根路径 `/` 时默认自动寻找 `index.html`），并按资源类型分文件夹存放：

```text
project-site/              <-- 网站项目根目录（打包提交时压缩整个文件夹）
├── index.html             <-- 默认入口首页
├── about.html             <-- 二级内页（与首页同级，或放入 pages/ 子目录）
├── pages/
│   └── detail.html        <-- 放在子文件夹中的三级内页示例
├── css/
│   └── style.css          <-- 全站共享样式表
├── js/
│   └── main.js            <-- 交互脚本
└── images/
    ├── logo.png           <-- 公共图标
    └── banner1.jpg        <-- 页面配图
```

跨文件引用资源时，**一律使用相对路径，严禁写本机磁盘绝对路径**！如果你在代码里写下 `<img src="C:/Users/zhangsan/Desktop/site/images/banner1.jpg">`，在你自己的电脑上当然找得到；可一旦压缩发给老师评分，老师电脑上根本没有 `C:/Users/zhangsan` 这个目录，所有图片都会当场加载失败（HTTP/文件读取 404）。

记住**相对路径的三条寻址基准规则**（注意：**HTML 里的路径以当前 `.html` 文件所在目录为起点；而 `.css` 文件里的 `background-image: url(...)` 则以当前 `.css` 文件所在目录为起点！**）：

1. **同级目录直接写文件名（或 `./文件名`）**：在 `index.html` 中跳转到同级的 `about.html`，写 `<a href="about.html">`；
2. **进入下级子目录写 `子目录名/文件名`**：在根目录 `index.html` 中加载 `images` 文件夹下的横幅图，写 `<img src="images/banner1.jpg" alt="首页横幅">`；
3. **返回上级父目录写 `../`（每退一层加一个 `../`）**：
   - 在 `pages/detail.html` 中要返回根目录首页，必须先退回上一级：`<a href="../index.html">返回首页</a>`；
   - 在 `css/style.css` 中要引用 `images/logo.png` 作为背景图，因为 `style.css` 身处 `css/` 子文件夹内，必须先用 `../` 退回项目根目录再进 `images/`：`background-image: url("../images/logo.png");`。

**思考与小练 1**：在上面的 `project-site/` 目录结构中，假设你正在编写子目录里的 **`pages/detail.html`**。请分别写出在该文件中：（1）引入 `css/style.css` 的 `<link>` 标签；（2）显示 `images/logo.png` 的 `<img>` 标签。如果误写成 `<link rel="stylesheet" href="css/style.css">`，浏览器实际会去哪个路径找文件？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先定位起点文件 `pages/detail.html` 所在的目录是 `project-site/pages/`，要找的 `css/` 和 `images/` 都在上一级 `project-site/` 下。

**完整解答**：

1. **正确写法**（先用 `../` 从 `pages/` 退回根目录 `project-site/`，再进入目标子文件夹）：

   ```html
   <link rel="stylesheet" href="../css/style.css">
   <img src="../images/logo.png" alt="站点标志">
   ```

2. **误写后果**：若在 `pages/detail.html` 里漏掉 `../` 直接写 `href="css/style.css"`，浏览器会以 `pages/` 为基准向下拼接，去请求根本不存在的 **`project-site/pages/css/style.css`**，导致整个详情页样式全部丢失、退化成裸排黑白文字。

**易错提醒**：文件名大小写也必须严格一致！Windows 本地文件系统默认不区分大小写（`Banner1.JPG` 写 `banner1.jpg` 也能打开），但一旦部署到 Linux 云服务器（如 GitHub Pages 或软院云平台），大小写差一个字母就会直接报 404 错误。

</details>

---

## 三、CSS 选择器、层叠优先级计算与主题变量

### 3.1 四类高频选择器与精准命中

CSS 规则由 **`选择器 { 属性: 值; }`** 构成。结合个人网站源码中的真实样式，最核心的四类基础与组合选择器如下：

```css
/* 1. 元素（标签）选择器：命中页面上所有 <a> 标签，去除默认下划线 */
a {
  color: #333333;
  text-decoration: none;
}

/* 2. 类选择器（以 . 开头）：可被多个元素重复挂载，如 class="wrapin" */
.wrapin {
  width: 1000px;
  margin: 0 auto; /* 上下外边距 0，左右 auto 实现定宽块级容器水平居中 */
}

/* 3. ID 选择器（以 # 开头）：全页面唯一标识，如 id="loginBox" */
#loginBox {
  display: none;
}

/* 4. 后代选择器（空格分隔）与伪类（:hover）：精准命中 header 内 .nav 列表下的链接 */
header .nav li a {
  color: #ffffff;
}

header .nav li a:hover {
  text-decoration: underline; /* 鼠标悬停时提供视觉反馈 */
}
```

### 3.2 为什么我改的样式不生效：优先级权重四元组

当多条 CSS 规则同时命中同一个 HTML 元素、且设置了同一个属性（比如一条设红色、一条设白色）时，浏览器严格按**选择器特指度权重四元组 $(a, b, c, d)$** 从左往右逐位比大小（左位一旦胜出，右位再大也无法翻盘；千个 class 也抵不过 1 个 ID！）：

- **$a$ 位（行内样式）**：直接写在 HTML 标签 `style="..."` 属性里记 $a = 1$，外部/内部样式表均为 $0$；
- **$b$ 位（ID 选择器个数）**：选择器中每出现一个 `#id` 加 $1$；
- **$c$ 位（类、伪类、属性选择器个数）**：每出现一个 `.class`、`:hover`、`[type="text"]` 加 $1$；
- **$d$ 位（元素标签与伪元素个数）**：每出现一个 `header`、`ul`、`li`、`a`、`::after` 加 $1$（通配符 `*` 权重为 $(0,0,0,0)$，继承自父元素的样式连 $(0,0,0,0)$ 都算不上，优先级最低）。
- **平局决胜规则**：如果两条规则算出的 $(a, b, c, d)$ 完全相等，**后出现（写在更靠下位置）的规则覆盖先出现的规则**。

拿个人网站导航栏举个具体算例：全局写了 `a { color: #333; }`，导航栏写了 `header .nav li a { color: #fff; }`。

- 前者权重为 $(0, 0, 0, 1)$；
- 后者包含 1 个类 `.nav` 和 3 个标签 `header`、`li`、`a`，权重为 **$(0, 0, 1, 3)$**。

从左往右比到第 3 位 $c$ 时 $1 > 0$，因此导航链接稳稳显示白色 `#fff`！调样式卡壳时，按 `F12`（macOS 按 `Cmd + Option + I`）打开**浏览器开发者工具（DevTools）**的 Elements 面板，被划掉的失效规则和最终胜出的规则一目了然，千万别盲目到处乱加 `!important`。

### 3.3 用 `:root` CSS 变量统一全站配色

在第 04 讲技术研讨课演示个人博客构建时，用到了现代 CSS 极其实用的工程特性——**CSS 自定义属性（变量）**。把全站主色调、卡片底色、正文色集中定义在根伪类 `:root` 下，后续所有组件用 `var(--变量名)` 引用：

```css
:root {
  --bg: #f0f4f8;        /* 页面浅冷灰底色 */
  --card: #ffffff;      /* 内容卡片白底 */
  --primary: #2c6e8f;   /* 主题主色 */
  --text: #333333;      /* 正文深灰（比纯黑 #000 阅读更柔和） */
  --muted: #6c7a89;     /* 日期、辅助说明次要文字色 */
}

body {
  background-color: var(--bg);
  color: var(--text);
}

header {
  background-color: var(--primary);
}
```

这样做的好处立竿见影：如果想把整套网站的冷蓝风格一键换成北航蓝或暖橙色，只需改 `:root` 顶部的两三个十六进制色号，全站几十处按钮、标题、边框立刻同步换肤，不会出现五颜六色配乱套的廉价感。

---

## 四、CSS 盒模型计算与布局演进：从浮动到 Flex 响应式

### 4.1 盒模型尺寸算例：为什么并排两栏会被挤换行

在浏览器眼里，页面上每一个元素都是一个矩形盒子，从里到外由四层嵌套组成：**内容区（`content`）$\to$ 内边距（`padding`，内容与边框间的呼吸留白）$\to$ 边框（`border`）$\to$ 外边距（`margin`，盒子与相邻盒子间的推开距离）**。

新手写并排布局十有八九栽在默认盒模型上！CSS 默认的 `box-sizing` 属性值是 **`content-box`（标准盒模型）**，此时你写的 `width` 只代表最里层 `content` 的宽，盒子在页面上真正占掉的水平总宽度（不含外边距 `margin`）是：

$$
W_{\text{box}} = W_{\text{content}} + \text{padding}_{\text{left}} + \text{padding}_{\text{right}} + \text{border}_{\text{left}} + \text{border}_{\text{right}}
$$

看一个具体翻车算例：父容器宽 `1000px`，你想在里面左右并排放 `.left`（设 `width: 300px`）和 `.right`（设 `width: 700px`）。刚写完时 $300 + 700 = 1000$ 刚好塞下；接着你觉得右边文字贴边太挤，随手给 `.right` 加了一句 `padding: 20px; border: 1px solid #ddd;`。这一加，在默认 `content-box` 下，`.right` 的实际盒子宽度瞬间膨胀成了：

$$
W_{\text{right}} = 700 + 20 + 20 + 1 + 1 = 742\text{ px}
$$

两栏总宽变成 $300 + 742 = 1042\text{ px} > 1000\text{ px}$，父容器装不下，右栏当场被挤掉到下一行！

怎么一劳永逸解决这个心算难题？正如第 04 讲课件实操代码开头所写的，在样式表最顶部加上全局 **`border-box`（边框盒模型）重置**：

```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```

开启 `box-sizing: border-box` 后，你写的 `width: 700px` 直接锁定了**包含 `content + padding + border` 在内的盒子总外径**！再加 `padding: 20px` 和 `1px` 边框时，浏览器会自动向内压缩内容区为 $700 - 40 - 2 = 658\text{ px}$，外部总宽始终保持 `700px`，排版再也不会意外撑爆换行。

### 4.2 读懂老代码里的 `float` 与 `clearfix`，写新代码直接用 Flexbox

在课程参考资料《鬼灭之刃》与《健康建议》源码中，大量出现了 `float: left;`、`float: right;` 以及 `<div class="clear"></div>` 或 `.clearfix::after`。阅读现存网页代码时必须明白它的来龙去脉：

- **浮动（Float）的历史包袱**：`float` 最初只是为了实现“图片居右、文字环绕图片排版”（如《鬼灭之刃》首页故事背景段落里的插图）。早期 CSS 缺乏专门的多栏布局工具，前人便借用 `float: left / right` 强行拼左右分栏。但元素一旦浮动就会脱离正常文档流，导致包裹它的父容器**高度塌陷为 `0`**（背景色涂不出来、下方标题直接往上撞进图片里），因此必须给父容器挂载 `.clearfix::after { content: ""; display: block; clear: both; }` 撑回高度。
- **现代首选方案——Flexbox 弹性布局**：自己动手写新网站时，做导航栏左右对齐、头像与简介并排、三列等距卡片，**直接用 `display: flex`，一行浮动都不用写，也不会发生高度塌陷**！

把 Flex 布局和 `@media` 媒体查询响应式适配、以及第 04 讲课件演示的固定定位（`position: fixed`）自动关闭欢迎浮层合在一起，下面是一份 **60 行可直接保存为 `index.html` 双击运行的完整个人主页最小工程模板**：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>个人技术主页示例</title>
  <style>
    :root {
      --bg: #f0f4f8; --card: #ffffff; --primary: #2c6e8f; --text: #222222;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
    .container { max-width: 960px; margin: 0 auto; padding: 0 16px; }

    /* 1. 顶部导航栏：Flex 两端对齐 + 垂直居中 */
    header { background: var(--primary); color: #fff; }
    .nav-bar { display: flex; justify-content: space-between; align-items: center; min-height: 60px; }
    .nav-links { display: flex; gap: 24px; list-style: none; }
    .nav-links a { color: #fff; text-decoration: none; }

    /* 2. 个人简介卡片：电脑端左右并排，手机端自动切换为上下居中堆叠 */
    .intro-card {
      display: flex; align-items: center; gap: 24px;
      background: var(--card); margin: 24px 0; padding: 24px; border-radius: 8px;
    }
    .avatar { width: 96px; height: 96px; border-radius: 50%; background: #cbd5e1; flex-shrink: 0; }

    @media (max-width: 600px) {
      .intro-card { flex-direction: column; text-align: center; }
    }

    /* 3. 固定定位欢迎遮罩层（演示课件弹窗原理，2 秒后自动隐藏） */
    #welcomeModal {
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(0, 0, 0, 0.45);
      display: flex; justify-content: center; align-items: center;
    }
    .modal-box { background: #fff; padding: 20px 28px; border-radius: 8px; }
  </style>
</head>
<body>
  <header>
    <div class="container nav-bar">
      <strong>Lee 的主页</strong>
      <nav>
        <ul class="nav-links">
          <li><a href="index.html">首页</a></li>
          <li><a href="projects.html">项目</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="intro-card">
      <div class="avatar" role="img" aria-label="头像占位"></div>
      <div>
        <h1>你好，欢迎来到我的课程作品站</h1>
        <p>把浏览器窗口拉窄到 600px 以下试试：左右分栏会自动变成适合手机阅读的上下居中布局。</p>
      </div>
    </section>
  </main>

  <div id="welcomeModal">
    <div class="modal-box">欢迎访问北航《走进软件》演示站（2 秒后自动进入）</div>
  </div>

  <script>
    setTimeout(() => {
      const modal = document.getElementById("welcomeModal");
      if (modal) modal.style.display = "none";
    }, 2000);
  </script>
</body>
</html>
```

仔细看上面模板里的三个工程细节：

1. `<meta name="viewport" content="width=device-width, initial-scale=1">` 是手机端响应式生效的前提——漏掉它，手机浏览器会把网页强行按 `980px` 桌面宽度缩小渲染，字小得要用手指放大才能看，媒体查询 `@media (max-width: 600px)` 也会失灵。
2. `.nav-bar` 仅用三行属性 `display: flex; justify-content: space-between; align-items: center;` 就把左侧站点名推到最左、右侧导航菜单推到最右，且在 `60px` 高度内严格垂直居中。
3. `#welcomeModal` 用 `position: fixed; inset: 0;`（等价于 `top: 0; right: 0; bottom: 0; left: 0;`）脱离文档流铺满整个浏览器视口，配合 `z-index: 9999` 浮在正常页面上方，再由 `setTimeout` 在 2000 毫秒后将其 `display` 置为 `none` 移出渲染树。

---

## 五、实战检验：优先级、盒模型与响应式排错

**思考与小练 2**：给定 HTML 片段 `<header id="top"><nav class="menu"><a class="link active" href="index.html">首页</a></nav></header>`，若样式表中按顺序写了以下三条规则：

- 规则 1：`#top a { color: red; }`
- 规则 2：`.menu .link.active { color: blue; }`
- 规则 3：`header nav a.active { color: green; }`

请问“首页”两个字最终渲染成什么颜色？请写出每条规则的 $(a,b,c,d)$ 权重四元组。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：逐条清点行内样式 $a$、ID 个数 $b$、类个数 $c$、标签个数 $d$，从左到右逐位比较。

**完整解答**：

1. **规则 1 `#top a`**：含 1 个 ID（`#top`）和 1 个标签（`a`），权重为 **$(0, 1, 0, 1)$**。
2. **规则 2 `.menu .link.active`**：含 0 个 ID、3 个类（`.menu`、`.link`、`.active`），权重为 **$(0, 0, 3, 0)$**。
3. **规则 3 `header nav a.active`**：含 0 个 ID、1 个类（`.active`）、3 个标签（`header`、`nav`、`a`），权重为 **$(0, 0, 1, 3)$**。

从左往右逐位比较：$a$ 位全为 $0$；比到 $b$ 位时，规则 1 的 $b = 1$ 大于规则 2 和规则 3 的 $b = 0$，直接胜出！因此文字最终显示为**红色（`red`）**。

**易错提醒**：很多初学者看规则 2 写了三个 class、规则 3 写了四个词，误以为写得越长优先级越高。记住铁律：$(a,b,c,d)$ 不进位，1 个 ID 选择器在 $b$ 位压倒任意多个类与标签选择器；这也是工程上建议少用 `#id` 写通用样式的原因——一旦用了 `#id`，后续想用 `.active` 高亮类覆盖颜色就会因为权重不够而失败。

</details>

**思考与小练 3**：某同学设计“三列图片鉴赏墙”，外层容器 `.gallery` 内容区净宽为 `960px`，设为 `display: flex; gap: 24px;`（即每两列卡片之间留出 `24px` 间距，共 2 个间隙）。每张卡片 `.card` 设置了 `padding: 16px; border: 2px solid #ccc;`。
（1）若已全局开启 `box-sizing: border-box`，每张 `.card` 的 `width` 应设为多少像素才能恰好三列等分占满 `960px`？
（2）若忘了写 `box-sizing: border-box`（维持默认 `content-box`），又直接把（1）算出的数值填进 `width`，三张卡片加间隙的总宽度会变成多少像素？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：三列之间有 $3 - 1 = 2$ 个 `gap` 间隙；先扣掉间隙再除以 3，最后区分 `border-box` 与 `content-box` 是否额外外扩 `padding` 和 `border`。

**完整解答**：

1. **在 `border-box` 模式下**：
   3 张卡片之间有 2 个 `24px` 间隙，留给 3 个卡片盒子的总外径宽度为：

   $$
   960 - 2 \times 24 = 912\text{ px}
   $$

   每张卡片的盒子外径 `width` 应设为：

   $$
   W_{\text{card}} = \frac{912}{3} = 304\text{ px}
   $$

   （顺便一提，在 Flex 布局中还可以直接写 `flex: 1;` 让浏览器自动扣掉 `gap` 平分剩余空间，连心算 `304px` 都省了！）

2. **若漏写 `border-box`（处于默认 `content-box`）**：
   此时 `width: 304px` 只算内容区，每张卡片左右各多出 `16px` 内边距和 `2px` 边框，单张实际外径变成：

   $$
   304 + 2 \times (16 + 2) = 340\text{ px}
   $$

   三张卡片加两个 `gap` 的总需求宽度为 $3 \times 340 + 2 \times 24 = 1068\text{ px} > 960\text{ px}$，超出父容器 `108px`（若设了 `flex-wrap: wrap` 会导致第 3 张卡片掉到第二行；未设换行则会被强行挤压或横向溢出）。

**易错提醒**：多列等分时，间隙数是 $N - 1$ 而不是 $N$！

</details>

**思考与小练 4**：课程个人网站验收时，助教常做一项“拔网线本地抽查”：把你提交的压缩包解压到一台断网电脑的任意文件夹中打开 `index.html`。请列出 4 项最可能导致你的网页在助教电脑上“样式错乱或图片裂开”的代码硬伤，用于交作业前逐项排雷。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：凡是依赖“你个人电脑独有目录路径”或“必须连外网才能下载的资源”的写法，在断网异机环境下都会失效。

**完整解答**：

1. **写了本机绝对路径**：如 `src="D:/桌面/鬼灭之刃/images/pic1.jpg"` 或 `/Users/lee/...`，换电脑必报路径不存在。
2. **直接引用了在线图片链接或外网字体/CDN 脚本**：如直接复制某百科网页图片 URL、引用 `https://via.placeholder.com/...` 占位图，或者像小组网站旧模板里写的谷歌在线字体链接，一断网就加载超时或裂图。所有图片、CSS、JS 库（如用到的 `jquery.min.js`）必须下载放进项目本地目录。
3. **子目录层级回退错误或大小写不一致**：内页放在 `pages/` 子目录却按根目录相对路径写 `href="css/style.css"`，或图片后缀 `.JPG` 与代码里的 `.jpg` 大小写不匹配。
4. **漏写 `<meta charset="utf-8">` 或文件保存成了 GBK 编码**：跨 Windows / macOS 浏览器打开时中文标题和段落全部变成乱码。

**易错提醒**：打包交作业前最稳妥的自检法——把整个项目文件夹剪切到移动硬盘（或改个英文文件夹名放到另一个盘符），**断开电脑 Wi-Fi**，用无痕窗口从头到尾把每个页面的每条导航链接都点一遍。

</details>
