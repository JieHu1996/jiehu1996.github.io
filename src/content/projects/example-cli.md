---
title: 一个小型 CLI 工具
summary: 把每天重复的十分钟手动操作压缩成一条命令，顺便练习了打包和发布流程。
order: 90
stack: ['Node.js', 'TypeScript', 'GitHub Actions']
year: 2025
repo: https://github.com/yourname/example-cli
---

## 背景

团队每周都要手动核对几份配置文件的差异，容易漏。

## 做法

用 Node 写了个小 CLI，读取配置、做 diff、生成报告；用 GitHub Actions 做多平台构建和 npm 发布。

## 结果

单次核对时间从约 10 分钟降到 30 秒，也在过程中踩完了 npm 发包和跨平台二进制分发的坑。
