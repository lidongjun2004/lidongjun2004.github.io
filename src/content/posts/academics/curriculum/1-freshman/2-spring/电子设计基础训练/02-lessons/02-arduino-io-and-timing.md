---
title: "第 2 讲 · Arduino 数字 GPIO、PWM 与非阻塞状态机"
description: "从浮空引脚乱跳、按键机械抖动与 delay 阻塞三大痛点切入，讲透 ATmega328P 上下拉电路、PWM 占空比等效电压及 millis 非阻塞状态机写法"
date: 2026-08-27
updated: 2026-12-03
---

从 `74LS` 门电路切换到 Arduino UNO 开发板（核心微控制器为 8 位 AVR 单片机 `ATmega328P`，主频 $16\ \mathrm{MHz}$）后，很多同学写下第一个按键控制闪烁灯程序时，马上会撞上三个怪象：

1. **隔空感应怪象**：把数字 9 号引脚设为 `INPUT` 接开关，还没去按开关，手只是靠近杜邦线几厘米，板载 LED 就开始疯狂乱闪；
2. **按键连击怪象**：想写“每按一下按钮切换一次模式”，明明手指干脆利落地只按了一次，状态却一口气跳变了四五回；
3. **按键失灵怪象**：用 `delay(1000)` 写好了亮 1 秒、灭 1 秒的闪烁灯，再往 `loop()` 里加一句读按键代码，结果按住开关半天都没反应，非要死死按住两秒钟才能碰巧切过去。

这三个现象不是板子坏了，而是触碰到了嵌入式开发最核心的三个底层机制：**高阻态输入引脚的上下拉偏置、机械触点的毫秒级弹跳，以及单线程主循环里的阻塞与非阻塞调度**。

## `setup()` 与 `loop()` 的底层执行模型

打开 Arduino IDE 新建工程，屏幕上只有两个空函数：`setup()` 和 `loop()`。许多初学者以为这是某种特殊语法，其实 Arduino 核心库在背后替我们写好了标准的 C++ `main()` 入口，其简化骨架就是下面这几行：

```cpp
int main(void) {
  init();    // 初始化硬件定时器 Timer0（支撑 millis 和 PWM）等底层外设
  setup();   // 上电或按下 Reset 复位键后，仅执行一次
  for (;;) {
    loop();  // 永不退出的死循环，一轮接一轮反复调用
  }
}
```

看清这个 `for (;;)` 循环，就能理解嵌入式裸机程序的黄金准则：**`setup()` 负责一次性配置引脚方向、串口波特率与传感器对象；而 `loop()` 不能写成一个从头睡到尾的慢速剧本，必须写成一个每轮只需几十微秒就能跑完的“高速巡检员”**。每跑一轮 `loop()`，CPU 顺次看一眼时间到了没有、按键变了没有、串口来数了没有，处理完立刻进入下一轮，这样单核单片机才能在宏观上同时兼顾多个任务。

## 数字 GPIO 的三种模式与上下拉电气回路

Arduino UNO 板边排母标有 `0`～`13` 共 14 个数字通用输入输出引脚（GPIO），模拟口 `A0`～`A5` 同样可以当作数字引脚 `14`～`19` 使用。在读写引脚前，必须先用 `pinMode(pin, mode)` 配置芯片内部端口方向寄存器。

### `OUTPUT` 推挽输出与驱动能力边界

设为 `pinMode(13, OUTPUT)` 后，芯片内部的互补场效应管（MOSFET）构成低内阻推挽驱动器：

- 调用 `digitalWrite(13, HIGH)`：上管导通接向 `5V` 电源轨，引脚对外输出约 $5.0\ \mathrm{V}$ 高电平（拉电流 Source）；
- 调用 `digitalWrite(13, LOW)`：下管导通接向 `GND`，引脚对外输出 $0\ \mathrm{V}$ 低电平（灌电流 Sink）。

需要严守的一条硬件安全红线是：`ATmega328P` 单个 GPIO 引脚的持续安全工作电流为 **$20\ \mathrm{mA}$**（绝对极限 $40\ \mathrm{mA}$），整块芯片所有引脚总电流上限为 $200\ \mathrm{mA}$。驱动单颗指示 LED（串 $220\ \Omega\sim 1\ \mathrm{k}\Omega$ 电阻，电流 $3\sim 14\ \mathrm{mA}$）毫无压力；但绝不能把电机、继电器线圈或大功率灯珠直接挂在 GPIO 引脚上，否则会烧穿端口内部的驱动管。

### 为什么 `INPUT` 悬空会乱跳：外接下拉/上拉与内部 `INPUT_PULLUP`

当调用 `pinMode(9, INPUT)` 时，芯片切断了输出驱动管，9 号引脚呈现**高阻态（High-Z）**，等效输入阻抗高达 $100\ \mathrm{M}\Omega$ 以上，引脚对地只有几皮法（$\mathrm{pF}$）的寄生电容。

此时如果开关断开，引脚悬在空中不接任何确定电位，那根十几厘米长的杜邦线就成了一根微型天线：周围空气中 $50\ \mathrm{Hz}$ 市电工频电磁场、人体静电只要在寄生电容上感应出几纳库仑的电荷，引脚电压就会在 $0\ \mathrm{V}$ 到 $5\ \mathrm{V}$ 之间剧烈漂移，`digitalRead(9)` 自然一会儿返回 `HIGH`，一会儿返回 `LOW`。

要消灭浮空状态，必须在开关断开时用一颗电阻把引脚“拴”在确定的默认电平上。课堂实验与工程实践共有三种标准接法：

```text
  (a) 外接下拉电阻 (INPUT)       (b) 省电阻错误接法 (严禁!)     (c) 内部上拉 (INPUT_PULLUP)
         +5V                           +5V                        +5V (芯片内部)
          │                             │                          │
          / K1 (按键)                   / K1 (按键)               [R_pu] 20k~50kΩ
          │                             │                          │
   Pin 9 ─┴───[10kΩ]─── GND      Pin 9 ─┴─────────── GND    Pin 9 ─┴─── / K1 ─── GND
   未按=LOW, 按下=HIGH           按下瞬间 +5V 直连 GND 短路!    未按=HIGH, 按下=LOW
```

对照上面三张拓扑图，就能完整回答课堂实验课件末尾那道必考思考题——**“按键控制 LED 实验中如果去掉电阻，会有哪些现象？”**

这取决于你是怎么“去掉电阻”的：

1. 如果把图 (a) 中的电阻直接**拔掉断开**（开路）：开关松开时 Pin 9 处于高阻浮空态，受环境电磁干扰影响，LED 会不受控制地随机闪烁，手松开后也可能迟迟不灭（寄生电容电荷无处泄放）。
2. 如果把图 (a) 中原来插电阻的两个孔**用导线直接短接**（变成图 b）：平时没按开关时 Pin 9 接地读出 `LOW` 看似正常；但**一旦按下开关 K1，`+5V` 电源正极与 `GND` 被金属开关直接短接**！瞬间大电流会触发电脑 USB 口过流保护，Arduino 电源灯熄灭、板子直接断电重启，长时间短接甚至会烧毁板载自恢复保险丝。

为了在面包板上少插电阻，工程上最推荐图 (c) 的 **`INPUT_PULLUP`（内部上拉模式）**：只需写一句 `pinMode(9, INPUT_PULLUP)`，芯片内部就会自动接通一颗 $20\ \mathrm{k}\Omega\sim 50\ \mathrm{k}\Omega$ 的上拉电阻到 `5V`，外部只需把按键接在 Pin 9 与 `GND` 之间即可。唯一要注意的是**逻辑电平反相**：平时未按时上拉为 `HIGH`，手指按下接地时读到 `LOW`（低电平有效，Active-Low），按下时流过上拉电阻的电流仅 $5\ \mathrm{V} / 20\ \mathrm{k}\Omega = 0.25\ \mathrm{mA}$，既安全又干净。

## PWM 脉冲宽度调制与等效电压计算

数字引脚只能输出 $0\ \mathrm{V}$ 和 $5\ \mathrm{V}$ 两种离散电压，而 Arduino UNO 内部并没有数模转换器（DAC）。那我们想做呼吸灯（让 LED 亮度平滑渐变）或调三色 RGB 灯的混色比例时，怎么用只有 `0` 和 `1` 的开关量去模拟连续变化的电压？

办法是**在时间轴上做高速开关平均**，即**脉冲宽度调制（PWM，Pulse Width Modulation）**。只要方波切换频率足够高（比如每秒开关 500 次以上，周期 $T \le 2\ \mathrm{ms}$），远远快过人眼约 $0.1\sim 0.4\ \mathrm{s}$ 的视觉暂留时间或直流电机的机械惯性，负载感受不到每一次闪烁，只会响应一个周期内的**平均功率/等效直流电压**。

定义高电平持续时间 $t_{\mathrm{on}}$ 占整个方波周期 $T$ 的比例为**占空比（Duty Cycle）** $D$：

$$
D = \frac{t_{\mathrm{on}}}{T} \times 100\%, \qquad V_{\mathrm{eff}} = V_{CC} \cdot \frac{t_{\mathrm{on}}}{T} = D \cdot V_{CC}
$$

在 Arduino UNO 上，只有板面数字旁标有波浪号 `~` 的 **6 个专用引脚（`3, 5, 6, 9, 10, 11`）** 连接了硬件定时器比较输出单元，支持调用 `analogWrite(pin, value)` 输出硬件 PWM（其中引脚 `5, 6` 由 Timer0 驱动，默认频率约 $976.56\ \mathrm{Hz}$、周期约 $1.024\ \mathrm{ms}$；引脚 `3, 9, 10, 11` 默认频率约 $490.20\ \mathrm{Hz}$、周期约 $2.04\ \mathrm{ms}$）。注意 `analogWrite` 名字里虽然带着 `analog`，但它输出的是彻头彻尾的 $0\ \mathrm{V} / 5\ \mathrm{V}$ 数字矩形波，且无需事先调 `pinMode`（库内部已自动设为输出，但显式写上 `pinMode(pin, OUTPUT)` 可读性更好）。

参数 `value` 是一个 **8 位无符号整数**，取值范围为 $0\sim 255$（共 256 级）：

$$
D = \frac{\mathrm{value}}{255}, \qquad V_{\mathrm{eff}} = 5.0\ \mathrm{V} \times \frac{\mathrm{value}}{255}
$$

算几个具体数值就能建立直观手感：

- `analogWrite(9, 0)`：$D = 0\%$，恒定输出 $0\ \mathrm{V}$，LED 完全熄灭；
- `analogWrite(9, 64)`：$D = 64 / 255 \approx 25.1\%$，等效电压 $V_{\mathrm{eff}} \approx 1.25\ \mathrm{V}$，LED 微亮；
- `analogWrite(9, 127)`：$D \approx 49.8\%$，等效电压 $V_{\mathrm{eff}} \approx 2.49\ \mathrm{V}$；
- `analogWrite(9, 255)`：$D = 100\%$，恒定输出 $5.0\ \mathrm{V}$，LED 满亮度常亮。

切记两个常见越界陷阱：第一，如果把 `analogWrite(4, 100)` 写在了不带 `~` 的普通引脚（如 4 号脚）上，Arduino 库会退化成粗暴的阈值开关——小于 `128` 直接输出 `LOW`，大于等于 `128` 直接输出 `HIGH`，没有调光效果；第二，`value` 若传入超出 `[0, 255]` 的整数（例如直接把 `analogRead` 读到的 `300` 塞进去），底层只截取低 8 位（`300 & 0xFF = 44`），亮度会从最亮突然跌回暗区。

## 告别 `delay()` 阻塞：`millis()` 时间戳与回绕安全

回到开篇的经典 Blink 代码：

```cpp
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(1000);
  digitalWrite(13, LOW);
  delay(1000);
}
```

这段代码的波形周期 $T = 1000 + 1000 = 2000\ \mathrm{ms} = 2\ \mathrm{s}$，闪烁频率 $f = 1/T = 0.5\ \mathrm{Hz}$，占空比 $50\%$。但它最大的软肋在于：`delay(1000)` 的本质是让 CPU 站在原地死盯着毫秒计数器空转 $16\,000\,000$ 个时钟周期。在这整整 2 秒里，CPU 既不能读按键，也不能收串口字节，更不能刷新数码管。

怎么改成非阻塞？想象你在厨房炖汤需要等 10 分钟：阻塞做法是搬把椅子死盯着锅什么都不干；**非阻塞做法是看一眼墙上的挂钟记下起始时刻（比如 `14:05`），然后照常去切菜、回消息，每路过厨房抬眼瞄一下挂钟，一旦发现 `当前时间 - 14:05 >= 10 分钟` 就去关火**。

Arduino 里的“挂钟”就是两个内置硬件计时函数（由 Timer0 硬件中断在后台自动累加，调用本身几乎不花时间）：

| 时间函数 | 单位 | 返回值类型 | 最小分辨率 | 32 位计数上限与溢出归零周期 |
| --- | :---: | :---: | :---: | --- |
| `millis()` | 毫秒（$\mathrm{ms}$） | `unsigned long`（`uint32_t`） | $1\ \mathrm{ms}$ | $2^{32}\ \mathrm{ms} = 4\,294\,967\,296\ \mathrm{ms} \approx 49.71$ 天 |
| `micros()` | 微秒（$\mu\mathrm{s}$） | `unsigned long`（`uint32_t`） | $4\ \mu\mathrm{s}$（16 MHz 板） | $2^{32}\ \mu\mathrm{s} \approx 4294.97\ \mathrm{s} \approx 71.58$ 分钟 |

写非阻塞定时判断时，有两条必须刻进肌肉记忆的编码规范：

1. **时间戳变量必须声明为 `unsigned long`（绝不能用 `int` 或 `float`）**：在 UNO 上 `int` 最大只有 `32767`，开机 $32.767\ \mathrm{s}$ 就溢出了；而有些早期实验代码图省事写 `float i = millis();`，由于 32 位单精度 `float` 只有 24 位有效尾数（精确整数上限 $16\,777\,216$），开机运行不到 5 小时，`millis()` 的低位毫秒增量就会因浮点精度丢失而加不进去！
2. **永远用无符号减法 `now - lastTime >= interval`，绝不写加法 `now >= lastTime + interval`**：假设 `micros()` 或 `millis()` 即将到达上限 $2^{32}-1 = 4\,294\,967\,295$，上次触发时刻 `lastTime = 4294967000UL`，定时间隔 `interval = 500UL`。
   - 若写成加法 `lastTime + interval`，结果会无符号溢出回绕成 `204UL`，导致此刻巨大的 `now`（`4294967001UL`）当场满足 `now >= 204UL`，提前触发错乱！
   - 若写成减法 `now - lastTime`：当 `now` 跨过零点回绕到 `204UL` 时，模 $2^{32}$ 无符号减法 `204UL - 4294967000UL` 在二进制补码下精确等于 `(204 + 4294967296) - 4294967000 = 500UL`，**即使计数器溢出归零，时间差依然分毫不差**！

## 按键消抖与多任务非阻塞状态机实战

解决了非阻塞计时，我们再拆解第二个痛点：为什么按一次机械微动开关会触发好几次？

机械按键内部靠金属弹簧片接触导通。在手指按下或抬起的最初 **$5\sim 20\ \mathrm{ms}$** 内，金属弹片会发生微观弹性碰撞，引脚电压并不是干净的一刀切阶跃，而是一串密集的高低电平锯齿毛刺：

```text
  电压 (INPUT_PULLUP 模式，未按为 HIGH，按下接地为 LOW)
  5V ──────┐  ┌┐ ┌┐                 ┌┐ ┌───────
           │  ││ ││                 ││ │
  0V       └──┘└─┘└─────────────────┘└─┘
           |<---->|   稳定按下段    |<-->|
          按下抖动 5~20ms          松开抖动 5~20ms
```

因为非阻塞 `loop()` 每秒能跑几万圈，这短短 $10\ \mathrm{ms}$ 里的三四次弹跳会被 `digitalRead()` 原原本本全部抓到。

最干净的软件消抖状态机思路是：**记录最近一次原始电平发生跳变的时刻 `lastBounceTime`；只有当原始读数连续保持不变满 $25\ \mathrm{ms}$ 后，才认可这是一次真实的稳定状态切换，并仅在“稳定高 $\to$ 稳定低”的下降沿瞬间执行一次模式翻转**。

下面这段完整代码把 **内部上拉按键、`millis()` 25 ms 非阻塞消抖、下降沿单次触发，以及一键切换 LED 慢闪（$500\ \mathrm{ms}$）/快闪（$100\ \mathrm{ms}$）** 合在了一起，每轮 `loop()` 耗时不到 $20\ \mu\mathrm{s}$，随时按键立即响应：

```cpp
const int PIN_BTN = 9;   // 按键接在 Pin 9 与 GND 之间
const int PIN_LED = 13;  // 板载 LED

// --- 按键消抖状态机变量 ---
const unsigned long DEBOUNCE_MS = 25;
int rawLastReading = HIGH;          // 上一轮采样到的瞬时电平
int stableBtnState = HIGH;          // 消抖确认后的稳定电平
unsigned long lastBounceTime = 0;   // 最近一次电平抖动时刻

// --- LED 非阻塞闪烁状态机变量 ---
bool fastMode = false;              // false: 500ms 慢闪, true: 100ms 快闪
bool ledState = LOW;
unsigned long lastBlinkTime = 0;

void setup() {
  pinMode(PIN_BTN, INPUT_PULLUP);   // 启用内部上拉，未按 HIGH，按下 LOW
  pinMode(PIN_LED, OUTPUT);
}

void loop() {
  const unsigned long now = millis();

  // 任务 1：按键非阻塞消抖与下降沿检测
  int reading = digitalRead(PIN_BTN);
  if (reading != rawLastReading) {
    lastBounceTime = now;           // 只要发生跳变，重置消抖计时起点
  }
  rawLastReading = reading;

  if (now - lastBounceTime >= DEBOUNCE_MS) {
    if (reading != stableBtnState) {
      stableBtnState = reading;
      if (stableBtnState == LOW) {  // 仅在“刚稳定按下”的瞬间切换一次模式
        fastMode = !fastMode;
      }
    }
  }

  // 任务 2：按当前模式对应的半周期非阻塞翻转 LED
  const unsigned long interval = fastMode ? 100UL : 500UL;
  if (now - lastBlinkTime >= interval) {
    lastBlinkTime = now;
    ledState = !ledState;
    digitalWrite(PIN_LED, ledState ? HIGH : LOW);
  }
}
```

### 硬件定时器中断（Timer ISR）与主循环的分工

在第 5 讲的超声波综合实验中，即使我们想改用非阻塞写法，`pulseIn()` 等待回波本身仍可能耗时几毫秒到几十毫秒。如果要求报警 LED 无论主循环在干什么都严格按固定节拍闪烁，还可以借用芯片内部的硬件定时器 1（`TimerOne` 库，注意 `Timer1.initialize(us)` 参数单位是**微秒**，传入 `50000` 代表 $50\ \mathrm{ms}$ 触发一次中断，`500000` 才是 $500\ \mathrm{ms}$）：

```cpp
#include <TimerOne.h>

volatile bool alarmActive = false;  // 主循环与中断共享的变量必须加 volatile!
volatile bool ledLevel = LOW;

void timerIsr() {
  if (alarmActive) {
    ledLevel = !ledLevel;
    digitalWrite(10, ledLevel ? HIGH : LOW);
  }
}
```

编写中断服务函数（ISR）必须遵守三条铁律：

1. **快进快出**：ISR 里只做翻转引脚、自增计数或置布尔标志位，绝不做复杂浮点运算或耗时的传感器读取；
2. **严禁调用 `delay()` 和 `Serial.print()`**：进入 ISR 时全局中断默认关闭，依赖 Timer0 中断更新的 `millis()`/`delay()` 会死锁卡死，而串口发送缓冲区一旦填满也会永久挂起；
3. **加 `volatile` 修饰符**：主循环与 ISR 共享的变量（如 `alarmActive`）必须声明为 `volatile`，阻止编译器优化时把变量缓存在寄存器里而不去内存重新读取。

## 实验验收故障排查清单

1. **上传代码报 `stk500_recv(): programmer is not responding`**：先查菜单栏“工具 $\to$ 开发板”是否选对 `Arduino Uno`、“端口”是否勾选了带板子标识的串口；再检查数字引脚 `0 (RX)` 和 `1 (TX)` 上是否插了外部按键或传感器线，拔掉后再点上传。
2. **按键没按却自动乱触发**：检查 `pinMode` 是否写成了普通 `INPUT` 却漏接外部下拉/上拉电阻；若用四脚轻触微动开关，注意同侧直通规律（最稳妥的是接**对角线两只脚**，永远不会误接成常闭直通两脚）。
3. **调 `analogWrite` 灯只有全灭和全亮两档**：核对引脚号是否属于 `{3, 5, 6, 9, 10, 11}` 这 6 个带 `~` 标记的 PWM 专用口，以及传入参数是否限制在 `0`～`255` 之间。
4. **呼吸灯或闪烁灯加了按键后反应迟钝**：全局搜索代码里的 `delay(`，将长延时 `for` 循环拆解成基于静态计数器和 `millis()` 差值的状态机步进。

---

### 思考与实战练习

**思考与小练 1（四脚轻触开关与上下拉电平判定）**：某同学将数字 8 号引脚配置为 `pinMode(8, INPUT_PULLUP)`，按键一端接 8 号脚、另一端接 `GND`，板载 LED 接 13 号脚（输出 `HIGH` 点亮）。他希望“按下按键时灯亮，松开按键时灯灭”，但烧录 `digitalWrite(13, digitalRead(8));` 后发现现象刚好相反（不按时亮、按下才灭）。为什么会这样？不改硬件连线，只需把这行代码怎么改？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：画出 `INPUT_PULLUP` 内部上拉电阻接向 `5V`、外部按键接向 `GND` 的通路，分析开路与闭合两种状态下的节点电势。

**完整解答**：

1. 开启 `INPUT_PULLUP` 后，芯片内部通过上拉电阻将 8 号脚拉向 `5V`。当按键松开（断路）时，无电流流过电阻，8 号脚电势为 $5\ \mathrm{V}$，`digitalRead(8)` 返回 `HIGH`；当按键按下（闭合接地）时，8 号脚被直接拉到 `GND`（$0\ \mathrm{V}$），`digitalRead(8)` 返回 `LOW`。
2. 直接把返回值传给 `digitalWrite(13, ...)` 自然导致未按时输出 `HIGH`（亮）、按下时输出 `LOW`（灭）。
3. 不改硬件，只需对读取逻辑取反即可：

```cpp
digitalWrite(13, (digitalRead(8) == LOW) ? HIGH : LOW);
// 或者简写为：digitalWrite(13, !digitalRead(8));
```

**易错提醒**：使用 `INPUT_PULLUP` 时养成“低电平有效（`digitalRead(pin) == LOW` 代表按下）”的条件反射，同时在消抖状态机里也要把初始未按状态 `stableBtnState` 初始化为 `HIGH` 而非 `LOW`。

</details>

**思考与小练 2（PWM 占空比、等效电压与平均电流定量计算）**：在 Arduino UNO 的 6 号引脚（`5V` 逻辑电平）上串联一颗 $220\ \Omega$ 限流电阻和一颗红色 LED（导通压降 $V_d = 1.9\ \mathrm{V}$）到 `GND`。若程序执行 `analogWrite(6, 102);`，求：（1）PWM 波形的占空比 $D$ 与引脚等效平均电压 $V_{\mathrm{eff}}$；（2）一个周期内流过 LED 的**平均电流** $\bar{I}_d$ 是多少？（提示：不要直接拿 $V_{\mathrm{eff}} - V_d$ 去算！）

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：PWM 并非真正输出恒定的直流低电压，而是在高电平阶段完整施加 $5.0\ \mathrm{V}$ 导通电流 $I_{\mathrm{on}}$，低电平阶段施加 $0\ \mathrm{V}$（电流为 $0$）。平均电流应按高电平导通瞬时电流乘以占空比计算。

**完整解答**：

1. **占空比与引脚等效电压**：

   $$
   D = \frac{102}{255} = 0.40 = 40\%, \qquad V_{\mathrm{eff}} = 5.0\ \mathrm{V} \times 0.40 = 2.00\ \mathrm{V}
   $$

2. **平均电流计算**：
   - 在 $40\%$ 的高电平时间段内，引脚电压为 $5.0\ \mathrm{V} > 1.9\ \mathrm{V}$，LED 正常导通，瞬时电流为：

     $$
     I_{\mathrm{on}} = \frac{5.0 - 1.9}{220}\ \mathrm{A} = \frac{3.1}{220}\ \mathrm{A} \approx 14.09\ \mathrm{mA}
     $$

   - 在其余 $60\%$ 的低电平时间段内，引脚电压为 $0\ \mathrm{V}$，瞬时电流 $I_{\mathrm{off}} = 0\ \mathrm{mA}$。
   - 因此一个周期内的平均电流为：

     $$
     \bar{I}_d = D \cdot I_{\mathrm{on}} + (1 - D) \cdot 0 = 0.40 \times 14.09\ \mathrm{mA} \approx 5.64\ \mathrm{mA}
     $$

**易错提醒**：如果误把 PWM 当成纯直流电源，拿 $(V_{\mathrm{eff}} - V_d)/R = (2.00 - 1.90)/220 \approx 0.45\ \mathrm{mA}$ 去算，结果会相差十倍以上；更极端地说，当 `value = 51`（$D=20\%, V_{\mathrm{eff}} = 1.0\ \mathrm{V} < 1.9\ \mathrm{V}$）时，按直流公式会误判 LED 不导通，但实际上高电平瞬间仍是 $5.0\ \mathrm{V}$，LED 依然会以 $20\% \times 14.09 \approx 2.82\ \mathrm{mA}$ 的平均电流正常发出微光。

</details>

**思考与小练 3（找 Bug：时间戳类型与溢出隐患）**：阅读下面这段改自平时实验提交记录的代码片段，找出其中隐藏的 **3 处** 定时与类型缺陷，并写出修复后的代码：

```cpp
int lastTime = 0;
void loop() {
  float now = millis();
  if (now >= lastTime + 2000) {
    lastTime = now;
    // 每 2 秒执行一次采样...
  }
}
```

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：逐一核查 `lastTime` 的位宽与符号、`now` 的浮点有效位数，以及条件表达式在计数器增长后的加法溢出行为。

**完整解答**：

共有 3 处缺陷：

1. **`int lastTime` 16 位有符号整数迅速溢出**：在 Arduino UNO（AVR 架构）上，`int` 仅占 2 字节，最大正数为 `32767`。程序运行仅 $32.767\ \mathrm{s}$（第 17 次触发）后，`lastTime` 被赋值为 `34000`，直接溢出变成负数 `-31536`，从此定时彻底失常。
2. **`float now = millis()` 损失大整数精度**：单精度浮点数尾数仅 24 bit，超过 $16\,777\,216\ \mathrm{ms}$（约 $4.66$ 小时）后无法精确表达 `1` 毫秒的步进增量，而且把整数时间戳转浮点白白消耗 8 位单片机的软件浮点运算周期。
3. **`now >= lastTime + 2000` 加法比较存在回绕漏洞**：当 `lastTime` 接近 `unsigned long` 最大值时，`lastTime + 2000UL` 会率先回绕成一个极小的正数，导致不等式瞬间恒成立。

**修复后的标准写法**：

```cpp
unsigned long lastTime = 0;

void loop() {
  const unsigned long now = millis();
  if (now - lastTime >= 2000UL) {
    lastTime = now;
    // 每 2 秒执行一次采样...
  }
}
```

**易错提醒**：凡是接 `millis()` 或 `micros()` 返回值的变量，类型一律写 `unsigned long`（或 `<stdint.h>` 中的 `uint32_t`），字面量常量顺手加上 `UL` 后缀（如 `2000UL`）防止算术表达式按 16 位 `int` 截断求值。

</details>

**思考与小练 4（非阻塞呼吸灯设计）**：模拟 IO 课件里的呼吸灯示例使用了 `for (int i = 0; i <= 510; i++) { ... delay(10); }`，跑完一个呼吸周期要阻塞 $5.1\ \mathrm{s}$。请不用 `for` 循环、不用 `delay()`，改用 `millis()` 每隔 $10\ \mathrm{ms}$ 更新一次占空比，在 9 号引脚上实现亮度 `0 -> 255 -> 0` 往复平滑渐变的非阻塞呼吸灯函数。

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：把原来 `for` 循环里的局部变量 `brightness` 和步进方向 `fadeStep`（`+1` 或 `-1`）提升为状态变量，每次 `now - lastStepTime >= 10UL` 成立时只往前迈一步并立即返回。

**完整解答**：

```cpp
const int PIN_BREATH = 9;  // 必须选用带 ~ 的 PWM 引脚

int brightness = 0;
int fadeStep = 1;          // +1 表示渐亮，-1 表示渐暗
unsigned long lastStepTime = 0;

void setup() {
  pinMode(PIN_BREATH, OUTPUT);
}

void loop() {
  const unsigned long now = millis();

  if (now - lastStepTime >= 10UL) {
    lastStepTime = now;
    analogWrite(PIN_BREATH, brightness);

    brightness += fadeStep;
    if (brightness >= 255) {
      brightness = 255;
      fadeStep = -1;       // 触顶反转为渐暗
    } else if (brightness <= 0) {
      brightness = 0;
      fadeStep = 1;        // 触底反转为渐亮
    }
  }

  // 这里可以随时并列放置按键检测、串口解析等其他非阻塞任务
}
```

**易错提醒**：把阻塞 `for + delay` 改写成非阻塞状态机只有一条口诀——**去掉内部 `for` 循环，用全局变量记住“当前走到第几步”，用外层 `loop()` 充当循环体，用 `millis()` 差值充当步进节拍器**。

</details>
