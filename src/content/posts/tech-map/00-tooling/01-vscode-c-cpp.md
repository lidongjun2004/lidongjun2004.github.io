---
title: VS Code 配置 C/C++ 环境
description: 在 macOS 上用 VS Code + clang + lldb 编译、运行和断点调试 C/C++
date: 2026-11-29
draft: true
---

这篇是我在 Apple Silicon 的 Mac 上配好 C/C++ 环境的过程。用到三样东西：

- **编译器 clang**：把 `.c` / `.cpp` 编译成可执行文件，来自 Xcode Command Line Tools；
- **调试器 lldb**：同样来自 Command Line Tools，macOS 上没有 gdb；
- **VS Code 和 C/C++ 扩展**：`tasks.json` 告诉 VS Code 怎么调用编译器，`launch.json` 告诉它怎么调用调试器。

下面的命令和配置我都在 macOS 26.6、VS Code 1.147、C/C++ 扩展 1.35.6、Apple clang 21.0.0 上跑过。

## 一、装编译器和调试器

```bash
xcode-select --install
```

装完检查：

```bash
xcode-select -p     # /Library/Developer/CommandLineTools
clang --version     # Apple clang version 21.0.0 ...
clang++ --version
lldb --version
```

两点要知道：

- macOS 上的 `gcc`、`g++` 命令其实也是 clang，`gcc --version` 显示的是 Apple clang。
- `#include <bits/stdc++.h>` 只有 GCC 有，clang 会报 `'bits/stdc++.h' file not found`。在 Mac 上写竞赛代码，要把用到的头文件一个个列出来。

## 二、先在终端里编译运行

VS Code 的配置说到底也是在调用这几条命令，所以先在终端里跑通。新建一个目录，放两个文件：

```cpp
// hello.cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    int sum = a + b;
    cout << "sum = " << sum << endl;
    return 0;
}
```

```c
// hello_c.c
#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d%d", &a, &b);
    int sum = a + b;
    printf("sum = %d\n", sum);
    return 0;
}
```

编译并运行：

```bash
clang++ -std=c++17 -g -Wall hello.cpp -o hello
echo 3 4 | ./hello      # sum = 7

clang -std=c11 -g -Wall hello_c.c -o hello_c
echo 5 6 | ./hello_c    # sum = 11
```

- `-std=c++17` / `-std=c11`：指定语言标准；
- `-g`：生成调试信息，没有它断点停不下来；
- `-Wall`：打开常见警告；
- `-o hello`：输出文件名。

## 三、装 C/C++ 扩展

在扩展商店搜 C/C++，装 Microsoft 发布的那个（`ms-vscode.cpptools`）。也可以用命令行：

```bash
code --install-extension ms-vscode.cpptools
code --list-extensions --show-versions | grep cpptools   # ms-vscode.cpptools@1.35.6
```

终端里没有 `code` 命令的话，在 VS Code 里按 `Cmd + Shift + P`，运行 `Shell Command: Install 'code' command in PATH`。

扩展会自动找到 `/usr/bin/clang`。如果代码里头文件下面还有红色波浪线，按 `Cmd + Shift + P` 运行 `C/C++: Edit Configurations (UI)`，把编译器路径设成 `/usr/bin/clang++`，C++ 标准设成 `c++17`。

## 四、tasks.json：编译和运行

在项目根目录建 `.vscode/tasks.json`：

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "C++: 编译当前文件",
      "type": "cppbuild",
      "command": "/usr/bin/clang++",
      "args": ["-std=c++17", "-g", "-Wall", "${file}", "-o", "${fileDirname}/${fileBasenameNoExtension}"],
      "options": { "cwd": "${fileDirname}" },
      "problemMatcher": ["$gcc"],
      "group": "build"
    },
    {
      "label": "C: 编译当前文件",
      "type": "cppbuild",
      "command": "/usr/bin/clang",
      "args": ["-std=c11", "-g", "-Wall", "${file}", "-o", "${fileDirname}/${fileBasenameNoExtension}"],
      "options": { "cwd": "${fileDirname}" },
      "problemMatcher": ["$gcc"],
      "group": "build"
    },
    {
      "label": "运行当前文件",
      "type": "shell",
      "command": "${fileDirname}/${fileBasenameNoExtension}",
      "options": { "cwd": "${fileDirname}" },
      "presentation": { "focus": true },
      "problemMatcher": []
    }
  ]
}
```

- `args` 就是第二节的编译命令，只是把文件名换成了变量：`${file}` 是当前打开的文件，`${fileDirname}` 是它所在的目录，`${fileBasenameNoExtension}` 是去掉扩展名的文件名。所以 `hello.cpp` 会编译成同目录下的 `hello`。
- 同一个目录里不要同时有 `hello.c` 和 `hello.cpp`，两个会编译成同一个 `hello`，后编译的会覆盖前一个。
- `problemMatcher: $gcc` 把编译错误解析到「问题」面板，点一下就能跳到出错的行。clang 的报错格式和 gcc 一样，可以直接用。
- `group: build` 把两个编译任务登记为构建任务。按 `Cmd + Shift + B` 会让你选一个。

用法：打开 `hello.cpp`，按 `Cmd + Shift + B` 选「C++: 编译当前文件」。然后 `Cmd + Shift + P` → `Tasks: Run Task` → 「运行当前文件」。程序在终端面板里运行，可以直接用键盘输入 `3 4`。

## 五、launch.json：断点调试

在 `.vscode/launch.json` 里写两套调试配置，C++ 和 C 各一套：

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "调试 C++ 当前文件",
      "type": "cppdbg",
      "request": "launch",
      "program": "${fileDirname}/${fileBasenameNoExtension}",
      "args": [],
      "cwd": "${fileDirname}",
      "stopAtEntry": false,
      "externalConsole": false,
      "MIMode": "lldb",
      "targetArchitecture": "arm64",
      "setupCommands": [
        { "text": "settings set target.input-path \"${fileDirname}/in.txt\"", "ignoreFailures": false }
      ],
      "preLaunchTask": "C++: 编译当前文件"
    },
    {
      "name": "调试 C 当前文件",
      "type": "cppdbg",
      "request": "launch",
      "program": "${fileDirname}/${fileBasenameNoExtension}",
      "args": [],
      "cwd": "${fileDirname}",
      "stopAtEntry": false,
      "externalConsole": false,
      "MIMode": "lldb",
      "targetArchitecture": "arm64",
      "setupCommands": [
        { "text": "settings set target.input-path \"${fileDirname}/in.txt\"", "ignoreFailures": false }
      ],
      "preLaunchTask": "C: 编译当前文件"
    }
  ]
}
```

逐项说明：

- `type: cppdbg` + `MIMode: lldb`：用 C/C++ 扩展自带的调试适配器，后端接 lldb。
- `program`：要调试的可执行文件，必须和 `tasks.json` 的 `-o` 输出路径一致。
- `preLaunchTask`：调试前先跑这个任务，名字必须和 `tasks.json` 里的 `label` 一字不差。这样改完代码直接按 F5，会先重新编译再调试。
- `targetArchitecture: arm64`：不写的话，调试控制台会出现警告 `Debuggee TargetArchitecture not detected, assuming x86_64`。Intel 芯片的 Mac 写 `x86_64`。
- `setupCommands`：让 lldb 启动程序前执行 `settings set target.input-path`，把同目录下的 `in.txt` 接到程序的标准输入上。下一小节说为什么要这样。

### 调试时怎么给程序输入

`externalConsole: false` 时，程序的标准输入没有接到任何终端。在调试控制台里打字，`cin`、`scanf` 收不到。所以要把输入先写进 `in.txt`，让 lldb 喂给程序。

我试过两种写法：

| 写法 | 结果 |
|---|---|
| `"args": ["<", "in.txt"]` | 程序能启动，但断点一直不停，最后超时 |
| `setupCommands` 里 `settings set target.input-path` | 正常停在断点，变量值正确 |

注意两点：

- **`in.txt` 必须存在**，程序不读输入时放一个空文件也行。文件不存在会直接报 `Unable to start debugging ... Invalid process during debug session`。
- 路径外面的 `\"` 不能省。目录名里有空格时，没有引号 lldb 会把路径截断。

### 调试一次

1. 在 `hello.cpp` 旁边建 `in.txt`，内容是 `3 4`。
2. 打开 `hello.cpp`，在第 8 行（`cout` 那行）行号左边点一下，出现红点。
3. 左侧「运行和调试」面板顶部选「调试 C++ 当前文件」，按 F5。
4. 先编译，然后停在第 8 行。「变量」面板里能看到 `a = 3`、`b = 4`、`sum = 7`。
5. 按 F5 继续，「调试控制台」里输出 `sum = 7`。

常用快捷键：

| 按键 | 作用 |
|---|---|
| F5 | 开始调试 / 继续运行到下一个断点 |
| F10 | 单步跳过（不进函数） |
| F11 | 单步进入函数 |
| Shift + F11 | 跳出当前函数 |
| Shift + F5 | 停止调试 |

## 六、常见问题

- **断点是空心的灰圈、不停**：编译时没加 `-g`，或者改了代码没重新编译。配了 `preLaunchTask` 就会自动重新编译。
- **`Unable to start debugging`**：先看 `in.txt` 在不在，再看 `program` 的路径和编译输出对不对得上。
- **中文乱码**：我以前在 Windows 上用 g++，要加 `-fexec-charset=GBK`，因为 Windows 控制台默认用 GBK 显示。macOS 的终端和源文件都是 UTF-8，不用加任何编码参数。
