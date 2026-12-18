---
title: "Setting Up a JavaScript / TypeScript Development Environment in VSCode"
date: 2026-03-12
excerpt: "A complete walkthrough of setting up Node.js, npm, TypeScript, and VSCode on Windows — including a fix for the EPERM permission error."
layout: single
author_profile: true
categories:
  - Blog
tags:
  - TypeScript
  - JavaScript
  - VSCode
  - Node.js
---

## 一、环境背景

学习 **JavaScript / TypeScript** 时，需要先搭建一套完整的开发环境，涉及以下工具：

- **Node.js** —— JavaScript 运行时
- **npm** —— 包管理器
- **TypeScript** —— 带类型系统的 JavaScript 超集
- **VSCode** —— 代码编辑器

本文记录在 **Windows + VSCode** 环境下，从安装 Node.js 到创建并运行第一个 TypeScript 项目的完整过程。

---

## 二、安装 Node.js

首先到 Node.js 官网下载安装包：<https://nodejs.org>

安装完成后，在终端中验证版本：

```bash
node -v
# v24.14.0
```

```bash
npm -v
# 11.9.0
```

两个命令都能正常输出版本号，说明 Node 环境安装成功。

---

## 三、创建 TypeScript 项目

![创建 TypeScript 项目](/assets/blog_picture/ts-project-init.webp){: loading="lazy"}

### 1. 创建项目文件夹

```bash
mkdir ts_project
cd ts_project
```

### 2. 初始化 npm 项目

```bash
npm init -y
```

该命令会自动生成 `package.json`，它是 Node 项目的配置文件：

```json
{
  "name": "ts_project",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "license": "ISC",
  "type": "commonjs"
}
```

### 3. 本地安装 TypeScript

```bash
npm install typescript --save-dev
```

安装成功后，终端会显示 `added 1 package in 1s`，此时项目结构如下：

```text
ts_project
├── node_modules
│   └── typescript
├── package.json
└── package-lock.json
```

说明 TypeScript 已成功安装到当前项目中。

---

## 四、验证 TypeScript 环境

### 1. 查看编译器版本

```bash
npx tsc -v
# Version 5.x.x
```

能正常输出版本号，说明 TypeScript 编译器可用。

### 2. 创建测试文件

新建 `index.ts`，写入以下代码：

```ts
function add(a: number, b: number): number {
  return a + b;
}

console.log(add(2, 5));
```

### 3. 编译为 JavaScript

```bash
npx tsc index.ts
```

编译成功后，会在同目录下生成 `index.js`。

### 4. 运行程序

```bash
node index.js
# 7
```

输出 `7`，说明：

- TypeScript 编译正常
- Node.js 运行正常
- 项目环境配置成功

---

## 五、完整环境测试

以下命令全部运行成功，即说明环境配置完成：

```bash
node -v        # v24.14.0
npm -v         # 11.9.0
npx tsc -v     # Version 5.x.x
node index.js  # 7
```

---

## 六、最终项目结构

完成配置后，项目结构如下：

```text
ts_project
├── node_modules
├── index.ts
├── index.js
├── package.json
└── package-lock.json
```

---

## 七、问题解决：EPERM 权限错误

执行 `npm install typescript --save-dev` 时，有时会出现 EPERM 权限错误：

![npm 安装时的 EPERM 权限错误](/assets/blog_picture/ts-npm-eperm-error.webp){: loading="lazy"}

**原因**：当前用户没有 `Program Files` 目录的写入权限。Windows 默认对该目录进行了权限限制，安装 npm 依赖时可能因此被拒绝访问。
{: .notice--warning}

**解决方法**：以管理员身份打开 PowerShell，进入项目目录后重新执行安装：

```powershell
cd D:\vscode_project\JavaScriptProject\jsLearning\ts_project
npm install typescript
```

成功状态参考：

```text
Windows PowerShell
版权所有（C） Microsoft Corporation。保留所有权利。

安装最新的 PowerShell，了解新功能和改进！https://aka.ms/PSWindows

(base) PS C:\WINDOWS\system32> cd D:\vscode_project\JavaScriptProject\jsLearning\ts_project
(base) PS D:\vscode_project\JavaScriptProject\jsLearning\ts_project> npm install typescript

added 1 package in 1s
```

---

## 八、总结

本文完成了以下环境配置：

1. 安装 Node.js 和 npm
2. 创建 TypeScript 项目
3. 本地安装 TypeScript
4. 编译并运行 TypeScript 程序

通过以上步骤，即可搭建一套完整的 **JavaScript / TypeScript 开发环境**。

运行效果：

![TypeScript 项目运行效果](/assets/blog_picture/ts-project-run-result.webp){: loading="lazy"}
