---
title: "云图知行 · 算法岗"
description: "一面挂"
date: 2026-08-23
updated: 2026-12-05
---

## 一面（2026.1.9）

1. 盘项目

2. 八股：

   - 对市面上除了 CLIP 以外常见视觉模型的理解？

     > **我的回答**
     >
     > *不知道*

   - 除了 VPT 以外的视觉微调方法？

     > **我的回答**
     >
     > *不知道*

   - 如何微调大模型，有无训练大模型经验？

     > **我的回答**
     >
     > *不知道*

3. 算法：手搓一个 Attention 模块。

   > **我的回答**
   >
   > *磕磕绊绊搓完了，好像没除以根号 dk。*

   ```python
   import torch
   import torch.nn as nn
   import torch.nn.functional as F

   class AttentionModule(nn.Module):
       def __init__(self, temperature, d_m, d_k, d_v):
           self.temperature = temperature
           self.d_m = d_m
           self.d_k = d_k
           self.d_v = d_v
           self.w_q = nn.Linear(d_m, d_k)
           self.w_k = nn.Linear(d_m, d_k)
           self.w_v = nn.Linear(d_m, d_v)
           self.w = nn.Linear(d_v, d_m)

       def forward(self, x):
           q = self.w_q(x)
           k = self.w_k(x)
           v = self.w_v(x)

           attn = torch.matmul(q, k).transpose(-2, -1) / self.temperature
           attn = F.softmax(attn, dim=-1)
           output = torch.matmul(attn, v)
           output = self.w(output)
           return output, attn
   ```
