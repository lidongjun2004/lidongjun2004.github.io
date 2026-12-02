---
title: "第 9 讲：振动合成、阻尼、受迫与共振"
description: "用旋转矢量平行四边形法则合成同频振动，吃透拍频与调幅波分解、正交李萨如图形旋向，厘清阻尼衰减与受迫振动稳态共振条件。"
date: 2026-08-27
updated: 2026-12-02
---

现实中的质点很少只受单一简谐激励：耳膜同时接收两根音叉传来的声压，示波器电子束同时受水平和竖直偏转电场控制，汽车悬架既受路面周期颠簸又受液压减振器阻尼。把“理想单频无阻尼振子”推向真实工程系统，我们需要回答两类问题：几个简谐振动叠加在一起会走出什么波形？加上阻力和外力驱动后，系统最终按谁的节奏运动？

## 同方向同频率简谐振动的合成

设质点沿同一 $x$ 轴同时参与两个角频率均为 $\omega$ 的简谐振动：

$$
x_1(t) = A_1 \cos(\omega t + \varphi_1), \qquad x_2(t) = A_2 \cos(\omega t + \varphi_2)
$$

直接拿三角函数硬拆 $x = x_1 + x_2$ 既慢又容易算错符号，用第 8 讲的**旋转矢量法**一眼就能看穿：因为旋转矢量 $\boldsymbol{A}_1$ 和 $\boldsymbol{A}_2$ 以**完全相同的角速度 $\omega$** 逆时针旋转，它们之间的夹角 $\Delta\varphi = \varphi_2 - \varphi_1$ 永远固定不变！两个刚性锁死夹角的旋转矢量按**平行四边形法则**首尾相加，得到的合旋转矢量 $\boldsymbol{A}$ 自然也以同一个角速度 $\omega$ 匀速旋转。

因此，**同方向、同频率的两个简谐振动合成后，仍然是一个同频率的简谐振动** $x(t) = A\cos(\omega t + \varphi)$。由余弦定理和投影分量立即写出合振幅 $A$ 与合初相 $\varphi$：

$$
A = \sqrt{A_1^2 + A_2^2 + 2 A_1 A_2 \cos(\varphi_2 - \varphi_1)}, \qquad \tan\varphi = \frac{A_1 \sin\varphi_1 + A_2 \sin\varphi_2}{A_1 \cos\varphi_1 + A_2 \cos\varphi_2}
$$

盯紧根号下多出来的交叉项 $2A_1 A_2 \cos\Delta\varphi$（后面波动干涉和光学干涉的全部明暗条纹，全都来自这一项）：

- **同相相长**：当相位差 $\Delta\varphi = \varphi_2 - \varphi_1 = 2k\pi$（$k = 0, \pm 1, \pm 2, \dots$）时，$\cos\Delta\varphi = +1$，合振幅最大 $A_{\max} = A_1 + A_2$（若 $A_1 = A_2 = A_0$，合振幅为 $2A_0$，合能量与 $A^2$ 成正比变为 $4E_0$，而不是 $2E_0$！）；
- **反相相消**：当相位差 $\Delta\varphi = (2k + 1)\pi$ 时，$\cos\Delta\varphi = -1$，合振幅最小 $A_{\min} = \lvert A_1 - A_2\rvert$（若等幅反相则 $A_{\min} = 0$，质点始终静止）。

如果有 $N$ 个振幅相等、相位依次等差递增的同频简谐振动叠加（多缝衍射与光栅的数学原型），把 $N$ 个等长旋转矢量首尾相接就会围成一段圆弧或正多边形——一旦首尾闭合（如 $3$ 个振幅均为 $A_0$、初相依次相差 $\frac{2\pi}{3}$ 的振动），合旋转矢量为零，合位移恒等于 $0$！

## 同方向不同频率合成：拍现象与调幅波分解

如果两个同方向简谐振动的频率不相等，两个旋转矢量转得一快一慢，夹角随时间不停变化，合运动一般不再是简谐振动。其中物理图像最鲜明的是**两个振幅相等、频率十分接近**（$\lvert\omega_2 - \omega_1\rvert \ll \omega_1 + \omega_2$）的振动叠加：

$$
x_1(t) = A_0 \cos(\omega_1 t), \qquad x_2(t) = A_0 \cos(\omega_2 t)
$$

利用三角和差化积公式 $\cos\alpha + \cos\beta = 2\cos\frac{\alpha - \beta}{2}\cos\frac{\alpha + \beta}{2}$，合位移化为：

$$
x(t) = x_1(t) + x_2(t) = \left[2 A_0 \cos\left(\frac{\omega_2 - \omega_1}{2} t\right)\right] \cos\left(\frac{\omega_1 + \omega_2}{2} t\right)
$$

后面那项 $\cos\left(\frac{\omega_1 + \omega_2}{2}t\right)$ 是以平均高频快速振动的载波，而中括号里的慢变因子决定了振幅包络的强弱起伏——这种合振动忽强忽弱的现象称为**拍（Beat）**（钢琴调音师同时敲响标准音叉和琴弦，听“嗡—嗡—”的起伏快慢就能调准音高）。

**考场必考陷阱：拍频为什么没有除以 $2$？**
看清慢变包络因子 $\cos\left(\frac{\omega_2 - \omega_1}{2}t\right)$：余弦函数在一个自身周期内，会经历 $+1$（振幅最强 $2A_0$）和 $-1$（振幅同样最强 $2A_0$，只是相位反了，人耳听到的响度取决于振幅绝对值 $\lvert 2A_0\cos(\dots)\rvert$！）**两次**极大和两次零点！因此振幅绝对值起伏的频率是余弦包络频率的 **$2$ 倍**，分母上的 $2$ 恰好被约掉，单位时间内合振动忽强忽弱的次数——**拍频 $\nu_{\text{拍}}$** 严格等于两分振动频率之差的绝对值：

$$
\nu_{\text{拍}} = \lvert \nu_2 - \nu_1 \rvert = \frac{\lvert \omega_2 - \omega_1 \rvert}{2\pi}
$$

反过来，考场上也常把无线电通信里的**调幅波**写出来，让你反向用积化和差拆回几个独立的简谐分量（频谱分解）：

**思考与小练 1（2022 秋期末选择第 4 题原题）**：某一周期性振动的数学表达式为

$$
x(t) = 2a(1 + \cos\omega_0 t)\cos\omega t \qquad (\omega = m\omega_0,\ m \text{ 为大于 } 1 \text{ 的整数})
$$

该振动可以分解为三个不同频率的简谐振动叠加，试写出这三个简谐振动的角频率与各自的振幅。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先把括号展开成载波项 $2a\cos\omega t$ 加乘积项 $2a\cos\omega_0 t\cos\omega t$，再对乘积项使用积化和差公式 $2\cos A\cos B = \cos(A+B) + \cos(A-B)$，千万别漏掉前面的系数 $2$ 被积化和差吃掉了！

**完整解答**：将原式展开并代入 $\omega = m\omega_0$：

$$
x(t) = 2a\cos(m\omega_0 t) + 2a\cos(\omega_0 t)\cos(m\omega_0 t)
$$

由积化和差公式 $2\cos\alpha\cos\beta = \cos(\alpha + \beta) + \cos(\alpha - \beta)$，后一项化为：

$$
2a\cos(m\omega_0 t)\cos(\omega_0 t) = a\cos\left[(m + 1)\omega_0 t\right] + a\cos\left[(m - 1)\omega_0 t\right]
$$

合并得三个简谐振动的叠加式：

$$
x(t) = 2a\cos(m\omega_0 t) + a\cos\left[(m + 1)\omega_0 t\right] + a\cos\left[(m - 1)\omega_0 t\right]
$$

故三个分振动的角频率分别为 $m\omega_0$（载频，振幅为 **$2a$**）、$(m+1)\omega_0$（上边频，振幅为 **$a$**）和 $(m-1)\omega_0$（下边频，振幅为 **$a$**）。真题已知其中两个振幅为 $a$ 和 $2a$，问第三个简谐振动的振幅，答案即为 **$a$**。

**易错提醒**：最常见的粗心是背错积化和差系数写成 $2a\cos(m+1)\omega_0 t$，导致错选 $2a$。代入 $t = 0$ 一秒验算：原式 $x(0) = 2a(1+1)\cdot 1 = 4a$，分解后振幅之和 $2a + a + a = 4a$，严丝合缝！

</details>

## 相互垂直简谐振动的合成与李萨如图形

现在让质点同时参与沿 $x$ 轴和沿 $y$ 轴相互垂直的两个同频简谐振动：

$$
x(t) = A_1 \cos(\omega t + \varphi_1), \qquad y(t) = A_2 \cos(\omega t + \varphi_2)
$$

记相位差为 $\Delta\varphi = \varphi_2 - \varphi_1$。把两式展开消去时间参数 $t$，得到质点在 $xOy$ 平面上的运动轨迹方程（一般的斜椭圆方程）：

$$
\frac{x^2}{A_1^2} + \frac{y^2}{A_2^2} - \frac{2xy}{A_1 A_2}\cos\Delta\varphi = \sin^2\Delta\varphi
$$

这套方程不仅在力学真题（2024 秋计算第 2 题）里直接考，到了第 15 讲“波片产生线偏振光、圆偏振光与椭圆偏振光”更是原封不动复用！不需要死记整条二次曲线方程，只需把下面三组特殊相位差及其**旋转方向判法**吃透：

| 相位差 $\Delta\varphi = \varphi_2 - \varphi_1$ | 轨迹方程化简结果 | 几何轨迹形状与运动状态 |
| --- | --- | --- |
| $\Delta\varphi = 0$（或 $2k\pi$） | $y = +\frac{A_2}{A_1}x$ | 过一、三象限的直线往复简谐振动，振幅 $\sqrt{A_1^2 + A_2^2}$ |
| $\Delta\varphi = \pm\pi$（或 $(2k+1)\pi$） | $y = -\frac{A_2}{A_1}x$ | 过二、四象限的直线往复简谐振动，振幅 $\sqrt{A_1^2 + A_2^2}$ |
| $\Delta\varphi = \pm\frac{\pi}{2}$ | $\frac{x^2}{A_1^2} + \frac{y^2}{A_2^2} = 1$ | 主轴对齐坐标轴的正椭圆（当 $A_1 = A_2 = A$ 时为半径 $A$ 的匀速圆周运动） |

**怎么在一秒钟内判断椭圆（或圆）是顺时针转还是逆时针转？**
别背左右手口诀，直接代两个极简时刻 **$t = 0$** 和极小正时刻 **$t = \delta t > 0$**（或求导看初速度方向）：例如 $x = -A\cos\omega t$，$y = A\sin\omega t$（2024 秋计算题第二问结果）。代 $t = 0$ 得起点在左端点 $(-A, 0)$；代一小点正时间 $\omega t = 0.1\,\mathrm{rad}$，$\sin(\omega t) > 0$，说明质点从左端点 $(-A, 0)$ **向上（$+y$ 方向）**迈步，在平面上从左边往上绕，自然是**顺时针旋转**！万无一失。

如果相互垂直的两个简谐振动频率不相等，但成简单整数比 $\omega_x : \omega_y = n_x : n_y$，质点会走出闭合的**李萨如图形（Lissajous figures）**。给图形外接一个水平竖直的矩形框，数一下图形与**水平上边界**相切的点数 $N_{\text{水平}}$ 和与**竖直右边界**相切的点数 $N_{\text{竖直}}$：因为 $y$ 每达一次正向最大值就碰一次上边界，$x$ 每达一次正向最大值就碰一次右边界，故频率比直接等于切点数之比：

$$
\frac{\omega_y}{\omega_x} = \frac{N_{\text{水平}}}{N_{\text{竖直}}}
$$

## 阻尼振动、受迫振动与共振

真实弹簧振子在空气或油液中运动时，在回复力 $-kx$ 之外还会受到与速度成反比的黏滞阻力 $F_r = -\gamma_r v$（设固有角频率 $\omega_0 = \sqrt{k/m}$，定义**阻尼系数** $\beta = \frac{\gamma_r}{2m}$）。动力学方程变为：

$$
\frac{\mathrm{d}^2 x}{\mathrm{d}t^2} + 2\beta \frac{\mathrm{d}x}{\mathrm{d}t} + \omega_0^2 x = 0
$$

按阻尼系数 $\beta$ 与固有角频率 $\omega_0$ 的大小对比，自由衰减呈现三种截然不同的形态：

1. **欠阻尼（$\beta < \omega_0$，小阻尼）**：位移解为振幅按指数衰减的准周期运动 $x(t) = A_0 e^{-\beta t}\cos(\omega' t + \varphi_0)$，其中准角频率 $\omega' = \sqrt{\omega_0^2 - \beta^2} < \omega_0$，准周期 $T' = \frac{2\pi}{\sqrt{\omega_0^2 - \beta^2}} > T_0$（阻力使往复变慢，准周期变长）；
2. **临界阻尼（$\beta = \omega_0$）**：系统刚好不再往复过冲，以**最快速度单调回到平衡位置**（精密电流表指针阻尼器、大楼闭门器和汽车减振器都刻意调在临界阻尼附近，既不来回晃荡又不拖泥带水）；
3. **过阻尼（$\beta > \omega_0$，大阻尼）**：阻力太大像陷在浓糖浆里，也不往复振动，但蠕动回平衡位置的时间比临界阻尼更漫长。

为了弥补阻尼损耗，我们再给振子加上周期性简谐策动力 $F(t) = H_0 \cos(\omega t)$（令 $h = H_0 / m$），得到**受迫振动方程**：

$$
\frac{\mathrm{d}^2 x}{\mathrm{d}t^2} + 2\beta \frac{\mathrm{d}x}{\mathrm{d}t} + \omega_0^2 x = h \cos(\omega t)
$$

方程的通解由两部分相加：齐次通解 $A_0 e^{-\beta t}\cos(\omega' t + \varphi_0)$（随时间指数衰减，过一会儿就彻底消失的**暂态项**）加上特解 $x_{\text{稳}}(t) = A(\omega)\cos(\omega t - \psi)$（长期维持的**稳态等幅简谐振动**）。记住四条核心考纲结论：

1. **稳态受迫振动的频率严格等于策动力的频率 $\omega$**，与系统自身固有频率 $\omega_0$ 和初始条件 $(x_0, v_0)$ 统统无关！
2. **稳态振幅公式与位移共振**：

$$
A(\omega) = \frac{h}{\sqrt{(\omega_0^2 - \omega^2)^2 + 4\beta^2 \omega^2}}, \qquad \tan\psi = \frac{2\beta\omega}{\omega_0^2 - \omega^2}
$$

对分母里的 $\omega^2$ 求极小值，解得使**位移振幅达到最大（位移共振）**的策动力角频率与最大振幅为：

$$
\omega_r = \sqrt{\omega_0^2 - 2\beta^2} < \omega_0, \qquad A_r = \frac{h}{2\beta\sqrt{\omega_0^2 - \beta^2}}
$$

阻尼 $\beta$ 越小，共振角频率 $\omega_r$ 越逼近固有角频率 $\omega_0$，共振峰越尖锐高耸（品质因数越高）。
3. **速度共振（能量共振）**：稳态速度振幅为 $v_m(\omega) = \omega A(\omega) = \frac{h}{\sqrt{(\omega_0^2 - \omega^2)^2 / \omega^2 + 4\beta^2}}$。显然当且仅当 **$\omega = \omega_0$**（策动力频率严格等于系统无阻尼固有频率）时，速度振幅最大 $v_{m,\max} = \frac{h}{2\beta}$！此时初相差 $\psi = \frac{\pi}{2}$，位移滞后策动力 $\frac{\pi}{2}$，意味着**速度 $v(t)$ 与策动力 $F(t)$ 完全同相**——策动力在每一瞬间都顺着运动方向推着振子做正功，外界向系统输入的平均功率达到最大值！

**思考与小练 2**：同一方向上两个同频简谐振动分别为 $x_1 = 3\cos\left(10t + \frac{\pi}{6}\right)\,\mathrm{cm}$ 和 $x_2 = 4\sin\left(10t + \frac{2\pi}{3}\right)\,\mathrm{cm}$。求合振动的表达式 $x(t) = A\cos(10t + \varphi)$（提示：动笔前第一件事必须把 $\sin$ 统一化成 $\cos$，千万别拿正弦和余弦的相位直接相减！）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：利用 $\sin\theta = \cos\left(\theta - \frac{\pi}{2}\right)$ 把 $x_2$ 转为标准余弦式，读出真实初相 $\varphi_2$ 后算相位差 $\varphi_2 - \varphi_1$，你会发现两旋转矢量刚好同向！

**完整解答**：先统一函数名称：

$$
x_2 = 4\sin\left(10t + \frac{2\pi}{3}\right) = 4\cos\left(10t + \frac{2\pi}{3} - \frac{\pi}{2}\right) = 4\cos\left(10t + \frac{\pi}{6}\right)\,\mathrm{cm}
$$

对比 $x_1 = 3\cos\left(10t + \frac{\pi}{6}\right)\,\mathrm{cm}$，两分振动的初相完全相同（$\varphi_1 = \varphi_2 = \frac{\pi}{6}$，$\Delta\varphi = 0$）！
因此两旋转矢量共线同向，合振幅直接相加 $A = 3 + 4 = 7\,\mathrm{cm}$，合初相仍为 $\varphi = \frac{\pi}{6}$，合振动方程为：

$$
x(t) = 7\cos\left(10t + \frac{\pi}{6}\right)\,\mathrm{cm}
$$

**易错提醒**：凡是遇到一 $\cos$ 一 $\sin$ 求相位差或合振幅，不化成同名余弦直接减 $\frac{2\pi}{3} - \frac{\pi}{6} = \frac{\pi}{2}$ 算出 $\sqrt{3^2 + 4^2} = 5\,\mathrm{cm}$，就是出题人专门挖好的坑。记住转换恒等式：$\sin\alpha = \cos\left(\alpha - \frac{\pi}{2}\right)$，$-\cos\alpha = \cos(\alpha \pm \pi)$，$-\sin\alpha = \cos\left(\alpha + \frac{\pi}{2}\right)$。

</details>

**思考与小练 3**：在示波器屏幕上观察两个相互垂直简谐振动 $x = A_1\cos(\omega_x t)$ 与 $y = A_2\cos(\omega_y t + \varphi)$ 合成的稳定李萨如图形，测得图形与水平上边界相切于 $2$ 个点，与竖直右边界相切于 $3$ 个点。已知水平信号频率为 $\nu_x = 600\,\mathrm{Hz}$，求竖直信号的频率 $\nu_y$；若将两者调为同频 $600\,\mathrm{Hz}$ 且等幅 $A_1 = A_2 = A$，屏幕上呈现一个逆时针旋转的圆，求 $\varphi \in (-\pi, \pi]$ 的值。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第一问套切点数公式 $\nu_y / \nu_x = N_{\text{水平}} / N_{\text{竖直}}$；第二问先由圆轨迹锁定 $\varphi = \pm\frac{\pi}{2}$，再代 $t=0$ 与微小 $t > 0$ 检验哪个符号给出逆时针旋转。

**完整解答**：（1）图形在一次完整大周期内与水平上边界相切 $2$ 次（$y$ 完成 $2$ 次全振动），与竖直右边界相切 $3$ 次（$x$ 完成 $3$ 次全振动），故：

$$
\frac{\nu_y}{\nu_x} = \frac{N_{\text{水平}}}{N_{\text{竖直}}} = \frac{2}{3} \implies \nu_y = \frac{2}{3} \times 600\,\mathrm{Hz} = 400\,\mathrm{Hz}
$$

（2）同频等幅合成圆要求 $\varphi = \pm\frac{\pi}{2}$。已知 $x(t) = A\cos(\omega t)$，在 $t = 0$ 时位于右端点 $(A, 0)$。要使质点在 $t$ 略大于 $0$ 时从右端点 $(A, 0)$ **向上（$y > 0$）**逆时针绕行，要求 $t = 0^+$ 时 $y(t) > 0$。
检验：当 $\varphi = -\frac{\pi}{2}$ 时，$y(t) = A\cos\left(\omega t - \frac{\pi}{2}\right) = A\sin(\omega t)$，当 $t = 0^+$ 时 $y > 0$，质点从 $(A,0)$ 向上运动，恰为**逆时针圆**！（而若取 $\varphi = +\frac{\pi}{2}$，则 $y = -A\sin\omega t$，从 $(A,0)$ 向下走，为顺时针圆。）故 $\varphi = -\frac{\pi}{2}$。

**易错提醒**：切点数比分子分母别写反——想清“碰水平横边是因为竖直方向 $y$ 到了极值”，所以水平边切点数对应的是 $y$ 的频率！

</details>
