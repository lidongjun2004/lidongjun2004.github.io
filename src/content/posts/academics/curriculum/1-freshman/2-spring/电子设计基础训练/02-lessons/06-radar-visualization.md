---
title: "第 6 讲 · 舵机步进扫描、极坐标变换与 Processing 雷达上位机"
description: "拆解 SG90 伺服舵机 50Hz 脉宽角度控制、极坐标到屏幕直角坐标变换、Alpha 叠加荧光余晖拖影，以及 Arduino-Processing 全链路防崩联调"
date: 2026-08-27
updated: 2026-12-03
---

固定在面包板上的超声波探头只能看见正前方一条窄窄的波束。如果我们把 HC-SR04 探头架在一颗 SG90 微型伺服舵机的摇臂上，让舵机带着探头从 $15^\circ$ 到 $165^\circ$ 来回步进旋转，每转 $1^\circ$ 测一次距离，并通过串口把“当前角度，障碍物距离”实时发给电脑上的 Processing 绘图程序，就能在屏幕上渲染出一幅带绿色荧光余晖与红色目标告警区的平面扫描“声呐雷达”画面。

![超声波扫描实验中的舵机、HC-SR04 模块与 Arduino 控制板](/images/academics/freshman-electronics-training/lessons/ultrasonic-radar-components.png)

需要事先说明的是，真正意义上的电磁脉冲雷达发射的是无线电波并通过电磁回波成像，而本扩展实验本质上是**机械旋转扫描式超声波声呐（SONAR）**。它的学习价值在于：在一个作品里把**机电执行器位置控制、飞行时间测距、自定义文本串口协议与上位机二维计算机图形学变换**完整串成了一条实时数据流水线：

```text
  [Arduino 下位机]                                      [电脑 Processing 上位机]
  Servo 输出 50Hz 脉宽 ──> 舵机转至 θ° 并等待稳定
                                   │
                           HC-SR04 触发测距得 r cm
                                   │
                       串口发送帧 "θ,r." (9600 Baud) ──> bufferUntil('.') 事件截获
                                                                 │
                                                         拆分校验角度 θ 与距离 r
                                                                 │
                                                         极坐标转屏幕像素 + Alpha 余晖渲染
```

动手复现或改造这套系统时，最常卡住四个环节：为什么舵机一转起来 Arduino 就频繁掉电重启？为什么普通 `analogWrite()` 不能直接精确控制舵机角度？为什么 Processing 里的 $y$ 坐标公式前面要加一个负号？为什么直接运行源目录里的 `Arduino_Radar.pde` 经常在启动瞬间抛数组越界异常崩溃？下面我们逐层拆开来看。

## SG90 伺服舵机：50 Hz 脉宽控制机理与电源退耦

普通直流减速电机接上电就一直转，断电就停，不知道自己转到了多少度；而 **SG90 伺服电机（舵机，Servo）** 在塑料外壳里集成了直流电机、减速齿轮组、一颗连在输出轴上的**位置反馈电位器**以及一块专用比较控制芯片，构成了一个微型的硬件位置闭环控制系统。

### 舵机控制脉冲与调光 PWM 的区别

很多初学者看到课件提了一句“舵机靠脉冲宽度控制角度”，就以为直接调第 2 讲的 `analogWrite(pin, val)` 改占空比就行。其实两者的控制参数完全不同：

- 第 2 讲调 LED 亮度用的 `analogWrite` 频率约为 $490\ \mathrm{Hz}$ 或 $980\ \mathrm{Hz}$（周期 $1\sim 2\ \mathrm{ms}$），负载看的是整个周期的平均占空比 $0\%\sim 100\%$；
- 标准模拟舵机（SG90，$0^\circ\sim 180^\circ$ 型）要求固定输入 **$50\ \mathrm{Hz}$（即每 $20\ \mathrm{ms}$ 一个周期）** 的控制方波，内部控制芯片只认每个周期内**高电平的绝对持续时长 $t_{\mathrm{pulse}}$（仅在 $0.5\ \mathrm{ms}\sim 2.5\ \mathrm{ms}$ 之间变化）**。

角度 $\theta \in [0^\circ, 180^\circ]$ 与高电平脉宽 $t_{\mathrm{pulse}}\ (\mu\mathrm{s})$ 的线性映射公式为：

$$
t_{\mathrm{pulse}}(\theta) = 500 + \frac{\theta}{180} \times 2000 \quad (\mu\mathrm{s})
$$

对照几个关键刻度点：

| 目标角度 $\theta$ | 高电平脉宽 $t_{\mathrm{pulse}}$ | 在 $20\ \mathrm{ms}$ 周期内的占空比 | 机械姿态含义 |
| :---: | :---: | :---: | --- |
| $0^\circ$ | $500\ \mu\mathrm{s} = 0.5\ \mathrm{ms}$ | $2.5\%$ | 一侧极限位 |
| $45^\circ$ | $1000\ \mu\mathrm{s} = 1.0\ \mathrm{ms}$ | $5.0\%$ | 四分之一行程位 |
| $90^\circ$ | $1500\ \mu\mathrm{s} = 1.5\ \mathrm{ms}$ | $7.5\%$ | **正前方中性基准位** |
| $180^\circ$ | $2500\ \mu\mathrm{s} = 2.5\ \mathrm{ms}$ | $12.5\%$ | 另一侧极限位 |

在 Arduino 中，无需手写微秒延时去凑这 $20\ \mathrm{ms}$ 波形，直接引入官方内置的 `<Servo.h>` 库（底层接管 16 位硬件定时器 Timer1 生成脉冲；注意一旦启用 `Servo` 库，UNO 的数字引脚 `9` 和 `10` 的常规 `analogWrite` PWM 功能会被停用）：

- `myServo.attach(pin)`：绑定信号线（橙/黄色线接数字口，红线接 `5V`，棕/黑线接 `GND`）；
- `myServo.write(angle)`：传入 $0\sim 180$ 的角度，底层自动换算并持续发出对应宽度的脉冲。

### 舵机供电塌陷与扫描边界保护

做雷达实验有两个容易损坏器材或污染数据的硬件细节：

1. **电机启动浪涌与电源退耦**：SG90 静止时电流仅约 $10\ \mathrm{mA}$，但每次起步加速或遇到机械阻力时，瞬态峰值电流可达 **$300\sim 500\ \mathrm{mA}$**。如果直接从面包板细杜邦线与 HC-SR04 共用 Arduino 的 `5V`，电机启动瞬间会把 $5\ \mathrm{V}$ 电源轨拉出一个几百毫伏的电压跌落坑，轻则让 HC-SR04 内部比较器误触发报假距离，重则让单片机欠压复位重启。解决办法是在面包板电源正负轨之间就近并联一颗 **$47\ \mu\mathrm{F}\sim 100\ \mu\mathrm{F}$ 电解电容**退耦稳压（长脚接正、灰条接负），若使用更大扭矩的金属舵机则需外接独立 $5\ \mathrm{V}$ 电源并与 Arduino **共 `GND`**。
2. **避开两端死区与留出机械到位时间**：廉价 SG90 塑料齿轮在 $0^\circ$ 和 $180^\circ$ 两端往往存在机械限位误差，强行转到 $0^\circ$ 容易堵转打齿发热，因此扫描区间常收敛在 **$15^\circ \sim 165^\circ$**。同时 SG90 的空载转速约为 $0.12\ \mathrm{s} / 60^\circ$（每转 $1^\circ$ 物理耗时约 $2\ \mathrm{ms}$），加上支架惯性与残余回声消散，每步给定角度后应等待约 **$25\sim 30\ \mathrm{ms}$** 再触发超声波测距，确保测到的距离对应新角度。

### Arduino 下位机完整扫描发送代码

下面这段下位机代码实现了 $15^\circ \leftrightarrow 165^\circ$ 平稳往复扫描，对每个角度做 3 次快速采样取中位数滤除转动毛刺，并按 `"angle,distance."` 协议帧发往串口：

```cpp
#include <Servo.h>

const int PIN_SERVO = 7;
const int PIN_TRIG  = 11;
const int PIN_ECHO  = 12;

Servo radarServo;

int measureOnceCm() {
  digitalWrite(PIN_TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(PIN_TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(PIN_TRIG, LOW);

  // 雷达界面只关注 40cm 内目标，设 12000us 超时（约 200cm）可提速防卡顿
  unsigned long tUs = pulseIn(PIN_ECHO, HIGH, 12000UL);
  if (tUs == 0) {
    return 999;  // 超出探测范围统一标记为远距哨兵值 999 cm
  }
  return (int)(tUs * 0.0343f / 2.0f + 0.5f);
}

// 3 点快速中值滤波：不用循环排序，三次比较即可剔除单次转动抖动坏点
int measureFilteredCm() {
  int a = measureOnceCm();
  delay(6);
  int b = measureOnceCm();
  delay(6);
  int c = measureOnceCm();

  if ((a <= b && b <= c) || (c <= b && b <= a)) return b;
  if ((b <= a && a <= c) || (c <= a && a <= b)) return a;
  return c;
}

void stepAndReport(int angle) {
  radarServo.write(angle);
  delay(20);  // 等待舵机摇臂物理转到位并静止
  int distCm = measureFilteredCm();

  // 严格按 Processing 约定协议输出："angle,distance."（无换行，以英文句点收尾）
  Serial.print(angle);
  Serial.print(',');
  Serial.print(distCm);
  Serial.print('.');
}

void setup() {
  Serial.begin(9600);
  pinMode(PIN_TRIG, OUTPUT);
  pinMode(PIN_ECHO, INPUT);
  radarServo.attach(PIN_SERVO);
}

void loop() {
  for (int deg = 15; deg <= 165; deg++) {
    stepAndReport(deg);
  }
  for (int deg = 165; deg >= 15; deg--) {
    stepAndReport(deg);
  }
}
```

## 从极坐标到 Processing 屏幕直角坐标的几何推导

Processing 接收到的每一个数据点都是以舵机转轴为中心的**极坐标 $(\theta, r)$**：$\theta \in [15^\circ, 165^\circ]$ 是扫描方位角，$r$ 是障碍物距离（单位 $\mathrm{cm}$）。要在电脑画布上画出扫描射线和障碍物位置，需要完成三步几何映射。

### 第一步：厘米转像素的比例尺换算

设屏幕上雷达半圆的最大显示物理量程为 $R_{\max} = 40\ \mathrm{cm}$，对应画布上的最大半圆弧半径为 $P_{\max}$ 个像素（例如窗口高 $H = 1080$ 时，若取 $P_{\max} = 900\ \mathrm{px}$，则每厘米对应像素比例尺为 $k = P_{\max} / R_{\max} = 900 / 40 = 22.5\ \mathrm{px/cm}$）。于是任意实测距离 $r\ (\mathrm{cm})$ 对应的像素半径为：

$$
r_{\mathrm{px}} = k \cdot r = \frac{P_{\max}}{R_{\max}} \cdot r
$$

### 第二步：原点平移与 $y$ 轴翻转（为什么 $\sin$ 前面有个负号）

在数学笛卡尔平面直角坐标系中，原点在中心，$x$ 轴向右为正，**$y$ 轴向上为正**，上半平面极坐标公式为 $x = r\cos\theta,\; y = r\sin\theta$。

但在 Processing（以及大多数计算机屏幕图形库）中，画布默认原点 $(0, 0)$ 位于窗口**左上角**，$x$ 轴向右增大，而 **$y$ 轴是竖直向下增大的**！

```text
  Processing 默认屏幕坐标系:
  (0,0) ─────────────────────────> +x (向右)
    │
    │             * 目标点: 局部坐标 (r_px * cosθ, -r_px * sinθ)
    │            /
    │           /  r_px
    │          / ) θ
    │   ──────●──────  <-- translate(x0, y0) 平移后的局部新原点 (W/2, 0.926*H)
    ▼
   +y (向下为正！所以从新原点往屏幕上方画点，局部 y 坐标必须是负数！)
```

绘图时，代码先调用 `translate(x0, y0)` 把局部坐标原点平移到屏幕底部正中央 $(W/2,\; H - 0.074H)$（并用 `pushMatrix()` / `popMatrix()` 保护坐标变换栈，避免多次平移互相干扰）。站在平移后的这个新原点上看：

- 当 $\theta = 0^\circ$ 时，射线水平指向屏幕右侧，对应局部坐标 $(r_{\mathrm{px}}, 0)$；
- 当 $\theta = 90^\circ$ 时，射线竖直指向**屏幕正上方**，即朝屏幕顶部走 $r_{\mathrm{px}}$ 像素，对应局部坐标 **$(0, -r_{\mathrm{px}})$**；
- 当 $\theta = 180^\circ$ 时，射线水平指向**屏幕左侧**，$\cos 180^\circ = -1$，对应局部坐标 $(-r_{\mathrm{px}}, 0)$。

再考虑到 Processing 的 `cos()` 和 `sin()` 接收的是**弧度**而非角度（需乘 $\pi / 180$，即调用 `radians(theta)`），局部像素坐标的转换公式就是：

$$
x_{\mathrm{local}} = r_{\mathrm{px}} \cos\!\left(\frac{\pi \theta}{180}\right), \qquad y_{\mathrm{local}} = -r_{\mathrm{px}} \sin\!\left(\frac{\pi \theta}{180}\right)
$$

加上平移原点 $(x_0, y_0)$ 后，该点在整张窗口上的绝对像素位置为 $(x_0 + x_{\mathrm{local}},\; y_0 + y_{\mathrm{local}})$。

### 第三步：为什么红色障碍物画的是一截外延线段而不是一个圆点

阅读源目录的 `Arduino_Radar.pde` 会发现，当检测到 `iDistance < 40` 时，绘制红色目标的语句并不是画一个点，而是沿着当前角度 $\theta$ **从目标距离 $r_{\mathrm{px}}$ 一直画到雷达外边缘 $P_{\max}$**：

```java
// 起点为障碍物表面 (r_px)，终点为雷达外圈边缘 (P_max)
line(r_px * cos(rad), -r_px * sin(rad), P_max * cos(rad), -P_max * sin(rad));
```

这个处理既符合声学遮挡直觉，又提升了画面辨识度：超声波遇到距离 $r$ 处的障碍物前表面就会反射回来，障碍物背后的 $[r, R_{\max}]$ 区域属于探头看不见的**声影遮挡盲区**。在扫描线上把 $0 \to r$ 画成畅通的亮绿色、把 $r \to R_{\max}$ 整段涂成亮红色，当舵机扫过一个杯子时，屏幕上就会浮现出一片扇形的红色阴影带。

## Alpha 半透明遮罩如何造出荧光余晖拖影

常规动画每一帧开头都会调用 `background(0)` 把整张画布刷成纯黑再重画新线条，但那样画出来只有孤零零一根绿色指针在跳，没有雷达扫描的渐变扇面拖尾感。

`Arduino_Radar.pde` 用了一个简洁的图形学技巧：**每帧不擦除历史画面，而是在雷达区域上面盖一层几乎全透明的黑色矩形 `fill(0, 4)`**。

在 Processing 中，`fill(gray, alpha)` 的第二个参数 `alpha` 取值范围为 $0\sim 255$（$0$ 为完全透明，$255$ 为完全不透明）。每当 `draw()` 执行一帧（默认帧率约 $60\ \mathrm{fps}$），画布上原有的每个像素亮度 $I$ 都会按 Alpha 混合公式被这层黑色遮罩衰减一次：

$$
I_{n} = \left(1 - \frac{\alpha}{255}\right) I_{n-1} = I_0 \left(1 - \frac{\alpha}{255}\right)^n
$$

代数字算一下：取 $\alpha = 4$ 时，单帧保留比例为 $251 / 255 \approx 0.9843$。刚画上去的最新扫描线亮度为 $100\%$；过 $30$ 帧（约 $0.5\ \mathrm{s}$）后衰减为 $0.9843^{30} \approx 62.2\%$；过 $60$ 帧（约 $1\ \mathrm{s}$）后衰减为 $0.9843^{60} \approx 38.7\%$；过 $180$ 帧（约 $3\ \mathrm{s}$）后只剩 $5.8\%$ 近乎融入黑色背景。无需维护任何历史角度数组，仅靠帧缓冲区的指数衰减就呈现出了荧光屏余晖慢速消退的效果。

注意一个配套细节：底部的文字状态栏（显示 `Angle: 90 deg`、`Distance: 27 cm`）**不能用半透明遮罩**，否则上一帧的旧数字不会立刻消失，几十个数字叠在一起会糊成一团绿块；因此绘制文字前必须用完全不透明的纯黑 `fill(0)` 把底部状态条擦干净再写新字。

## 修复原版教程代码的三大崩溃隐患

资料库里附带的原始教程代码 `Arduino_Radar.pde` 直接搬到自己的笔记本电脑上往往跑不起来，主要有三处脆弱点：

1. **硬编码 `"COM4"` 与乱码度符号**：原代码写死了 `new Serial(this, "COM4", 9600)`，在 macOS 上串口名叫 `/dev/cu.usbmodem...`，在其他 Windows 电脑上可能是 `COM3` 或 `COM7`，写死会报端口不存在异常；且原文件因旧编码导致源码里的度符号变成了乱码字符。
2. **`serialEvent` 缺乏残帧防御导致下标越界崩溃**：当 Processing 刚连上正在发数的 Arduino 时，截获的第一帧极可能是半截残包（例如只有 `"27."`，里面没有逗号）。原代码直接写 `index1 = data.indexOf(","); angle = data.substring(0, index1);`——当找不到逗号时 `index1` 为 `-1`，`substring(0, -1)` 当场抛出 `StringIndexOutOfBoundsException` 让整个窗口卡死。
3. **窗口分辨率耦合常数**：原代码散落着 `0.0625`、`0.1666 * 0.025` 等硬编码比例，换一台不同宽高比的屏幕就会出现弧线与扫描线半径对不齐的错位。

下面给出重构后的 Processing 代码（支持自动打印端口列表、完整校验逗号与数值转换、自适应任意窗口宽高，且使用标准 Unicode `\u00B0` 显示度符号 `°`）：

```java
import processing.serial.*;

Serial myPort;
// 串口回调线程与主渲染线程共享的状态变量，使用 volatile 保证可见性
volatile int currentAngle = 90;
volatile int currentDist  = 999;

final float MAX_RANGE_CM = 40.0;  // 雷达最大显示量程 (cm)

void setup() {
  size(1280, 720);
  smooth();

  // 启动时在底部控制台打印所有可用串口及其序号，方便核对修改
  String[] ports = Serial.list();
  println("Available serial ports:");
  printArray(ports);

  if (ports.length == 0) {
    println("No serial port detected! Running in UI preview mode.");
  } else {
    // 将下方索引 0 改为控制台中你的 Arduino 实际对应的序号
    String targetPort = ports[0];
    myPort = new Serial(this, targetPort, 9600);
    myPort.clear();
    myPort.bufferUntil('.');  // 仅当收到帧结束符 '.' 时才触发一次 serialEvent
  }
}

void serialEvent(Serial port) {
  String raw = port.readStringUntil('.');
  if (raw == null) return;

  raw = trim(raw);
  if (!raw.endsWith(".")) return;
  raw = raw.substring(0, raw.length() - 1);  // 剥去末尾 '.'

  int commaIdx = raw.indexOf(',');
  // 防御残帧：必须包含且仅在中间位置包含逗号
  if (commaIdx <= 0 || commaIdx >= raw.length() - 1) return;

  String angStr  = trim(raw.substring(0, commaIdx));
  String distStr = trim(raw.substring(commaIdx + 1));

  // int() 遇到非法非数字字符串会返回 0，额外检查首字符为数字更稳妥
  if (!Character.isDigit(angStr.charAt(0)) || !Character.isDigit(distStr.charAt(0))) {
    return;
  }

  int parsedAngle = int(angStr);
  int parsedDist  = int(distStr);

  if (parsedAngle >= 0 && parsedAngle <= 180 && parsedDist >= 0) {
    currentAngle = parsedAngle;
    currentDist  = parsedDist;
  }
}

void draw() {
  float statusH = height * 0.08;                 // 底部留 8% 高度给状态文字栏
  float originX = width * 0.5;
  float originY = height - statusH;
  float maxRadiusPx = min(width * 0.46, originY * 0.92);
  float pxPerCm = maxRadiusPx / MAX_RANGE_CM;    // 统一比例尺 (px/cm)

  // 1. 半透明黑色遮罩叠加，生成荧光余晖衰减效果
  noStroke();
  fill(0, 6);
  rect(0, 0, width, originY);

  // 快照读取当前帧的角度与距离，防止同一帧内前后不一致
  int deg  = currentAngle;
  int dist = currentDist;
  float rad = radians(deg);

  pushMatrix();
  translate(originX, originY);

  // 2. 绘制 10/20/30/40 cm 同心距离量程弧线与 30° 间隔方位射线
  noFill();
  strokeWeight(2);
  stroke(98, 245, 31);
  for (int ring = 1; ring <= 4; ring++) {
    float d = maxRadiusPx * (ring / 4.0) * 2.0;  // arc 参数为外接圆宽高（即直径）
    arc(0, 0, d, d, PI, TWO_PI);
  }
  line(-maxRadiusPx, 0, maxRadiusPx, 0);
  for (int a = 30; a <= 150; a += 30) {
    float r = radians(a);
    line(0, 0, maxRadiusPx * cos(r), -maxRadiusPx * sin(r));
  }

  // 3. 绘制绿色扫描线与 40cm 内的红色障碍物声影段
  strokeWeight(6);
  if (dist > 0 && dist < MAX_RANGE_CM) {
    float objPx = dist * pxPerCm;
    stroke(30, 250, 60);
    line(0, 0, objPx * cos(rad), -objPx * sin(rad));
    stroke(255, 20, 20);
    line(objPx * cos(rad), -objPx * sin(rad), maxRadiusPx * cos(rad), -maxRadiusPx * sin(rad));
  } else {
    stroke(30, 250, 60);
    line(0, 0, maxRadiusPx * cos(rad), -maxRadiusPx * sin(rad));
  }
  popMatrix();

  // 4. 不透明纯黑重刷底部状态栏并输出实时读数
  noStroke();
  fill(0);
  rect(0, originY, width, statusH);
  fill(98, 245, 31);
  textSize(22);
  String stateText = (dist < MAX_RANGE_CM) ? "In Range" : "Out of Range";
  text("Object: " + stateText, width * 0.06, height - statusH * 0.32);
  text("Angle: " + deg + "\u00B0", width * 0.42, height - statusH * 0.32);
  String distLabel = (dist < MAX_RANGE_CM) ? (dist + " cm") : "---";
  text("Distance: " + distLabel, width * 0.68, height - statusH * 0.32);
}
```

### 为什么一个小圆柱体在雷达画面上会被画成一段宽圆弧

跑通雷达后，拿一个直径仅 $5\ \mathrm{cm}$ 的水杯放在探头前方 $25\ \mathrm{cm}$ 处，你会发现屏幕上并不是一个小点，而是拉出了一段横跨约 $15^\circ\sim 20^\circ$ 的红色圆弧。

这不是代码算错了，而是由 HC-SR04 探头的物理**声束张角（Beam Angle，约 $15^\circ$ 锥角）**决定的：超声波不是激光笔那样粗细只有一毫米的平行光束，而是一束向外发散的手电筒状声锥。当舵机还没转到正对杯子中心（例如还在偏左 $8^\circ$ 时），声锥的右侧边缘就已经擦到了杯壁并反射回波，一直到转过中心偏右 $8^\circ$ 时才脱离声锥。这种横向角分辨率展宽正是声呐和雷达成像中的典型物理现象。

## 雷达系统联调排障清单

1. **Processing 启动报错 `Port busy`**：检查 Arduino IDE 的串口监视器或串口绘图器是否还开着，关掉后再点 Processing 的运行按钮。
2. **雷达指针一动不动停在初始位置**：先关掉 Processing，打开 Arduino 串口监视器（`9600` 波特率），看是否有连续的 `15,999.16,999.` 打印出来——若监视器里有数，说明 Processing 里的 `ports[idx]` 选错了别的蓝牙或虚拟串口；若监视器里没数，回到 Arduino 端查舵机与超声波连线。
3. **舵机卡在某一侧嗡嗡响、Arduino 电源灯闪灭**：舵机转角顶到了机械限位或 USB 口供电不足，立即断电将扫描范围收窄至 `20~160`，并在面包板 `5V` 与 `GND` 间并联电解电容或改用独立 $5\ \mathrm{V}$ 电源供电（切记共地）。
4. **画面上散落随机红刺**：舵机转动过快且未做滤波，把 `stepAndReport` 中的稳定等待调至 `25~30 ms`，并保留 3 点中值滤波。

---

### 思考与实战练习

**思考与小练 1（SG90 舵机控制脉冲宽度与占空比计算）**：若想让标准 $180^\circ$ SG90 伺服舵机稳定指向 $\theta = 135^\circ$ 方向：（1）控制信号线输出的方波周期 $T$ 和高电平脉冲宽度 $t_{\mathrm{pulse}}$ 分别是多少微秒？（2）该控制方波的占空比是多少？如果误用 `analogWrite(6, 191)`（周期约 $1024\ \mu\mathrm{s}$、占空比约 $75\%$）去驱动舵机信号脚会发生什么？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：代入 $50\ \mathrm{Hz}$ 舵机标准协议公式 $t_{\mathrm{pulse}}(\theta) = 500 + \frac{\theta}{180}\times 2000\ (\mu\mathrm{s})$ 计算脉宽，再对比普通 `analogWrite` 的周期差异。

**完整解答**：

1. **周期与高电平脉宽**：
   - 标准舵机控制频率为 $50\ \mathrm{Hz}$，故周期固定为 $T = \frac{1}{50}\ \mathrm{s} = 20\ \mathrm{ms} = 20\,000\ \mu\mathrm{s}$。
   - 当 $\theta = 135^\circ$ 时，比例 $\frac{135}{180} = 0.75$，高电平脉宽为：

     $$
     t_{\mathrm{pulse}}(135^\circ) = 500 + 0.75 \times 2000 = 2000\ \mu\mathrm{s} = 2.0\ \mathrm{ms}
     $$

2. **占空比与误用 `analogWrite` 的后果**：
   - 占空比为 $D = \frac{2.0\ \mathrm{ms}}{20\ \mathrm{ms}} \times 100\% = 10.0\%$。
   - 若误用 6 号脚的 `analogWrite(6, 191)`，发出的是频率约 $976\ \mathrm{Hz}$（周期仅 $1.024\ \mathrm{ms}$）、高电平时长约 $768\ \mu\mathrm{s}$ 的高频脉冲串，违背了舵机控制芯片要求的 $20\ \mathrm{ms}$ 帧间隔，舵机控制电路会因脉冲过密无法正常解码，导致舵机抽动、失控顶死在一端甚至损坏驱动管。

**易错提醒**：调光/调速 PWM 看的是**相对占空比**（$0\%\sim 100\%$），而航模舵机看的是 $20\ \mathrm{ms}$ 周期框架下的**绝对高电平脉宽**（$500\sim 2500\ \mu\mathrm{s}$），驱动舵机应使用 `<Servo.h>` 库。

</details>

**思考与小练 2（极坐标到屏幕绝对像素坐标手算）**：在分辨率为 $1280 \times 720$ 的 Processing 窗口中，雷达圆心平移到了 $(x_0, y_0) = (640, 660)$，设定最大显示量程 $40\ \mathrm{cm}$ 对应像素半径 $P_{\max} = 560\ \mathrm{px}$。当串口发来帧 `"60,20."` 时，求障碍物起始点在屏幕默认左上角坐标系下的绝对像素坐标 $(X_{\mathrm{screen}}, Y_{\mathrm{screen}})$（取 $\cos 60^\circ = 0.5$，$\sin 60^\circ \approx 0.866$，四舍五入到整数像素）。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算比例尺 $k = 560 / 40\ (\mathrm{px/cm})$ 求得像素半径 $r_{\mathrm{px}}$，再算相对平移原点的局部坐标 $(r_{\mathrm{px}}\cos 60^\circ,\; -r_{\mathrm{px}}\sin 60^\circ)$，最后加上原点偏移 $(640, 660)$。

**完整解答**：

1. **像素距离换算**：比例尺 $k = \frac{560}{40} = 14\ \mathrm{px/cm}$。对于 $r = 20\ \mathrm{cm}$，像素半径为：

   $$
   r_{\mathrm{px}} = 14 \times 20 = 280\ \mathrm{px}
   $$

2. **局部坐标计算**（注意局部 $y$ 向上为负）：

   $$
   x_{\mathrm{local}} = 280 \times \cos 60^\circ = 280 \times 0.5 = +140\ \mathrm{px}
   $$

   $$
   y_{\mathrm{local}} = -280 \times \sin 60^\circ \approx -280 \times 0.866 = -242.48\ \mathrm{px}
   $$

3. **还原为窗口绝对屏幕坐标**：

   $$
   X_{\mathrm{screen}} = 640 + 140 = 780\ \mathrm{px}, \qquad Y_{\mathrm{screen}} = 660 - 242.48 \approx 418\ \mathrm{px}
   $$

   检查合理性：$X = 780 > 640$ 位于圆心右上方，$Y = 418 < 660$ 位于圆心上方，符合右上方 $60^\circ$ 方位。

**易错提醒**：Processing 的 `arc(0, 0, w, h, start, stop)` 函数第 3、4 个参数传的是椭圆外接矩形的**宽和高（直径 $2R$）**，而不是半径 $R$！自己画同心量程圈时容易把半径直接传进 `arc` 导致量程圈缩水一半。

</details>

**思考与小练 3（余晖半衰期与扫描周期匹配设计）**：Processing 的 `draw()` 稳定运行在 $60\ \mathrm{fps}$（每秒 60 帧）。如果单程扫描 $150$ 个角度（$15^\circ \to 165^\circ$）在 Arduino 端总共耗时 $4.5\ \mathrm{s}$，我们希望当扫描线刚走完这一个单程（即经过 $4.5\ \mathrm{s}$）时，最开始 $15^\circ$ 处留下的绿色余晖亮度恰好衰减到初始亮度的 **$10\%$** 左右。请问遮罩语句 `fill(0, alpha)` 中的整数 `alpha` 应该设为多少？（提示：$\ln(0.10) \approx -2.3026$，当 $x$ 很小时 $\ln(1 - x) \approx -x$）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算出 $4.5\ \mathrm{s}$ 内 `draw()` 执行的总帧数 $n = 60 \times 4.5$，再列出衰减方程 $(1 - \frac{\alpha}{255})^n = 0.10$，两边取自然对数求解 $\alpha$。

**完整解答**：

1. $4.5\ \mathrm{s}$ 内共渲染帧数：$n = 60 \times 4.5 = 270$ 帧。
2. 列亮度衰减方程并取自然对数：

   $$
   \left(1 - \frac{\alpha}{255}\right)^{270} = 0.10 \implies 270 \ln\!\left(1 - \frac{\alpha}{255}\right) = \ln(0.10) \approx -2.3026
   $$

3. 利用小量近似 $\ln(1 - x) \approx -x$：

   $$
   -270 \cdot \frac{\alpha}{255} \approx -2.3026 \implies \alpha \approx \frac{2.3026 \times 255}{270} \approx 2.17
   $$

4. 取整数 **`alpha = 2`**（代入精确验算：$(253/255)^{270} \approx 0.119$，取 `alpha = 3` 时为 $(252/255)^{270} \approx 0.041$，故设 `alpha = 2` 最接近 $10\%$）。

**易错提醒**：余晖参数 `alpha` 与帧率及下位机扫描速度直接相关——如果下位机每度做了多次滤波导致扫描变慢，`alpha` 设得太大会导致扫描线刚走几度身后的尾巴就全黑了；扫描越慢，`alpha` 应当设得越小。

</details>

**思考与小练 4（扫描滞后引起的往返重影错位分析）**：某同学为了扫得更快，把 Arduino 代码里 `radarServo.write(deg)` 后面的等待时间 `delay(20)` 删掉了，直接紧挨着测距并发串口。结果他在探头正前方 $90^\circ$ 放了一瓶水，却在雷达屏幕上看到一个怪象：**舵机从左往右扫时，红影出现在 $96^\circ$；从右往左回扫时，同一个水瓶的红影却跳到了 $84^\circ$，来回错位了 $12^\circ$！** 请从机电响应延迟的角度解释为什么会出现对称劈叉。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：`radarServo.write(96)` 只是一微秒内改写了定时器脉宽寄存器，物理摇臂此时还滞留在落后几度的位置上。分析顺扫和逆扫时“程序以为的角度”与“探头真实的物理朝向”谁超前、谁滞后。

**完整解答**：

1. `Servo.write(deg)` 是**异步非阻塞指令**：它只更新输出给舵机的目标脉宽，并不知道塑料齿轮摇臂有没有真正转到位（SG90 没有把内部电位器电压引回给 Arduino）。
2. 删掉稳定延时后，测距耗时仅两三毫秒，循环推进速度超过了舵机的物理角速度上限，导致**机械摇臂的真实角度 $\theta_{\mathrm{real}}$ 始终滞后于代码变量 `deg` 约 $6^\circ$**：
   - 正向递增扫描（$15^\circ \to 165^\circ$）时：当摇臂刚刚真正对准 $90^\circ$ 的水瓶时，代码里的循环变量 `deg` 已经往前跑到 **$96^\circ$** 了，于是上报 `"96,dist."`；
   - 反向递减扫描（$165^\circ \to 15^\circ$）时：当摇臂从右侧回转刚刚对准 $90^\circ$ 的水瓶时，代码里的 `deg` 已经往小减到 **$84^\circ$** 了，于是上报 `"84,dist."`。
3. 正反各滞后 $6^\circ$，合起来就在屏幕上造成了 $12^\circ$ 的往返重影劈叉。恢复每步 $20\sim 30\ \mathrm{ms}$ 的机械到位等待（或在软件中引入固定的角度相位补偿偏移），即可让正反扫描图像重合。

**易错提醒**：在所有“执行器动作 + 传感器采样”联动的机电系统里，**软件改完控制量不等于物理机构已经到位**，必须核算机械时间常数留足稳定窗口（Settling Time）。

</details>
