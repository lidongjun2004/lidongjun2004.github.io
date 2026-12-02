---
title: "第 10 讲 · 自然语言处理"
description: "串起分词、N-gram 语言模型、词袋与 TF-IDF 手算、拉普拉斯平滑朴素贝叶斯垃圾短信分类实战，以及 Word2Vec 词向量、Seq2Seq 与注意力机制引出。"
date: 2026-08-27
updated: 2026-12-02
tags: ["AI"]
---

图像在底层天生就是规整的 `0`–`255` 数字矩阵，直接就能喂给线性模型或神经网络做乘加；但人类说的和写的**自然语言（Natural Language）**是一串离散文字，既不能拿 `"猫" + "狗"` 做算术，又充满了同义多义和远距离转折（比如“这家店除了位置好找之外，菜品和服务简直一塌糊涂”）。

第十讲同时承担两项任务：第一，解决**“怎么把一段文字变成计算机能算的数字向量，并完成第三次作业的垃圾短信识别与情感分类”**；第二，沿着 `N-gram → Word2Vec → Seq2Seq → Attention` 的技术演进线，看清人们是怎么一步步打破词袋无序局限与长句遗忘瓶颈的。

## 统计语言模型与 N-gram 马尔可夫假设

判断一句话是不是通顺的自然语句（比如机器翻译候选句 `"我 喜欢 吃 鱼"` 显然比 `"我 鱼 吃 喜欢"` 更合理，语音识别里 `"机器学习"` 比同音的 `"公鸡学习"` 概率更高），核心就是给词序列 $w_1, w_2, \dots, w_T$ 算一个联合概率 $P(w_1, w_2, \dots, w_T)$——这就是**语言模型（Language Model）**的核心任务。

按条件概率链式法则，任意一句话的联合概率都可以精确拆成“给定前面所有上文，预测下一个词”的连乘积：

$$
P(w_1, w_2, \dots, w_T) = P(w_1) \cdot P(w_2 \mid w_1) \cdot P(w_3 \mid w_1, w_2) \cdots P(w_T \mid w_1, \dots, w_{T-1}) = \prod_{t=1}^{T} P(w_t \mid w_1, \dots, w_{t-1})
$$

怎么从语料库里数出 $P(w_T \mid w_1, \dots, w_{T-1})$？直接统计完整历史马上会受阻：只要句子长到十几个词，前面这串完整历史 $w_1, \dots, w_{T-1}$ 在语料库里可能都没原样出现过，分子分母全是 $0$（**数据极度稀疏**），参数表更是随句子长度指数级膨胀。

为了能算下去，经典 **N-gram 模型**引入了有限阶**马尔可夫假设（Markov Assumption）**：假设当前词的出现概率，只跟它紧挨着的前 $N - 1$ 个词有关，更早的词直接忽略：

- **Unigram（1-gram，词间完全独立）**：$P(w_1, w_2, w_3, w_4) \approx P(w_1)P(w_2)P(w_3)P(w_4)$；
- **Bigram（2-gram，只看前 1 个词）**：$P(w_t \mid w_1, \dots, w_{t-1}) \approx P(w_t \mid w_{t-1}) = \frac{C(w_{t-1}, w_t)}{C(w_{t-1})}$；
- **Trigram（3-gram，只看前 2 个词）**：$P(w_t \mid w_1, \dots, w_{t-1}) \approx P(w_t \mid w_{t-2}, w_{t-1}) = \frac{C(w_{t-2}, w_{t-1}, w_t)}{C(w_{t-2}, w_{t-1})}$。

这里 $C(\cdot)$ 就是该词串在训练语料中出现的总次数。例如课件算例中，3 句话里 `"I"` 出现了 $3$ 次，紧跟着构成 `"I am"` 出现了 $2$ 次，那么 Bigram 极大似然估计立刻算出 $P(\text{am} \mid \text{I}) = 2 / 3$。

## 文本特征工程：分词、词袋（BoW）与 TF-IDF 手算

做垃圾短信识别或网购评论情感分类（如课件里的中文 `ChnSentiCorp` 与英文电影评论 `IMDb`）时，我们要把整条短信映射成一个固定维度的特征向量 $\boldsymbol{x}$，喂给分类器。

### 分词与词袋模型（Bag of Words）

英文天然有空格隔开单词，中文连续书写没有空格，因此第一步是**分词（Tokenization）**，例如用分词工具（如 `jieba`）把 `"机器学习情感分类"` 切分成词列表 `["机器", "学习", "情感", "分类"]`。

收集训练集里出现过的所有不重复词，排成一张长度为 $\lvert V \rvert$ 的全局词表。**词袋模型（BoW）**抛弃词语先后顺序，像把一句话里的词全倒进一个布袋子里摇匀，只统计词表里每个词在当前文档中出现的次数。例如词表为 `[句子, 级别, 的, 情感, 分类, 机器, 学习]`，那么：

- `"句子 级别 的 情感 分类"` $\longrightarrow [1, 1, 1, 1, 1, 0, 0]$；
- `"机器 学习 情感 分类"` $\longrightarrow [0, 0, 0, 1, 1, 1, 1]$。

### 为什么需要 TF-IDF：压制常见虚词，凸显稀有关键词

单纯数词频有一个明显缺陷：在一篇长短信里，像 `"the"`、`"is"`、`"的"`、`"今天"` 这种毫无分类区分度的日常高频词会出现十几次，数值远远盖过了只出现 1 次但决定类别的诈骗关键词 `"中奖"`、`"prize"`！

**TF-IDF（词频—逆文档频率）**用两个因子的乘积修正了这一失衡——**在当前这篇文档里出现越多越重要（TF 高），但在全库其他文档里到处都有的词越不稀罕（IDF 低）**：

1. **词频 $\operatorname{TF}(t, d)$**：词 $t$ 在文档 $d$ 中出现的次数（或归一化为占文档 $d$ 总词数的比例 $\frac{n_{t, d}}{\sum_{t'} n_{t', d}}$）；
2. **逆文档频率 $\operatorname{IDF}(t)$**：设语料库共有 $N$ 篇文档，其中包含词 $t$ 的文档篇数为 $\operatorname{df}(t)$，标准定义为：

   $$
   \operatorname{IDF}(t) = \log_{10} \frac{N}{\operatorname{df}(t)}, \qquad \operatorname{TF\text{-}IDF}(t, d) = \operatorname{TF}(t, d) \times \operatorname{IDF}(t)
   $$

   （工程提示：为防止新词 $\operatorname{df}(t)=0$ 除零，以及防止全库每篇都有的词 $\log(N/N)=0$ 被抹零，`scikit-learn` 的 `TfidfVectorizer` 默认使用平滑公式 $\operatorname{IDF}_{\text{sklearn}}(t) = \ln\frac{1+N}{1+\operatorname{df}(t)} + 1$，算完后再对整篇文档向量做 $L_2$ 单位模长归一化。）

我们拿一个 3 篇文档的迷你语料库，按标准公式亲手算一遍：

- $d_1$: `"free prize today"`（共 3 词）
- $d_2$: `"meeting today"`（共 2 词）
- $d_3$: `"project meeting today"`（共 3 词）

现在比较 $d_1$ 里的两个词 `"today"` 和 `"prize"`（各出现 1 次，归一化 $\operatorname{TF}$ 均为 $1/3$）：

- 对 `"today"`：在全部 $N=3$ 篇文档里都出现了（$\operatorname{df}=3$），$\operatorname{IDF}(\text{today}) = \log_{10}(3/3) = \log_{10}(1) = 0 \implies \operatorname{TF\text{-}IDF} = 0$！全库通用词直接归零！
- 对 `"prize"`：只在 $1$ 篇文档里出现（$\operatorname{df}=1$），$\operatorname{IDF}(\text{prize}) = \log_{10}(3/1) \approx 0.477 \implies \operatorname{TF\text{-}IDF} = \frac{1}{3} \times 0.477 \approx 0.159$！核心垃圾特征词凸显出来！

## 朴素贝叶斯与第三次作业（垃圾短信分类）实战

拿到文本特征后，除了喂给逻辑回归或线性 SVM，NLP 里还有一个训练速度极快、小样本表现稳健的生成式基准分类器——**朴素贝叶斯（Naive Bayes）**。

### 条件独立假设与拉普拉斯平滑（防零概率一票否决）

给定一条由词序列 $(w_1, w_2, \dots, w_m)$ 组成的短信，属于类别 $c \in \{\text{spam}, \text{ham}\}$ 的后验概率由贝叶斯公式给出：

$$
P(c \mid w_1, \dots, w_m) = \frac{P(c) \, P(w_1, \dots, w_m \mid c)}{P(w_1, \dots, w_m)} \propto P(c) \prod_{k=1}^{m} P(w_k \mid c)
$$

分母对两个类别一样大不用算；“**朴素（Naive）**”二字就体现在右边那一步——假设**在给定类别 $c$ 的条件下，短信里各个词的出现彼此独立**，从而把联合概率直接拆成单字条件概率连乘。

但连乘立刻引出一个工程漏洞：假设测试短信是 `"free prize meeting"`，其中 `"meeting"` 在历史垃圾短信（`spam`）里恰好一次都没出现过（计数为 $0$），而 `"free"` 和 `"prize"` 出现了几百次。如果不做平滑，$P(\text{meeting} \mid \text{spam}) = 0$，**连乘里只要混进一个 $0$，整串乘积瞬间归零**，导致这条满是免费中奖字眼的短信被误判为正常短信！

解决方法叫**拉普拉斯平滑（Laplace Smoothing / 加 1 平滑）**：分子给每个词的计数默认加 $1$，分母同步加上去重总词表大小 $\lvert V \rvert$（保证该类下所有词的概率加起来依然严格等于 $1$）：

$$
P(w_k \mid c) = \frac{\operatorname{count}(w_k, c) + 1}{\sum_{w \in V} \operatorname{count}(w, c) + \lvert V \rvert}
$$

### 第三次作业 SMSSpamCollection 规范实现

本课第三次作业使用 `SMSSpamCollection.txt` 数据集（共 5574 条英文短信，制表符 `\t` 分隔类别 `ham/spam` 与正文）。作业原指导书为了简化演示，直接拿全量数据做 `fit_transform` 后手输两条句子看输出；如果要写出严谨可复现的实验报告，应当**先分层切分训练/测试集，并且只用训练集 `fit` 词表（测试集只调 `.transform`！）**，下面把 TF-IDF + 逻辑回归与多项式朴素贝叶斯写在一起对比：

```python
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline
from sklearn.metrics import classification_report

# 1. 读取制表符分隔的短信数据（第 0 列标签 ham/spam，第 1 列短信文本）
df = pd.read_csv("SMSSpamCollection.txt", delimiter="\t", header=None, names=["label", "text"])
X_train, X_test, y_train, y_test = train_test_split(
    df["text"], df["label"], test_size=0.2, random_state=42, stratify=df["label"]
)

# 2. 方案 A：TF-IDF + 逻辑回归（作业默认要求）；方案 B：TF-IDF + 拉普拉斯平滑朴素贝叶斯 (alpha=1.0)
lr_pipe = make_pipeline(TfidfVectorizer(), LogisticRegression(max_iter=200))
nb_pipe = make_pipeline(TfidfVectorizer(), MultinomialNB(alpha=1.0))

lr_pipe.fit(X_train, y_train)
print(classification_report(y_test, lr_pipe.predict(X_test)))

# 3. 对新短信预测（Pipeline 内部自动对新文本执行 transform 而非 fit_transform！）
sample = ["You are awarded a SiPix Digital Camera! call 09061221061 from landline."]
print("预测类别:", lr_pipe.predict(sample))   # 输出: ['spam']
```

**思考与小练**：迷你训练集共有 4 条已分词短信，总去重词表为 $V = \{\text{free}, \text{win}, \text{lunch}, \text{meeting}\}$（即 $\lvert V \rvert = 4$）：

- `spam` 类（共 2 条）：`"free win"`，`"free free win"`（`spam` 类总词数 $= 5$，其中 `free`: 3 次，`win`: 2 次，`lunch`: 0 次，`meeting`: 0 次）；
- `ham` 类（共 2 条）：`"lunch meeting"`，`"meeting"`（`ham` 类总词数 $= 3$，其中 `free`: 0 次，`win`: 0 次，`lunch`: 1 次，`meeting`: 2 次）。

现在收到一条新短信 `"free meeting"`，请使用**拉普拉斯加 1 平滑**朴素贝叶斯手算出它在 `spam` 和 `ham` 下的未归一化后验乘积得分，判断它会被归入哪一类！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先算先验概率 $P(\text{spam}) = P(\text{ham}) = 2/4 = 0.5$；再按拉普拉斯公式：分子 $=$ 该词在该类出现次数 $+ 1$，分母 $=$ 该类总词数 $+ \lvert V \rvert$（注意 `spam` 分母是 $5 + 4 = 9$，`ham` 分母是 $3 + 4 = 7$！）。

**完整解答**：

1. **计算先验概率**：$P(\text{spam}) = 0.5,\quad P(\text{ham}) = 0.5$。
2. **计算 `spam` 分支条件概率与乘积**：
   - $P(\text{free} \mid \text{spam}) = \frac{3 + 1}{5 + 4} = \frac{4}{9}$；
   - $P(\text{meeting} \mid \text{spam}) = \frac{0 + 1}{5 + 4} = \frac{1}{9}$（原本为 $0$，平滑后保住了非零微弱概率！）；
   - `spam` 得分：$S_{\text{spam}} = 0.5 \times \frac{4}{9} \times \frac{1}{9} = \frac{2}{81} \approx 0.0247$。
3. **计算 `ham` 分支条件概率与乘积**：
   - $P(\text{free} \mid \text{ham}) = \frac{0 + 1}{3 + 4} = \frac{1}{7}$；
   - $P(\text{meeting} \mid \text{ham}) = \frac{2 + 1}{3 + 4} = \frac{3}{7}$；
   - `ham` 得分：$S_{\text{ham}} = 0.5 \times \frac{1}{7} \times \frac{3}{7} = \frac{1.5}{49} = \frac{3}{98} \approx 0.0306$。
4. **分类结论**：由于 $0.0306 > 0.0247$，模型将该短信判为 **`ham`（正常短信）**。

**易错提醒**：拉普拉斯平滑分母加的是**全局去重词表大小 $\lvert V \rvert = 4$**，绝不是该类自己出现过的词种数（`2`）！另外真实工程中一条短信几十个词，几十个小于 $1$ 的小数连乘会触发浮点数下溢变成 `0.0`，因此代码里一律取对数把连乘变成连加：$\ln P(c) + \sum_k \ln P(w_k \mid c)$。

</details>

## 从 One-Hot 到 Word2Vec 分布式词向量

无论是词袋还是独热编码（**One-Hot**，给 5 万词表里的第 $i$ 个词一个只有第 $i$ 位为 $1$、其余 $49999$ 位全为 $0$ 的超长稀疏向量），都有一个共同缺陷：**任意两个不同词的 One-Hot 向量内积恒为 $0$（互相垂直正交）**！在机器眼里，`"苹果"` 和 `"橙子"` 的距离，与 `"苹果"` 和 `"微积分"` 的距离一模一样，无法计算语义相似性。

语言学中有一条**分布假说**：“上下文相似的词，语义也相似”（比如 `"他喜欢吃___"` 空格里常填苹果、橙子、香蕉）。2013 年 Mikolov 等人提出的 **Word2Vec** 利用一个浅层神经网络，通过自监督“猜词任务”，把每个词压缩成只有 $100$～$300$ 维的**低维连续稠密向量（Word Embedding）**，包含两种对称训练架构：

- **CBOW（连续词袋模型）**：“**拿周围上下文词，猜中间被挖掉的中心词**”（如输入 `["他", "喜欢", "苹果"]` 预测中间的 `"吃"`）；
- **Skip-gram（跳字模型）**：“**拿中间那一个中心词，反过来预测它左右窗口里的上下文词**”（如输入 `"吃"` 预测周围的 `"喜欢"`、`"苹果"`）。

训练完成后，用两个词向量夹角的**余弦相似度**就能直接量出语义远近：

$$
\cos(\boldsymbol{u}, \boldsymbol{v}) = \frac{\boldsymbol{u}^\top \boldsymbol{v}}{\lVert \boldsymbol{u} \rVert_2 \, \lVert \boldsymbol{v} \rVert_2} \in [-1, 1]
$$

课件展示的结果里，`"苹果"` 与 `"橙子"` 余弦相似度高达 $0.98$，还能体现出向量空间平行类比：$\boldsymbol{v}(\text{国王}) - \boldsymbol{v}(\text{男人}) + \boldsymbol{v}(\text{女人}) \approx \boldsymbol{v}(\text{王后})$。配合词向量矩阵，深度学习情感分类衍生出了三条主流路线：用宽 $2, 3, 4$ 一维卷积核扫局部短语的 **TextCNN**、左右双向扫描拼上下文的 **BiLSTM**，以及在句首插 `[CLS]` 标记用多层 Transformer 提取动态语境向量的预训练模型（如 **BERT / ERNIE**——顺带解决了静态 Word2Vec 里多义词 `"苹果"` 手机和水果共用同一个固定向量的局限）。

## 从 Seq2Seq 定长瓶颈到注意力机制（Attention）引出

如果要做机器翻译或对话生成（输入一句英文 $x_1, \dots, x_m$，输出一句中文 $y_1, \dots, y_{T'}$），单靠分类器不够用了，于是诞生了 **Seq2Seq（编码器—解码器 Encoder-Decoder）**架构：编码器（如 RNN/LSTM）把整句英文从头读到尾，浓缩进最后一个时间步的定长语义向量 $\boldsymbol{c}$；解码器再拿着这唯一一个向量 $\boldsymbol{c}$ 逐词吐出中文翻译。

瓶颈很快暴露：**不管输入是 5 个词的短句，还是 500 个词的长难句，编码器都得硬塞进同一个几百维的定长向量 $\boldsymbol{c}$ 里！** 句子稍长，开头的信息早被挤丢了。

怎么解决？想一想人类做笔译时的真实动作：我们不会把一整页英文背下来闭上眼睛默写中文，而是**每写一个中文字，眼睛就回过头去扫一眼英文原句里跟当前这个字最相关的那两个单词**。

这就是**注意力机制（Attention Mechanism）**的直觉：解码器每生成一步，都拿当前状态当成一个**查询（Query）**，回头去和输入序列所有位置的**键（Key）**算相关性打分，归一化成概率权重后，对各位置的**值（Value）**做动态加权求和——打破了单一固定向量 $\boldsymbol{c}$ 的信息瓶颈：

![查询与键计算相关性，再按权重汇总值](/images/academics/freshman-ai-intro/attention-qkv.svg)

一旦有了这套“任意两个位置直接比对查表”的机制，人们紧接着问出了一个关键问题：**既然注意力自己就能直接抓取远距离关联，干嘛还要保留拖慢并行速度的 RNN 循环结构？** 下一讲我们就亲手拆开完全抛弃循环的 **Transformer** 与 **GPT** 大模型。

**思考与小练**：已知三个二维词向量分别为 $\boldsymbol{v}_{\text{猫}} = (3, 4)$，$\boldsymbol{v}_{\text{虎}} = (6, 8)$，$\boldsymbol{v}_{\text{桌}} = (4, -3)$。请手算 $\cos(\boldsymbol{v}_{\text{猫}}, \boldsymbol{v}_{\text{虎}})$ 与 $\cos(\boldsymbol{v}_{\text{猫}}, \boldsymbol{v}_{\text{桌}})$，并说明为什么衡量词向量语义相似性优先用余弦相似度而非欧氏距离？

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：分别算出三个向量的模长 $\lVert \boldsymbol{v}_{\text{猫}} \rVert = 5,\; \lVert \boldsymbol{v}_{\text{虎}} \rVert = 10,\; \lVert \boldsymbol{v}_{\text{桌}} \rVert = 5$ 及两对点积，观察共线但模长差两倍时的表现。

**完整解答**：

1. **计算余弦相似度**：
   - 猫与虎：$\cos(\boldsymbol{v}_{\text{猫}}, \boldsymbol{v}_{\text{虎}}) = \frac{3\times 6 + 4\times 8}{\sqrt{3^2+4^2}\cdot\sqrt{6^2+8^2}} = \frac{18 + 32}{5 \times 10} = \frac{50}{50} = 1.0$（方向一致，语义同源）；
   - 猫与桌：$\cos(\boldsymbol{v}_{\text{猫}}, \boldsymbol{v}_{\text{桌}}) = \frac{3\times 4 + 4\times(-3)}{5 \times 5} = \frac{0}{25} = 0.0$（正交无关）。
2. **对比欧氏距离**：若改算欧氏距离，$\lVert \boldsymbol{v}_{\text{猫}} - \boldsymbol{v}_{\text{虎}} \rVert = \sqrt{(-3)^2 + (-4)^2} = 5$，而 $\lVert \boldsymbol{v}_{\text{猫}} - \boldsymbol{v}_{\text{桌}} \rVert = \sqrt{(-1)^2 + 7^2} = \sqrt{50} \approx 7.07$——仅仅因为“猫”在语料里出现频次不同导致向量模长差了一倍，欧氏距离就拉开到了 $5$；而余弦相似度除以了各自模长，只纯粹度量**语义方向夹角**，不受词频引起的模长缩放干扰。

**易错提醒**：第三次作业对短信测试集提取特征时，必须写 `X_test_vec = vectorizer.transform(X_test)`，**千万不能写成 `vectorizer.fit_transform(X_test)`**！否则测试集会自己重新建一张词表，原本第 15 列代表 `"prize"`，在测试集新词表里第 15 列可能变成了 `"hello"`，喂进已训好的分类器会导致特征列错位！

</details>

**思考与小练**：某语料库共有 $N = 1000$ 篇科技新闻文档。在一篇总词数为 $100$ 的文档 $d$ 中，虚词 `"的"` 出现了 $10$ 次（且全库 $1000$ 篇新闻里每篇都有 `"的"`），专业词 `"量子"` 仅出现了 $2$ 次（全库只有 $10$ 篇新闻包含 `"量子"`）。请按标准公式 $\operatorname{TF}(t,d) = \frac{n_{t,d}}{100}$、$\operatorname{IDF}(t) = \log_{10}\frac{N}{\operatorname{df}(t)}$ 手算出 `"的"` 和 `"量子"` 在文档 $d$ 中的 TF-IDF 权重！

<details class="exam-answer">
<summary>先自己试一下，再展开看推导与解答</summary>

**思路切入**：先分别算两词的归一化词频 $\operatorname{TF}$，再算以 $10$ 为底的对数 $\log_{10}(1000 / \operatorname{df})$ 相乘。

**完整解答**：

1. **虚词 `"的"`**：
   - $\operatorname{TF}(\text{的}, d) = \frac{10}{100} = 0.10$；
   - $\operatorname{IDF}(\text{的}) = \log_{10}\frac{1000}{1000} = \log_{10}(1) = 0$；
   - $\operatorname{TF\text{-}IDF}(\text{的}, d) = 0.10 \times 0 = 0$。
2. **关键词 `"量子"`**：
   - $\operatorname{TF}(\text{量子}, d) = \frac{2}{100} = 0.02$；
   - $\operatorname{IDF}(\text{量子}) = \log_{10}\frac{1000}{10} = \log_{10}(100) = 2$；
   - $\operatorname{TF\text{-}IDF}(\text{量子}, d) = 0.02 \times 2 = 0.04$。

虽然 `"的"` 的词频是 `"量子"` 的 $5$ 倍，但乘上逆文档频率后，主题词 `"量子"` 获得了显著非零权重，而无信息虚词被完全过滤。

**易错提醒**：看清题目指定的对数底数是 $\log_{10}$、自然对数 $\ln$ 还是 $\log_2$——不同教材底数常数因子不同，但权重相对比值排序完全一致。

</details>
