---
title: 强化学习基础
description: 从 MDP 到策略梯度，把强化学习里那几个反复出现但容易糊弄过去的概念理一遍。
date: 2026-11-10
tags: ['强化学习', '基础']
lang: zh
series: rl
order: 0
---

这套笔记是我重新过一遍强化学习基础的产物。不追求覆盖全，只记录**我自己卡过的地方**。

## 为什么要有强化学习

监督学习假设有标准答案。但很多问题没有——下棋时这一步是不是好棋，只有下完才知道；机器人走这一步对不对，要等撞墙了才反馈。

强化学习处理的就是这种**延迟的、稀疏的、由环境给出的**反馈。

## MDP：把问题形式化

一个马尔可夫决策过程由五元组构成：

$$
(\mathcal{S}, \mathcal{A}, P, R, \gamma)
$$

| 符号 | 含义 | 容易搞混的地方 |
|---|---|---|
| $\mathcal{S}$ | 状态空间 | 状态是不是**马尔可夫**的，决定了问题难度 |
| $\mathcal{A}$ | 动作空间 | 连续动作和离散动作的方法差别很大 |
| $P(s' \mid s, a)$ | 转移概率 | 环境是否已知，决定用 model-free 还是 model-based |
| $R(s, a)$ | 奖励函数 | 设计奖励是最难也最容易被低估的部分 |
| $\gamma$ | 折扣因子 | 不只是为了数学收敛，也编码了"多看重未来" |

### 马尔可夫性是个假设

$P(s_{t+1} \mid s_t, a_t) = P(s_{t+1} \mid s_0, a_0, \dots, s_t, a_t)$

现实里状态往往**不满足**这个假设——你看到的图像帧不含速度信息，单帧就不是完整状态。

工程上的做法是把历史堆叠起来（比如连续 4 帧作为状态），或者用 RNN/Transformer 隐式编码历史。本质都是在**人为构造一个近似马尔可夫的状态**。

## 值函数：量化"多好"

### 状态价值

$$
V^\pi(s) = \mathbb{E}_\pi\left[\sum_{t=0}^{\infty} \gamma^t r_t \mid s_0 = s\right]
$$

意思是：从状态 $s$ 出发，按策略 $\pi$ 走到结束，折扣累积奖励的期望。

### 动作价值

$$
Q^\pi(s,a) = \mathbb{E}_\pi\left[\sum_{t=0}^{\infty} \gamma^t r_t \mid s_0 = s, a_0 = a\right]
$$

$Q$ 比 $V$ 多知道"第一步做了什么"。这个区别在**策略改进**时很关键——有 $Q$ 就能直接取 $\arg\max_a Q(s,a)$，只有 $V$ 还得知道转移模型才能选动作。

### 贝尔曼方程

$$
V^\pi(s) = \sum_a \pi(a \mid s) \sum_{s'} P(s' \mid s, a)\left[R(s,a) + \gamma V^\pi(s')\right]
$$

这个式子的直觉是**递归**：现在的价值 = 即时奖励 + 折扣后的下一步价值。几乎所有 RL 算法都是它的某种近似或采样版本。

## 两条技术路线

### 基于值（Value-based）

学 $Q$，然后隐式得到策略（选 $Q$ 最大的动作）。

- 代表：Q-learning、DQN
- 优点：样本效率相对高，离策略（off-policy）
- 局限：**连续动作空间基本没法用**，因为要对动作求 $\arg\max$

### 基于策略（Policy-based）

直接参数化 $\pi_\theta(a \mid s)$，用梯度上升优化期望回报。

- 代表：REINFORCE、PPO
- 优点：天然支持连续动作、可以学随机策略
- 局限：方差大、样本效率低

### Actor-Critic：两者结合

Actor 学策略，Critic 学值函数给 Actor 提供基线以降低方差。这是现代主流方法的骨架——包括 PPO、SAC，以及大模型 RLHF 里用的那些。

## 策略梯度：核心推导

目标函数：

$$
J(\theta) = \mathbb{E}_{\tau \sim \pi_\theta}\left[R(\tau)\right]
$$

关键技巧是**对数导数**（log-derivative trick）：

$$
\nabla_\theta J(\theta) = \mathbb{E}_{\tau \sim \pi_\theta}\left[R(\tau) \nabla_\theta \log \pi_\theta(\tau)\right]
$$

展开后：

$$
\nabla_\theta J(\theta) = \mathbb{E}\left[\sum_t \nabla_\theta \log \pi_\theta(a_t \mid s_t) \cdot G_t\right]
$$

### 为什么要减基线

直接用 $G_t$（从 $t$ 开始的累积回报）方差极大。减去一个基线 $b(s_t)$ 不改变期望，但显著降低方差：

$$
\nabla_\theta J(\theta) = \mathbb{E}\left[\sum_t \nabla_\theta \log \pi_\theta(a_t \mid s_t) \cdot (G_t - b(s_t))\right]
$$

最常用的基线就是 $V(s_t)$。这样 $(G_t - V(s_t))$ 就有了"优势"的含义——**这个动作比平均水平好多少**。

> 这一点在大模型 RL 里也成立：GRPO 用组内均值做基线，本质就是找不到好的 $V$ 时的替代方案。

## 我卡住过的地方

1. **on-policy 和 off-policy 的边界**：PPO 名义上是 on-policy，但用了重要性采样做多轮更新，实际介于两者之间
2. **折扣因子的作用**：不只是数学收敛需要，$\gamma$ 小等价于「短视」，会改变最优策略本身
3. **奖励塑形**：手工设计中间奖励能加速学习，但很容易引入非预期的行为（reward hacking）

---

下一篇打算写 [PPO 的细节](/blog/rl) —— 尤其是 clip 那部分为什么有效。
