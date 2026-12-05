---
title: "红墙泰和 · Quant Research"
description: "一面挂"
date: 2026-08-23
updated: 2026-12-05
---

## 一面（2025.12.31）

本轮题目共包含 2 道开放性题目及 1 道实操题目，请于收到题目后的 24 小时内完成作答并提交。题目主要考察模型训练素养和模型思维，不存在标准答案，请独立作答，严禁使用 AI。

### 一、开放题目（直接在本页面作答）

1. 在正式开展模型训练前，你会从哪些维度对特征数据进行系统性检查与预处理（例如特征相关性、数据类型等）？请分模块说明你的操作流程，解释每一环节对模型效果与稳定性的影响，并讨论潜在的现实意义和优化路径。

   > **我的回答**
   >
   > **一、数据完整性检查**
   >
   > 1. 操作流程
   >    - 确保特征数据中不存在缺失值、异常值或重复记录
   >    - 确保不同数据源之间时间戳的一致性
   >    - 确保所有特征在预测目标时间前生成，严格避免时间错位
   >    - 对结构性数据缺失单独编码为状态特征，如无成交
   > 2. 影响
   >    - 避免因数据错误、缺失、重复学习到无意义特征
   >    - 防止信息泄露造成虚假高性能结果
   >
   > **二、特征类型识别与分布分析**
   >
   > 1. 操作流程
   >    - 对特征进行分类，如连续型、离散型
   >    - 分析特征的分布，如偏态、长尾
   >    - 对比训练集与验证集中特征分布是否一致
   >    - 采用标准化、归一化等方法减少分布不稳定性
   >    - 针对明显非平稳特征引入时间等状态信息进行辅助
   > 2. 影响
   >    - 不合理的特征尺度会影响模型训练稳定性
   >    - 分布漂移会影响模型的泛化能力，尤其是深度模型
   > 3. 意义：提前剔除易失效特征
   >
   > **三、异常值与高频噪声处理**
   >
   > 1. 操作流程
   >    - 识别极端取值，区分真实波动和数据噪声
   >    - 评估异常值的影响
   >    - 采用截断、对数变换等方法降低异常值影响
   >    - 采用更好的损失函数提升稳定性
   > 2. 影响
   >    - 极端值可能影响训练稳定性
   >    - 噪声过大可能导致过拟合
   > 3. 意义：提高模型的抗噪能力
   >
   > **四、冗余特征处理**
   >
   > 1. 操作流程
   >    - 计算特征相关性，识别冗余特征，分析对模型复杂度的影响
   >    - 对特征进行筛选、约束
   >    - 使用特征分组等手段降低影响
   >    - 保留信息互补性强的特征，提高表达能力
   > 2. 影响
   >    - 冗余特征可能导致过拟合风险
   >    - 高维输入增大计算开销
   >    - 控制维度有助于提升泛化能力
   >
   > **五、标签构造**
   >
   > 1. 操作流程
   >    - 检查标签与预测目标时间尺度是否匹配
   >    - 分析标签噪声水平及样本分布是否均衡
   >    - 对不同预测时间跨度的标签进行对比
   >    - 平滑处理降低噪声
   >    - 多时间尺度或多任务来增强监督信号
   > 2. 影响
   >    - 噪声过大的标签导致模型学习困难
   >    - 标签不平衡可能导致模型偏向少量样本
   >    - 标签不合理可能限制模型性能
   > 3. 意义：提升模型稳定性和可解释性
   >
   > **六、训练稳定性与可行性评估**
   >
   > 1. 操作流程
   >    - 训练初期监控 loss 变化，并评估时间开销
   >    - 检查模型对输入扰动的敏感性
   >    - 对关键模块进行工程优化
   > 2. 影响
   >    - 训练不稳定会导致模型不可复现
   >    - 计算时间过长会限制模型应用能力
   > 3. 意义：确保模型在实际系统中可长期运行

2. 当模型训练结果显著偏离预期（如回测收益异常下滑）时，你如何定位问题并制定改进策略（例如过拟合诊断、归因分析等）？请系统性阐述你的分析思路、判断标准以及调整理念。

   > **我的回答**
   >
   > **一、市场微观检查**
   >
   > 1. 计算当前时间窗口分钟级波动率，若较训练集均值下降超过 30%–50%，高频策略通常失效，因为缺乏价差空间。
   > 2. 检查盘口 spread 和挂单深度，若 spread 长期维持在 1 tick，挂单量巨大，会导致无法成交或排队时间过长。
   > 3. 若存在问题，可在模型外层设置“开仓阈值”。
   >
   > **二、因子失效判断**
   >
   > 1. 构建一个简单的线性模型作为 baseline。
   > 2. 如果复杂模型收益下滑幅度与线性模型一致，则说明是因子失效；如果线性模型表现尚可，那说明是过拟合。
   > 3. 若存在问题，需重新挖掘因子；若是过拟合，参考下一步。
   >
   > **三、过拟合判断**
   >
   > 1. 计算 SRD，若样本外夏普不到样本内的一半，则判断为严重过拟合。
   > 2. 若发现严重过拟合，则减少特征数量，使用 Lasso 回归或递归特征消除剔除贡献度低但是噪声大的特征，还可以增加数据量。
   > 3. 绘制参数热力图，假设核心参数是回顾周期。坏模型会存在尖峰，比如相邻参数会存在夏普骤降；好模型应当在一段参数区间内，夏普稳定在 2.5。
   > 4. 若是树模型，则检查深度和叶子节点数，高频数据中若 depth 超过 5 层，则容易过拟合。可增大叶子节点最小样本权重，避免对个别异常 Tick 学习。
   >
   > **四、精细化归因**
   >
   > 1. 在回测中强行加入 10ms–50ms 的延迟，如果收益有极大的下跌，说明策略对延迟敏感，是伪高频。可以把回测成交价从“对价”变为“穿价”。
   > 2. 计算策略持仓与市场主流风格的相关性，如果相关性随时间显著上升，说明 alpha 变成了 beta，导致赛道拥挤，超额收益消失。强行剔除掉与 Barra 风格因子或常见量价因子线性相关的部分，只保留纯净 alpha；或者可以暂时下线相关性过高的因子，等待市场拥挤度降低。

### 二、实操题目（按提交要求将作答文件上传邮件附件）

#### 背景介绍

你正在参与一个横截面多因子股票收益率预测模型的研发任务。团队希望你对模型关键组件进行设计与实现，目标是利用每日的股票多因子特征，预测对应股票的次日收益率。

假定数据为日频的结构化数据，每天包含若干只股票的特征和目标收益率，具体格式如下：

- `X: shape = (stock_num, feature_dim)`，其中 `stock_num` 为每天上市交易的股票数，`feature_dim` 为对应的特征数目且为固定值。
- `y: shape = (stock_num, 1)`，为对应股票的次日横截面收益率。

#### 任务要求

请围绕以下三个模块进行设计与实现，每一个模块需要通过注释详细说明选择原因以及自己的思考逻辑：

1. **模型结构设计**：使用 PyTorch 构建一个适用于横截面多因子数据的预测模型，可结合 MLP、Attention、CNN、分组建模等机制进行创新。要求结构具备清晰的 `forward` 逻辑，并能适配每日变动的 `stock_num`。
2. **损失函数设计**：设计一个适用于横截面预测场景的损失函数，不局限于 MSE，可考虑加入排序损失或目标导向的损失。请在注释中解释该损失函数为何适用于本问题，可以是自己的思考，也可以提供理论依据。
3. **评估指标实现**：实现一个函数，用于在测试集中评估模型在单日预测中的表现，至少包含横截面 IC；可选 Top-N 分组收益率、收益排序准确率等。

#### 提交要求

请提交以下内容，可以打包提交，也可以整理为一份 `.py` 文件：

- `model.py`：模型结构定义。
- `loss.py`：自定义损失函数实现。
- `metrics.py`：评估指标实现。

#### 附加说明

1. 不要求完整训练流程或数据加载逻辑。
2. 可额外提交 dataset 设计、训练验证测试集切分设计、训练框架设计等内容，会视情况酌情加分，不强制要求。
3. 可在模块中使用模拟输入数据进行可行性验证。

#### 我的提交

`model.py`：

```python
import torch
import torch.nn as nn
import torch.nn.functional as F

class CrossSectionalAttention(nn.Module):
    """
    横截面注意力模块：用于捕捉股票之间的相互影响。
    """
    def __init__(self, embed_dim, num_heads=4, dropout=0.1):
        super().__init__()
        self.multihead_attn = nn.MultiheadAttention(embed_dim, num_heads, batch_first=True)
        self.norm = nn.LayerNorm(embed_dim)
        self.dropout = nn.Dropout(dropout)

    def forward(self, x):
        # x shape: (1, stock_num, embed_dim)
        attn_output, _ = self.multihead_attn(x, x, x)
        x = x + self.dropout(attn_output)
        x = self.norm(x)
        return x

class ContextAwareFactorModel(nn.Module):
    """
    基于注意力机制的横截面多因子预测模型。

    Input -> [Feature Encoder] -> Hidden Features -> [Cross-Attention] -> Contextual Features -> [Predictor] -> Alpha
    """
    def __init__(self, feature_dim, hidden_dim=64, num_heads=4, dropout=0.1):
        super().__init__()

        # 特征编码器
        self.encoder = nn.Sequential(
            nn.Linear(feature_dim, hidden_dim),
            nn.BatchNorm1d(hidden_dim),
            nn.GELU(),
            nn.Dropout(dropout),
            nn.Linear(hidden_dim, hidden_dim),
            nn.GELU()
        )

        # 横截面交互模块
        # Sequence Length = Stock Num
        self.attention_block = CrossSectionalAttention(hidden_dim, num_heads, dropout)

        # 预测头
        self.predictor = nn.Sequential(
            nn.Linear(hidden_dim, hidden_dim // 2),
            nn.GELU(),
            nn.Linear(hidden_dim // 2, 1)
        )

    def forward(self, x):
        """
        Input:
            x: tensor of shape (stock_num, feature_dim)
        Output:
            y_pred: tensor of shape (stock_num, 1)
        """
        stock_num = x.shape[0]

        # Step 1: 独立特征提取
        # shape: (stock_num, hidden_dim)
        encoded = self.encoder(x)

        # Step 2: 横截面交互
        # 为了使用Attention，我们将维度变为 (Batch=1, Seq_len=stock_num, Feature=hidden_dim)
        encoded_expanded = encoded.unsqueeze(0)
        context_features = self.attention_block(encoded_expanded)

        # 变回 (stock_num, hidden_dim)
        context_features = context_features.squeeze(0)

        # Step 3: 最终预测
        final_features = encoded + context_features
        prediction = self.predictor(final_features)

        return prediction
```

`loss.py`：

```python
import torch
import torch.nn as nn

class ICLoss(nn.Module):
    """
    IC Loss
    目标：最大化预测值与真实值的皮尔逊相关系数。

    在多因子选股中，我们关心的是股票的相对排序，而非绝对收益数值。
    MSE过分关注数值的拟合，容易受市场整体波动干扰。
    IC Loss 强制模型学习横截面上的分布形态，直接优化选股能力的评估指标。
    """
    def __init__(self):
        super().__init__()

    def forward(self, pred, target):
        """
        pred: (stock_num, 1)
        target: (stock_num, 1)
        """
        # 展平为一维向量
        pred = pred.view(-1)
        target = target.view(-1)

        # 计算均值
        pred_mean = torch.mean(pred)
        target_mean = torch.mean(target)

        # 去中心化
        pred_centered = pred - pred_mean
        target_centered = target - target_mean

        # 计算协方差
        covariance = torch.sum(pred_centered * target_centered)

        # 计算标准差乘积
        pred_std = torch.sqrt(torch.sum(pred_centered ** 2) + 1e-8) # 加上epsilon防止除零
        target_std = torch.sqrt(torch.sum(target_centered ** 2) + 1e-8)

        # 计算皮尔逊相关系数
        pearson_corr = covariance / (pred_std * target_std)

        # Loss = 1 - IC
        # IC范围是[-1, 1]，Loss范围是[0, 2]，越小越好
        loss = 1.0 - pearson_corr

        return loss
```

`metrics.py`：

```python
import torch
import numpy as np
import pandas as pd
from scipy.stats import spearmanr

class CrossSectionalMetrics:
    """
    横截面评估工具类
    """

    @staticmethod
    def calculate_daily_metrics(y_pred, y_true, top_n=50):
        """
        计算单日的横截面表现

        Args:
            y_pred (np.array or torch.Tensor): 预测值, shape (stock_num, 1) or (stock_num,)
            y_true (np.array or torch.Tensor): 真实值, shape (stock_num, 1) or (stock_num,)
            top_n (int): 计算Top分组收益时的股票数量

        Returns:
            dict: 包含 IC, RankIC, Top_N_Return 等指标
        """

        if isinstance(y_pred, torch.Tensor):
            y_pred = y_pred.detach().cpu().numpy().flatten()
        if isinstance(y_true, torch.Tensor):
            y_true = y_true.detach().cpu().numpy().flatten()

        assert len(y_pred) == len(y_true), "预测值与真实值样本数量不一致"

        # Normal IC
        ic = np.corrcoef(y_pred, y_true)[0, 1]

        # Rank IC
        rank_ic, _ = spearmanr(y_pred, y_true)

        # Top-N Group Return
        sorted_indices = np.argsort(y_pred)

        # Top N
        top_n_indices = sorted_indices[-top_n:]

        top_n_ret = np.mean(y_true[top_n_indices])

        bottom_n_indices = sorted_indices[:top_n]
        bottom_n_ret = np.mean(y_true[bottom_n_indices])
        long_short_ret = top_n_ret - bottom_n_ret

        return {
            "IC": ic,
            "Rank_IC": rank_ic,
            f"Top_{top_n}_Return": top_n_ret,
            f"Long_Short_Return": long_short_ret
        }

if __name__ == "__main__":
    N = 3000
    fake_pred = np.random.randn(N)
    fake_true = fake_pred * 0.1 + np.random.randn(N)

    metrics = CrossSectionalMetrics.calculate_daily_metrics(fake_pred, fake_true)
    print("Evaluation Results:", metrics)
```
