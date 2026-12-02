---
title: "第 4 讲 · 模拟分压 ADC 采集、数字传感器与数据归一化"
description: "从电阻型模拟传感器分压电路与 10-bit ADC 量程映射出发，串起 DHT11 单总线温湿度时序校验与 TCS34725 颜色传感器照度归一化"
date: 2026-08-27
updated: 2026-12-03
---

物理世界里的光强、旋钮转角、环境温湿度与物体表面反射色光都是连续变化的物理量，而单片机内部只能处理离散的二进制整数。把外界刺激变成程序里干净、可比的数字，需要跨过四道关卡：

1. **模拟前端怎么把“阻值变化”变成“电压变化”**：为什么光敏电阻或热敏电阻只有两只脚，直接连在 `5V` 和 `A0` 之间时，不论拿手电筒怎么照，`analogRead(A0)` 读出来永远是 `1023`？
2. **ADC 量程映射为什么会突然失常**：为什么把 `0~1023` 换算成毫伏或映射到 `0~255` 时，明明光照更强了，算出来的数却突然变成了负数，或者突破了 `255` 上限？
3. **数字传感器为什么不能每毫秒高频读取**：为什么把 `dht.readTemperature()` 塞进无延时的主循环里连续调用，读回来的会出现 `nan`？
4. **原始通道读数为什么不等于真实颜色特征**：为什么 TCS34725 颜色传感器对着同一张红纸，仅仅把台灯拉近了十厘米，红、绿、蓝三个通道的原始数值全都涨了三倍？

这一讲沿着“纯模拟分压采集 $\to$ 单总线数字传感器 $\to$ I2C 多通道传感器与归一化”的顺序，把传感器实验的核心电路和代码边界理清楚。

## 模拟传感器分压电路与 10-bit ADC 量化映射

电位器（滑动变阻器）、光敏电阻（LDR，光照越强阻值越小）和 NTC 热敏电阻（温度越高阻值呈指数下降）本身都不发电，它们只是阻值随物理量改变的无源电阻。而 Arduino UNO 的模拟输入口 `A0`～`A5` 测量的是**引脚相对于 `GND` 的电压**，且输入阻抗极高（近似开路，流入引脚的采样电流几乎为 $0$）。

如果你把一颗光敏电阻 $R_s$ 直接串在 `5V` 和 `A0` 之间而不接其他元件，由于没有电流流向 `GND`，光敏电阻两端压降 $I \cdot R_s = 0$，`A0` 点的电势永远等于 $5.0\ \mathrm{V}$。正确做法是引入一颗固定标称电阻 $R_0$（常取与传感器常温阻值相近的 $10\ \mathrm{k}\Omega$）串联到地，构成**电阻分压器**；三脚电位器则天然内置了上下两段电阻，1、3 脚分接 `5V` 与 `GND`，中间 2 脚滑片直接输出连续可调的分压：

```text
  (a) 两脚光敏/热敏电阻分压电路          (b) 三脚电位器分压电路
            +5V (VCC)                             +5V (Pin 1)
             │                                     │
            [Rs] 光敏/NTC (随环境变)              ┌─┴─┐
             ├───> 接 Arduino A0 (Vin)           │ W │<── 滑片 Pin 2 接 A0
            [R0] 固定分压电阻 (如 10kΩ)           └─┬─┘
             │                                     │
            GND                                   GND (Pin 3)
```

由串联电路电流相等，图 (a) 输入 `A0` 的模拟电压为：

$$
V_{\mathrm{in}} = V_{CC} \cdot \frac{R_0}{R_s + R_0}
$$

当光照增强使光敏电阻 $R_s$ 减小时，分母变小，$V_{\mathrm{in}}$ 平滑上升（若把 $R_s$ 和 $R_0$ 上下位置对调，则光照越强 $V_{\mathrm{in}}$ 越低）。

顺带注意交流模拟信号（如驻极体麦克风经 LM358 运放放大后的语音信号）采集的两个前提：第一，单电源供电的 UNO 模拟口只能安全承受 **$0\sim 5\ \mathrm{V}$** 电压，若运放输出含有低于 $0\ \mathrm{V}$ 的交流负半周，底部波形会被削平失真，必须通过电阻分压在同相端叠加约 $1.65\ \mathrm{V}$ 或 $2.5\ \mathrm{V}$ 的**直流偏置电压**把整条波形抬高到正区间；第二，根据**奈奎斯特（Nyquist）采样定理**，采样频率 $f_s$ 必须至少达到信号最高频率 $f_{\max}$ 的两倍（$f_s \ge 2 f_{\max}$），比如人声最高频率按 $4\ \mathrm{kHz}$ 计，采样率至少要达到 $8\ \mathrm{kHz}$（即用 `micros()` 控制每 $125\ \mu\mathrm{s}$ 采一点），否则高频成分会发生混叠失真。

### 10 位模数转换（ADC）的分辨率与算术溢出陷阱

模拟电压进入 `A0`～`A5` 后，由 `ATmega328P` 内部的 **10 位逐次逼近型模数转换器（ADC）** 在约 $100\ \mu\mathrm{s}$ 内完成采样与量化。10 个二进制位总共能表示 $2^{10} = 1024$ 个离散台阶，因此调用 `int raw = analogRead(A0);` 返回的整数范围为 **$0\sim 1023$**。

默认以板载 $V_{\mathrm{ref}} = 5.0\ \mathrm{V}$ 为满量程基准时，相邻两个数字台阶代表的最小可分辨电压步进约为 $5.0\ \mathrm{V} / 1024 \approx 4.88\ \mathrm{mV}$，工程代码中还原实测电压的标准换算式为：

$$
V_{\mathrm{in}} = \frac{\mathrm{raw}}{1023.0} \times 5.0\ \mathrm{V}
$$

这里藏着一个大一实验常见的 **16 位整型乘法溢出坑**：如果不想用浮点数，想直接算毫伏整数（$0\sim 5000\ \mathrm{mV}$），很多同学顺手写成：

```cpp
// 错误写法！在 UNO 上 int 为 16 位有符号整数（上限 32767）
int mv_wrong = (raw * 5000) / 1023;
```

来代一个具体数字看看会发生什么：哪怕 `raw` 只有 `100`（对应约 $0.49\ \mathrm{V}$），中间乘积 `100 * 5000 = 500000` 早已冲破了 16 位 `int` 的上限 `32767`，截断低 16 位后变成了负数 `-24288`，再除以 `1023` 得到错误的 `-23 mV`！正确写法是给常量加上长整型后缀 `5000L`（或 `5000UL`），强制编译器使用 32 位整数完成乘法：

```cpp
long mv_ok = (raw * 5000L) / 1023L;  // 最大中间值 1023 * 5000 = 5,115,000，32 位可完整容纳
```

### 量程线性映射 `map()` 与硬边界钳位 `constrain()`

拿到 ADC 读数（$0\sim 1023$）去控制 PWM 亮度（$0\sim 255$）或 SG90 舵机角度（$0^\circ\sim 180^\circ$）时，Arduino 提供了内置线性映射函数 `map(x, in_min, in_max, out_min, out_max)`，其底层数学公式就是两点式直线插值（使用 `long` 整数除法）：

$$
y = y_{\min} + \frac{(x - x_{\min})(y_{\max} - y_{\min})}{x_{\max} - x_{\min}}
$$

如果是整个满量程 $0\sim 1023$ 映射到 $0\sim 255$，直接右移两位 `raw >> 2`（即 `raw / 4`）最快且最均匀。但在光敏电阻调光等实际传感器场景中，室内暗处读数可能是 `220`、台灯直射读数可能是 `860`，跑不满 $0\sim 1023$。如果我们直接写 `int pwm = map(raw, 220, 860, 0, 255);`，一旦拉开窗帘阳光照进来使 `raw` 升到 `950`，**`map()` 函数本身不会做上下界截断**，它会算出 $y = 290 > 255$；当 `290` 传进 `analogWrite(9, 290)` 时，低 8 位截断变成 $290 - 256 = 34$，灯在最强阳光下反而突然变暗！

因此，任何区间校准映射都必须养成 **“先 `constrain` 钳位限幅，再 `map` 线性映射”** 的组合习惯：

```cpp
const int PIN_LDR = A0;
const int PIN_LED = 9;

// 实测标定得到的环境暗处下限与强光上限
const int ADC_DARK   = 220;
const int ADC_BRIGHT = 860;

void setup() {
  pinMode(PIN_LED, OUTPUT);
}

void loop() {
  int raw = analogRead(PIN_LDR);
  int clamped = constrain(raw, ADC_DARK, ADC_BRIGHT);     // 1. 锁死在 [220, 860]
  int pwmVal  = map(clamped, ADC_DARK, ADC_BRIGHT, 0, 255); // 2. 安全映射到 [0, 255]
  analogWrite(PIN_LED, pwmVal);
}
```

## DHT11 单总线温湿度传感器：帧时序与采样节拍

与只输出原始电压的模拟元件不同，**DHT11** 是一款把感湿电阻（负特性湿敏电阻，湿度越高阻值越小）、测温元件（NTC 负温度系数热敏电阻）和一颗 8 位校准单片机封装在一起的数字传感器（量程：湿度 $20\%\sim 90\%\ \mathrm{RH}$、误差 $\pm 5\%\ \mathrm{RH}$；温度 $0\sim 50\ ^\circ\mathrm{C}$、误差 $\pm 2\ ^\circ\mathrm{C}$）。

它只靠一根 `DATA` 数据线（外加 $4.7\ \mathrm{k}\Omega$ 上拉电阻保持空闲高电平）就完成了双向握手与 40 位数据传输，这套**单总线（One-Wire）协议**对微秒级时序非常敏感：

1. **主机唤醒与从机应答**：Arduino 先把 `DATA` 脚拉低至少 **$18\ \mathrm{ms}$** 通知 DHT11 准备通信，随后拉高 $20\sim 40\ \mu\mathrm{s}$ 并切为输入态；DHT11 检测到唤醒信号后，先拉低 $80\ \mu\mathrm{s}$ 应答，再拉高 $80\ \mu\mathrm{s}$ 准备发数。
2. **脉宽编码 40-bit 数据帧**：接下来的 40 个比特每一位都以 **$50\ \mu\mathrm{s}$ 低电平**打头，紧跟着一段高电平——高电平持续 **$26\sim 28\ \mu\mathrm{s}$ 代表逻辑 `0`**，持续 **$70\ \mu\mathrm{s}$ 代表逻辑 `1`**。
3. **5 字节数据结构与累加校验和**：40 bit 恰好构成 5 个字节：

```text
  [Byte 0: 湿度整数] + [Byte 1: 湿度小数] + [Byte 2: 温度整数] + [Byte 3: 温度小数] == [Byte 4: 8位校验和]
```

   接收完毕后，库函数会把前 4 个字节相加并截取低 8 位（即 `(b0 + b1 + b2 + b3) & 0xFF`），只有与第 5 个字节完全相等才认为本次通信无误；否则直接丢弃并返回浮点数 `NaN`（Not a Number）。

算一下单次读取的物理耗时：唤醒握手至少 $18.18\ \mathrm{ms}$，加上 40 位传输耗时（全 `0` 最短 $40 \times 76\ \mu\mathrm{s} = 3.04\ \mathrm{ms}$，全 `1` 最长 $40 \times 120\ \mu\mathrm{s} = 4.80\ \mathrm{ms}$），光线上通信就要花掉 **$21.22\sim 22.98\ \mathrm{ms}$**。同时，感湿高分子薄膜与热敏电阻的热交换响应较慢，芯片手册要求**两次采样间隔不得小于 $1\ \mathrm{s}$（推荐 $2\ \mathrm{s}$）**。

结合第 2 讲的非阻塞定时与异常防护，读取 DHT11（含观测读取耗时扩展实验）的标准代码如下：

```cpp
#include <DHT.h>

#define DHTPIN  4
#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);
unsigned long lastSampleMs = 0;

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  const unsigned long now = millis();
  if (now - lastSampleMs < 2000UL) {
    return;  // 非阻塞守卫：未满 2 秒直接返回，不用 delay(2000) 卡死主循环
  }
  lastSampleMs = now;

  unsigned long tStartUs = micros();
  float h = dht.readHumidity();
  float t = dht.readTemperature();  // 默认摄氏度 °C
  unsigned long elapsedUs = micros() - tStartUs;

  // 必须拦截断线或校验失败产生的 NaN！注意 NaN != NaN，只能用 isnan() 判断
  if (isnan(h) || isnan(t)) {
    Serial.println(F("Error: DHT11 read or checksum failed!"));
    return;
  }

  Serial.print(F("Humidity: "));
  Serial.print(h, 1);
  Serial.print(F(" %RH | Temp: "));
  Serial.print(t, 1);
  Serial.print(F(" C | Read time: "));
  Serial.print(elapsedUs / 1000.0f, 2);
  Serial.println(F(" ms"));
}
```

注意上面代码中的一个细节：如果想观察库函数底层读总线的真实毫秒数，注意 `DHT` 库自带缓存机制（2 秒内连续调 `readHumidity()` 和 `readTemperature()` 时，第一次调用已把 40 bit 全部读进内存，第二次直接取缓存仅需几微秒），用 `unsigned long` 配合 `micros()` 相减才能测出真实的二十多毫秒通信耗时。

## TCS34725 颜色传感器：I2C 接口与照度归一化

选做实验使用的 **TCS34725** 是一颗数字颜色传感器，内部排列着四个光电二极管阵列：分别覆盖了红色滤光片（R）、绿色滤光片（G）、蓝色滤光片（B），以及一个**不加滤光片的清晰通道（Clear，记作 $C$）**。芯片内部四个积分型 ADC 同时对光电流积分（常用积分时间 `50ms`，增益 `4X` 或 `16X`），产出四个 16 位无符号整数（$0\sim 65535$），并通过同步双线 **I2C 总线**传给 Arduino（UNO 的硬件 I2C 引脚固定为 **`SDA -> A4`，`SCL -> A5`**）。

### 为什么要除以清晰通道 $C$ 做归一化

假设把一张橙色卡片放在传感器前：

- 在较暗的桌面光下，读出原始四通道为：$R = 600,\; G = 300,\; B = 100,\; C = 1000$；
- 打开手机补光灯后，读出原始四通道变为：$R = 2400,\; G = 1200,\; B = 400,\; C = 4000$。

如果直接拿原始 $(R, G, B)$ 的绝对大小去识别颜色，程序会误以为卡片变了色。但对比两组数据就会发现：当总光照强度翻了 $4$ 倍时，$R, G, B$ 和代表总透光能量的清晰通道 $C$ **同比例放大了 $4$ 倍**，而比值 $R/C = 0.60,\; G/C = 0.30,\; B/C = 0.10$ 保持稳定。

因此，为了剥离距离远近和光源强弱造成的总照度波动，把相对色度映射到标准 8 位 RGB 色彩空间 $[0, 255]$，我们用清晰通道 $C$ 做分母做**比例归一化**：

$$
r = \operatorname{clamp}\!\left(\left\lfloor 255 \cdot \frac{R}{C} \right\rfloor,\, 0,\, 255\right), \quad
g = \operatorname{clamp}\!\left(\left\lfloor 255 \cdot \frac{G}{C} \right\rfloor,\, 0,\, 255\right), \quad
b = \operatorname{clamp}\!\left(\left\lfloor 255 \cdot \frac{B}{C} \right\rfloor,\, 0,\, 255\right)
$$

对照平时实验提交的原始代码（`r = 256.0 * red / clear;`），工程实现时必须补上两道安全防线：

1. **防除零异常**：传感器被完全遮黑或初始化未就绪时，可能读出 $C = 0$。若不判断 `clear == 0` 就直接做除法，浮点运算会产生 `Inf` 或 `NaN`，强转 `(int)` 后变成乱值；
2. **防越过 `255` 上界**：由于滤光片光谱响应存在部分交叠，特定单色光下可能出现 $R$ 接近甚至略微达到 $C$，若乘以 `256` 会算出 `256` 越过 8 位颜色上限，必须用 `constrain(..., 0, 255)` 封顶。

补齐防线后的采集代码如下：

```cpp
#include <Wire.h>
#include <Adafruit_TCS34725.h>

// 积分时间 50ms（满量程计数约 20480），增益 4 倍
Adafruit_TCS34725 tcs(TCS34725_INTEGRATIONTIME_50MS, TCS34725_GAIN_4X);

void setup() {
  Serial.begin(115200);  // 注意与串口监视器设为一致的 115200 波特率
  if (!tcs.begin()) {
    Serial.println(F("No TCS34725 found! Check SDA->A4, SCL->A5, VIN->5V, GND->GND."));
    while (1) {}         // 硬件未接通时停机告警
  }
  Serial.println(F("TCS34725 initialized."));
}

void loop() {
  uint16_t rRaw, gRaw, bRaw, cRaw;
  tcs.getRawData(&rRaw, &gRaw, &bRaw, &cRaw);  // 内部会等待约 50ms 积分周期完成

  if (cRaw == 0) {
    Serial.println(F("Too dark (Clear = 0), skip frame."));
    return;
  }

  int r = constrain((int)((uint32_t)rRaw * 255UL / cRaw), 0, 255);
  int g = constrain((int)((uint32_t)gRaw * 255UL / cRaw), 0, 255);
  int b = constrain((int)((uint32_t)bRaw * 255UL / cRaw), 0, 255);

  Serial.print(F("RGB: ("));
  Serial.print(r); Serial.print(F(", "));
  Serial.print(g); Serial.print(F(", "));
  Serial.print(b); Serial.print(F(") | Clear: "));
  Serial.println(cRaw);

  delay(500);
}
```

### 为什么测电脑画图板纯白色块 $(255, 255, 255)$ 归一化后算不出 $(255, 255, 255)$

做课堂色块比对实验时，很多同学会在电脑画图软件里填一块纯白 RGB $(255, 255, 255)$，把传感器贴到屏幕前，结果发现串口打印出来的归一化值大约只有 $(85, 90, 80)$ 左右，以为传感器坏了。

算一下光通量加和就明白了：清晰通道 $C$ 接收的是红、绿、蓝全波段总光能，近似满足 $C \approx R + G + B$。当红、绿、蓝三原色均衡发光构成白光时，$R \approx G \approx B \approx \frac{1}{3}C$，代入比例公式 $255 \times (R/C)$ 自然得到 $255 / 3 = 85$ 左右。比例归一化反映的是**各颜色通道占总光强的相对纯度（色度占比）**，而不是绝对屏幕亮度；如果工程上需要还原出 $(255, 255, 255)$，必须先对着标准白板采集一组基准 $(R_{\mathrm{white}}, G_{\mathrm{white}}, B_{\mathrm{white}})$ 做**白平衡通道独立标定**，并叠加非线性 Gamma 校正（$x^{\gamma}$）。

## 传感器实验排障清单

1. **`analogRead` 读数恒为 `0` 或 `1023` 不随环境变化**：检查两脚电阻型传感器是否漏接了串联分压电阻，或者把分压节点接到了 `5V` / `GND` 电源轨而不是两个电阻的中间交汇列。
2. **DHT11 始终报 `Failed to read / nan`**：核对三针模块与四针裸传感器的引脚排列差异（四针裸件从正面网格面左起依次为 `1-VDD, 2-DATA, 3-NC悬空, 4-GND`，若使用无底板的四针裸件，必须在 `VDD` 与 `DATA` 之间并接一颗 $4.7\ \mathrm{k}\Omega$ 上拉电阻）；确认代码中 `#define DHTPIN` 与实际插的数字口一致。
3. **TCS34725 报错 `No TCS34725 found`**：检查 `SDA` 和 `SCL` 是否插反，或者误插到了数字 `4`、`5` 号脚（应插在模拟排母的 **`A4 (SDA)`** 和 **`A5 (SCL)`**）。
4. **强光下颜色识别严重偏色**：原始通道读数若卡死在 `65535`（或 50 ms 积分下的满度上限 `20480`），说明光电积分 ADC 发生了**饱和截顶**，应调小增益（如从 `16X` 降为 `4X` 或 `1X`）或缩短积分时间（如改为 `24ms`）。

---

### 思考与实战练习

**思考与小练 1（NTC 热敏分压与 ADC 读数推算）**：将一颗常温（$25\ ^\circ\mathrm{C}$）标称阻值为 $10\ \mathrm{k}\Omega$ 的 NTC 负温度系数热敏电阻接在 `5V` 与 `A0` 之间，再将一颗固定电阻 $R_0 = 10\ \mathrm{k}\Omega$ 接在 `A0` 与 `GND` 之间。（1）$25\ ^\circ\mathrm{C}$ 时 `analogRead(A0)` 的理论返回值约为多少？（2）用手指捏住 NTC 使其升温后，`analogRead(A0)` 的读数会变大还是变小？若某时刻读数为 `682`，此时 NTC 的阻值 $R_{\mathrm{NTC}}$ 降到了多少千欧？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先由分压公式 $V_{\mathrm{A0}} = 5.0 \cdot \frac{R_0}{R_{\mathrm{NTC}} + R_0}$ 判断阻值变化与电压升降的对应方向，再由 $\frac{\mathrm{raw}}{1023} = \frac{R_0}{R_{\mathrm{NTC}} + R_0}$ 反解 $R_{\mathrm{NTC}}$。

**完整解答**：

1. **$25\ ^\circ\mathrm{C}$ 理论读数**：此时 $R_{\mathrm{NTC}} = R_0 = 10\ \mathrm{k}\Omega$，分压比恰为 $\frac{10}{10 + 10} = 0.5$，$V_{\mathrm{A0}} = 2.5\ \mathrm{V}$，对应 10-bit ADC 读数约为 $\lfloor 1023 \times 0.5 \rfloor = 511$（或 $512$）。
2. **升温变化趋势与阻值反解**：
   - NTC 具有**负温度系数**，温度升高时 $R_{\mathrm{NTC}}$ **减小**；由于 $R_{\mathrm{NTC}}$ 接在上臂（靠 `5V` 侧），上臂电阻变小使下臂固定电阻 $R_0$ 分得的电压升高，因此 `analogRead(A0)` 读数会**变大**。
   - 当 $\mathrm{raw} = 682$ 时，注意 $\frac{682}{1023} = \frac{2}{3}$，代入分压比方程：

     $$
     \frac{R_0}{R_{\mathrm{NTC}} + R_0} = \frac{682}{1023} = \frac{2}{3} \implies 3 R_0 = 2 R_{\mathrm{NTC}} + 2 R_0 \implies R_{\mathrm{NTC}} = 0.5 R_0 = 5.0\ \mathrm{k}\Omega
     $$

   注意比例抵消掉了电源电压 $V_{CC}$！这意味着哪怕 USB 供电从 $5.0\ \mathrm{V}$ 跌落到 $4.7\ \mathrm{V}$，由于 ADC 参考电压默认也取自 $V_{CC}$，读数依然等于 `682`（这种消除电源波动的性质称为**比率测量 Ratiometric Measurement**）。

**易错提醒**：分压电路中传感器接上臂（近 `VCC`）还是接下臂（近 `GND`）决定了读数随物理量增大的单调方向，写阈值报警条件前一定要先手算一次单调性。

</details>

**思考与小练 2（DHT11 40-bit 单总线报文手工解码与校验）**：用逻辑分析仪抓取一次 DHT11 通信，解出 5 个字节的十六进制序列依次为：`0x38, 0x00, 0x19, 0x05, 0x56`。请判断该帧校验和是否正确；若正确，写出对应的相对湿度与摄氏温度读数；并计算传输这 40 个比特本身在单总线上消耗了多少微秒（设每位低电平固定 $50\ \mu\mathrm{s}$，位 `0` 高电平 $27\ \mu\mathrm{s}$，位 `1` 高电平 $70\ \mu\mathrm{s}$）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先在十六进制（或转十进制）下计算前四字节之和并与第 5 字节比较；再把全部 5 个字节写成二进制，数出共有多少个 `1` 和多少个 `0`，乘上各自比特耗时求和。

**完整解答**：

1. **校验和验证**：
   - 将前四字节转为十进制：`0x38` $= 56$，`0x00` $= 0$，`0x19` $= 25$，`0x05` $= 5$；第 5 字节 `0x56` $= 5 \times 16 + 6 = 86$。
   - 前四字节累加和为 $56 + 0 + 25 + 5 = 86$，与校验字节 `0x56`（$86$）一致，**数据帧校验正确**。
2. **物理量解码**：
   - 湿度整数 $= 56$，湿度小数 $= 0 \implies$ 相对湿度为 **$56.0\%\ \mathrm{RH}$**；
   - 温度整数 $= 25$，温度小数 $= 5 \implies$ 摄氏温度为 **$25.5\ ^\circ\mathrm{C}$**。
3. **40-bit 传输耗时精算**：
   - 各字节二进制展开：
     - `0x38` = `0011 1000`（3 个 `1`）
     - `0x00` = `0000 0000`（0 个 `1`）
     - `0x19` = `0001 1001`（3 个 `1`）
     - `0x05` = `0000 0101`（2 个 `1`）
     - `0x56` = `0101 0110`（4 个 `1`）
   - 40 位中共有 $3 + 0 + 3 + 2 + 4 = 12$ 个位 `1`，以及 $40 - 12 = 28$ 个位 `0`。
   - 每位 `1` 耗时 $50 + 70 = 120\ \mu\mathrm{s}$，每位 `0` 耗时 $50 + 27 = 77\ \mu\mathrm{s}$，总数据传输时间为：

     $$
     T_{\mathrm{data}} = 12 \times 120 + 28 \times 77 = 1440 + 2156 = 3596\ \mu\mathrm{s} \approx 3.60\ \mathrm{ms}
     $$

**易错提醒**：这也印证了课堂扩展实验的现象——用手捂住传感器使温湿度数值改变时，40 位二进制里 `1` 的个数随之增减，单次通信时间也会在微秒级发生细微波动。

</details>

**思考与小练 3（TCS34725 积分饱和诊断）**：某同学将 TCS34725 配置为积分时间 `154ms`、最高增益 `60X`，在明亮窗边对准一张鲜绿色树叶（真实反射比例约为 $R:G:B = 2:6:1$），结果串口输出的归一化 RGB 却接近 $(85, 85, 85)$（看起来像灰色/白色）。请从内部 16 位积分 ADC 满量程上限的角度解释为什么绿色特征消失了？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：回忆积分 ADC 上限（16 位寄存器最大值 `65535`），当增益和积分时间都开得过大且环境光很强时，四个通道的原始读数 $R, G, B, C$ 会撞上什么上限？

**完整解答**：

1. 在 `154ms` 长积分时间叠加 `60X` 高增益、且窗边自然光极强的条件下，光电流积分电荷灌满计数器，导致 $C$、$G$、$R$ 甚至 $B$ 通道全部触顶卡死在 16 位无符号整数上限 **`65535`**（发生**ADC 削顶饱和**）。
2. 当 $R \approx G \approx B \approx 65535$（或同时达到该积分周期的硬件计数上限）时，原本 $2:6:1$ 的相对比例关系被抹平，三通道读数变得相等，归一化出来自然变成了没有色度区分的灰色/白色。
3. **解决方法**：打印原始 `rRaw, gRaw, bRaw, cRaw` 监控是否触顶；在强光下将增益调低至 `4X` 或 `1X`，并将积分时间缩短为 `24ms` 或 `50ms`，使清晰通道 $C$ 保持在满量程的 $30\%\sim 80\%$ 线性区内。

**易错提醒**：归一化算法救不了已经在硬件前端发生饱和截顶的原始信号——调试传感器时，**先打印未经加工的原始通道值确认未饱和、未除零，再看归一化输出**。

</details>

**思考与小练 4（电位器控制舵机与防抖死区代码）**：使用连接在 `A0` 的电位器控制舵机角度（$0^\circ\sim 180^\circ$）。实测发现电位器有效旋钮区间对应的 ADC 读数为 `50`～`980`，且即使手不碰旋钮，ADC 末位也会在 $\pm 2$ 个字之间轻微跳动，导致舵机齿轮微颤。请写出一段兼具**区间限幅映射**与**死区防抖（只有新旧 ADC 读数差值的绝对值 $\ge 4$ 时才更新目标角度）**的核心函数。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：用一个静态变量 `lastAcceptedAdc` 记住上一次采纳的 ADC 值；先判断 `abs(raw - lastAcceptedAdc) < 4` 过滤微小抖动，通过后再依次执行 `constrain` 和 `map`。

**完整解答**：

```cpp
int readStableAngle(int analogPin, int currentAngle) {
  static int lastAcceptedAdc = -100;  // 初值设在量程外，确保上电首次必更新

  int raw = analogRead(analogPin);
  if (abs(raw - lastAcceptedAdc) < 4) {
    return currentAngle;              // 变化处于死区噪声带内，维持原角度防抖
  }

  lastAcceptedAdc = raw;
  int clamped = constrain(raw, 50, 980);
  return (int)map(clamped, 50, 980, 0, 180);
}
```

**易错提醒**：把死区判断放在原始高分辨率 ADC 域（$0\sim 1023$，差 4 约占 $0.4\%$）而非映射后的角度域，否则在整数除法边界（例如 ADC 在 `101` 和 `102` 之间来回跳 1 个字，角度却刚好跨过整数取整台阶在 $9^\circ$ 和 $10^\circ$ 之间抽动）仍然会颤动。这叫做**迟滞/死区比较（Hysteresis / Deadband）**。

</details>
