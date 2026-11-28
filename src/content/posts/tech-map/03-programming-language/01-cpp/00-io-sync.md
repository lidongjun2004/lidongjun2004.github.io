---
title: "输入输出同步与提速"
description: ""
date: 2024-03-28
---

- C++ 里 `cin`/`cout` 默认和 `stdio` 同步，加 `ios::sync_with_stdio(false)` 提速，之后别混用 `scanf`/`printf`
