---
title: "第 14 讲：Gauss 公式、Stokes 公式与向量分析"
description: "用散度与旋度打通三维场论全景，练熟 Gauss 公式添盖封闭与含奇点挖球洞 4π 法、Stokes 公式右手螺旋换平面技法及空间曲线路径无关原函数求法。"
date: 2026-08-27
updated: 2026-12-02
tags: ["数学"]
---

走完前面十三讲，我们来到了整门《工科数学分析（下）》的收官站。回头看整本书的积分主线：

- 上册 **Newton-Leibniz 公式**把一维线段内部的导数，连到了两端点；
- 第 12 讲 **Green 公式**把二维平板内部的偏导差，连到了边界闭曲线；
- 这一讲登场的 **Gauss 公式**与 **Stokes 公式**，一个把三维实心体内部的“发散率”连到了包裹它的封闭外皮，另一个把三维弯曲膜片上的“打转率”连到了膜片的边缘线框。

![Green、Gauss、Stokes 都把内部的局部变化连接到边界上的总体效应](/images/academics/math-analysis-2/boundary-theorems.svg)

在北航期末考卷上，最后三道各占 10 分的压轴大题几乎雷打不动：一道 Gauss 公式（添盖子或挖球洞）、一道 Stokes 公式（空间交线换平面）、一道路径无关与势函数。把这一讲的操作流程练熟，期末最后 30 分就抓稳了。

## 一、散度 $\operatorname{div}\mathbf{F}$ 与 Gauss 公式：添盖子与挖球洞 $4\pi$

### 1. 散度的物理含义与 Gauss 公式标准式

对三维向量场 $\mathbf{F}(x, y, z) = (P, Q, R)$，引入哈密顿算子 $\nabla = \left(\frac{\partial}{\partial x}, \frac{\partial}{\partial y}, \frac{\partial}{\partial z}\right)$，定义数量函数**散度（divergence）**：

$$
\operatorname{div}\mathbf{F} = \nabla \cdot \mathbf{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}.
$$

物理上，$\operatorname{div}\mathbf{F}(M_0)$ 就是单位体积小盒子的净通量产出率：$\operatorname{div}\mathbf{F} > 0$ 说明该点向外净流出（**源**），$< 0$ 说明向内净汇入（**汇**），$\equiv 0$ 则为流入等于流出的**无源场**。

**Gauss 公式（散度定理）**：设空间有界闭区域 $\Omega$ 由分片光滑的封闭曲面 $\Sigma = \partial\Omega$ 围成，$\Sigma$ 取**外侧**（记为 $\partial\Omega^+$），若 $P, Q, R$ 在 $\Omega$ 上连续且**具有一阶连续偏导数**（内部无奇点！），则穿出封闭外皮的总通量精确等于体内所有源汇散度的三重积分：

$$
\oiint_{\partial\Omega^+} P\,\mathrm{d}y\mathrm{d}z + Q\,\mathrm{d}z\mathrm{d}x + R\,\mathrm{d}x\mathrm{d}y = \iiint_\Omega \left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}\right)\mathrm{d}x\mathrm{d}y\mathrm{d}z.
$$

（若题目指定闭曲面取**内侧**，右端三重积分前直接加负号 $-$！）

### 2. 期末必考手术一：开曲面“添盖子封闭法”与正负号铁律

题目给的往往是一只**没有盖子的开口碗**（如 2025 春期末第 五 题：抛物面 $\Sigma: z = x^2 + y^2\ (z \le 1)$，**取上侧**）。曲面不封闭，怎么用 Gauss 公式？

**零失误添盖四步法**：

1. **添平盖子封口**：在碗口添一张水平圆盘顶盖 $\Sigma_1: z = 1\ (x^2 + y^2 \le 1)$。平盖子为什么最好算？因为在水平面 $z = 1$ 上，$z$ 是常数，$\mathrm{d}z = 0$，**前两项 $\mathrm{d}y\mathrm{d}z$ 和 $\mathrm{d}z\mathrm{d}x$ 当场全等于 $0$**，只剩最后一项 $R(x, y, 1)\,\mathrm{d}x\mathrm{d}y$！
2. **对齐“全体外侧”定符号（最关键一步，切勿凭感觉相减！）**：
   画个碗的剖面图看清楚：封闭立体 $\Omega$ 的**外侧**，是由**碗底的下侧 $(-\Sigma)$** 加上 **顶盖的上侧 $(+\Sigma_1)$** 共同组成的！（因为原题给的碗 $\Sigma$ 取的是朝碗肚子里面指的**上侧**，那其实是立体 $\Omega$ 的**内侧**！）
3. **列恒等式移项求解**：由于 $(-\Sigma) + \Sigma_1 = \partial\Omega^+$（外侧），套 Gauss 公式：

$$
-\iint_\Sigma + \iint_{\Sigma_1} = \iiint_\Omega \operatorname{div}\mathbf{F}\,\mathrm{d}V \implies \iint_\Sigma = \iint_{\Sigma_1} - \iiint_\Omega \operatorname{div}\mathbf{F}\,\mathrm{d}V!
$$

   （反之，如果原题给的碗 $\Sigma$ 本来就取**下侧**，那 $\Sigma + \Sigma_1$ 直接就是外侧，此时 $\iint_\Sigma = \iiint_\Omega \operatorname{div}\mathbf{F}\,\mathrm{d}V - \iint_{\Sigma_1}$！）

### 3. 期末必考手术二：点电荷奇点与“挖小球洞 $4\pi$ 定理”

看静电场（万有引力场）的核心通量积分（设点源在 $(x_0, y_0, z_0)$，距离 $r = \sqrt{(x-x_0)^2 + (y-y_0)^2 + (z-z_0)^2}$）：

$$
I = \oiint_{\Sigma^+} \frac{(x - x_0)\,\mathrm{d}y\mathrm{d}z + (y - y_0)\,\mathrm{d}z\mathrm{d}x + (z - z_0)\,\mathrm{d}x\mathrm{d}y}{r^3}.
$$

在任意非奇点 $r \ne 0$ 处，求偏导算散度：

$$
\frac{\partial}{\partial x}\left(\frac{x - x_0}{r^3}\right) = \frac{r^2 - 3(x - x_0)^2}{r^5} \implies \operatorname{div}\mathbf{F} = \frac{3r^2 - 3\big[(x-x_0)^2 + (y-y_0)^2 + (z-z_0)^2\big]}{r^5} \equiv 0!
$$

和二维 Green 公式如出一辙，按奇点 $(x_0, y_0, z_0)$ 落在外侧封闭曲面 $\Sigma^+$ 的里面还是外面，分两档判定：

- **奇点在 $\Sigma$ 外部**：$\Omega$ 内处处无奇点，合法套用 Gauss 公式得 **$I = \iiint_\Omega 0\,\mathrm{d}V = 0$**！（审题时一定先把奇点坐标代进立体不等式验算！例如 **2023 春期末第 五 题**：奇点为 $(0, 2, -2)$，长方体为 $\lvert x \rvert \le 1, \lvert y \rvert \le 3, \lvert z \rvert \le 3$，一代发现 $\lvert 0 \rvert \le 1, \lvert 2 \rvert \le 3, \lvert -2 \rvert \le 3$ 全满足，奇点稳稳落在长方体**内部**！）
- **奇点在 $\Sigma$ 内部（挖小球洞标准证明！）**：取充分小的 $\varepsilon > 0$，以奇点 $(x_0, y_0, z_0)$ 为球心作完全包在 $\Sigma$ 内部的小球面 **$S_\varepsilon: (x-x_0)^2 + (y-y_0)^2 + (z-z_0)^2 = \varepsilon^2$**，取**外侧**。
  1. 在 $\Sigma$ 与 $S_\varepsilon$ 夹成的空心球壳状无奇点区域 $\Omega_\varepsilon$ 上套 Gauss 公式（外边界外侧 $+\Sigma$，内球洞指向壳体内部即取内侧 $-S_\varepsilon$）：$\oiint_{\Sigma^+} - \oiint_{S_\varepsilon^+} = \iiint_{\Omega_\varepsilon} 0\,\mathrm{d}V = 0 \implies I = \oiint_{S_\varepsilon^+}$；
  2. **关键转化**：在小球面 $S_\varepsilon$ 上，分母 $r^3$ **恒等于常数 $\varepsilon^3$**，直接提到积分号外面！剩下的分子 $(x-x_0)\,\mathrm{d}y\mathrm{d}z + (y-y_0)\,\mathrm{d}z\mathrm{d}x + (z-z_0)\,\mathrm{d}x\mathrm{d}y$ 在实心小球 $B_\varepsilon: r \le \varepsilon$ 内连分母都没了，处处可微，对实心小球再用一次真正的 Gauss 公式：

$$
I = \frac{1}{\varepsilon^3} \oiint_{S_\varepsilon^+} (x-x_0)\,\mathrm{d}y\mathrm{d}z + (y-y_0)\,\mathrm{d}z\mathrm{d}x + (z-z_0)\,\mathrm{d}x\mathrm{d}y = \frac{1}{\varepsilon^3} \iiint_{B_\varepsilon} (1 + 1 + 1)\,\mathrm{d}V = \frac{3}{\varepsilon^3} \cdot \frac{4}{3}\pi\varepsilon^3 = 4\pi!
$$

（这就是物理学真空高斯定理 $\oiint \mathbf{E}\cdot\mathrm{d}\mathbf{S} = \frac{q}{\varepsilon_0}$ 的数学内核：不管外面套的是椭球面还是长方体，只要包住点源且取外侧，通量恒为 **$4\pi$**！）

---

## 二、旋度 $\operatorname{rot}\mathbf{F}$ 与 Stokes 公式：空间曲线换平面

### 1. 旋度行列式与右手螺旋定则

对三维向量场 $\mathbf{F} = (P, Q, R)$，定义向量函数**旋度（curl / rotation）**：

$$
\operatorname{rot}\mathbf{F} = \nabla \times \mathbf{F} = \det \begin{pmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ \dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt] P & Q & R \end{pmatrix} = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z} - \frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right).
$$

**Stokes 公式**：设光滑双侧曲面 $\Sigma$ 以分段光滑闭曲线 $\Gamma = \partial\Sigma$ 为边界，**$\Sigma$ 的法向侧与边界 $\Gamma$ 的环绕方向符合右手螺旋法则**（伸出右手，四指顺着 $\Gamma$ 的箭头弯曲，大拇指竖直指向的那一侧就是 $\Sigma$ 必须取的正侧！），若 $P, Q, R$ 在 $\Sigma$（连同 $\Gamma$）上有连续一阶偏导，则：

$$
\oint_\Gamma P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z = \iint_\Sigma (\operatorname{rot}\mathbf{F} \cdot \mathbf{n})\,\mathrm{d}S = \iint_\Sigma \det \begin{pmatrix} \mathrm{d}y\mathrm{d}z & \mathrm{d}z\mathrm{d}x & \mathrm{d}x\mathrm{d}y \\ \dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt] P & Q & R \end{pmatrix}.
$$

### 2. 考场满分套路：选平面当张成面 $\Sigma$ + 合一投影法

考试里的空间闭曲线 $\Gamma$ 几乎全是由“**一个柱面/球面** 与 **一张斜平面 $Ax + By + Cz = D$** 相交”截出来的空间椭圆或多边形（如 2025、2023、2022 连续三年期末第 六 题！）。

千万别选弯曲的柱面或球面当 $\Sigma$！Stokes 公式最大的计算红利在于**“只要共用同一条边界 $\Gamma$ 且无奇点，中间张哪张膜结果都一样”**——**永远直接选那张截口平面片当 $\Sigma$**！固定走下面三步：

1. **第 1 步（右手定侧）**：例如题设“从 $z$ 轴正向往原点看去为逆时针”，伸右手四指逆时针握拳，大拇指朝上指 $+z$，说明平面片 $\Sigma$ 取**上侧**！（若是顺时针，大拇指朝下，取**下侧**！）
2. **第 2 步（算旋度向量）**：展开三阶行列式算出 $\operatorname{rot}\mathbf{F} = (R_y - Q_z,\ P_z - R_x,\ Q_x - P_y)$。
3. **第 3 步（二选一落地成平面二重积分）**：
   - **路线 A（合一投影到 $D_{xy}$，最配柱面交线 $x^2+y^2=1$！）**：由平面 $z = ax + by + c$ 得上侧 $(\mathrm{d}y\mathrm{d}z,\ \mathrm{d}z\mathrm{d}x,\ \mathrm{d}x\mathrm{d}y) = (-a,\ -b,\ 1)\,\mathrm{d}x\mathrm{d}y$（下侧加负号），点乘旋度直接落到地面圆盘 $D_{xy}: x^2 + y^2 \le 1$ 上！
   - **路线 B（平面常单位法向量 $\mathbf{n}$ 转第一型面积，最配对称斜面 $x+y+z=k$！）**：平面 $x + y + z = \frac{3}{2}$ 的上侧单位法向量是固定常数 $\mathbf{n} = \frac{1}{\sqrt{3}}(1, 1, 1)$！点乘 $\operatorname{rot}\mathbf{F}$ 后往里代 $x+y+z = \frac{3}{2}$，如果算出来等于常数倍的 $\iint_\Sigma \mathrm{d}S$，直接算截口多边形或椭圆面积收工！

---

## 三、场论全景拼图与三维空间势函数求法

把梯度、散度、旋度串起来，有两条高频二阶微分恒等式（当二阶混合偏导连续时，由 Clairaut 定理交叉偏导相减全抵消！）：

1. **梯度场必无旋**：$\operatorname{rot}(\operatorname{grad} u) = \nabla \times (\nabla u) \equiv \mathbf{0}$；
2. **旋度场必无源**：$\operatorname{div}(\operatorname{rot}\mathbf{F}) = \nabla \cdot (\nabla \times \mathbf{F}) \equiv 0$；
3. **梯度的散度是 Laplace 算子**：$\operatorname{div}(\operatorname{grad} u) = \nabla \cdot (\nabla u) = \Delta u = u_{xx} + u_{yy} + u_{zz}$（满足 $\Delta u = 0$ 的函数称为**调和函数**）；另外注意乘积散度法则 $\operatorname{div}(h\mathbf{F}) = h\operatorname{div}\mathbf{F} + \nabla h \cdot \mathbf{F}$（2023 春期末选择题第 2 题直接考此公式！）。

**三维空间曲线积分与路径无关及原函数求法**（2025 春期末压轴第 七 题）：
在**空间单连通区域 $\Omega$**（没有贯穿隧道——注意三维挖掉一个孤立点 $\mathbb{R}^3 \setminus \{(0,0,0)\}$ 依然是空间单连通，而挖掉一整根直线才是空间复连通！）内，$\int_L P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z$ 与路径无关（存在原函数 $U(x,y,z)$ 使 $\mathrm{d}U = P\,\mathrm{d}x + Q\,\mathrm{d}y + R\,\mathrm{d}z$）$\iff$ **旋度恒为零向量 $\operatorname{rot}\mathbf{F} \equiv \mathbf{0}$**，即三个对称等式同时成立：

$$
\frac{\partial R}{\partial y} = \frac{\partial Q}{\partial z}, \qquad \frac{\partial P}{\partial z} = \frac{\partial R}{\partial x}, \qquad \frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}.
$$

求三维原函数 $U(x, y, z)$ 最稳的**三段直角折线公式**（从 $(0,0,0) \to (x,0,0) \to (x,y,0) \to (x,y,z)$，注意已走完的坐标保持 $x, y$，未走的坐标置 $0$！）：

$$
U(x, y, z) = \int_0^x P(t, 0, 0)\,\mathrm{d}t + \int_0^y Q(x, t, 0)\,\mathrm{d}t + \int_0^z R(x, y, t)\,\mathrm{d}t + C!
$$

---

**思考与小练 1（Gauss 公式开口抛物面添盖子定向真题）**：设曲面 $\Sigma: z = x^2 + y^2\ (z \le 1)$ **取上侧**，利用 Gauss 公式计算曲面积分 $I = \iint_\Sigma (x^3 + x)\,\mathrm{d}y\mathrm{d}z + (y^3 + y)\,\mathrm{d}z\mathrm{d}x - 2z\,\mathrm{d}x\mathrm{d}y$。（2025 春期末真题第 五 题，提示：算散度时看清 $+x + y - 2z$ 的偏导数正好消掉了什么，同时盯紧碗取上侧时正负号是谁减谁！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：开口碗 $\Sigma$ 不封闭，添水平圆盘顶盖 $\Sigma_1: z = 1\ (x^2 + y^2 \le 1)$ **取上侧**。此时 $(-\Sigma) + \Sigma_1$ 构成闭区域 $\Omega = \{(x,y,z) \mid x^2+y^2 \le z \le 1\}$ 的**外侧**！先算散度 $\operatorname{div}\mathbf{F} = (3x^2+1) + (3y^2+1) - 2 = 3(x^2+y^2)$，常数项全部抵消！

**完整解答**：

**第 1 步**，**添盖封闭并确定外侧符号关系**：
补充平面圆盘 $\Sigma_1: z = 1\ (x^2 + y^2 \le 1)$，取**上侧**。记 $\Sigma$ 与 $\Sigma_1$ 围成的闭立体为 $\Omega = \{(x,y,z) \mid x^2 + y^2 \le z \le 1\}$。
因原抛物面碗 $\Sigma$ 取**上侧**（指向 $\Omega$ 内部），故 $(-\Sigma) + \Sigma_1$ 为 $\partial\Omega$ 的**外侧**。由 Gauss 公式：

$$
-I + \iint_{\Sigma_1} (x^3 + x)\,\mathrm{d}y\mathrm{d}z + (y^3 + y)\,\mathrm{d}z\mathrm{d}x - 2z\,\mathrm{d}x\mathrm{d}y = \iiint_\Omega \left[(3x^2 + 1) + (3y^2 + 1) - 2\right]\mathrm{d}V.
$$

**第 2 步**，**分别计算顶盖积分与三重积分**：

- 在水平顶盖 $\Sigma_1\ (z = 1, \text{上侧})$ 上，$\mathrm{d}z = 0$，前两项为 $0$：

$$
I_1 = \iint_{\Sigma_1} -2z\,\mathrm{d}x\mathrm{d}y = \iint_{x^2+y^2 \le 1} (-2 \cdot 1)\,\mathrm{d}x\mathrm{d}y = -2 \cdot \pi \cdot 1^2 = -2\pi.
$$

- 在立体 $\Omega$ 上用柱面坐标算三重积分：

$$
I_\Omega = \iiint_\Omega 3(x^2 + y^2)\,\mathrm{d}V = 3 \int_0^{2\pi}\mathrm{d}\theta \int_0^1 r^2 \cdot r\,\mathrm{d}r \int_{r^2}^{1} \mathrm{d}z = 6\pi \int_0^1 r^3(1 - r^2)\,\mathrm{d}r = 6\pi\left(\frac{1}{4} - \frac{1}{6}\right) = \frac{\pi}{2}.
$$

**第 3 步**，**代回符号关系式解出 $I$**：

$$
-I + (-2\pi) = \frac{\pi}{2} \implies I = -2\pi - \frac{\pi}{2} = -\frac{5\pi}{2}.
$$

**易错提醒**：这道题是考场上正负号出错的高发点——如果把“碗取上侧 $+$ 盖取上侧”误当成外侧直接相加，就会算成 $I = \frac{5\pi}{2}$，10 分题扣掉一半！花两秒钟画个开口朝上的碗标出法向箭头，就不会搞反。

</details>

**思考与小练 2（Gauss 公式椭球面含原点奇点挖球洞真题）**：应用 Gauss 公式计算曲面积分 $I = \oiint_\Sigma \frac{x\,\mathrm{d}y\mathrm{d}z + y\,\mathrm{d}z\mathrm{d}x + z\,\mathrm{d}x\mathrm{d}y}{(x^2 + y^2 + z^2)^{3/2}}$，其中 $\Sigma$ 为椭球面 $\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1\ (a,b,c > 0)$，取外侧。（2022 春期末真题第 五 题，12 分大题！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：虽然我们熟知答案一定是 $4\pi$，但在 12 分解答题卷面上**必须完整写出“验证非奇点散度为零 $\to$ 取 $\varepsilon < \min\{a,b,c\}$ 挖小球面 $S_\varepsilon$ $\to$ 在穿孔域套 Gauss $\to$ 在小球上代常数 $\varepsilon^3$ 再套实心小球 Gauss”全部四步**，不能跳步！

**完整解答**：

**第 1 步**，**验证除原点外散度恒为零**：记 $P = \frac{x}{r^3},\ Q = \frac{y}{r^3},\ R = \frac{z}{r^3}$，其中 $r = \sqrt{x^2 + y^2 + z^2}$。当 $(x, y, z) \ne (0, 0, 0)$ 时：

$$
\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z} = \frac{r^2 - 3x^2}{r^5} + \frac{r^2 - 3y^2}{r^5} + \frac{r^2 - 3z^2}{r^5} = \frac{3r^2 - 3(x^2+y^2+z^2)}{r^5} = 0.
$$

**第 2 步**，**挖小球洞在空心域 $\Omega_\varepsilon$ 应用 Gauss 公式**：
由于原点 $(0,0,0)$ 在椭球面 $\Sigma$ 内部，$P, Q, R$ 在原点无定义，不能直接在椭球体上套 Gauss 公式。
取 $0 < \varepsilon < \min\{a, b, c\}$，作以原点为球心、半径为 $\varepsilon$ 的小球面 $S_\varepsilon: x^2 + y^2 + z^2 = \varepsilon^2$（完全位于 $\Sigma$ 内部），并取 **$S_\varepsilon$ 的外侧**。
在 $\Sigma$ 与 $S_\varepsilon$ 所夹闭区域 $\Omega_\varepsilon$ 上 $P, Q, R$ 具有一阶连续偏导，且 $\partial\Omega_\varepsilon$ 的外侧由 $\Sigma$（外侧）与 $-S_\varepsilon$（内侧）组成，由 Gauss 公式：

$$
\oiint_\Sigma P\,\mathrm{d}y\mathrm{d}z + Q\,\mathrm{d}z\mathrm{d}x + R\,\mathrm{d}x\mathrm{d}y - \oiint_{S_\varepsilon} P\,\mathrm{d}y\mathrm{d}z + Q\,\mathrm{d}z\mathrm{d}x + R\,\mathrm{d}x\mathrm{d}y = \iiint_{\Omega_\varepsilon} 0\,\mathrm{d}V = 0.
$$

**第 3 步**，**在 $S_\varepsilon$ 上脱去奇异分母计算通量**：
在球面 $S_\varepsilon$ 上恒有 $r^3 = \varepsilon^3$，提取常数后对实心小球 $B_\varepsilon: x^2 + y^2 + z^2 \le \varepsilon^2$ 应用 Gauss 公式：

$$
\begin{aligned}
I &= \oiint_{S_\varepsilon} \frac{x\,\mathrm{d}y\mathrm{d}z + y\,\mathrm{d}z\mathrm{d}x + z\,\mathrm{d}x\mathrm{d}y}{\varepsilon^3} = \frac{1}{\varepsilon^3} \oiint_{S_\varepsilon} x\,\mathrm{d}y\mathrm{d}z + y\,\mathrm{d}z\mathrm{d}x + z\,\mathrm{d}x\mathrm{d}y \\
&= \frac{1}{\varepsilon^3} \iiint_{B_\varepsilon} (1 + 1 + 1)\,\mathrm{d}V = \frac{3}{\varepsilon^3} \cdot \frac{4}{3}\pi \varepsilon^3 = 4\pi.
\end{aligned}
$$

**易错提醒**：顺手写明 $\varepsilon < \min\{a,b,c\}$ 保证小球不捅破椭球外壁，卷面严谨度直接拉满！

</details>

**思考与小练 3（Stokes 公式结合平面合一投影与三维原函数双压轴真题）**：
(1) 设 $L$ 是柱面 $x^2 + y^2 = 1$ 与平面 $z = x + y$ 的交线，从 $z$ 轴正向往原点看去为逆时针方向，利用 Stokes 公式求 $\oint_L xz\,\mathrm{d}x + x\,\mathrm{d}y + \frac{y^2}{2}\,\mathrm{d}z$（2025 春期末第 六 题）；
(2) 证明空间曲线积分 $J = \int_A^B (x^2 - yz)\,\mathrm{d}x + (y^2 - xz)\,\mathrm{d}y + (z^2 - xy)\,\mathrm{d}z$（从 $A(1,0,1)$ 到 $B(-1,1,2)$）与路径无关，求出被积微分式的一个原函数并算出 $J$（2025 春期末第 七 题）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：这两题正好是 2025 春期末卷的最后 20 分！(1) 选斜面椭圆盘 $\Sigma: z = x + y\ (x^2+y^2 \le 1)$ 当张成面，右手定则判得取**上侧**，合一投影法 $(\mathrm{d}y\mathrm{d}z, \mathrm{d}z\mathrm{d}x, \mathrm{d}x\mathrm{d}y) = (-1, -1, 1)\,\mathrm{d}x\mathrm{d}y$ 一步落到单位圆盘 $x^2+y^2 \le 1$ 上；(2) 验证 $\operatorname{rot}\mathbf{F} = \mathbf{0}$，观察 $-yz\,\mathrm{d}x - xz\,\mathrm{d}y - xy\,\mathrm{d}z = -\mathrm{d}(xyz)$ 一眼看出原函数（或套三段折线公式）！

**完整解答**：

**第 (1) 题解答**：

**第 1 步**，**选张成平面片并定侧**：取 $\Sigma$ 为平面 $z = x + y$ 被柱面 $x^2 + y^2 = 1$ 截出的椭圆片。从 $z$ 轴正向看 $L$ 为逆时针，由右手螺旋定则知 $\Sigma$ 取**上侧**，在 $xy$ 面投影为 $D_{xy}: x^2 + y^2 \le 1$。

**第 2 步**，**计算旋度**：记 $\mathbf{F} = \left(xz,\ x,\ \frac{y^2}{2}\right)$，则

$$
\operatorname{rot}\mathbf{F} = \det \begin{pmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ \partial_x & \partial_y & \partial_z \\ xz & x & y^2/2 \end{pmatrix} = (y - 0,\ x - 0,\ 1 - 0) = (y,\ x,\ 1).
$$

**第 3 步**，**上侧合一投影转圆盘二重积分**：因 $z = x + y$ 取上侧，$(\mathrm{d}y\mathrm{d}z, \mathrm{d}z\mathrm{d}x, \mathrm{d}x\mathrm{d}y) = (-z_x, -z_y, 1)\,\mathrm{d}x\mathrm{d}y = (-1, -1, 1)\,\mathrm{d}x\mathrm{d}y$，由 Stokes 公式：

$$
\oint_L = \iint_\Sigma y\,\mathrm{d}y\mathrm{d}z + x\,\mathrm{d}z\mathrm{d}x + 1\,\mathrm{d}x\mathrm{d}y = \iint_{x^2+y^2 \le 1} (-y - x + 1)\,\mathrm{d}x\mathrm{d}y.
$$

由单位圆盘奇偶对称性，$-y$ 与 $-x$ 积分均为 $0$，剩下 $\iint_{x^2+y^2 \le 1} 1\,\mathrm{d}x\mathrm{d}y = \pi$！

**第 (2) 题解答**：

**第 1 步**，**证路径无关**：记 $P = x^2 - yz,\ Q = y^2 - xz,\ R = z^2 - xy$，它们在全空间 $\mathbb{R}^3$（空间单连通区域）内具有一阶连续偏导数，且

$$
\frac{\partial R}{\partial y} = -x = \frac{\partial Q}{\partial z}, \qquad \frac{\partial P}{\partial z} = -y = \frac{\partial R}{\partial x}, \qquad \frac{\partial Q}{\partial x} = -z = \frac{\partial P}{\partial y},
$$

即 $\operatorname{rot}(P, Q, R) \equiv \mathbf{0}$，故曲线积分在 $\mathbb{R}^3$ 内与路径无关。

**第 2 步**，**求原函数与积分值**：按三段折线 $(0,0,0) \to (x,0,0) \to (x,y,0) \to (x,y,z)$ 积分：

$$
\begin{aligned}
U(x, y, z) &= \int_0^x t^2\,\mathrm{d}t + \int_0^y (t^2 - x \cdot 0)\,\mathrm{d}t + \int_0^z (t^2 - xy)\,\mathrm{d}t \\
&= \frac{1}{3}(x^3 + y^3 + z^3) - xyz.
\end{aligned}
$$

（加任意常数 $C$ 均为原函数，取 $C=0$ 即为一个原函数。）代入端点 $A(1,0,1),\ B(-1,1,2)$：

$$
J = U(-1, 1, 2) - U(1, 0, 1) = \left[\frac{-1 + 1 + 8}{3} - (-2)\right] - \left[\frac{1 + 0 + 1}{3} - 0\right] = \frac{14}{3} - \frac{2}{3} = 4.
$$

**易错提醒**：用三段折线公式求三维原函数时，第一段 $y=z=0$（把 $P$ 里的 $y, z$ 全置 $0$！），第二段 **$x$ 保留、$z=0$**（把 $Q$ 里的 $z$ 置 $0$，留住 $x$！），第三段 **$x, y$ 全保留**！算完求一次偏导 $U_x, U_y, U_z$ 验算只需 3 秒，保证万无一失！

</details>
