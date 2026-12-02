---
title: "第 11 讲：静电场高斯定理、环路定理与电势计算"
description: "用通量与环流锁定静电场有源无旋的本质，掌握球/柱/面三大对称高斯面选取与偏心球腔叠加法，打通电势双路径求法、零电势点铁律及负梯度关系。"
date: 2026-08-27
updated: 2026-12-02
---

上一讲为了求一块圆盘轴线上的电场，我们先切细环再做无理根式积分；要是换成求一个半径为 $R$ 的实心均匀带电球体内部或外部的场强，硬上三重体积分能算上整整两页纸。更让人好奇的是：不管你拿一个气球、一个正方体盒子还是一个奇形怪状的土豆皮，只要把同一颗点电荷 $+q$ 包在里面，穿出整个闭合表皮的电场线总根数难道还会变吗？

高斯定理和环路定理彻底跳出了“挨个电荷微元硬积分”的苦力视角，改从整个矢量场的**闭合曲面通量（发散源头）**和**闭合路径环流（保守无旋）**两条全局性质切入——不仅证明了静电场是一个可以引入标量**电势**的保守场，还让球对称、柱对称、平面对称电场的求解从两页微积分缩减成两行代数乘法。

## 电通量与真空静电场高斯定理

为了定量数出“穿过某张曲面的电场线净条数”，先定义面积微元矢量 $\mathrm{d}\boldsymbol{S} = \mathrm{d}S\,\boldsymbol{e}_n$。对于非闭合曲面，法向 $\boldsymbol{e}_n$ 需事先约定；而对于**闭合曲面 $S$，物理学铁律规定 $\boldsymbol{e}_n$ 永远取由面内指向面外的外法线方向**！穿过曲面 $S$ 的**电场强度通量（电通量）**定义为：

$$
\Phi_e = \iint_S \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} = \iint_S E\cos\theta\,\mathrm{d}S
$$

电场线从面内穿出到面外时 $\theta < \pi/2$，贡献正通量；从面外穿入面内时 $\theta > \pi/2$，贡献负通量。

一颗点电荷 $+q$ 放在任意闭合曲面 $S$ 内部，以它为顶点的立体角微元 $\mathrm{d}\Omega = \dfrac{\mathrm{d}S\cos\theta}{r^2}$ 在球面上积分一周恒为 $\oiint \mathrm{d}\Omega = 4\pi$，与距离 $r$ 的平方恰好完美约掉：$\oiint \dfrac{q}{4\pi\varepsilon_0 r^2}\cos\theta\,\mathrm{d}S = \dfrac{q}{\varepsilon_0}$！而若点电荷放在闭合曲面 $S$ **外部**，它发出的每一根电场线只要穿进曲面一次，就必定从另一侧穿出一次，一负一正严格抵消，净通量恒为 $0$！由场强叠加原理推广到任意离散或连续电荷系，即得**真空静电场高斯定理**：

$$
\oiint_S \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} = \frac{1}{\varepsilon_0}\sum_{i\in S\text{内}} q_i = \frac{1}{\varepsilon_0}\iiint_V \rho\,\mathrm{d}V
$$

这一定理揭示静电场是**有源场**（正电荷是发散源，负电荷是汇聚尾）。**考场概念选择题每年必考下面三条黄金辨析**（2024 春选择题第 6 题、2020 春第 6 题、2015 春第 6 题连环考查！）：

1. **适用范围**：高斯定理对**任何静电场**、任意形状闭合曲面都严格成立（不仅限于对称电场！只是在缺乏对称性时无法把 $E$ 提到积分号外反解出 $E$ 而已），且由平方反比律决定。
2. **左边管全部，右边只管面内**：积分号左边的场强 $\boldsymbol{E}$ 是**空间所有电荷（既包括高斯面内，也包括高斯面外！）共同激发的合场强**；而等号右边的净通量**只取决于高斯面内部包围的净电荷代数和 $q_{\text{in}}$**！如果把面外的一颗点电荷移近高斯面，高斯面上**每一点的局部场强 $\boldsymbol{E}$ 和局部小面元通量都会改变**，但穿进的增加量刚好等于穿出的增加量，整个闭合曲面的**总电通量 $\Phi_e$ 纹丝不动**！
3. **通量为零 $\nRightarrow$ 面上场强处处为零**：例如电偶极子包在球面内（$\sum q_{\text{in}} = +q - q = 0$），或匀强电场穿过空球面，总通量 $\Phi_e = 0$，但球面上几乎处处 $\boldsymbol{E} \neq \boldsymbol{0}$！

## 三大对称性选高斯面铁律与偏心球腔叠加法

只有当场源电荷分布具备高度几何对称性，使我们能选出一个闭合高斯面让面上要么 $E$ 处处相等且 $\boldsymbol{E} \parallel \mathrm{d}\boldsymbol{S}$（提公因子变成 $E\cdot S_{\text{有效}}$），要么 $\boldsymbol{E} \perp \mathrm{d}\boldsymbol{S}$（侧面/底面通量为零）时，高斯定理才能化积分号为乘法一键秒解 $E$。死记以下三种唯一合法搭档：

### 1. 球对称电荷分布 $\to$ 同心球形高斯面（面积 $4\pi r^2$）

![均匀带电球面的同心球形高斯面与径向电场](/images/academics/curriculum/basic-physics-a1/lessons/spherical-gaussian-surface.png)

适用场源：均匀带电球面、均匀带电球体、体密度仅随半径变化的球体 $\rho = \rho(r)$（注意体密度不均匀时内部电量必须写球壳体积元积分 $q_{\text{in}} = \int_0^r \rho(r')\cdot 4\pi r'^2\,\mathrm{d}r'$，绝不能写 $\rho(r)\cdot\frac{4}{3}\pi r^3$！）。

- **均匀带电球面**（半径 $R$，总电量 $Q$）：球内（$r < R$）$q_{\text{in}} = 0 \implies E = 0$；球外（$r > R$）$E\cdot 4\pi r^2 = Q/\varepsilon_0 \implies E = \dfrac{Q}{4\pi\varepsilon_0 r^2}$。
- **均匀带电实心球体**（半径 $R$，总电量 $Q$，体密度 $\rho = \dfrac{Q}{\frac{4}{3}\pi R^3}$）：球外同点电荷；球内（$r < R$）包围电量 $q_{\text{in}} = Q\dfrac{r^3}{R^3}$，解得**内部场强与半径成正比线性增长**（矢量写法在腔体题里有奇效！）：

  $$
  \boldsymbol{E}_{\text{球内}}(\boldsymbol{r}) = \frac{Qr}{4\pi\varepsilon_0 R^3}\boldsymbol{e}_r = \frac{\rho}{3\varepsilon_0}\boldsymbol{r} \qquad (r \le R)
  $$

### 2. 无限长轴（柱）对称分布 $\to$ 同轴封闭圆柱面（侧面积 $2\pi r l$）

![无限长带电直线外的同轴圆柱形高斯面](/images/academics/curriculum/basic-physics-a1/lessons/cylindrical-gaussian-surface.png)

适用场源：无限长均匀带电直线、无限长共轴带电圆柱面 / 实心圆柱体。场强沿径向垂直于轴线，因此圆柱高斯面的**上下两个圆底面 $\boldsymbol{E} \perp \mathrm{d}\boldsymbol{S}$ 通量恒为零**，只有侧面积 $2\pi r l$ 贡献通量：$E\cdot 2\pi r l = q_{\text{in}}/\varepsilon_0$（长 $l$ 最后一定消掉，立刻复现直线外 $E = \dfrac{\lambda}{2\pi\varepsilon_0 r}$，实心均匀圆柱内 $E = \dfrac{\rho r}{2\varepsilon_0}$！）。

### 3. 无限大平面对称分布 $\to$ 垂直穿板对称小药盒柱面（双底面积 $2S$）

适用场源：无限大均匀带电平面、厚度为 $d$ 的无限大带电厚平板（$\rho = \text{常量}$ 或对称 $\rho(x)$）。侧面平行于电场线通量为零，左右对称底面各穿过 $ES$：对单层薄平面有 $2ES = \sigma S / \varepsilon_0 \implies E = \dfrac{\sigma}{2\varepsilon_0}$；对厚 $d$ 的均匀平板（中心面为 $x=0$），板内（$\lvert x\rvert \le d/2$）$2ES = \rho(2\lvert x\rvert S)/\varepsilon_0 \implies E_x = \dfrac{\rho x}{\varepsilon_0}$，板外恒为 $\pm\dfrac{\rho d}{2\varepsilon_0}$。

### 必考大题王牌：偏心挖空球腔的“正负电荷补偿叠加法”

北航第 18 讲课件专门重点推演了这个惊艳模型：半径为 $R$、电荷体密度为 $+\rho$ 的均匀带电大球内部，偏心地挖去一个半径为 $R'$ 的球形空腔，大球心 $O$ 指向空腔球心 $O'$ 的位矢为 $\boldsymbol{a}$（满足 $a + R' < R$）。求**空腔内部任意一点 $P$** 的电场强度！

挖空后球对称性被破坏了，不能直接画高斯面；但我们可以往空腔里同时填入 $+\rho$ 和 $-\rho$，把带腔球还原成【半径 $R$、体密度 $+\rho$ 的完整实心大球】+【半径 $R'$、体密度 $-\rho$ 的完整实心小球】！
设点 $P$ 相对大球心 $O$ 的位矢为 $\boldsymbol{r}$，相对小球心 $O'$ 的位矢为 $\boldsymbol{r}'$，注意矢量三角形关系 $\boldsymbol{r} = \boldsymbol{a} + \boldsymbol{r}' \implies \boldsymbol{r} - \boldsymbol{r}' = \boldsymbol{a}$！点 $P$ 同时处于两个完整球体内部，直接代入刚才推导的球内矢量公式：

$$
\boldsymbol{E}(P) = \boldsymbol{E}_{\text{大球}}(\boldsymbol{r}) + \boldsymbol{E}_{\text{小球}}(\boldsymbol{r}') = \frac{\rho}{3\varepsilon_0}\boldsymbol{r} + \frac{-\rho}{3\varepsilon_0}\boldsymbol{r}' = \frac{\rho}{3\varepsilon_0}(\boldsymbol{r} - \boldsymbol{r}') = \frac{\rho\boldsymbol{a}}{3\varepsilon_0}
$$

看清楚这个不可思议的结果：**结果里完全不含点 $P$ 的位置 $\boldsymbol{r}$ 和空腔半径 $R'$——偏心球腔内部竟然是大小和方向处处恒定的匀强电场（方向平行于两球心连线 $\boldsymbol{a}$）！**（第 14 讲挖空长直圆柱导体的磁场也是完全一模一样的套路！）

**思考与小练 1**（2024 春期末选择题第 6 题真题：面内面外点电荷对局部与总通量的影响）：真空中有两个带电量均为 $+q$ 的点电荷，相距为 $2a$（左电荷在 $O$ 点，右电荷在 $+2a$ 处）。现以左边点电荷所在处 $O$ 为球心、$a$ 为半径作一球形高斯面 $S$。在球面上连线左右两侧对称取两块面积相等的极小面元 $S_1$（最左侧，距右电荷 $3a$）和 $S_2$（最右侧即两电荷连线中点，距右电荷 $a$）。设通过 $S_1$、$S_2$ 的电通量分别为 $\Phi_1$、$\Phi_2$，通过整个球面 $S$ 的总电通量为 $\Phi_S$，判断 $\Phi_1$ 与 $\Phi_2$ 的大小关系及 $\Phi_S$ 的值。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算总通量 $\Phi_S$——只看谁在半径为 $a$ 的球面里面！右边那颗 $+q$ 在 $2a > a$ 处（球外），所以 $\Phi_S$ 只算左边这一颗 $+q$！再看局部小面元 $\Phi_1, \Phi_2$——局部场强必须把**左右两颗电荷的场矢量叠加**，注意外法线方向！

**完整解答**：

1. **整个球面的总通量**：高斯球面内只包围了左边的 $+q$，右边的 $+q$ 位于球外对总通量净贡献为零，由高斯定理立得：

   $$
   \Phi_S = \frac{q}{\varepsilon_0}
   $$

2. **两块小面元 $S_1$ 与 $S_2$ 的局部通量对比**（设极小面积均为 $\Delta S$）：
   - 在最左侧面元 $S_1$（坐标 $x = -a$）处，外法线水平向左。左电荷 $+q$ 产生的场向左，大小 $\dfrac{q}{4\pi\varepsilon_0 a^2}$；右电荷 $+q$（距离 $3a$）产生的场**也向左**（同向外法线！），大小 $\dfrac{q}{4\pi\varepsilon_0 (3a)^2}$。故：

     $$
     \Phi_1 = \left(\frac{q}{4\pi\varepsilon_0 a^2} + \frac{q}{36\pi\varepsilon_0 a^2}\right)\Delta S = \frac{10q\Delta S}{36\pi\varepsilon_0 a^2} > 0
     $$

   - 在最右侧面元 $S_2$（坐标 $x = +a$，恰为两等量同号电荷连线中点！）处，左电荷向右场强 $\dfrac{q}{4\pi\varepsilon_0 a^2}$ 与右电荷向左场强 $\dfrac{q}{4\pi\varepsilon_0 a^2}$ **等大反向恰好抵消为零**！故 $E(S_2) = 0 \implies \Phi_2 = 0$！

   可见最左侧远离球外电荷的面元通量更大（$\Phi_1 > \Phi_2$）。在 2024 春原卷配图中，标号恰好相反（$S_1$ 取在靠近球外 $+q$ 的右侧、$S_2$ 取在远离球外 $+q$ 的左侧），由于球外同号正电荷的电场线在近端逆着外法线往球内顶回、在远端顺着外法线向外助推，近端面元穿出通量必然小于远端面元（原卷标号下 $\Phi_1 < \Phi_2$）。做题时不必死背字母，只需看清哪块面元靠近球外电荷即可一眼定大小。

**易错提醒**：永远先看图确认小面元外法线是顺着还是逆着外部电荷的电场线：外侧同号电荷对近端面元是“往球里倒灌”（减小正通量），对远端面元是“顺风往外推”（增大正通量），一减一增才保证了整球总通量守恒为 $q/\varepsilon_0$！

</details>

## 静电场环路定理、电势与零电势参考点铁律

单个点电荷的库仑场完全等价于第 4 讲的有心力场，沿任意路径移动电荷做功只与始末径向距离 $r_A, r_B$ 有关。叠加推广到任意静电场，单位正电荷绕任意闭合回路 $L$ 走一圈电场力做功恒为零——这就是**静电场环路定理**：

$$
\oint_L \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{l} = 0
$$

它宣告静电场是**无旋保守场**（静电场的电场线永远起于正电荷或无穷远、止于负电荷或无穷远，**绝不可能形成闭合曲线**！后面第 16 讲感生涡旋电场的电场线才是闭合曲线）。

正因为环流为零，我们才能选定一个**电势零点 $P_0$**（令 $U(P_0) = 0$，教材中也记作 $\varphi$ 或 $V$），定义空间任一点 $a$ 的**电势 $U_a$** 为把**单位正电荷**从 $a$ 点沿任意路径移到电势零点 $P_0$ 过程中静电力所做的功；两点间的**电势差（电压）**则为：

$$
U_a = \int_a^{P_0} \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{l}, \qquad U_{ab} = U_a - U_b = \int_a^b \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{l}
$$

电荷 $q$ 在 $a$ 点具有的静电能为 $W_a = qU_a$（**代公式时 $q$ 和 $U_a$ 都要带正负号**！），静电力从 $a$ 到 $b$ 做的功直接化为标量减法：$W_{ab} = q(U_a - U_b)$！

### 考场求电势的两条标准跑道与零电势禁区

1. **跑道一：电势微元标量叠加法**（适合**有限区域带电体**且选无穷远 $U(\infty) = 0$ 为零点，尤其是不对称圆弧、缺口圆环、带电圆环轴线等不好直接求全场 $\boldsymbol{E}$ 的情况）：
   点电荷电势（$U(\infty)=0$）为 $U = \dfrac{q}{4\pi\varepsilon_0 r}$。因为电势是**标量**，不用投影分解角度！例如半径为 $R$、总带电量为 $Q$ 的细圆环（哪怕电荷分布极不均匀！），环上每一个电荷元 $\mathrm{d}q$ 到轴线上 $x$ 处的距离**全都是 $\sqrt{R^2 + x^2}$**，连积分都免了，直接把总电量加起来就写出轴线电势与环心电势：

   $$
   U(x) = \int \frac{\mathrm{d}q}{4\pi\varepsilon_0\sqrt{R^2 + x^2}} = \frac{Q}{4\pi\varepsilon_0\sqrt{R^2 + x^2}}, \qquad U_{\text{环心}}(0) = \frac{Q}{4\pi\varepsilon_0 R}
   $$

   （你看：圆环中心场强 $E(0) = 0$，但电势 $U(0) = \dfrac{Q}{4\pi\varepsilon_0 R} \neq 0$！千万别犯“场强为零则电势必为零”的低级错误！）
2. **跑道二：先由高斯定理求 $\boldsymbol{E}(r)$，再分段线积分求 $U$**（适合球对称、无限长柱对称、无限大平面对称系统）：
   - **均匀带电球面**（半径 $R$，电量 $Q$，取 $U(\infty)=0$）：球内场强 $E = 0$，意味着从球内任一点走到球面电场力不做功，**球壳内部是等势区，电势处处等于球面电势 $\dfrac{Q}{4\pi\varepsilon_0 R}$**（绝不是零！）；若像 2022 春选择题第 6 题反过来规定“球面电势为零”，由于 $U_{\text{球面}} - U_\infty = \dfrac{Q}{4\pi\varepsilon_0 R}$，移项立得无穷远处电势变成 **$-\dfrac{Q}{4\pi\varepsilon_0 R}$**！
   - **零电势参考点重大禁区**：**当电荷本身延伸到无穷远（如无限长带电直线、同轴圆柱、无限大带电平面）时，绝对不能选无穷远为电势零点！** 因为对无限长直线积分 $\int_r^\infty \frac{\lambda}{2\pi\varepsilon_0 r'}\,\mathrm{d}r' = \frac{\lambda}{2\pi\varepsilon_0}\ln\infty$ 直接发散到无穷大！此时必须在有限远处选定某个参考点 $r_0$ 令 $U(r_0) = 0$（无限长直线电势为 $U(r) = \dfrac{\lambda}{2\pi\varepsilon_0}\ln\dfrac{r_0}{r}$）。顺便联系课程小论文结论：理论物理对有限孤立带电体常取无穷远为零电势，而在实际电气工程中则统一取**大地（地球）为电势零点（GND）**——因为地球是半径极大（电容约 $710\,\mu\mathrm{F}$）的良导体，普通工程故障电流流入大地引起的电势漂移微乎其微，不仅统一了全球电路测量基准，还通过保护接地保障人身设备安全。

### 等势面与场强电势负梯度关系

与力学保守力 $\boldsymbol{F} = -\nabla E_p$ 完全平行，电场强度等于电势的**负梯度**：

$$
\boldsymbol{E} = -\nabla U = -\left(\frac{\partial U}{\partial x}\boldsymbol{i} + \frac{\partial U}{\partial y}\boldsymbol{j} + \frac{\partial U}{\partial z}\boldsymbol{k}\right)
$$

三条几何图像：① 电场线处处**垂直于等势面**；② 电场线永远指向**电势降低最快**的方向；③ 相邻等势面电势差固定时，**等势面越密集的地方场强越大**。

**思考与小练 2**（2024 春期末计算题第 3 题真题：无限大带电平面电势分布标准大题）：真空中有一电荷面密度为 $\sigma$ 的“无限大”均匀带电平面。若规定**以该带电平面本身所在处为电势零点**，试求带电平面周围全空间的电势分布函数 $U(x)$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：由于电荷延伸至无穷远，不能用点电荷电势叠加，必须走“跑道二”：先建立垂直于平面的坐标轴 $x$（原点 $O$ 在平面上），写出两侧场强矢量 $\boldsymbol{E}(x)$，再按定义 $U(x) = U(x) - U(0) = \displaystyle\int_x^0 \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{l}$（或 $-\displaystyle\int_0^x E_x\,\mathrm{d}x'$）分 $x > 0$ 与 $x < 0$ 两侧积分，最后合并成带绝对值的简洁通式！

**完整解答**：

建立垂直于带电平面的 $Ox$ 坐标轴，取平面所在位置为坐标原点 $x = 0$，规定 $U(0) = 0$。
由高斯定理（取底面积为 $S$、垂直穿过平面的对称小圆柱高斯面，$2E S = \sigma S/\varepsilon_0$）可知，平面两侧为匀强电场：

- 在右侧空间（$x > 0$）：$\boldsymbol{E} = \dfrac{\sigma}{2\varepsilon_0}\boldsymbol{i}$；
- 在左侧空间（$x < 0$）：$\boldsymbol{E} = -\dfrac{\sigma}{2\varepsilon_0}\boldsymbol{i}$。

根据电势差积分公式 $U(x) - U(0) = -\displaystyle\int_0^x E_x(x')\,\mathrm{d}x'$（因 $U(0) = 0$）：

1. 当 $x \ge 0$ 时：

   $$
   U(x) = -\int_0^x \frac{\sigma}{2\varepsilon_0}\,\mathrm{d}x' = -\frac{\sigma}{2\varepsilon_0}x
   $$

2. 当 $x < 0$ 时（注意积分上限 $x < 0$，被积函数 $E_x = -\dfrac{\sigma}{2\varepsilon_0}$）：

   $$
   U(x) = -\int_0^x \left(-\frac{\sigma}{2\varepsilon_0}\right)\mathrm{d}x' = \frac{\sigma}{2\varepsilon_0}x = -\frac{\sigma}{2\varepsilon_0}(-x)
   $$

合并全空间（$-\infty < x < +\infty$），周围空间的电势分布为：

$$
U(x) = -\frac{\sigma}{2\varepsilon_0}\lvert x\rvert
$$

物理核验：若 $\sigma > 0$，电场线从 $x=0$ 向左右两侧向外发散，沿电场线电势下降，既然平面 $x=0$ 处电势为 $0$，两侧任意位置电势必然都是**负值**，且随距离 $\lvert x\rvert$ 线性降低，符号完全自洽！

**易错提醒**：10 分计算大题千万别跳过高斯面推导场强直接默写答案，且 $x < 0$ 一侧极易漏掉“上限 $x < 0$”与“$E_x$ 反向”双重负号，合并写成 $-\dfrac{\sigma}{2\varepsilon_0}\lvert x\rvert$ 后一定要用 $-\mathrm{d}U/\mathrm{d}x = E_x$ 求导倒验一遍正负号！

</details>

**思考与小练 3**（2022 春填空第 7 题 & 第 19 讲课件母题双合一：用电势与电势能避开变力积分）：（1）半径为 $R$ 的固定均匀带电细圆环带电量为 $Q$，水平放置。在圆环轴线上方距圆心 $R$ 处，有一质量为 $m$、带电量为 $q$（已知 $Q$ 与 $q$ **异号**，忽略重力）的小球由静止释放，求小球穿过圆心时的速度大小 $v$；（2）半径为 $R$、均匀带电 $Q$ 的绝缘球体旁，沿径向延长线放置一根长为 $l$、均匀带电 $q$ 的细直杆，杆近端距球心为 $x_0\;(x_0 > R)$，试用先求静电能 $W(x_0)$ 再对位置求负偏导的方法求出细杆所受静电力大小。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：如果第（1）问傻傻用轴线变力 $E(x) = \frac{Qx}{4\pi\varepsilon_0(R^2+x^2)^{3/2}}$ 列牛顿第二定律，解起来要费老大劲；直接用**圆环轴线电势 + 能量守恒**，两行算完！第（2）问把细杆放在球外点电荷电势场 $U(r) = \frac{Q}{4\pi\varepsilon_0 r}$ 中积出总电势能 $W(x_0)$，再用 $F = -\partial W/\partial x_0$ 求导，同样省力直观。

**完整解答**：

1. 取无穷远为电势零点，均匀带电细圆环轴线上 $x = R$ 处与圆心 $x = 0$ 处的电势分别为：

   $$
   U(R) = \frac{Q}{4\pi\varepsilon_0\sqrt{R^2 + R^2}} = \frac{Q}{4\sqrt{2}\pi\varepsilon_0 R}, \qquad U(0) = \frac{Q}{4\pi\varepsilon_0 R}
   $$

   因为 $Q$ 与 $q$ 异号，$Qq = -\lvert Qq\rvert < 0$，电场力做正功：

   $$
   \frac{1}{2}mv^2 = q\bigl[U(R) - U(0)\bigr] = \frac{\lvert Qq\rvert}{4\pi\varepsilon_0 R}\left(1 - \frac{\sqrt{2}}{2}\right) \implies v = \sqrt{\frac{(2 - \sqrt{2})\lvert Qq\rvert}{4\pi\varepsilon_0 mR}}
   $$

2. 均匀带电球外（$r > R$）电势为 $U(r) = \dfrac{Q}{4\pi\varepsilon_0 r}$。细杆上距球心 $r \in [x_0, x_0 + l]$ 处取电荷元 $\mathrm{d}q = \dfrac{q}{l}\,\mathrm{d}r$，整根杆在球电场中的相互作用电势能为：

   $$
   W(x_0) = \int_{x_0}^{x_0+l} U(r)\,\mathrm{d}q = \int_{x_0}^{x_0+l} \frac{Qq}{4\pi\varepsilon_0 l}\frac{\mathrm{d}r}{r} = \frac{Qq}{4\pi\varepsilon_0 l}\ln\frac{x_0 + l}{x_0}
   $$

   视整根刚性细杆移动近端坐标 $x_0$，由保守力与势能负导数关系立得细杆受到的径向静电力：

   $$
   F = -\frac{\partial W}{\partial x_0} = -\frac{Qq}{4\pi\varepsilon_0 l}\left(\frac{1}{x_0 + l} - \frac{1}{x_0}\right) = \frac{Qq}{4\pi\varepsilon_0 x_0(x_0 + l)}
   $$

   （看这个分母 $x_0(x_0+l)$ 多漂亮：恰好是近端距离乘远端距离！当 $l \to 0$ 时自动退化为点电荷库仑定律 $\dfrac{Qq}{4\pi\varepsilon_0 x_0^2}$！）

**易错提醒**：第（1）问因为 $Q, q$ 异号，乘积 $Qq < 0$，开根号前务必写成绝对值 $\lvert Qq\rvert$（或写 $-Qq$，因为 $-Qq > 0$），避免根号内表面看起来为负或符号混乱。

</details>
