---
title: "速成 · 电子设计基础训练"
description: "串联组合逻辑门、NE555、Arduino GPIO/PWM/ADC、UART 帧时序、DHT11/TCS34725 传感器、超声波温补滤波与 Processing 雷达上位机的全链路公式、代码母板与验收排障速查"
date: 2026-08-27
updated: 2026-12-03
tags: ["速成"]
---

《电子设计基础训练》涵盖分立元器件识别、数字逻辑芯片、混合定时器（NE555）以及基于 Arduino UNO（`ATmega328P`）的传感采集、滤波显示与上位机可视化。复习或准备综合实验验收时，不必零散背诵几十个库函数名，最省力的抓手是顺着**“物理世界参量 $\to$ 电气信号调理 $\to$ 单片机采样与非阻塞处理 $\to$ 声光显示与串口可视化”**这一条信号主线，把每一级的电平标准、时间尺度和边界陷阱串起来。

## 全课程信号链路鸟瞰

```text
  [物理参量: 开关 / 光强 / 温湿度 / 颜色反射光 / 超声回波 / 机械转角]
          │
          ▼  硬件前端调理（分压电路、上下拉偏置、压电换能、光电积分）
  [电信号层: 模拟连续电压 (0~5V) | 数字离散电平 (TTL / CMOS) | 脉宽时序信号]
          │
          ├─ 纯硬件支路 ──> 74LS 组合逻辑门 (AND/OR/NOT) / NE555 单稳与无稳振荡
          │
          ▼  单片机接口层（Arduino UNO @ 16MHz）
  [输入采集: digitalRead | analogRead (10-bit ADC) | pulseIn | 单总线 / I2C / UART]
          │
          ▼  软件算法层（非阻塞 loop 巡检，严禁长 delay 冻结主循环）
  [核心处理: millis() 消抖状态机 | constrain+map 归一化 | 温补换算 | 均值/中值/EMA 滤波]
          │
          ▼  驱动与交互层
  [输出终端: 限流 LED / PWM 呼吸调光 / 8段数码管 | 50Hz 舵机扫描 | UART -> Processing 雷达]
```

## 跨章节核心器件与接口咬合对比表

现场搭电路和答辩提问最常考“引脚能不能随便换、悬空会发生什么、时间尺度有多长”，下表把全课核心模块放在同一张表里横向对齐：

| 模块 / 接口 | UNO 关键引脚约束 | 供电与信号特征 | 典型时间尺度 / 速率 | 头号高频踩坑点 |
| --- | --- | --- | --- | --- |
| `74LS08` / `74LS32` | DIP-14：14 脚 `VCC`，7 脚 `GND`（逆时针数脚） | TTL 电平：$V_{IL}\le 0.8\ \mathrm{V}$，$V_{IH}\ge 2.0\ \mathrm{V}$ | 门延迟约 $10\ \mathrm{ns}$ | 输入脚**悬空等效高电平 `1`**；芯片未跨面包板中央凹槽直接短路 |
| `NE555` 定时器 | DIP-8：8 脚 `VCC`，1 脚 `GND`，2 触发，6 阈值，7 放电 | 内部三颗 $5\ \mathrm{k}\Omega$ 分出 $\frac{1}{3}V_{CC}$ 与 $\frac{2}{3}V_{CC}$ | $\mathrm{ms}$ 至数十秒（由 $RC$ 定） | 电解电容正负极插反；5 脚漏接 $0.01\ \mu\mathrm{F}$ 滤波电容易受杂波误触发 |
| 数字 GPIO 输入 | `0`～`13`（`A0`～`A5` 可作 `14`～`19`），避开 `0/1` | `INPUT` 高阻态（$>100\ \mathrm{M}\Omega$）；`INPUT_PULLUP` 内置 $20\sim 50\ \mathrm{k}\Omega$ 上拉 | 机械按键弹跳 $5\sim 20\ \mathrm{ms}$ | `INPUT` 不接上下拉电阻导致隔空乱跳；省电阻直连导致按下时 `5V` 短路到 `GND` |
| 硬件 PWM 输出 | **仅限带 `~` 的 `3, 5, 6, 9, 10, 11`** | `analogWrite(pin, 0~255)`，$0/5\ \mathrm{V}$ 数字方波 | `5, 6` 脚约 $977\ \mathrm{Hz}$；其余约 $490\ \mathrm{Hz}$ | 插在无 `~` 引脚退化为二值开关；传入 $>255$ 发生低 8 位截断回绕 |
| 10-bit ADC 模拟输入 | **仅限 `A0`～`A5`** | `analogRead` 返回 $0\sim 1023$（满量程 $5\ \mathrm{V}$） | 单次转换约 $100\ \mu\mathrm{s}$ | 两脚光敏/热敏电阻漏接串联分压电阻；`raw * 5000` 触发 16 位 `int` 乘法溢出 |
| UART 异步串口 | 硬件串口占 `0(RX), 1(TX)`；扩展用 `SoftwareSerial` | 默认 `8N1`（每字节共 $10\ \mathrm{bit}$），`TX/RX` 交叉且共 `GND` | `9600` 波特率每字节耗时 $1.042\ \mathrm{ms}$ | 把 `Serial.available()` 当整包长度；Arduino 串口监视器与 Processing 争抢同一端口 |
| `DHT11` 温湿度 | 任意数字口（单总线，空闲上拉高电平） | 40-bit 报文：湿整+湿小+温整+温小+8位校验和 | 单次通信约 $22\ \mathrm{ms}$；采样间隔 $\ge 2\ \mathrm{s}$ | 未用 `isnan()` 拦截校验失败的 `NaN`；四针裸件第 3 脚 `NC` 误接地 |
| `TCS34725` 颜色 | 固定硬件 I2C：**`SDA->A4`，`SCL->A5`** | R/G/B/Clear 四路 16 位光电积分 ADC | 积分周期常取 $50\ \mathrm{ms}$ | 未判 `clear == 0` 除零；强光高增益导致计数触顶 `65535` 饱和失真 |
| `HC-SR04` 超声波 | 任意两数字口（`Trig` 输出，`Echo` 输入） | `5V` 供电，内部发 8 个 $40\ \mathrm{kHz}$ 超声方波 | `Trig` $\ge 10\ \mu\mathrm{s}$；测量周期 $\ge 60\ \mathrm{ms}$ | `pulseIn` 不设超时无回波卡死 $1\ \mathrm{s}$；未做室温声速修正带来系统偏差 |
| `SG90` 伺服舵机 | `Servo.h` 接任意数字口（占用 Timer1，停用 `9/10` 脚 PWM） | $50\ \mathrm{Hz}$（周期 $20\ \mathrm{ms}$），高电平脉宽 $0.5\sim 2.5\ \mathrm{ms}$ | 空载约 $2\ \mathrm{ms}/1^\circ$；步进需等 $20\sim 30\ \mathrm{ms}$ | 启动浪涌电流 $300\sim 500\ \mathrm{mA}$ 拉塌 `5V` 供电；打死 $0^\circ/180^\circ$ 堵转 |
| 1 位 8 段数码管 | 8 个数字口驱动 `a~g, dp`，3/8 脚为 `COM` | 共阴 `COM` 接 `GND`（高亮）；共阳接 `5V`（低亮，段码取反） | 逐位滚动帧间隔常取 $400\ \mathrm{ms}$ | 只在 `COM` 脚串单颗电阻导致显示 `1` 与显示 `8` 亮度悬殊 |

## 核心公式与定量判据速查

### 1. 基础硬件、布尔代数与 NE555 定时

- **LED 支路独立限流电阻**（红光 $V_d \approx 1.8\sim 2.0\ \mathrm{V}$，蓝/白光 $V_d \approx 3.0\sim 3.3\ \mathrm{V}$，$I_d \approx 5\sim 20\ \mathrm{mA}$）：

$$
R = \frac{V_{CC} - V_d}{I_d}
$$

- **数字万用表固有误差与选档准则**（应使被测值 $V_x$ 超过量程满度值 $V_m$ 的 $2/3$ 以压低满度误差占比）：

$$
\Delta V = \pm(\alpha\% \cdot V_x + \beta\% \cdot V_m), \qquad \gamma = \frac{\Delta V}{V_x} = \pm\left(\alpha\% + \beta\% \frac{V_m}{V_x}\right)
$$

- **布尔代数吸收律、德摩根律与异或/同或标准式**：

$$
A + AB = A, \qquad A + \overline{A}B = A + B, \qquad \overline{A + B} = \overline{A}\cdot\overline{B}, \qquad \overline{A \cdot B} = \overline{A} + \overline{B}
$$

$$
A \oplus B = (A + B)\cdot\overline{AB} = A\overline{B} + \overline{A}B, \qquad A \odot B = \overline{A + B} + AB = \overline{A}\cdot\overline{B} + AB
$$

- **NE555 单稳态暂态脉宽与无稳态充放电时间**（$\ln 3 \approx 1.10$，$\ln 2 \approx 0.693$）：

$$
T_{\mathrm{mono}} = \ln 3 \cdot R C, \qquad T_H = \ln 2 \cdot (R_1 + R_2)C, \qquad T_L = \ln 2 \cdot R_2 C
$$

### 2. PWM、ADC 量化、串口帧开销与颜色归一化

- **PWM 占空比、引脚等效电压与 LED 周期平均电流**（`val` $\in [0, 255]$）：

$$
D = \frac{\mathrm{val}}{255}, \qquad V_{\mathrm{eff}} = D \cdot V_{CC}, \qquad \bar{I}_d = D \cdot \frac{V_{CC} - V_d}{R}
$$

- **电阻分压采集与 10-bit ADC 电压还原**（`raw` $\in [0, 1023]$，奈奎斯特采样条件 $f_s \ge 2 f_{\max}$）：

$$
V_{\mathrm{in}} = V_{CC} \cdot \frac{R_{\mathrm{bottom}}}{R_{\mathrm{top}} + R_{\mathrm{bottom}}} \approx \frac{\mathrm{raw}}{1023.0} \cdot V_{CC}
$$

- **UART 帧总比特数、单字节耗时与最大字节吞吐率**（设数据位 $d=8$，校验位 $p \in \{0, 1\}$，停止位 $s \in \{1, 2\}$，波特率 $B$；默认 `8N1` 下 $N_{\mathrm{frame}} = 10$）：

$$
N_{\mathrm{frame}} = 1 + d + p + s, \qquad T_{\mathrm{byte}} = \frac{N_{\mathrm{frame}}}{B}, \qquad R_{\max} = \frac{B}{N_{\mathrm{frame}}}\ \mathrm{(Byte/s)}
$$

- **TCS34725 清晰通道比例归一化**（须先判 $C > 0$）：

$$
(r, g, b) = \left(\operatorname{clamp}\!\left(\left\lfloor\frac{255 R}{C}\right\rfloor, 0, 255\right),\; \operatorname{clamp}\!\left(\left\lfloor\frac{255 G}{C}\right\rfloor, 0, 255\right),\; \operatorname{clamp}\!\left(\left\lfloor\frac{255 B}{C}\right\rfloor, 0, 255\right)\right)
$$

### 3. 超声波温补测距、滤波递推与雷达坐标变换

- **HC-SR04 声速温度补偿与单程厘米距离**（$t$ 为摄氏室温，$T_{\mu\mathrm{s}}$ 为 `Echo` 高电平微秒数；当 $v=340\ \mathrm{m/s}$ 时 $d_{\mathrm{cm}} \approx T_{\mu\mathrm{s}} / 58.82$）：

$$
v(t) = 331.45 + 0.607\,t\ \mathrm{(m/s)}, \qquad d_{\mathrm{cm}} = \frac{v(t) \cdot T_{\mu\mathrm{s}}}{20000}
$$

- **均值滤波、中值滤波与一阶低通滤波（EMA）**：

$$
\bar{x} = \frac{1}{N}\sum_{i=0}^{N-1} x_i, \qquad x_{\mathrm{med}} = x_{\left(\frac{N-1}{2}\right)}, \qquad y_k = \alpha\,x_k + (1 - \alpha)\,y_{k-1}\quad (\alpha \in (0, 1))
$$

- **SG90 舵机 $50\ \mathrm{Hz}$ 控制脉宽、Processing 极坐标映射与 Alpha 余晖衰减**（屏幕 $y$ 轴向下为正，故局部向上取负号）：

$$
t_{\mathrm{pulse}}(\theta) = 500 + \frac{\theta}{180}\times 2000\ (\mu\mathrm{s})
$$

$$
x_{\mathrm{local}} = (k \cdot r)\cos\!\left(\frac{\pi\theta}{180}\right), \qquad y_{\mathrm{local}} = -(k \cdot r)\sin\!\left(\frac{\pi\theta}{180}\right), \qquad I_n = I_0\left(1 - \frac{\alpha}{255}\right)^n
$$

## 四大高频代码母板（背熟即可拼装任意实验）

### 母板 1：`millis()` 非阻塞周期任务 + 内部上拉按键消抖

永远使用 `unsigned long` 和减法 `now - last >= interval`（天然免疫 $49.71$ 天溢出回绕）：

```cpp
unsigned long lastTaskMs = 0, lastBounceMs = 0;
int lastRaw = HIGH, stableBtn = HIGH;

void loop() {
  const unsigned long now = millis();

  // 1. 25ms 按键消抖与下降沿单次触发（配合 pinMode(BTN, INPUT_PULLUP)）
  int r = digitalRead(PIN_BTN);
  if (r != lastRaw) lastBounceMs = now;
  lastRaw = r;
  if (now - lastBounceMs >= 25UL && r != stableBtn) {
    stableBtn = r;
    if (stableBtn == LOW) { /* 在此切换系统模式 */ }
  }

  // 2. 非阻塞定时采样或翻转 LED
  if (now - lastTaskMs >= 100UL) {
    lastTaskMs = now;
    /* 执行周期动作 */
  }
}
```

### 母板 2：静态字符数组串口分帧接收（零 `delay`、零堆碎片）

```cpp
char rxBuf[32];
size_t rxLen = 0;

void pollSerial() {
  while (Serial.available() > 0) {
    char c = (char)Serial.read();
    if (c == '\r') continue;
    if (c == '\n') {          // 或雷达协议结束符 '.'
      rxBuf[rxLen] = '\0';
      if (rxLen > 0) parseFrame(rxBuf);
      rxLen = 0;
    } else if (rxLen < sizeof(rxBuf) - 1) {
      rxBuf[rxLen++] = c;
    }
  }
}
```

### 母板 3：带超时保护的超声波采样 + 副本排序求中位数

```cpp
float readUltrasonicCm(int trig, int echo, float vSound) {
  digitalWrite(trig, LOW);  delayMicroseconds(2);
  digitalWrite(trig, HIGH); delayMicroseconds(10);
  digitalWrite(trig, LOW);
  unsigned long us = pulseIn(echo, HIGH, 30000UL);  // 30ms 超时防卡死
  return (us == 0) ? -1.0f : (us * vSound) / 20000.0f;
}

float medianOfWindow(const float* win, int n) {
  float tmp[9];  // 拷贝副本再排序，绝不原地打乱环形窗口时间顺序
  for (int i = 0; i < n; i++) tmp[i] = win[i];
  for (int i = 1; i < n; i++) {
    float k = tmp[i]; int j = i - 1;
    while (j >= 0 && tmp[j] > k) { tmp[j + 1] = tmp[j]; j--; }
    tmp[j + 1] = k;
  }
  return tmp[n / 2];
}
```

### 母板 4：浮点数安全放大拆位与八段数码管查表输出

```cpp
// 共阴段码表 (bit0=a ... bit6=g, bit7=dp): 0~9 及 '.'
const uint8_t SEG_LUT[11] = {
  0x3F, 0x06, 0x5B, 0x4F, 0x66, 0x6D, 0x7D, 0x07, 0x7F, 0x6F, 0x80
};

void extractDigits1Dec(float valCm, int outDigits[4]) {
  int scaled = (int)(valCm * 10.0f + 0.5f);  // 先四舍五入转整数，避开浮点减法精度坑
  outDigits[0] = (scaled / 1000) % 10;       // 百位
  outDigits[1] = (scaled / 100) % 10;        // 十位
  outDigits[2] = (scaled / 10) % 10;         // 个位
  outDigits[3] = scaled % 10;                // 十分位
}
```

## 现场验收“五步二分排障法”

当整套系统接上电“完全没反应”或“读数乱飙”时，切忌漫无目的地乱拔线，按以下五步把故障切开隔离：

1. **查供电与共地（万用表直流电压档）**：直接量每个模块和芯片引脚根部的 `VCC` 与 `GND` 是否为 $5.0\ \mathrm{V}$，两块板或外接舵机电源是否已连 `GND`，长面包板中段电源轨断口是否已桥接，芯片是否发烫。
2. **查引脚冲突与方向设置**：确认没有外设占用 `0 (RX)` 和 `1 (TX)`；核对代码里的引脚常量与实际插孔列号一致；确认 `OUTPUT`、`INPUT_PULLUP`、PWM `~` 脚、I2C `A4/A5` 均未错位。
3. **打原始量隔离传感器硬件**：暂时屏蔽滤波、数码管和上位机，写三行 `Serial.println(raw)` 直接看传感器裸输出（ADC 整数、`pulseIn` 微秒数、DHT 原始温湿度）。原始量不对修硬件连线，原始量对了再查算法。
4. **查数值换算与类型边界**：排查 16 位 `int` 乘法溢出（补 `L/UL`）、`map()` 越界未加 `constrain()`、`clear == 0` 除零、`isnan()` 未拦截。
5. **查通信协议与端口独占**：核对收发双方波特率、换行/句点帧结束符，确保 Arduino 串口监视器与 Processing 没有同时抢占同一个串口。

---

### 跨章节串联综合自测题

**综合自测 1（逻辑芯片选型 + NE555 方波参数计算）**：（1）在面包板上用一片 `74LS32`（或门）和一片 `74LS08`（与门）搭好举重裁判电路 $Y = A(B + C)$ 后，某同学为了测试主裁判否决（$A=0, B=1, C=1$），直接把接在 $A$ 输入脚上的杜邦线拔掉悬空，而 $B, C$ 接 `5V`。请问此时输出 LED 是亮还是灭？为什么？（2）若改用 `NE555` 搭无稳态多谐振荡器产生时钟信号，取上电阻 $R_1 = 2\ \mathrm{k}\Omega$、充放电公共电阻 $R_2 = 4\ \mathrm{k}\Omega$、电容 $C = 10\ \mu\mathrm{F}$，求输出方波的高电平时间 $T_H$、低电平时间 $T_L$、振荡周期 $T$ 及占空比 $D$（取 $\ln 2 \approx 0.693$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：第（1）问回忆 74LS 系列 TTL 输入端悬空的等效逻辑电平；第（2）问区分无稳态下充电走 $R_1 + R_2$、放电只走 $R_2$ 代入公式计算。

**完整解答**：

1. **输出 LED 会点亮（误动作）**！因为 `74LS08` 是 TTL 门电路，拔掉杜邦线使输入脚 $A$ 悬空时，芯片内部等效识别为高电平 `1`，结合 $B=1, C=1$，实际算的是 $1 \cdot (1 + 1) = 1$。要可靠输入 $A=0$，必须把 $A$ 脚用导线接到 `GND`。
2. **NE555 无稳态参数计算**：
   - 充电高电平时间（经 $R_1 + R_2 = 6\ \mathrm{k}\Omega$ 从 $\frac{1}{3}V_{CC}$ 充至 $\frac{2}{3}V_{CC}$）：

     $$
     T_H = \ln 2 \cdot (R_1 + R_2)C \approx 0.693 \times 6000 \times 10 \times 10^{-6}\ \mathrm{s} = 0.04158\ \mathrm{s} = 41.58\ \mathrm{ms}
     $$

   - 放电低电平时间（经 $R_2 = 4\ \mathrm{k}\Omega$ 放回 $\frac{1}{3}V_{CC}$）：

     $$
     T_L = \ln 2 \cdot R_2 C \approx 0.693 \times 4000 \times 10 \times 10^{-6}\ \mathrm{s} = 0.02772\ \mathrm{s} = 27.72\ \mathrm{ms}
     $$

   - 总周期与占空比：

     $$
     T = T_H + T_L = 69.30\ \mathrm{ms}, \qquad D = \frac{T_H}{T} = \frac{R_1 + R_2}{R_1 + 2R_2} = \frac{6}{10} = 60.0\%
     $$

**易错提醒**：注意无稳态占空比只由电阻比值 $\frac{R_1 + R_2}{R_1 + 2R_2}$ 决定，与电容容值 $C$ 无关！换不同大小的电容只会同比例缩放周期（改变频率），不会改变占空比。

</details>

**综合自测 2（DHT11 实时温补 + 超声波滑动滤波联动编程）**：综合实验中，为了彻底消除空调房或季节更替带来的声速误差，我们将 `DHT11`（接数字 4 脚）与 `HC-SR04`（`Trig` 接 13 脚，`Echo` 接 12 脚）组合在一起。请写出非阻塞联动逻辑的核心代码片段：要求每 $2000\ \mathrm{ms}$ 更新一次室温 $t$（若读取失败返回 `NaN` 则继续沿用上一次有效室温，初始默认 $25.0\ ^\circ\mathrm{C}$），每 $80\ \mathrm{ms}$ 用最新温补声速采一次距离，剔除超时坏点后送入一阶低通滤波器（$\alpha = 0.3$）打印输出。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：设立两个独立的 `unsigned long` 时间戳分别调度 $2000\ \mathrm{ms}$ 慢速测温任务与 $80\ \mathrm{ms}$ 快速测距任务；用全局变量 `validTempC` 保存最近一次通过 `!isnan(t)` 检查的温度。

**完整解答**：

```cpp
#include <DHT.h>

const int PIN_DHT  = 4;
const int PIN_TRIG = 13;
const int PIN_ECHO = 12;

DHT dht(PIN_DHT, DHT11);

float validTempC = 25.0f;       // 默认室温兜底值
float filteredCm = 0.0f;
bool hasFirstSample = false;

unsigned long lastTempMs = 0;
unsigned long lastPingMs = 0;

void setup() {
  Serial.begin(9600);
  dht.begin();
  pinMode(PIN_TRIG, OUTPUT);
  pinMode(PIN_ECHO, INPUT);
}

void loop() {
  const unsigned long now = millis();

  // 任务 A：每 2000ms 慢速更新环境温度（失败时保留旧值不中断系统）
  if (now - lastTempMs >= 2000UL) {
    lastTempMs = now;
    float t = dht.readTemperature();
    if (!isnan(t) && t >= -10.0f && t <= 60.0f) {
      validTempC = t;
    }
  }

  // 任务 B：每 80ms 用温补声速测距并做一阶低通滤波
  if (now - lastPingMs >= 80UL) {
    lastPingMs = now;

    digitalWrite(PIN_TRIG, LOW);
    delayMicroseconds(2);
    digitalWrite(PIN_TRIG, HIGH);
    delayMicroseconds(10);
    digitalWrite(PIN_TRIG, LOW);

    unsigned long tUs = pulseIn(PIN_ECHO, HIGH, 30000UL);
    if (tUs > 0) {
      float vSound = 331.45f + 0.607f * validTempC;
      float rawCm  = (tUs * vSound) / 20000.0f;

      if (!hasFirstSample) {
        filteredCm = rawCm;     // 首帧直接初始化，避免从 0 缓慢爬升
        hasFirstSample = true;
      } else {
        filteredCm = 0.3f * rawCm + 0.7f * filteredCm;
      }

      Serial.print(rawCm, 2);
      Serial.print(',');
      Serial.println(filteredCm, 2);
    }
  }
}
```

**易错提醒**：一阶低通滤波首帧初始化很容易被忽略——如果 `filteredCm` 初始为 `0.0f` 且首帧不直接赋值为 `rawCm`，当真实目标在 $100\ \mathrm{cm}$ 时，前十几帧波形会从 $0\ \mathrm{cm}$ 拖着一条长长的假斜坡慢慢爬到 $100\ \mathrm{cm}$。

</details>

**综合自测 3（串口带宽瓶颈与雷达最高扫描帧率核算）**：在超声波雷达系统中，假设每扫描 $1^\circ$ 需要完成三件事：① 舵机转动稳定等待 $20\ \mathrm{ms}$；② 超声波测距（设超时上限 $12\ \mathrm{ms}$）；③ 通过 `9600` 波特率（`8N1` 格式）串口发送一帧最长为 8 个字符的报文（如 `"165,128."`）。（1）发送这 8 个字符在串口线上需要占用多少毫秒？（2）在最坏情况下（每次测距均耗满 $12\ \mathrm{ms}$），完成一次 $15^\circ \to 165^\circ$（共 151 个采样点）单程扫描最多耗时多少秒？（3）如果想把串口发送耗时压缩到 $1\ \mathrm{ms}$ 以内，应该改哪个参数？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先按 `8N1` 每字符 $10\ \mathrm{bit}$ 算出 8 字符的总比特数除以 `9600`；注意 Arduino `Serial.print` 在 64 字节发送缓冲区未满时是后台中断异步发送的，但若逐点连续发，也要核算串口耗时是否小于测距+等待间隔；最后通过提升波特率压缩传输时间。

**完整解答**：

1. **8 字符串口传输耗时**：
   - `8N1` 下每字节占 $10\ \mathrm{bit}$，8 个字节共 $80\ \mathrm{bit}$。
   - 在 `9600` 波特率下，线上发送耗时为：

     $$
     T_{\mathrm{tx}} = \frac{80}{9600}\ \mathrm{s} \approx 0.00833\ \mathrm{s} = 8.33\ \mathrm{ms}
     $$

2. **单程 151 个角度最坏总耗时**：
   - 注意 Arduino 硬件串口带有 64 字节发送中断缓冲区：当 `Serial.print` 把 8 个字节塞进缓冲区后（仅需几十微秒），下一轮的 `delay(20)` 舵机等待与串口后台硬件发数是**并行重叠**进行的！因为 $8.33\ \mathrm{ms} < 20\ \mathrm{ms} + 12\ \mathrm{ms}$，发送缓冲区永远不会塞满阻塞。
   - 因此单步瓶颈由“舵机等待 + 超声超时”决定：$T_{\mathrm{step}} = 20 + 12 = 32\ \mathrm{ms}$。
   - 151 个角度单程最多耗时：$151 \times 32\ \mathrm{ms} = 4832\ \mathrm{ms} \approx 4.83\ \mathrm{s}$（若按串行不重叠保守估算则为 $151 \times (32 + 8.33)\ \mathrm{ms} \approx 6.09\ \mathrm{s}$）。
3. **压缩串口耗时**：将下位机 `Serial.begin(115200)` 与 Processing 端 `new Serial(this, port, 115200)` **同步提升至 `115200` 波特率**，此时发 8 个字节仅需 $80 / 115200 \approx 0.694\ \mathrm{ms} < 1\ \mathrm{ms}$。

**易错提醒**：当你在高频采样循环（例如第 4 讲 $8\ \mathrm{kHz}$ 语音采样，每 $125\ \mu\mathrm{s}$ 产出一个 2 字节样本，每秒 $16\,000\ \mathrm{Byte}$）里仍然开着 `9600` 波特率（上限仅 $960\ \mathrm{Byte/s}$）打印数据时，64 字节发送缓冲区会在几毫秒内塞满，此后 `Serial.print` 就会退化成死等空位的阻塞函数，彻底拖垮采样率！高频采集务必先算带宽账并切到 `115200` 或更高波特率。

</details>

**综合自测 4（全系统代码综合排错：揪出 4 处跨章典型 Bug）**：某同学写了一段“按下按钮时读取电位器控制三色灯红色通道亮度并通过串口上报毫伏电压”的程序，上机测试发现**按键不灵、电压出现负数、灯在高位时突然变暗**。请逐行审查下方代码，一次性找出其中全部 **4 处** 软硬件匹配与数值 Bug 并给出修正方案：

```cpp
const int PIN_BTN = 2;   // 外部按键直接接在 Pin 2 与 GND 之间（未接外部电阻）
const int PIN_POT = A0;  // 10k 电位器滑片接 A0，两端接 5V 和 GND
const int PIN_RED = 4;   // 红色 LED 串 220Ω 电阻接 Pin 4 到 GND

void setup() {
  Serial.begin(9600);
  pinMode(PIN_BTN, INPUT);
  pinMode(PIN_RED, OUTPUT);
}

void loop() {
  if (digitalRead(PIN_BTN) == HIGH) {
    int adc = analogRead(PIN_POT);
    int mv  = (adc * 5000) / 1023;
    int pwm = map(adc, 100, 900, 0, 255);
    analogWrite(PIN_RED, pwm);
    Serial.println(mv);
  }
}
```

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：对照前四讲的核心红线，依次检查：① 按键引脚模式与有效电平；② PWM 引脚硬件能力；③ 16 位整型算术上限；④ `map()` 越界后传给 `analogWrite` 的截断后果。

**完整解答**：

代码中一共藏着 4 处典型 Bug：

1. **Bug 1（GPIO 浮空与有效电平写反）**：按键接在 Pin 2 与 `GND` 之间且无外部上拉电阻，`pinMode(PIN_BTN, INPUT)` 会使未按下时引脚浮空乱跳，且按下时接地是 `LOW` 而非 `HIGH`！
   - **修正**：改为 `pinMode(PIN_BTN, INPUT_PULLUP);`，判断条件改为 `if (digitalRead(PIN_BTN) == LOW)`。
2. **Bug 2（非 PWM 引脚误调 `analogWrite`）**：UNO 的数字 **`4` 号脚不支持硬件 PWM**（带 `~` 的只有 `3, 5, 6, 9, 10, 11`），只能输出全灭或全亮。
   - **修正**：将硬件连线与常量改为 `const int PIN_RED = 3;`（或 `5, 6, 9, 10, 11`）。
3. **Bug 3（16 位 `int` 乘法溢出变负数）**：`adc * 5000` 按 16 位有符号 `int` 计算，当 `adc >= 7` 时即超过 `32767` 溢出为负值。
   - **修正**：改为 `long mv = (adc * 5000L) / 1023L;`。
4. **Bug 4（`map` 未限幅导致越过 255 回绕变暗）**：电位器旋到两端时 `adc` 可达 `0` 或 `1023`，超出 `[100, 900]` 后 `map` 会算出负数或大于 `255` 的值（如 `adc = 1000` 时算出 `286`，`analogWrite` 截取低 8 位只剩 `30`，灯突然变暗）。
   - **修正**：映射前先钳位 `int clamped = constrain(adc, 100, 900); int pwm = map(clamped, 100, 900, 0, 255);`。

**易错提醒**：这四处 Bug 几乎囊括了平时实验验收 80% 的现场卡壳原因——养成“上拉配判低、PWM 认波浪号、大数乘加 `L`、`map` 前先 `constrain`”四个习惯，写出来的嵌入式代码一次就能稳稳跑通。

</details>
