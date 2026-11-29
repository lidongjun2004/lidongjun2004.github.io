---
title: Go 开发环境配置
description: 在 macOS 上安装 Go、配置模块代理和 VS Code 调试
date: 2026-02-06
draft: true
---

这篇记录我在 Mac 上配 Go 环境的步骤：装 Go、配环境变量和模块代理、在 VS Code 里装工具并断点调试。版本以 Go 1.25.7、VS Code Go 扩展 0.58 为例。

## 一、确认芯片架构

```bash
uname -m
```

`uname` 显示系统信息，`-m` 只显示硬件架构：

- `arm64`：Apple Silicon（M1–M4 系列），下载 `darwin-arm64` 版本；
- `x86_64`：Intel 芯片，下载 `darwin-amd64` 版本。

## 二、安装 Go

两种方式选一种。

### 方式 A：官网安装包

在 <https://go.dev/dl/> 下载 `go1.25.7.darwin-arm64.pkg`，双击安装。Go 会装到 `/usr/local/go`，安装器还会把 `/usr/local/go/bin` 写进 `/etc/paths.d/go`，新开的终端直接就能用 `go` 命令，不用设 `GOROOT`。

### 方式 B：命令行装到自己的目录

想自己管理目录、或者同时留几个版本时用这种。我装在 `~/sdk/go/go1.25.7`，目录名带版本号，升级时装一个新目录，再把环境变量指过去就行。

```bash
VERSION="1.25.7"
ARCH="arm64"                 # Intel 芯片写 amd64
TARGET="$HOME/sdk/go"

mkdir -p "$TARGET/go$VERSION"
cd "$TARGET"
# -L 跟随重定向，-O 用原文件名保存
curl -LO "https://go.dev/dl/go$VERSION.darwin-$ARCH.tar.gz"
# 压缩包里的顶层目录叫 go，--strip-components=1 去掉这一层，直接解压进 go1.25.7/
tar -xzf "go$VERSION.darwin-$ARCH.tar.gz" -C "go$VERSION" --strip-components=1
rm "go$VERSION.darwin-$ARCH.tar.gz"

"$TARGET/go$VERSION/bin/go" version   # go version go1.25.7 darwin/arm64
```

这几行要在**同一个终端窗口里一次执行完**。如果先关了窗口再执行后面几行，`VERSION` 和 `ARCH` 就是空的，curl 会请求 `go.darwin-.tar.gz`，下载回来的是一个 19 字节、内容为 `404 page not found` 的文件，tar 解压时就会报错。

## 三、配置环境变量

把下面这段追加到 `~/.zshrc`（macOS 默认的 shell 是 zsh）。路径按方式 B 写；用方式 A 的话，删掉 `GOROOT` 那行，`PATH` 里也去掉 `$GOROOT/bin`。

```bash
cat >> ~/.zshrc <<'EOF'

# Go
export GOROOT="$HOME/sdk/go/go1.25.7"
export GOPATH="$HOME/sdk/go/workspace"
export GOBIN="$GOPATH/bin"
export PATH="$GOROOT/bin:$GOBIN:$PATH"
export GOPROXY="https://goproxy.cn,direct"
export GOSUMDB="sum.golang.google.cn"
EOF

source ~/.zshrc
```

`<<'EOF'` 把到下一个 `EOF` 之前的内容原样写进文件。`EOF` 加了引号，`$HOME` 这些变量会原样写入，等 shell 启动时再展开。

| 变量 | 作用 | 不设时的默认值 |
|---|---|---|
| `GOROOT` | Go 的安装目录，`go` 命令、标准库都在这里 | `go` 命令所在的安装目录 |
| `GOPATH` | 下载的模块缓存（`$GOPATH/pkg/mod`）和 `go install` 的根目录 | `~/go` |
| `GOBIN` | `go install` 装出来的可执行文件放这里，所以要加进 `PATH` | `$GOPATH/bin` |
| `GOPROXY` | 下载模块用的代理，`direct` 表示代理没有时直连源站 | `https://proxy.golang.org,direct`，国内经常连不上 |
| `GOSUMDB` | 校验模块哈希的数据库 | `sum.golang.org`，换成国内镜像 |

另外两个变量：

- `GO111MODULE`：Go 1.16 起默认就是模块模式，不用再设。
- `GOPRIVATE`：私有仓库的域名，多个用逗号隔开，可以用 `*` 通配。列在这里的模块不走代理，也不查校验数据库。比如公司代码托管在 `git.example.com`，就加一行 `export GOPRIVATE="git.example.com"`。

只写 `~/.zshrc` 一个文件就够了，不用再复制一份到 `~/.zprofile`。两个文件都写的话，登录 shell 会把 `PATH` 加两遍。

检查：

```bash
go version
go env GOROOT GOPATH GOBIN GOPROXY GOSUMDB
```

## 四、VS Code 的 Go 扩展和工具

1. 在扩展商店搜 Go，装 Go Team at Google 发布的那个，或者在终端运行 `code --install-extension golang.go`。
2. **重启 VS Code**。VS Code 启动时读取一次 shell 的环境变量，刚改的 `PATH` 要重启才生效。
3. `Cmd + Shift + P` 打开命令面板，运行 `Go: Install/Update Tools`，全选后点 OK。

![Go: Install/Update Tools 的工具列表，5 个全选](/images/tech-map/00-tooling/go-install-tools.png)

这 5 个工具都会装进 `GOBIN`：

| 工具 | 作用 |
|---|---|
| `gopls` | 官方语言服务器：补全、跳转、重命名、格式化、报错提示都靠它 |
| `dlv` | 调试器 Delve |
| `gotests` | 根据函数生成单元测试模板 |
| `impl` | 生成实现某个接口所需的方法桩 |
| `goplay` | 把当前代码发到 Go Playground 运行 |

不用改 `settings.json`。扩展默认对 Go 文件开了保存时格式化（`editor.formatOnSave`）和整理 import；格式化由 gopls 完成，效果和 `gofmt` 一样。我以前配过 `go.docsTool` 和 `go.autocompleteUnimportedPackages`，新版扩展已经没有这两个设置，文档和未导入包的补全都由 gopls 提供。

确认调试器装好了：

```bash
dlv version     # Version: 1.26.0
```

提示 `dlv: command not found` 的话，手动装一次，再检查 `GOBIN` 是否在 `PATH` 里：

```bash
go install github.com/go-delve/delve/cmd/dlv@latest
```

## 五、调试配置

在项目根目录建 `.vscode/launch.json`：

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "调试当前包",
      "type": "go",
      "request": "launch",
      "mode": "debug",
      "program": "${fileDirname}"
    },
    {
      "name": "带参数调试 main 包",
      "type": "go",
      "request": "launch",
      "mode": "debug",
      "program": "${workspaceFolder}/cmd/server",
      "args": ["--config", "${workspaceFolder}/config.yaml"],
      "cwd": "${workspaceFolder}"
    },
    {
      "name": "测试当前包",
      "type": "go",
      "request": "launch",
      "mode": "test",
      "program": "${fileDirname}",
      "args": ["-test.v"]
    }
  ]
}
```

- `program` 填**包所在的目录**，不要填单个 `.go` 文件。一个包通常有好几个文件，只编译其中一个会找不到别的文件里的定义。
- `${fileDirname}` 是当前打开文件所在的目录，`${workspaceFolder}` 是 VS Code 打开的项目根目录。
- 第二个配置演示怎么传命令行参数和工作目录，`cmd/server`、`config.yaml` 换成自己项目里的路径。
- 测试模式下 `args` 是传给测试程序的，要写 `-test.v`、`-test.run` 这种带 `test.` 前缀的形式。写成 `-v` 会报 `flag provided but not defined: -v`。只跑某个测试：`"args": ["-test.run", "TestAdd"]`。

## 六、试一次断点调试

新建一个目录，初始化模块，写一个小程序：

```bash
mkdir go-demo && cd go-demo
go mod init example.com/demo
```

```go
// main.go
package main

import "fmt"

func main() {
    name := "Go"
    for i := 0; i < 3; i++ {
        msg := fmt.Sprintf("%s %d", name, i+1)
        fmt.Println(msg)
    }
}
```

1. 先 `go run .`，终端应输出 `Go 1`、`Go 2`、`Go 3`。
2. 在 `fmt.Println(msg)` 那行行号左边点一下，打上断点。
3. 「运行和调试」面板选「调试当前包」，按 F5。
4. 程序停在断点处，「变量」面板里能看到 `name`、`i`、`msg`。

常用按键：F5 继续、F10 单步跳过、F11 单步进入、Shift + F11 跳出、Shift + F5 停止。在「监视」面板里可以加 `i*2` 这样的表达式，每一步都会重新计算。

## 七、排查命令

### Go 本身

```bash
go version
which go                          # 实际用的是哪个 go
go env GOROOT GOPATH GOBIN
echo "$PATH" | tr ':' '\n'        # 每行一个目录，看 GOROOT/bin 和 GOBIN 在不在
```

### 模块代理

```bash
go env GOPROXY GOSUMDB GOPRIVATE
curl -I https://goproxy.cn                    # 代理能不能连上
go list -m -versions golang.org/x/text        # 能列出版本号，说明代理可用
```

### 工具

```bash
which gopls dlv gotests impl goplay
gopls version
dlv version
ls "$(go env GOPATH)/bin"
```

### 缓存

```bash
du -sh "$(go env GOMODCACHE)" "$(go env GOCACHE)"   # 模块缓存和编译缓存占多大
go clean -cache -testcache                          # 清编译和测试缓存
go clean -modcache                                  # 清模块缓存，下次构建会重新下载
```

### 环境变量写在哪

```bash
grep -n "GO" ~/.zshrc
source ~/.zshrc       # 改完让当前终端生效
```
