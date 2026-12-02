---
title: "第 4 讲 · HTML 核心元素深潜：语义化 DOM 树、表格合并与表单交互控件"
description: "从 HTML 文档骨架与内存 DOM 树出发，系统攻克块级与行内元素差异、HTML5 语义化头部导航、table 跨行跨列合并守恒计算、form 表单输入约束及原生 JS 实时计算交互"
date: 2023-10-25
updated: 2026-12-03
---

在第 2 讲搭好静态网站的工程目录和 CSS 布局框架之后，这一讲我们把视角聚焦到网页最底层的骨架材料——**HTML（HyperText Markup Language，超文本标记语言）**，把课程线上考试高频考查的语义化标签、表格跨行跨列合并、表单输入控件，以及用少量 JavaScript 读取表单完成计算的完整链路逐一吃透。

很多初学者背 HTML 时习惯把标签当成零散的英文单词硬记，一合上书就分不清什么时候用 `<header>`、什么时候用 `<div>`，写 `rowspan` 合并表格总是多凸出一格，写复选框默认选中也不知道为什么 `checked="false"` 关不掉。其实只要看清浏览器内存里的 **DOM 树结构**和每个标签背后的**职责契约**，这些规则全都顺理成章。

---

## 一、超文本标记语言与内存里的 DOM 树

### 1.1 拆解“超文本”与“标记”两个词

HTML 既没有循环也没有条件分支，它不是一门图灵完备的编程语言，而是一门**声明式结构标记语言**：

- **超文本（HyperText）**：传统纸质书只能从第 1 页翻到第 2 页线性阅读；而网页通过超链接标签 `<a href="...">`，把分散在同一文件夹甚至全球不同服务器上的文档、图片、音视频织成一张可随时跳转的网。
- **标记（Markup）**：纯文本文件里的一行字“故事背景”，浏览器本来不知道它是正文还是小标题；我们在它前后包上一对成对标签 `<h2>故事背景</h2>`（起始标签 `<h2>` + 内容 + 闭合标签 `</h2>`），或是无需包裹文字的自闭合空元素（Void Element，如 `<meta>`、`<img>`、`<input>`、`<br>`），就是在向浏览器声明这段内容的**结构身份**。

### 1.2 标准文档骨架与父子嵌套树

看一份最精简却完整的标准 HTML5 骨架：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>北航走进软件课程主页</title>
</head>
<body>
  <header>
    <h1>走进软件</h1>
    <nav>
      <a href="index.html">首页</a>
      <a href="notes.html">讲义</a>
    </nav>
  </header>
</body>
</html>
```

骨架里每一行都有明确的底层作用：

- **`<!DOCTYPE html>`**：位于文件第 1 行的文档类型声明，告诉浏览器“请按现代 HTML5 标准模式渲染”（漏写它会触发兼容上世纪老网页的**怪异模式 Quirks Mode**，导致盒模型与行高计算错乱）。
- **`<html lang="zh-CN">`**（根元素）：包裹整份文档，`lang="zh-CN"` 标明主语言为简体中文，防止浏览器每次打开都弹出误判翻译提示，并让屏幕阅读器切换中文发音引擎。
- **`<head>`**（文档头部元数据）：存放给浏览器和搜索引擎看的后台配置——字符编码 `<meta charset="utf-8">`、移动端视口 `<meta name="viewport">`、外部样式表 `<link>`；除 `<title>` 会显示在浏览器顶部标签页上之外，`<head>` 里的内容**不会直接渲染在网页正文画布中**。
- **`<body>`**（文档主体）：用户在网页视口内能看到的一切标题、段落、图片、表格和表单控件，全部安放在 `<body>` 内部。

当浏览器读完上面这段代码，会在内存里构建出一棵严格的树状数据结构——**DOM（Document Object Model，文档对象模型）树**：

```text
document
└── html (lang="zh-CN")
    ├── head
    │   ├── meta (charset="utf-8")
    │   ├── meta (name="viewport" ...)
    │   └── title ── "北航走进软件课程主页"
    └── body
        └── header
            ├── h1 ── "走进软件"
            └── nav
                ├── a (href="index.html") ── "首页"
                └── a (href="notes.html") ── "讲义"
```

理解了这棵树，两条语法规矩就无需死记：

1. **严禁标签交叉嵌套**：写 `<p><strong>重点文字</p></strong>` 相当于让一个节点同时认两个互不包含的父节点，树结构当场断裂；必须严格按“后开先闭”写成 `<p><strong>重点文字</strong></p>`。
2. **JavaScript 能操控网页的全部原理都在这棵树上**：所谓“网页交互”，就是用 JS 找到树上的某个元素节点，读取它的输入值、修改它的文字或切换它的样式属性。

---

## 二、块级元素、行内元素与 HTML5 语义化重构

### 2.1 块级元素 vs 行内元素 vs 行内块元素

在默认文档流（未套用 Flex/Grid 之前）中，`<body>` 里的常用标签按排列规律分为三类，这也是调间距时不生效的常见原因：

| 元素类别 | 换行特性 | 默认宽度 | 能否设置 `width` / `height` | 上下 `margin` / `padding` 表现 | 高频代表标签 |
| --- | --- | --- | --- | --- | --- |
| **块级元素**（`display: block`） | **独占一行**，前后内容自动换行 | 默认撑满父容器的 $100\%$ 宽度 | **可以**任意设置宽高 | 上下左右内外边距全部正常推开布局 | `div`, `header`, `nav`, `main`, `section`, `footer`, `h1`–`h6`, `p`, `ul`, `ol`, `li`, `table`, `form` |
| **行内元素**（`display: inline`） | **同行并排**，直到一行放不下才折行 | 由内部文字内容撑开 | **无效！** 写 `width: 200px` 毫无反应 | 左右边距有效；**上下 `margin` 完全无效**，上下 `padding` 只涂背景不撑开行高 | `span`, `a`, `strong`, `em`, `code`, `label` |
| **行内块元素**（`display: inline-block`） | **同行并排**，不强制独占一行 | 由自身内容或显式尺寸决定 | **可以**直接设置宽高 | 上下左右内外边距全部生效 | `img`, `input`, `button`, `select`, `textarea` |

举个实战高频坑：想把导航栏里的超链接 `<a href="index.html">首页</a>` 做成宽 `120px`、高 `60px` 的整块可点击热区，直接给 `a` 写 `width: 120px; height: 60px;` 是无效的（因为 `<a>` 默认是行内元素 `inline`）！必须像课程个人网站 `css.css` 里写的那样，给外层 `li` 或直接给 `a` 加上 **`display: inline-block;`**（或 `display: block;`），宽高才会立即生效。

### 2.2 为什么要写语义化标签（直击网课考试第 1 题）

2023 秋网课考试第 1 题原题要求：**“使用语义化标签创建头部标签，且包含导航标签。”** 标准满分结构非常干净：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <title>语义化头部导航示例</title>
</head>
<body>
  <header>
    <nav>
      <a href="https://www.buaa.edu.cn/">北航官网</a>
    </nav>
  </header>
</body>
</html>
```

看到这里，初学者常会问：*“`<header>` 和 `<nav>` 默认既没有颜色也没有边框，跟写 `<div class="header"><div class="nav">` 渲染出来一模一样，为什么要专门引入这些 HTML5 语义化标签？”*

如果打开小组网站旧模板源码，你会看到满屏缩进七八层的 `<div class="header"><div class="wrap"><div class="main_left">...</div></div></div>`——前端界把这种通篇只用无意义通用容器 `<div>` 和 `<span>` 堆出来的代码称为**“div 汤（Div Soup）”**。改用语义化标签解决的是三个实打实的工程问题：

1. **团队协作可读性**：队友打开 200 行 HTML，一眼就能从 `<header>`（页眉）、`<nav>`（主导航）、`<main>`（页面唯一核心主内容区）、`<section>`（主题分节）、`<article>`（独立成篇的卡片/文章）、`<aside>`（侧边栏）、`<footer>`（页脚版权区）定位模块边界，不用猜一堆拼音缩写 class 是干什么的。
2. **无障碍辅助访问（Accessibility）**：视障用户使用的屏幕阅读器能够直接识别 `<nav>` 和 `<main>` 地标（Landmark），提供“一键跳过顶部几十个导航链接、直达正文阅读”的快捷键；全写成 `<div>` 时，读屏软件只能从头机械念到尾。
3. **搜索引擎理解（SEO）与层级秩序**：爬虫抓页面时，会赋予 `<main>` 与 `<h1>` 高于页脚 `<footer>` 的正文权重。写标题时切记按大纲层级从 `<h1>`（每页通常只放 1 个主标题）递进到 `<h2>`、`<h3>`，**需要调大或调小字号请改 CSS `font-size`，绝不要为了字小一点而从 `<h1>` 直接跳写 `<h4>`**；同理，需要强调语义重要性用 `<strong>`（替代纯视觉加粗 `<b>`），表达语气重音用 `<em>`（替代纯视觉斜体 `<i>`）。

---

## 三、表格元素 `<table>` 与跨行跨列合并的“格子守恒律”

当网页需要展示课程成绩构成、课表或实验对比数据时（注意：现代网页严禁用 `<table>` 做整页排版布局，表格只用来装真正的二维结构化数据），就要用到 `<table>` 家族。

### 3.1 现代规范结构与样式分离

在早期 HTML4 时代，人们常在标签上直接写 `<table border="1" width="600" cellspacing="0" cellpadding="8">`（注意：旧笔记中常把控制单元格间距的属性误抄成 `cellspace`，HTML 历史标准里的真实拼写是 **`cellspacing`**）。而在 HTML5 标准中，这些控制外观的旧属性均已被废弃，统一交给两行干净的 CSS `border-collapse: collapse;`（把双线边框合并为清爽的单细线）接管。

### 3.2 一张 $3 \times 3$ 网格图彻底算准 `rowspan` 与 `colspan`

写表格最容易出错的是单元格合并：

- **`colspan="k"`（跨列合并 / 水平向右吞并）**：当前单元格在水平方向占掉 **$k$ 列**宽度 $\implies$ **当前这一行 `<tr>` 里必须少写 $k - 1$ 个 `<td>`**！
- **`rowspan="m"`（跨行合并 / 垂直向下吞并）**：当前单元格在垂直方向向下延伸占掉 **$m$ 行**高度 $\implies$ **紧接着下方的 $m - 1$ 行 `<tr>` 在该列位置已被占满，每行都必须少写 $1$ 个 `<td>`**！

我们以一张 **$3\text{ 行} \times 3\text{ 列}$（总面积 $= 3 \times 3 = 9$ 个单位格）** 的小班研讨排期表为例，先画出网格占用平面图：

```text
      第 1 列          第 2 列          第 3 列
  +----------------+----------------+----------------+
第1行 | 阶段 (1x1)     |     考核内容与占比 (colspan=2, 占 1x2)     |
  +----------------+----------------+----------------+
第2行 |                | 个人静态网站   |      40%       |
  + 实践项目       +----------------+----------------+
第3行 | (rowspan=2,占2x1)| 团队网站答辩   |      30%       |
  +----------------+----------------+----------------+
```

对照网格图逐行写 HTML，并用**面积守恒公式**验算：

$$
\sum_{\text{all th/td}} (\text{rowspan} \times \text{colspan}) = \text{rows} \times \text{cols}
$$

- **第 1 行 `<tr>`**：第 1 格 $(1\times 1)$ + 第 2 格 `colspan="2"` $(1\times 2)$ $\implies$ 本行只写 **2 个 `<th>`**，面积 $1 + 2 = 3$；
- **第 2 行 `<tr>`**：第 1 格 `rowspan="2"` $(2\times 1)$ + 第 2 格 $(1\times 1)$ + 第 3 格 $(1\times 1)$ $\implies$ 本行写 **3 个 `<td>`**；
- **第 3 行 `<tr>`**：第 1 列已被上一行的 `rowspan="2"` 向下占领！所以本行直接从第 2 列开始写，**只写 2 个 `<td>`** $(1\times 1 + 1\times 1)$！

总面积核对：$1 + 2 + 2 + 1 + 1 + 1 + 1 = 9 = 3 \times 3$，一格不多、一格不少！对应可直接运行的完整代码：

```html
<style>
  .grade-table {
    width: 480px;
    border-collapse: collapse; /* 合并相邻单元格双线边框为单细线 */
    text-align: center;
  }
  .grade-table th, .grade-table td {
    border: 1px solid #94a3b8;
    padding: 8px 12px;
  }
  .grade-table thead { background-color: #e2e8f0; }
</style>

<table class="grade-table">
  <thead>
    <tr>
      <th>阶段</th>
      <th colspan="2">考核内容与占比</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="2">实践项目</td>
      <td>个人静态网站</td>
      <td>40%</td>
    </tr>
    <tr>
      <!-- 第 1 列已被上方 rowspan="2" 占用，此处直接写第 2、3 列 -->
      <td>团队网站答辩</td>
      <td>30%</td>
    </tr>
  </tbody>
</table>
```

**思考与小练 1**：现要制作一张 **$4\text{ 行} \times 4\text{ 列}$** 的值班表。如果第 1 行有个横跨整行的总表头 `<th colspan="4">`，第 2 行第 1 列有个向下跨 3 行的分组名 `<td rowspan="3">`，其余所有格子均不合并（$1\times 1$）。请问第 1、2、3、4 行的 `<tr>` 内分别应该写几个单元格标签（`<th>` 或 `<td>`）？整张表一共写了多少个单元格标签？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：逐行扣掉被同行 `colspan` 和上方 `rowspan` 霸占的位置，最后用面积守恒和 $= 4 \times 4 = 16$ 验算。

**完整解答**：

1. **第 1 行**：1 个 `<th colspan="4">` 占满 4 列 $\implies$ 写 **1 个**标签（面积 $1 \times 4 = 4$）。
2. **第 2 行**：第 1 列写 `<td rowspan="3">`，第 2、3、4 列各写 1 个普通 `<td>` $\implies$ 写 **4 个**标签（其中第 1 个管了第 2、3、4 行的第 1 列，面积 $3 \times 1 + 1 + 1 + 1 = 6$）。
3. **第 3 行**：第 1 列已被第 2 行的 `rowspan="3"` 占据，只需补第 2、3、4 列 $\implies$ 写 **3 个**标签（面积 $1 + 1 + 1 = 3$）。
4. **第 4 行**：第 1 列同样被第 2 行的 `rowspan="3"` 占据，只需补第 2、3、4 列 $\implies$ 写 **3 个**标签（面积 $1 + 1 + 1 = 3$）。

汇总：四行分别写 **1、4、3、3 个**标签，全表共 $1 + 4 + 3 + 3 = 11$ 个标签；总面积 $4 + 6 + 3 + 3 = 16 = 4 \times 4$，验算无误！

**易错提醒**：只要发现渲染出来的表格右边突然多凸出一个悬空的“小尾巴”单元格，大概率是某一行忘了扣减上方 `rowspan` 占掉的列数。

</details>

---

## 四、表单 `<form>`、输入控件约束与最小 JS 交互实战

### 4.1 拆穿网课考试第 3 题与表单四条硬规则

2023 秋网课考试第 3 题考查了**不同类型输入框**的写法，参考答案核心片段如下：

```html
<form>
  <input type="password" value="nowcoder">
  <input type="checkbox" checked>
</form>
```

浏览器打开这段代码时，页面左上角会渲染出一个填有 8 个黑色圆点（`••••••••`）的密码框，以及一个默认打上对勾的复选框。围绕 `<form>` 与 `<input>`，有四条在考试和课程网站开发中常考必用的规则：

1. **`type` 决定输入约束与交互形态**：
   - `type="text"`：单行普通文本；
   - `type="password"`：密码遮罩框；
   - `type="checkbox"`：多选框（允许同时勾多个，或独立勾选“记住我”）；
   - `type="radio"`：**单选圆钮**——注意：**同一道题的多个单选钮必须设置完全相同的 `name` 属性**（如 `<input type="radio" name="gender" value="male">` 与 `<input type="radio" name="gender" value="female">`），浏览器才知道它们是一组互斥选项，否则点选一个不会自动弹起另一个！
   - `type="number"` / `email` / `date`：自带格式或数字步进校验，手机端还会自动弹出数字键盘。
2. **布尔属性铁律（切勿写 `checked="false"`！）**：
   像 `checked`（默认选中）、`disabled`（禁用不可点）、`required`（必填校验）、`readonly`（只读）这类 HTML **布尔属性（Boolean Attributes）**，只看**属性名有没有出现在标签里**，根本不看等号后面写的字符串是什么！如果你写 `<input type="checkbox" checked="false">`，因为 `checked` 这个词存在，浏览器照样会把它勾上！不想默认勾选，唯一正确的做法是**直接删掉 `checked` 这个词**。

3. **用 `<label>` 绑定文字，扩大点击热区**：
   在小组网站《健康建议》登录框源码中，写有 `<label for="checkbox"><input type="checkbox" id="checkbox">记住我</label>`。当 `<label>` 的 `for` 属性指向 `<input>` 的 `id`（或者直接用 `<label>` 把 `<input>` 和文字包在一起）时，用户鼠标点击“记住我”三个字本身就能勾选方框，屏幕阅读器也能准确朗读该输入框的用途。

4. **`type="password"` 的安全真相**：
   把输入框设为 `password` **仅仅是在显示器上把字符画成小圆点**，防止站在你身后的旁人偷瞄（防肩窥 Shoulder Surfing），密码在内存和表单提交报文里依然是一模一样的明文字符串 `"nowcoder"`！真正的密码安全必须靠 **HTTPS（TLS 加密网络传输防窃听）+ 后端加盐哈希存储**共同保障，绝不能误以为加个 `type="password"` 就算加密了。

### 4.2 把静态表单点活：30 行实现《健康建议》BMI 实时计算页

在课程参考资料《健康建议》小组网站中，原作品由于只用了静态跳转，把不同体重指数拆成了 `BMI1.html`、`BMI2.html`、`BMI3.html` 三个写死的页面。其实只需在 HTML 表单下方配上 **18 行原生 JavaScript**，就能在一个页面里读取用户输入的身高体重、拦截页面刷新、校验非法负数并实时算出精确的 $\mathrm{BMI}$ 与健康建议：

$$
\mathrm{BMI} = \frac{m}{h^2}
$$

其中 $m$ 为体重（单位 $\mathrm{kg}$），$h$ 为身高（单位 $\mathrm{m}$）。下面这段完整代码可直接保存为 `bmi.html` 在浏览器中运行体验：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <title>BMI 健康指标实时测算</title>
</head>
<body>
  <main>
    <h1>身体质量指数（BMI）测算</h1>
    <form id="bmiForm">
      <label for="heightCm">身高（cm）：</label>
      <input id="heightCm" name="height" type="number" step="0.1" placeholder="例如 175" required>

      <label for="weightKg">体重（kg）：</label>
      <input id="weightKg" name="weight" type="number" step="0.1" placeholder="例如 65" required>

      <button type="submit">立即计算</button>
    </form>
    <p id="resultText" aria-live="polite">请输入身高与体重后点击计算。</p>
  </main>

  <script>
    const form = document.getElementById("bmiForm");
    const output = document.getElementById("resultText");

    form.addEventListener("submit", (event) => {
      event.preventDefault(); // 阻止表单默认向服务器提交导致的整页刷新

      // 注意：input.value 读出来永远是字符串，算术运算前必须用 parseFloat 转为浮点数！
      const hMeter = Number.parseFloat(document.getElementById("heightCm").value) / 100;
      const wKg = Number.parseFloat(document.getElementById("weightKg").value);

      if (!Number.isFinite(hMeter) || !Number.isFinite(wKg) || hMeter <= 0 || wKg <= 0) {
        output.textContent = "输入无效：身高与体重均须为大于 0 的数字。";
        return;
      }

      const bmi = wKg / (hMeter * hMeter);
      let advice = "体重正常，请继续保持规律作息与均衡膳食。";
      if (bmi < 18.5) advice = "体重偏低，建议排查肠胃吸收并适当增加优质蛋白摄入。";
      else if (bmi >= 24) advice = "体重偏高，建议控制精制碳水与夜宵，每周保持适度有氧运动。";

      output.textContent = "您的 BMI 为 " + bmi.toFixed(1) + "：" + advice;
    });
  </script>
</body>
</html>
```

---

## 五、易错边界与实战自测

**思考与小练 2**：某同学在设计课程问卷页面时写了下面表单代码，结果测试时发现了三个现象：（1）“男”和“女”两个单选圆钮居然可以同时被点亮，点选“女”时“男”不会自动取消；（2）“订阅邮件通知”复选框明明写了 `checked="false"`，打开页面却还是默认打着勾；（3）点击“提交”按钮后页面突然闪烁刷新了一下，用 JS 刚写进页面的提示文字瞬间消失了。请逐一指出代码原因并给出修复写法。

```html
<form id="survey">
  <input type="radio" id="male" value="M"> 男
  <input type="radio" id="female" value="F"> 女
  <input type="checkbox" checked="false"> 订阅邮件通知
  <button type="submit">提交</button>
</form>
```

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：分别检查单选钮分组依赖哪个属性、HTML 布尔属性的触发规则，以及 `<form>` 内 `type="submit"` 按钮的默认浏览器行为。

**完整解答**：

1. **单选钮无法互斥**：两个 `type="radio"` 只写了不同的 `id`，漏写了相同的 **`name` 属性**，浏览器把它们当成了两道互不相干的独立题目。修复：给两个 `radio` 同时加上 `name="gender"`（并建议用 `<label>` 包裹文字）。
2. **`checked="false"` 依然默认勾选**：`checked` 是 HTML 布尔属性，只要属性名存在即判定为真。修复：**直接删掉 `checked="false"`**，写成 `<input type="checkbox" name="subscribe">`。
3. **点击提交页面闪烁刷新清空 JS 结果**：`<form>` 内的 `<button type="submit">`（注意 `<button>` 不写 `type` 时默认也是 `type="submit"`！）会触发表单向当前 URL 重新发起 GET 请求并刷新整个页面。修复：在表单 `submit` 事件回调第一行调用 **`event.preventDefault()`**，或者若纯做前端计算无需回车提交表单，将按钮显式声明为 `<button type="button">`。

**易错提醒**：`<button>` 标签放在 `<form>` 内部如果不写 `type` 属性，HTML 标准规定其默认值是 **`submit`** 而不是 `button`！很多新手在表单里放一个 `<button>清空重填</button>`，一点居然直接把表单提交刷新了，记得显式写上 `type="button"` 或 `type="reset"`。

</details>

**思考与小练 3**：如果上面健康计算器在做“早餐热量 + 午餐热量”求和时，忘了写 `Number.parseFloat(...)`，直接写：
`const total = document.getElementById("breakfast").value + document.getElementById("lunch").value;`
当用户在早餐框输入 `350`、午餐框输入 `600` 时，`total` 算出来的值是多少？为什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先确认 DOM 输入框 `.value` 属性返回的数据类型是什么，再看 JavaScript 中二元加号 `+` 遇到字符串时的重载规则。

**完整解答**：

1. **输出结果**：`total` 的值是字符串 **`"350600"`**，而不是数字 `950`！
2. **底层原因**：无论 `<input>` 的 `type` 设成 `"text"` 还是 `"number"`，通过 `element.value` 读取到的值**永远是字符串（`string` 类型）**，即 `"350"` 和 `"600"`。在 JavaScript 中，`-`、`*`、`/` 只做数学运算（会把 `"65" / 1.75` 隐式转成数字），唯独 **`+` 号只要任意一侧是字符串，就会优先执行字符串拼接**！
3. **正确写法**：做加法或大小比较前，务必显式调用 `Number(el.value)` 或 `Number.parseFloat(el.value)`（对于 `type="number"` 的输入框，也可以直接读取现代 DOM 提供的数值属性 `el.valueAsNumber`）。

**易错提醒**：同理，比较两个输入框大小若直接写 `inputA.value > inputB.value`，会按字典序逐字符比较，闹出 `"9" > "100"` 为 `true`（因为字符 `'9'` 的编码大于 `'1'`）的经典线上故障。

</details>

**思考与小练 4**：请综合本讲所学，把下面这段典型的“div 汤”旧网页片段重构为规范的 **HTML5 语义化代码**（要求保持原有层级信息不变，补全图片无障碍属性，并将行内加粗改为语义标签）：

```html
<div class="top-bar">
  <div class="site-title">校园健康助手</div>
  <div class="links">
    <a href="index.html">主页</a>
    <a href="bmi.html">BMI测算</a>
  </div>
</div>
<div class="body-content">
  <div class="big-heading">什么是体脂率</div>
  <div class="para"><b>体脂率</b>是指人体内脂肪重量在人体总体重中所占的比例。</div>
  <img src="images/chart.png">
</div>
<div class="bottom-info">2026 北航走进软件第3小组</div>
```

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：逐块映射页面地标——顶部栏 $\to$ `<header>`，导航区 $\to$ `<nav>`，核心正文 $\to$ `<main>` + `<article>`/`<section>`，大标题 $\to$ `<h1>`，段落 $\to$ `<p>`，关键词强调 $\to$ `<strong>`，图片补 `alt`，底部版权 $\to$ `<footer>`。

**完整解答**：

```html
<header class="top-bar">
  <p class="site-title">校园健康助手</p>
  <nav class="links" aria-label="主导航">
    <a href="index.html">主页</a>
    <a href="bmi.html">BMI测算</a>
  </nav>
</header>

<main class="body-content">
  <article>
    <h1>什么是体脂率</h1>
    <p><strong>体脂率</strong>是指人体内脂肪重量在人体总体重中所占的比例。</p>
    <img src="images/chart.png" alt="成年男女正常体脂率区间对照图">
  </article>
</main>

<footer class="bottom-info">
  <p>&copy; 2026 北航走进软件第 3 小组</p>
</footer>
```

**易错提醒**：重构语义化标签后依然可以保留原有的 `class` 类名（如 `class="top-bar"`）供 CSS 选择器定位，但要记得检查原本依赖 `<div>` 默认样式的标题 `<h1>` 和段落 `<p>` 自带浏览器默认外边距（可通过全局 `* { margin: 0; padding: 0; }` 统一归零后再按设计稿设值）。

</details>
