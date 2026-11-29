---
title: Git 使用
description: 从三种状态、分支到远程协作和回滚，我日常用到的 Git 操作
date: 2026-02-06
draft: true
---

Git 是分布式版本控制系统，记录文件的每一次改动，可以随时回到任意版本，也方便多人协作。这篇按「一个文件从修改到推送」的顺序讲，命令的输出都是我在 Git 2.50 上实际跑出来的。

## 一、四个区域和三种状态

Git 把文件放在四个地方：

| 区域 | 是什么 |
|---|---|
| 工作区（Working Directory） | 你正在编辑的文件 |
| 暂存区（Staging Area / Index） | 下一次提交要包含的改动 |
| 本地仓库（Local Repository） | `.git` 目录，存着全部提交历史 |
| 远程仓库（Remote Repository） | GitHub、GitLab 等服务器上的仓库 |

改动在它们之间这样流动：

```text
工作区 --add--> 暂存区 --commit--> 本地仓库 --push--> 远程仓库
```

对应地，一个已跟踪的文件有三种状态：

1. **已修改（modified）**：工作区改了，还没 `add`；
2. **已暂存（staged）**：`add` 过了，等着下一次 `commit`；
3. **已提交（committed）**：已经存进本地仓库。

## 二、首次配置

```bash
git config --global user.name "你的名字"
git config --global user.email "your.email@example.com"
git config --list --show-origin   # 列出所有配置，以及每条来自哪个文件
```

配置分三级，范围越小优先级越高，后面的覆盖前面的：

| 参数 | 范围 | 存在哪 |
|---|---|---|
| `--system` | 本机所有用户 | Git 安装目录下的 `gitconfig` |
| `--global` | 当前用户的所有仓库 | `~/.gitconfig` |
| `--local` | 只有当前仓库 | 仓库里的 `.git/config` |

所以工作和个人项目用不同邮箱时，可以在个人仓库里单独 `git config --local user.email ...`。

## 三、一次完整的提交

用一个空目录走一遍。`git status -s` 是简洁版状态，每行前两列分别表示暂存区和工作区的状态：

```bash
mkdir demo && cd demo
git init                  # 当前目录变成仓库，多出 .git 目录

echo hello > a.txt
git status -s             # ?? a.txt    未跟踪的新文件
git add a.txt
git status -s             # A  a.txt    新文件已暂存
git commit -m "feat: add a.txt"

echo world >> a.txt
git status -s             #  M a.txt    工作区改了，还没暂存（M 在第二列）
git add a.txt
echo again >> a.txt
git status -s             # MM a.txt    暂存了一版，之后工作区又改了
```

最后一行说明暂存区存的是 `add` 那一刻的快照。`add` 之后再改的内容，不会自动进入下一次提交。

`git add` 的几种写法：

```bash
git add a.txt     # 指定文件
git add src/      # 整个目录
git add .         # 当前目录下所有改动，包括新文件和删除
```

`git commit -am "说明"` 等于先把**已跟踪文件**的改动全部 `add`，再提交。新建的文件不会被带上，还得先 `git add`：

```bash
echo new > b.txt          # 新文件
echo more >> a.txt        # 已跟踪文件的修改
git commit -am "update a"
git status -s             # ?? b.txt    b.txt 没有被提交
```

## 四、看差异和历史

```bash
git diff                  # 工作区 vs 暂存区：还没 add 的改动
git diff --staged         # 暂存区 vs 最新提交：下次 commit 会提交什么（--cached 同义）
git diff <提交1> <提交2>   # 两个提交之间

git log --oneline                 # 每个提交一行
git log --graph --oneline --all   # 画出所有分支
git log -n 5                      # 最近 5 条
git log -- a.txt                  # 只看动过 a.txt 的提交
git log --author="名字" --grep="关键词" --since="2024-01-01"
git show <提交>                    # 某个提交改了什么
```

提交号不用写全，写前 7 位左右就行。`HEAD` 指当前所在的提交，`HEAD^` 和 `HEAD~1` 是它的上一个，`HEAD~3` 是往前第三个。

## 五、撤销

按「改动走到了哪一步」来选命令：

| 想撤销什么 | 命令 | 结果 |
|---|---|---|
| 工作区的修改（还没 add） | `git restore a.txt` | 恢复成暂存区的样子，**改动丢失** |
| 已经 add，想取消暂存 | `git restore --staged a.txt` | 退回工作区，改动还在 |
| 上一次提交的说明写错、漏了文件 | 补 `add` 后 `git commit --amend` | 用新提交替换上一次提交 |
| 撤掉上一次提交，改动留在暂存区 | `git reset --soft HEAD^` | 可以直接重新提交 |
| 撤掉上一次提交，改动留在工作区 | `git reset HEAD^` | 默认就是 `--mixed` |
| 撤掉上一次提交，改动也不要了 | `git reset --hard HEAD^` | **改动丢失** |
| 已经推送的提交 | `git revert <提交>` | 新增一个反向提交，历史不改 |

- `git restore` 是 Git 2.23 加的。旧写法分别是 `git checkout -- a.txt` 和 `git reset HEAD a.txt`，效果一样。
- 已经推送到远程的提交，不要用 `reset` 改历史再强推，别人拉取时会冲突。用 `revert`。
- `reset --hard` 之后后悔了，用 `git reflog` 找到之前的提交号，再 `git reset --hard <提交>` 回去。reflog 记录了 HEAD 的每一次移动。

删除和改名也要让 Git 知道：

```bash
git rm a.txt              # 删除文件，并暂存这次删除
git rm --cached a.txt     # 只是不再跟踪，本地文件保留
git mv old.txt new.txt    # 改名
```

## 六、分支

分支只是一个指向某个提交的指针，新建分支几乎没有成本。所以每做一件事就开一个分支，做完合回主分支。

```bash
git branch                # 本地分支，* 标出当前分支
git branch -a             # 加上远程分支
git switch -c feature/login   # 新建并切换（旧写法 git checkout -b）
git switch main               # 切换（旧写法 git checkout main）
git branch -m old new     # 改名
git branch -d feature/login   # 删除已合并的分支
git branch -D feature/login   # 强制删除未合并的分支
git branch --merged       # 已经合进当前分支的分支
```

### 合并：merge 和 rebase

把 `feature/login` 的改动合进 `main` 有两种方式：

```bash
git switch main
git merge feature/login       # 合并
```

- 如果 `main` 在分出分支后没有新提交，Git 直接把 `main` 指针往前挪，叫快进（fast-forward）。
- 如果两边都有新提交，Git 会生成一个合并提交，它有两个父提交。

```bash
git switch feature/login
git rebase main               # 把当前分支的提交「搬」到 main 的最新提交后面
```

rebase 之后历史是一条直线，但被搬动的提交会变成新的提交号。所以**只 rebase 还没推送、只有自己在用的分支**。

合并或 rebase 中途想放弃：`git merge --abort`、`git rebase --abort`。rebase 解决完冲突后继续：`git add` 冲突文件，然后 `git rebase --continue`。

## 七、解决冲突

两个分支改了同一个文件的同一处，Git 不知道留哪个，就会停下来让你决定。冲突文件里会出现这样的标记：

```text
<<<<<<< HEAD
当前分支的内容
=======
要合进来的分支的内容
>>>>>>> feature/login
```

处理步骤：

1. `git status` 看哪些文件冲突（标着 `both modified`）；
2. 打开文件，决定保留哪边或者手动合成一版，删掉三行标记；
3. `git add <文件>` 标记为已解决；
4. `git commit` 完成合并（rebase 时是 `git rebase --continue`）。

## 八、远程仓库

```bash
git clone https://github.com/username/repo.git          # 克隆，自动添加名为 origin 的远程
git remote -v                                           # 查看远程地址
git remote add origin https://github.com/username/repo.git
git remote set-url origin <新地址>
```

### 推送

```bash
git push -u origin main       # 第一次推送，-u 把 origin/main 设为 main 的上游
git push                      # 设过上游后，直接推当前分支
git push origin --delete feature/login   # 删除远程分支
```

### 拉取：fetch 和 pull 的区别

- `git fetch`：只把远程的新提交下载到本地的 `origin/main` 这类远程跟踪分支，**不改你的工作区和本地分支**。`git fetch --all` 会从所有远程下载。
- `git pull`：等于 `git fetch` 加上把**当前分支的上游**合并进来（默认 merge，配了 `pull.rebase` 则用 rebase）。它不会合并其他分支。当前分支没设上游时，`git pull` 会报 `There is no tracking information for the current branch`。

不确定远程改了什么时，先 `fetch`，用 `git log main..origin/main` 看一眼，再决定合并。

### 强制推送

`git push -f` 会用本地分支覆盖远程分支，别人推上去的提交会丢。确实要强推（比如 rebase 了自己的分支）时，用 `git push --force-with-lease`：远程在你上次 fetch 之后被别人更新过，它会拒绝推送。

## 九、标签

标签给某个提交起一个固定的名字，一般用来标版本号。

```bash
git tag                         # 列出标签
git tag -a v1.0.0 -m "首个版本"  # 附注标签，带作者、日期和说明（推荐）
git tag v1.0.0-tmp              # 轻量标签，只是一个名字
git tag -a v0.9.0 <提交>         # 给以前的提交打标签
git push origin v1.0.0          # 标签不会随 git push 自动推送，要单独推
git push origin --tags          # 推送所有标签
git tag -d v1.0.0               # 删本地标签
git push origin --delete v1.0.0 # 删远程标签
```

## 十、.gitignore

`.gitignore` 列出不需要 Git 跟踪的文件：

```text
# 系统和编辑器
.DS_Store
.vscode/
.idea/

# 依赖和构建产物
node_modules/
dist/
build/
*.pyc

# 日志
*.log
!important.log      # ! 表示例外：important.log 仍然跟踪

# 环境变量和密钥
.env
.env.local
```

它只对**还没被跟踪**的文件生效。一个文件已经提交过，之后再写进 `.gitignore`，它的修改还会出现在 `git status` 里。要先让 Git 停止跟踪：

```bash
git rm --cached app.log   # 从仓库移除，本地文件保留
git commit -m "chore: stop tracking app.log"
```

## 十一、临时存起手头的改动：stash

正在改一半，要切到别的分支修个 bug：

```bash
git stash             # 把工作区和暂存区的改动存起来，工作区变干净
git stash list        # 查看存了几份
git stash pop         # 取回最近一份并从列表删除
git stash apply       # 取回最近一份，列表里保留
git stash drop        # 删除最近一份
git stash clear       # 全部清空
```

`git stash` 默认不包括未跟踪的新文件，要带上加 `-u`。

## 十二、清理未跟踪文件

```bash
git clean -n      # 预览会删除哪些未跟踪文件
git clean -f      # 删除未跟踪文件
git clean -fd     # 连未跟踪的目录一起删
```

被删的文件 Git 从来没记录过，删了找不回来，先用 `-n` 看清楚。

## 十三、提交规范和工作流

提交说明我用 Conventional Commits 格式：

```text
<类型>: <简短描述>

<详细描述，可选>
```

| 类型 | 用途 |
|---|---|
| `feat` | 新功能 |
| `fix` | 修 bug |
| `docs` | 文档 |
| `style` | 代码格式，不影响逻辑 |
| `refactor` | 重构 |
| `test` | 测试 |
| `chore` | 构建、工具等杂项 |

分支命名也带上类型：`feature/user-auth`、`bugfix/login-error`、`hotfix/payment-crash`、`release/v1.2.0`。

每个提交只做一件事。不要提交密码、密钥，用 `.gitignore` 排除 `.env` 这类文件。

常见的几种协作方式：

| 工作流 | 做法 | 适合 |
|---|---|---|
| 集中式 | 所有人都在 `main` 上提交 | 个人项目、很小的团队 |
| 功能分支 | 每个功能一个分支，做完合回 `main` | 大多数团队 |
| GitHub Flow | 功能分支 + Pull Request 评审后合并 | 持续部署的项目 |
| Git Flow | `main`、`develop`、`feature/*`、`release/*`、`hotfix/*` 多条长期分支 | 有固定发版周期的项目 |

## 十四、学习资源

- [Pro Git（中文版）](https://git-scm.com/book/zh/v2)：官方推荐的书，原理讲得最清楚。
- [Learn Git Branching](https://learngitbranching.js.org/?locale=zh_CN)：在浏览器里动手练分支、merge、rebase。
