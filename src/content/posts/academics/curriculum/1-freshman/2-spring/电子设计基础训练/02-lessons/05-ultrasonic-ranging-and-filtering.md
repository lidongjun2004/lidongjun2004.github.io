---
title: "第 5 讲 · 超声波测距、温补滤波与数码管综合实验"
description: "围绕综合大实验，拆解 HC-SR04 飞行时间测距、声速温度补偿、均值/中值/一阶低通滤波对比、八段数码管编码限流与全系统非阻塞集成"
date: 2026-08-27
updated: 2026-12-03
---

综合实验“Arduino 超声波测距仪”是整门课考核权重最高的核心实战，要求把传感器触发测距、数值滤波、按键模式切换、近距 LED 闪烁报警、1 位 8 段数码管逐位循环显示以及串口绘图器双波形对比全部整合到同一套面包板电路里，并撰写规范的课程实验报告。

动手联调这个系统时，最容易撞上四个棘手问题：

1. **尺子对准了却总差一两厘米**：明明把挡板正对着探头放在 $50.00\ \mathrm{cm}$ 刻度处，直接按 `pulseIn(echo, HIGH) / 58.8` 算出来的读数却系统性偏小（比如停在 $49.18\ \mathrm{cm}$），距离拉到 $80\ \mathrm{cm}$ 时偏差更大；
2. **波形图上偶发一根冲天尖刺**：绝大部分采样点都稳稳落在 $20.0\ \mathrm{cm}$ 附近，但每隔十几秒就会突然蹦出一个 $210.0\ \mathrm{cm}$ 或 $0.0\ \mathrm{cm}$ 的离群点，把算术平均滤波的整段曲线拉出一个明显的鼓包；
3. **数码管缺段不亮，或亮暗忽高忽低**：8 颗限流电阻挤在面包板上导致引脚相碰短路；有人干脆拔掉 8 颗电阻，只在公共端 `COM` 串 1 颗电阻省事，结果数码管显示 `1` 时刺眼发亮，切到显示 `8` 时却暗了一大半；
4. **按键切换像慢动作**：照搬参考代码用 6 个 `delay(400)` 轮流刷数码管的每一位，结果每次按切换键都得等两秒半才能生效。

这一讲我们把这四件事背后的物理方程、滤波数学性质和电路改法逐个讲透。

## HC-SR04 飞行时间法（ToF）与声速温度补偿

HC-SR04 超声波模块正面有两个金属网圆筒（压电陶瓷换能器）：一个利用逆压电效应把电脉冲转化为机械振动发射超声波（频率 $40\ \mathrm{kHz}$，高于人耳 $20\ \mathrm{kHz}$ 听觉上限，方向性好、不易绕射），另一个利用正压电效应接收障碍物反射回来的声波并经内部三级运放放大、一级比较器整形为高电平脉冲。

### 四脚硬件时序与触发脉冲细节

模块共有四个引脚：`VCC`（接 `5V`）、`Trig`（触发输入）、`Echo`（回响输出）和 `GND`。一次完整测距遵循严格的四步硬件握手时序：

```text
  Trig (Arduino -> 模块)   ____┌────────┐________________________________________
                               |>= 10 us|
  模块内部 40kHz 发射脉冲  _____________||||||||_________________________________
                                        (自动发出 8 个 40kHz 方波)
  Echo (模块 -> Arduino)   _____________________┌──────────────────────┐_________
                                                |<--- 往返时间 T_us --->|
                                                (若无回波，约 38ms 后自动拉低)
```

1. 先将 `Trig` 拉低 $2\ \mu\mathrm{s}$ 确保干净起始边沿，随后输出**至少 $10\ \mu\mathrm{s}$ 的高电平脉冲**再拉低；
2. 模块检测到 `Trig` 下降沿后，内部单片机自动驱动发射头发出 8 个 $40\ \mathrm{kHz}$ 超声波脉冲，并紧接着把 `Echo` 拉为高电平；
3. 一旦接收头捕捉到反射回波，`Echo` 立即恢复低电平；若前方空旷没有障碍物（或信号太弱未过比较门限），`Echo` 会在约 $38\ \mathrm{ms}$ 后自动拉低复位；
4. Arduino 调用 `pulseIn(echoPin, HIGH, 30000UL)` 测量 `Echo` 高电平持续时间 $T_{\mu\mathrm{s}}$（单位：微秒 $\mu\mathrm{s}$）。

这里需要纠正两处平时实验代码里的常见写法问题：

- **用 `delayMicroseconds(10)` 代替 `delay(10)`**：实验报告旧代码里写了 `digitalWrite(trig, HIGH); delay(10);`，注意 `delay(10)` 是 $10\ \mathrm{ms} = 10\,000\ \mu\mathrm{s}$，比手册要求的 $10\ \mu\mathrm{s}$ 整整长了 1000 倍，白白拖慢采样率；
- **给 `pulseIn` 加上第 3 个超时参数 `30000UL`**：双参数 `pulseIn(echo, HIGH)` 默认超时长达 $1\,000\,000\ \mu\mathrm{s}$（即 $1\ \mathrm{s}$）！万一探头脱落或超时未触发，主循环会当场停顿 1 秒。HC-SR04 最大有效量程为 $400\ \mathrm{cm}$，对应往返声程 $8\ \mathrm{m}$ 仅需约 $23\,500\ \mu\mathrm{s}$，把超时设为 `30000UL`（$30\ \mathrm{ms}$）既覆盖全量程，又能在无回波返回 `0` 时快速脱身。

### 为什么除以 `58.8` 会有系统偏差：声速温补公式推导

超声波在时间 $T$ 内跑完了“探头 $\to$ 障碍物 $\to$ 探头”的**双倍路程** $2d$。设空气中声速为 $v\ (\mathrm{m/s})$，将微秒 $T_{\mu\mathrm{s}} = T \times 10^6$ 与厘米 $d_{\mathrm{cm}} = d \times 100$ 代入飞行时间公式 $d = \frac{1}{2}vT$：

$$
d_{\mathrm{cm}} = \frac{v \cdot (T_{\mu\mathrm{s}} \times 10^{-6})}{2} \times 100 = \frac{v \cdot T_{\mu\mathrm{s}}}{20000}
$$

如果粗略取声速 $v = 340\ \mathrm{m/s}$，则 $\frac{340}{20000} = \frac{1}{58.8235}$，于是就得到了最常见的速算式：

$$
d_{\mathrm{cm}} \approx \frac{T_{\mu\mathrm{s}}}{58.82}
$$

但理想气体中的声速并不是常数，它正比于热力学温度平方根 $\sqrt{T_K}$。在常见室温区间（$0\sim 40\ ^\circ\mathrm{C}$）做一阶线性化，干燥空气中的声速与摄氏温度 $t\ (^\circ\mathrm{C})$ 满足经验关系：

$$
v(t) \approx 331.45 + 0.607\,t \quad (\mathrm{m/s})
$$

算一笔具体的误差账：

- $340.0\ \mathrm{m/s}$ 只对应大约 **$14.1\ ^\circ\mathrm{C}$** 的冷空气；
- 春季做实验时，实验室室温往往在 **$23.2\ ^\circ\mathrm{C}$** 左右，代入温补公式可得真实声速为 $v = 331.45 + 0.607 \times 23.2 \approx 345.53\ \mathrm{m/s}$（这正是综合实验二参考代码里浮点数 `float velocity = 345.5302;` 的物理来历）。
- 如果室温是 $25\ ^\circ\mathrm{C}$（真实声速 $346.6\ \mathrm{m/s}$），代码里却写死 $340\ \mathrm{m/s}$（除以 `58.82`），那么真实距离 $50.00\ \mathrm{cm}$ 的障碍物反射回波耗时为 $T_{\mu\mathrm{s}} = \frac{20000 \times 50}{346.6} \approx 2885\ \mu\mathrm{s}$，程序按 $2885 / 58.82$ 会算出 **$49.05\ \mathrm{cm}$**——系统性偏小近 $1\ \mathrm{cm}$。如果把第 4 讲的 DHT11 接入系统实时读取室温 $t$ 动态修正 $v(t)$，这项系统误差就能消除。

除声速外，报告分析与验收答辩还常涉及另外三类物理误差源：

1. **近场盲区（$< 2\ \mathrm{cm}$）**：发射脉冲刚结束时，压电晶片存在机械余振，且收发探头中心相距约 $2.5\ \mathrm{cm}$ 存在几何视差，太近的目标回波会混在余振盲区中；
2. **远距衰减与散射（$> 400\ \mathrm{cm}$）**：$40\ \mathrm{kHz}$ 高频声波在空气中吸收衰减较快，距离越远回波幅值越弱，比较器触发时刻容易向后推迟；
3. **障碍物倾角与吸音材质**：声波遇到倾斜超过 $15^\circ$ 的光滑硬板会发生镜面反射偏离接收头（导致漏收或经墙壁二次反射测出偏大假距离）；遇到毛绒布料、海绵等吸音软质材料时回波能量大幅衰减。

另外要注意代码里保留两位小数的写法：实验一旧代码写 `(int(distance_cm * 100.0)) / 100.0` 属于**向零截断**（会把 $19.999$ 截成 $19.99$），加上 `0.5f` 再强转即 `int(distance_cm * 100.0f + 0.5f) / 100.0f` 才是四舍五入。

## 噪声特性与三种数字滤波算法对比

在综合实验 5 cm、20 cm、50 cm、80 cm 的实测记录表中可以看到，传感器读数里混杂着两类不同的噪声：

- **高斯随机噪声（热噪声/量化抖动）**：每一帧都存在，围绕真值上下小幅随机摆动（例如在 $20.04, 19.96, 20.07, 19.88\ \mathrm{cm}$ 之间波动）；
- **脉冲噪声（椒盐/离群毛刺）**：平时平稳，偶尔某一帧因为外部敲击声波干扰、探头擦边漏波或气流扰动，突然跳出一个极端异常值（如 $0.00\ \mathrm{cm}$ 或 $185.0\ \mathrm{cm}$）。

针对这两类噪声，我们对比三种核心的嵌入式滤波算法。

### 1. 算术平均滤波（Mean Filter）

连续采集（或维护一个长度为 $N$ 的滑动窗口）$x_0, x_1, \dots, x_{N-1}$，取算术平均值作为输出：

$$
\bar{x} = \frac{1}{N} \sum_{i=0}^{N-1} x_i
$$

如果独立随机噪声的方差为 $\sigma^2$，做 $N$ 点平均后输出方差会缩小为 $\sigma^2 / N$（标准差缩小为 $1/\sqrt{N}$），**压制小幅高频随机抖动效果明显**。但它的弱点是**对离群尖峰缺乏抵抗力**。

看一组具体的 9 点采样数据（真实距离为 $20.0\ \mathrm{cm}$，第 5 次采样偶发一次多径反射跳到了 $200.0\ \mathrm{cm}$）：

```text
原始样本 (N=9): [20.0, 20.1, 19.9, 20.0, 200.0, 20.1, 19.9, 20.0, 20.0]
```

算术平均值立刻被这一个异常点拉偏到了：

$$
\bar{x} = \frac{8 \times 20.0 + 200.0}{9} = \frac{360.0}{9} = 40.0\ \mathrm{cm}
$$

原本 $20\ \mathrm{cm}$ 的目标直接翻倍跳到了 $40\ \mathrm{cm}$。

### 2. 中位数滤波（Median Filter）

同样取奇数个样本（如 $N = 9$），不求和，而是把这 $N$ 个数从小到大排序得到有序序列 $x_{(0)} \le x_{(1)} \le \dots \le x_{(N-1)}$，直接取正中间第 $(N-1)/2$ 号元素作为输出：

$$
x_{\mathrm{med}} = x_{\left(\frac{N-1}{2}\right)}
$$

对刚才那组混入 `200.0` 的数据排序后：

```text
排序后序列: [19.9, 19.9, 20.0, 20.0, (20.0), 20.0, 20.1, 20.1, 200.0]
                                       ↑ 正中间下标 4
```

极端值 `200.0` 被甩到了数组最右端，中位数稳稳输出 **$20.0\ \mathrm{cm}$**。只要窗口内连续出现的尖峰坏点少于 $(N+1)/2$ 个（例如 $N=9$ 时最多容忍 4 个坏点），中位数滤波就能把脉冲毛刺剔除干净。

### 3. 工程进阶：中值滤波 + 一阶滞后低通滤波（EMA）

单用中位数滤波虽然不怕尖峰，但输出值只能在离散采样点之间跳台阶；单用均值滤波又怕尖峰且大窗口占内存。实际工程中常采用**先过一个短窗口（如 $N=5$）中值滤波拔掉毛刺，再串一级一阶低通滤波（指数移动平均，IIR）抹平细微抖动**：

$$
y_k = \alpha \cdot x_{\mathrm{med}, k} + (1 - \alpha) \cdot y_{k-1}, \qquad \alpha \in (0, 1)
$$

其中 $y_k$ 是本轮最终平滑输出，$y_{k-1}$ 是上一轮输出（只需存 1 个 `float` 变量），权重系数 $\alpha$ 决定了“采信新测量值还是保留历史惯性”：

- $\alpha$ 越接近 $1$（如 $\alpha = 0.7$）：对障碍物快速移动反应快，但平滑作用较弱；
- $\alpha$ 越小（如 $\alpha = 0.2$）：曲线平滑稳定，但真实距离突变时存在指数跟随滞后（同理，滑动窗口 $N$ 取得越大，相位延迟也越明显，所以滤波并不是窗口越大越好）。

下面是同时支持滑动窗口更新、中值计算与一阶低通融合的 C++ 实现，每次只需采 1 个新样本推进环形窗口（不必像旧报告代码那样每算一次滤波都在函数里阻塞重采 9 次）：

```cpp
const int WIN_SIZE = 5;  // 奇数窗口长度
float ringBuf[WIN_SIZE];
int bufIdx = 0;
bool bufFull = false;
float emaDist = 0.0f;
const float ALPHA = 0.35f;

// 单次带超时与温补的超声波采样（返回负值表示超时无效）
float sampleDistanceCm(int trigPin, int echoPin, float tempC) {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  unsigned long durationUs = pulseIn(echoPin, HIGH, 30000UL);
  if (durationUs == 0) {
    return -1.0f;  // 30ms 内无回波，交给上层丢弃或保持旧值
  }
  float soundSpeed = 331.45f + 0.607f * tempC;
  return (durationUs * soundSpeed) / 20000.0f;
}

// 拷入临时数组插入排序求中位数（不破坏原环形缓冲区的时间顺序！）
float computeMedian(const float* src, int count) {
  float tmp[WIN_SIZE];
  for (int i = 0; i < count; i++) {
    tmp[i] = src[i];
  }
  for (int i = 1; i < count; i++) {
    float key = tmp[i];
    int j = i - 1;
    while (j >= 0 && tmp[j] > key) {
      tmp[j + 1] = tmp[j];
      j--;
    }
    tmp[j + 1] = key;
  }
  return tmp[count / 2];
}
```

在调试阶段，把原始值与滤波值用逗号拼成一行发给串口：`Serial.print(rawCm); Serial.print(","); Serial.println(filteredCm);`，打开 Arduino IDE 菜单栏“工具 $\to$ **串口绘图器（Serial Plotter）**”，就能截取两条颜色对比鲜明的实时波形图放进实验报告。

## 八段数码管编码、限流保护与非阻塞循环显示

综合实验二要求用 **1 位 8 段数码管**依次循环滚动显示 6 个字符：前导 `0`、百位 `d`、十位 `c`、个位 `b`、小数点 `.`、十分位 `a`（例如测得 $23.6\ \mathrm{cm}$ 时，依次显示 `0` $\to$ `0` $\to$ `2` $\to$ `3` $\to$ `.` $\to$ `6`）。

### 共阴极与共阳极结构及段码表

1 位 8 段数码管由 7 条笔段发光二极管（顺时针外圈 `a, b, c, d, e, f`，中间横杠 `g`）加右下角小数点 `dp` 组成，上下两排共 10 只引脚（上、下正中间第 3、8 脚内部连通，同为公共端 `COM`）：

```text
         ── a ──
        │       │
        f       b
        │       │
         ── g ──
        │       │
        e       c
        │       │
         ── d ──   ● dp
```

- **共阴极（Common Cathode，实验常用）**：内部 8 颗 LED 的负极全接在 `COM` 上。使用时 **`COM` 接 `GND`**，哪一段引脚给 `HIGH`（$5\ \mathrm{V}$）哪一段就点亮；
- **共阳极（Common Anode）**：内部 8 颗 LED 的正极全接在 `COM` 上。使用时 **`COM` 接 `5V`**，哪一段引脚给 `LOW`（$0\ \mathrm{V}$）哪一段就点亮，其十六进制段码恰好与共阴极**按位取反**（例如数字 `0` 点亮 `a~f` 灭 `g, dp`，按高位 `dp` 到低位 `a` 排列，共阴二进制为 `0011 1111` = `0x3F`，共阳则为 `1100 0000` = `0xC0`）。

### 为什么不能只在 `COM` 脚只串 1 颗电阻

实验报告里记录过一个现场排障教训：由于面包板上排布 8 颗电阻太拥挤导致金属腿碰线短路，有同学改成了“8 个段引脚直接连 Arduino，只在公共端 `COM` 到 `GND` 之间串 1 颗 $220\ \Omega$ 电阻”。虽然所有段都能亮了，但会带来两个问题：

1. **不同数字亮度明显失衡**：假设驱动电压 $5.0\ \mathrm{V}$、红光管压降 $2.0\ \mathrm{V}$，总有效压差 $3.0\ \mathrm{V}$ 全落在这一颗 $220\ \Omega$ 公共电阻上，干路总电流被限制在 $I_{\mathrm{total}} = 3.0 / 220 \approx 13.6\ \mathrm{mA}$。显示数字 `1`（仅 `b, c` 两段亮）时，每段分得 $6.8\ \mathrm{mA}$，非常明亮；切到数字 `8`（7 段全亮）时，每段只能分到 $13.6 / 7 \approx 1.9\ \mathrm{mA}$，亮度明显变暗。
2. **导通压降差异导致偏流**：多段并联共用单电阻时，压降稍低的那一段会分走更多电流，长期工作存在局部过热风险。

稳妥的做法是：**把 `COM` 脚直接连 `GND`，在 `a`～`dp` 八条支路上各自独立串联一颗 $220\ \Omega\sim 330\ \Omega$ 电阻**（引脚剪短贴紧面包板插装，或错开单双列排布避免金属脚相碰）。

### 综合实验二全系统非阻塞重构代码

原课程参考代码把两个模式切换按键接在了串口脚 `0` 和 `1` 上，并且用一连串 `delay(400)` 刷数码管。下面给出修复硬件冲突与阻塞问题后的完整工程架构：按键改接 `A0`、`A1`（启用 `INPUT_PULLUP` 省去外部按键电阻），`millis()` 独立驱动“每 $60\ \mathrm{ms}$ 测距滤波打印”、“每 $400\ \mathrm{ms}$ 步进切换数码管下一位”与“小于 $10\ \mathrm{cm}$ 时每 $100\ \mathrm{ms}$ 快闪报警 LED”，任何时刻按键都能即时切换滤波模式：

```cpp
// 管脚分配（避开 0/1 串口脚！）
const int PIN_TRIG = 13;
const int PIN_ECHO = 12;
const int PIN_LED  = 10;
const int PIN_KEY_MED  = A0;  // 按下接地切为中位数滤波
const int PIN_KEY_MEAN = A1;  // 按下接地切为算术平均滤波
const int SEG_PINS[8] = {2, 3, 4, 5, 6, 7, 8, 9}; // 依次对应 a,b,c,d,e,f,g,dp

// 共阴数码管段码表：bit0=a, bit1=b, ..., bit6=g, bit7=dp
// 索引 0~9 为数字 0~9，索引 10 为单独点亮小数点 '.'
const uint8_t SEG_CODE[11] = {
  0x3F, 0x06, 0x5B, 0x4F, 0x66,
  0x6D, 0x7D, 0x07, 0x7F, 0x6F,
  0x80
};

const int FILTER_N = 9;
float sampleWin[FILTER_N];
int winPos = 0;
int winCount = 0;

bool useMeanMode = false;       // false: 中位数滤波, true: 均值滤波
float latestFilteredCm = 0.0f;
bool alarmOn = false;

unsigned long lastMeasureMs = 0;
unsigned long lastSegStepMs = 0;
unsigned long lastBlinkMs   = 0;
int segFrameIdx = 0;            // 0~5 对应循环显示的 6 个字符槽位
bool ledState = LOW;

void showGlyph(uint8_t mask) {
  for (int i = 0; i < 8; i++) {
    digitalWrite(SEG_PINS[i], (mask >> i) & 0x01 ? HIGH : LOW);
  }
}

void setup() {
  Serial.begin(9600);
  pinMode(PIN_TRIG, OUTPUT);
  pinMode(PIN_ECHO, INPUT);
  pinMode(PIN_LED, OUTPUT);
  pinMode(PIN_KEY_MED, INPUT_PULLUP);
  pinMode(PIN_KEY_MEAN, INPUT_PULLUP);
  for (int i = 0; i < 8; i++) {
    pinMode(SEG_PINS[i], OUTPUT);
  }
}

void loop() {
  const unsigned long now = millis();

  // 1. 随时响应按键切换滤波模式（低电平有效）
  if (digitalRead(PIN_KEY_MED) == LOW) {
    useMeanMode = false;
  } else if (digitalRead(PIN_KEY_MEAN) == LOW) {
    useMeanMode = true;
  }

  // 2. 每 60ms 触发一次超声波采样与滑动滤波（满足 HC-SR04 建议的 >=60ms 测量周期防余波串扰）
  if (now - lastMeasureMs >= 60UL) {
    lastMeasureMs = now;

    digitalWrite(PIN_TRIG, LOW);
    delayMicroseconds(2);
    digitalWrite(PIN_TRIG, HIGH);
    delayMicroseconds(10);
    digitalWrite(PIN_TRIG, LOW);

    unsigned long tUs = pulseIn(PIN_ECHO, HIGH, 30000UL);
    if (tUs > 0) {
      const float vSound = 345.53f;  // 约 23.2°C 室温修正声速
      float rawCm = (tUs * vSound) / 20000.0f;
      rawCm = (int)(rawCm * 100.0f + 0.5f) / 100.0f;

      sampleWin[winPos] = rawCm;
      winPos = (winPos + 1) % FILTER_N;
      if (winCount < FILTER_N) winCount++;

      // 计算均值或中位数
      if (useMeanMode) {
        float sum = 0.0f;
        for (int i = 0; i < winCount; i++) sum += sampleWin[i];
        latestFilteredCm = sum / winCount;
      } else {
        float tmp[FILTER_N];
        for (int i = 0; i < winCount; i++) tmp[i] = sampleWin[i];
        for (int i = 1; i < winCount; i++) {
          float k = tmp[i];
          int j = i - 1;
          while (j >= 0 && tmp[j] > k) { tmp[j + 1] = tmp[j]; j--; }
          tmp[j + 1] = k;
        }
        latestFilteredCm = tmp[winCount / 2];
      }

      alarmOn = (latestFilteredCm < 10.0f);
      if (!alarmOn) {
        ledState = LOW;
        digitalWrite(PIN_LED, LOW);
      }

      // 输出给串口绘图器：原始距离,滤波后距离
      Serial.print(rawCm, 2);
      Serial.print(',');
      Serial.println(latestFilteredCm, 2);
    }
  }

  // 3. 近距 (<10cm) 非阻塞快速闪烁报警
  if (alarmOn && now - lastBlinkMs >= 100UL) {
    lastBlinkMs = now;
    ledState = !ledState;
    digitalWrite(PIN_LED, ledState ? HIGH : LOW);
  }

  // 4. 每 400ms 非阻塞推进数码管显示帧：0 -> 百 -> 十 -> 个 -> '.' -> 十分位
  if (now - lastSegStepMs >= 400UL) {
    lastSegStepMs = now;
    int scaled = (int)(latestFilteredCm * 10.0f + 0.5f);  // 四舍五入保留 1 位小数
    int dFrac = scaled % 10;
    int dOne  = (scaled / 10) % 10;
    int dTen  = (scaled / 100) % 10;
    int dHund = (scaled / 1000) % 10;

    const int seq[6] = {0, dHund, dTen, dOne, 10, dFrac};
    showGlyph(SEG_CODE[seq[segFrameIdx]]);
    segFrameIdx = (segFrameIdx + 1) % 6;
  }
}
```

## 综合实验验收与报告核查清单

1. **超声波读数恒为 `0.00`**：先查 `Trig` 和 `Echo` 引脚号有没有接颠倒；再用万用表测模块 `VCC` 是否真的接上了 `5V`（HC-SR04 内部升压驱动电路在 `3.3V` 下无法正常起振）。
2. **两次采样紧挨着时数据乱跳**：HC-SR04 手册建议相邻两次触发间隔 **$\ge 60\ \mathrm{ms}$**，避免上一次发出的声波撞到远处墙壁晚回来的残余回声被当成本次的近处回波（回声串扰）。
3. **数码管显示乱码字符（笔段错位）**：写一个两秒切换一次单段点亮的测试小脚本，依次单独拉高引脚 `2`～`9`，肉眼核对亮起的是不是依次为 `a, b, c, d, e, f, g, dp`，很快就能找出插歪的杜邦线。
4. **实验报告规范扣分点**：本课综合报告明确要求**第四节“实验代码编写”只画模块架构与伪代码，完整源代码统一放进文末附录**；所有图号标题居于图片正下方，所有表号标题居于表格正上方，不直接粘贴网上下载的原理图。

---

### 思考与实战练习

**思考与小练 1（温度变化引起的测距系统误差定量核算）**：冬天在 $5.0\ ^\circ\mathrm{C}$ 的室外测试超声波小车，障碍物真实距离为 $100.0\ \mathrm{cm}$。已知声速温补公式为 $v(t) = 331.45 + 0.607\,t\ (\mathrm{m/s})$。（1）此时空气中的真实声速是多少？`pulseIn` 测得的回波脉宽 $T_{\mu\mathrm{s}}$ 为多少微秒？（2）如果代码里仍按固定常数 `T_us / 58.82`（即假定 $v = 340.0\ \mathrm{m/s}$）计算，算出来的距离是多少厘米？偏大还是偏小？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先用真实低温声速算出真实的往返飞行时间 $T_{\mu\mathrm{s}}$（冷空气声速慢，飞得更久），再把这个偏长的时间代入假定高速 $340\ \mathrm{m/s}$ 的旧公式里看偏离方向。

**完整解答**：

1. **$5.0\ ^\circ\mathrm{C}$ 下的真实声速与回波时间**：

   $$
   v(5) = 331.45 + 0.607 \times 5.0 = 334.485\ \mathrm{m/s}
   $$

   往返路程 $2d = 2.00\ \mathrm{m}$，对应回波高电平脉宽为：

   $$
   T_{\mu\mathrm{s}} = \frac{2.00}{334.485} \times 10^6\ \mu\mathrm{s} \approx 5979.3\ \mu\mathrm{s}
   $$

2. **按未温补常数算出的表观距离**：

   $$
   d_{\mathrm{calc}} = \frac{5979.3}{58.8235}\ \mathrm{cm} \approx 101.65\ \mathrm{cm}
   $$

   计算结果比真值**偏大了 $1.65\ \mathrm{cm}$**（相对误差 $+1.65\%$）。物理因果关系很直接：天冷声波跑得慢，往返耗时变长；程序不知情还按更快的 $340\ \mathrm{m/s}$ 去乘这个变长的时间，自然误以为障碍物离得更远。反之夏天高温声波跑得快、耗时短，固定按 $340\ \mathrm{m/s}$ 算就会偏小。

**易错提醒**：回答报告思考题“为什么远距离系统性偏小/偏大”时，除了尺子摆放和倾角，用声速温补公式算出定量百分比会非常清晰。

</details>

**思考与小练 2（均值、中值与一阶低通滤波手算对比）**：某超声波探头连续 5 次采样（单位 $\mathrm{cm}$）依次得到：`[30.0, 30.2, 0.0, 29.8, 30.0]`（其中第 3 次因偶发丢波返回了 `0.0`）。（1）分别求这 5 个样本的算术平均值和中位数；（2）若将求得的中位数送入一阶低通滤波器 $y_k = \alpha x_{\mathrm{med}} + (1-\alpha) y_{k-1}$（取 $\alpha = 0.4$，已知上一时刻滤波输出 $y_{k-1} = 29.5\ \mathrm{cm}$），求本时刻最终输出 $y_k$。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算 5 数之和除以 5 得均值；再按升序排列取第 3 个数得中位数；最后代入加权递推公式算 $y_k$。

**完整解答**：

1. **算术平均值与中位数**：
   - 算术平均值：

     $$
     \bar{x} = \frac{30.0 + 30.2 + 0.0 + 29.8 + 30.0}{5} = \frac{120.0}{5} = 24.0\ \mathrm{cm}
     $$

     仅因一次丢波清零，均值瞬间跌落了 $6.0\ \mathrm{cm}$。
   - 升序排列：`[0.0, 29.8, 30.0, 30.0, 30.2]`，正中间第 3 个元素为中位数：

     $$
     x_{\mathrm{med}} = 30.0\ \mathrm{cm}
     $$

2. **串联一阶低通滤波输出**：

$$
y_k = 0.4 \times 30.0 + (1 - 0.4) \times 29.5 = 12.0 + 17.7 = 29.7\ \mathrm{cm}
$$

**易错提醒**：除算法剔除外，我们在采集底层对 `pulseIn` 返回 `0`（超时丢波）应先做第一道硬件有效性拦截——无效帧不放进滑动窗口，从源头避免污染窗口名额。

</details>

**思考与小练 3（数码管十进制拆位与共阳段码转换）**：（1）若使用的是一只**共阳极**八段数码管（`COM` 接 `5V`，段脚给 `LOW` 点亮），按高位 `dp` 到低位 `a` 顺序，写出显示数字 `2`（需点亮 `a, b, d, e, g` 五段）对应的二进制与十六进制段码；（2）在 C++ 中，如何把滤波距离 `float dist = 128.46f;` 四舍五入保留 1 位小数（即 `128.5`）后，正确拆出百位、十位、个位和十分位四个整数？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先写出共阴极点亮 `a, b, d, e, g` 的 8 位掩码，再按位取反（`1` 变 `0`、`0` 变 `1`）即得共阳段码；拆位前先乘以 `10.0f` 加 `0.5f` 转成整型 `1285`，再用整除 `/` 与取模 `%` 逐级剥离。

**完整解答**：

1. **共阳极数字 `2` 的段码**：
   - 按 `dp g f e d c b a` 从高到低排列，点亮 `a, b, d, e, g` 时，共阴极掩码为 `0101 1011`（即 `0x5B`）。
   - 共阳极低电平点亮，按位取反得 **`1010 0100`**，对应十六进制为 **`0xA4`**（验证：`0x5B + 0xA4 = 0xFF`）。
2. **四舍五入与安全拆位代码**：

```cpp
int scaled = (int)(dist * 10.0f + 0.5f);  // 128.46 * 10 + 0.5 = 1285.1 -> 1285
int dFrac = scaled % 10;                  // 1285 % 10 = 5 (十分位)
int dOne  = (scaled / 10) % 10;           // 128 % 10  = 8 (个位)
int dTen  = (scaled / 100) % 10;          // 12 % 10   = 2 (十位)
int dHund = (scaled / 1000) % 10;         // 1 % 10    = 1 (百位)
```

**易错提醒**：不要直接拿浮点数做减法拆小数位（例如 `(int)((dist - (int)dist) * 10)`），二进制浮点数中 `20.1f` 实际存储可能是 `20.099998f`，直接截断会把 `.1` 误拆成 `.0`。先整体放大 10 倍加 `0.5f` 转成一个非负整数再做 `% 10` 整除拆位，不会受浮点尾数精度影响。

</details>

**思考与小练 4（冒泡排序原地修改滑动窗口的隐藏 Bug）**：在某份滑动窗口中位数滤波代码中，作者定义了一个全局环形数组 `float win[9];`，每来一个新样本就覆盖最老的样本 `win[pos] = newVal; pos = (pos + 1) % 9;`，紧接着**直接在原数组 `win` 上运行冒泡排序**并返回 `win[4]`。请指出这段代码为什么从第 2 轮开始就会破坏“滑动窗口”的语义？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：想一想环形缓冲区下标 `pos` 本来代表“时间上最老、下一轮该被淘汰覆盖的那个样本”；一旦直接在 `win` 原数组上从小到大排了序，`win[pos]` 里装的还是最老的那个样本吗？

**完整解答**：

1. 环形滑动窗口依赖数组物理下标与采样先后时刻的一一对应关系：`pos` 指向的是 9 次以前存进来的**最旧样本**，新样本理应淘汰最旧样本。
2. 如果直接在 `win` 数组本体上做原地排序（In-place Sort），元素位置就变成了**按数值大小排列**，时间先后顺序被彻底打乱。假如某次测到一个极小值（比如 `5.0 cm`），排序后它一直停在 `win[0]`，只有当 `pos` 碰巧转到 `0` 时才会被覆盖，而某个刚采进来的新值却可能因为排到了 `win[pos]` 在下一轮被提前覆盖。
3. **正确做法**：保持环形缓冲区 `win[]` 只按时间顺序写入，每次求中位数时**先拷贝一份局部副本 `float tmp[9]`**，在副本 `tmp` 上排序取中点，原数组的时间轴秩序保持不变。

**易错提醒**：数据结构同时涉及时间顺序与大小顺序时，不要原地混用同一个数组，这是嵌入式 C 语言手写滑动中值滤波极易踩中的逻辑 Bug。

</details>
