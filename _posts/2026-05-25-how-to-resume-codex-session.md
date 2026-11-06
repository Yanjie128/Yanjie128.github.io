---
title: "Resuming Codex CLI Sessions in WSL"
date: 2026-05-25
excerpt: "How to pick up previous Codex CLI conversations in WSL — codex resume, codex continue, --all, and why Windows and WSL sessions don't share state."
layout: single
author_profile: true
categories:
  - Blog
tags:
  - Codex
  - WSL
  - CLI
---

在 WSL 中继续之前的 Codex CLI 对话，通常直接使用下面几个命令即可。

## 基本命令

打开历史会话选择器，从中选择之前的对话继续：

```bash
codex resume
```

直接继续最近一次会话：

```bash
codex resume --last
```

或者使用新版命令，继续当前目录最近的会话：

```bash
codex continue
```

参考：[Codex CLI Resume, Continue, and Save Chat Explained](https://www.verdent.ai/zh-CN/guides/codex-cli-resume-continue-save-chat)

---

## 看不到之前的会话？

在 WSL 下"看不到之前的会话"，通常是以下几个原因。

### 1. 当前目录不对（最常见）

新版 Codex 会按当前工作目录过滤历史会话。解决方法：

```bash
codex resume --all
```

这样会显示所有历史会话，无论它们是在哪个目录创建的。

参考：[Resume a previous session not working on WSL Ubuntu #6927](https://github.com/openai/codex/issues/6927)

### 2. Windows 和 WSL 的会话不共享

Windows 原生安装的 Codex 和 WSL 中安装的 Codex 是互相独立的：

- 会话目录不同
- 配置不同
- 登录状态也可能不同

WSL 默认会话目录是 `~/.codex/sessions/`，里面保存了所有聊天记录（jsonl 文件）。可以这样查看：

```bash
ls ~/.codex/sessions/
```

参考：[Windows 通过 WSL 配置 Codex CLI](https://blog.csdn.net/m0_63223824/article/details/160217414)

### 3. 指定 session id 继续

如果你知道 session id，可以直接恢复：

```bash
codex continue <session-id>
# 或者
codex resume <session-id>
```

session id 可以在 `~/.codex/sessions/` 目录中找到。

---

## 推荐工作流（WSL）

平时建议在项目目录里启动：

```bash
cd 你的项目目录
codex
```

下次继续：

```bash
cd 同一个项目目录
codex continue
```

这样最稳定。

---

## 延伸阅读

以下主题在 WSL 开发中都很实用，后续会陆续整理：

- 如何让 VS Code + WSL 共用 Codex 会话
- 如何把 Windows 的 Codex 会话迁移到 WSL
- 如何搜索历史聊天内容
- 如何导出 Codex 对话为 Markdown
- 如何自动恢复上次 session
