---
title: "Solving My Bachelor Thesis Workflow with LaTeX"
date: 2026-03-12
excerpt: "How I initialized the HeuThesis template in VSCode for my bachelor thesis — and how to fix the common \"I can't find file main.tex\" error."
layout: single
author_profile: true
categories:
  - Blog
tags:
  - LaTeX
  - Thesis
  - VSCode
---

最近准备使用 LaTeX 完成本科毕业设计。学校提供的开源 LaTeX 模板不太容易入门，因此通过这篇博客记录如何初始化毕设模板。

## 一、准备工作

- VSCode
- 下载 [清华源 texlive2026.iso](https://mirrors.tuna.tsinghua.edu.cn/CTAN/systems/texlive/Images/)
- VSCode 插件 [LaTeX Workshop](https://marketplace.visualstudio.com/items?itemName=James-Yu.latex-workshop)
- 学校的 LaTeX 模板，本文采用 [HEU LaTeX 主题（HeuThesis）](https://github.com/Li-Wenhui/HeuThesis)

关于 texlive2026.iso 的安装，网上有很多参考资料，这里不再赘述。需要注意：

- 修改安装根目录，我选择的是 D 盘
- 取消勾选安装 TeXworks 前端
- 在 Advanced 中选择中文、英文或其他需要的语言

> 希望这篇博客对你的毕业设计有所帮助。

---

## 二、VSCode LaTeX 配置

要在 VSCode 中配置 LaTeX，需要打开设置中的 `settings.json`，加入以下内容：

```json
{
  "latex-workshop.latex.autoBuild.run": "never",
  "latex-workshop.showContextMenu": true,
  "latex-workshop.intellisense.package.enabled": true,
  "latex-workshop.message.error.show": false,
  "latex-workshop.message.warning.show": false,
  "latex-workshop.latex.tools": [
    {
      "name": "xelatex",
      "command": "xelatex",
      "args": [
        "-synctex=1",
        "-interaction=nonstopmode",
        "-file-line-error",
        "%DOCFILE%"
      ]
    },
    {
      "name": "pdflatex",
      "command": "pdflatex",
      "args": [
        "-synctex=1",
        "-interaction=nonstopmode",
        "-file-line-error",
        "%DOCFILE%"
      ]
    },
    {
      "name": "latexmk",
      "command": "latexmk",
      "args": [
        "-synctex=1",
        "-interaction=nonstopmode",
        "-file-line-error",
        "-pdf",
        "-outdir=%OUTDIR%",
        "%DOCFILE%"
      ]
    },
    {
      "name": "bibtex",
      "command": "bibtex",
      "args": [
        "%DOCFILE%"
      ]
    }
  ],
  "latex-workshop.latex.recipes": [
    {
      "name": "XeLaTeX",
      "tools": ["xelatex"]
    },
    {
      "name": "PDFLaTeX",
      "tools": ["pdflatex"]
    },
    {
      "name": "BibTeX",
      "tools": ["bibtex"]
    },
    {
      "name": "LaTeXmk",
      "tools": ["latexmk"]
    },
    {
      "name": "xelatex -> bibtex -> xelatex*2",
      "tools": ["xelatex", "bibtex", "xelatex", "xelatex"]
    },
    {
      "name": "pdflatex -> bibtex -> pdflatex*2",
      "tools": ["pdflatex", "bibtex", "pdflatex", "pdflatex"]
    }
  ],
  "latex-workshop.latex.clean.fileTypes": [
    "*.aux", "*.bbl", "*.blg", "*.idx", "*.ind", "*.lof", "*.lot",
    "*.out", "*.toc", "*.acn", "*.acr", "*.alg", "*.glg", "*.glo",
    "*.gls", "*.ist", "*.fls", "*.log", "*.fdb_latexmk"
  ],
  "latex-workshop.latex.autoClean.run": "onFailed",
  "latex-workshop.latex.recipe.default": "lastUsed",
  "latex-workshop.view.pdf.internal.synctex.keybinding": "double-click"
}
```

---

## 三、HeuThesis 模板初始化与编译

在下载并解压 **HeuThesis LaTeX 论文模板**之后，需要进行一次初始化操作才能正常编译毕业论文。下面介绍完整的初始化流程。

### 1. 解压模板并打开项目

首先下载 HeuThesis 模板压缩包，并将其解压到本地目录。解压完成后，使用 VSCode 打开该文件夹（**File → Open Folder**），选择解压后的 `heuthesis-master` 目录。

### 2. 打开终端

在 VSCode 中打开终端（**Terminal → New Terminal**）。此时终端的工作目录应该位于项目根目录 `heuthesis-master`。

### 3. 生成模板类文件

在项目根目录中可以看到 `heuthesis.ins` 文件，它用于生成论文模板的核心类文件 `heuthesisbook.cls`。在终端中运行：

```bash
cd heuthesis-master
xelatex heuthesis.ins
```

执行完成后会生成 `heuthesisbook.cls`，该 `.cls` 文件是论文模板正常编译所必需的。

### 4. 进入示例论文目录

模板中提供了示例论文，路径为 `examples/book/bachelor`。在终端中进入该目录：

```bash
cd examples/book/bachelor
```

### 5. 编译论文示例

该目录下的论文主文件是 `main.tex`，使用 `xelatex` 进行编译：

```bash
xelatex main.tex
```

编译成功后会生成 `main.pdf`，此时即可打开 PDF 预览论文效果。

### 6. 初始化完成

至此，HeuThesis 模板的初始化步骤基本完成。后续只需在 `main.tex` 及相关章节文件中修改内容，即可开始撰写自己的毕业论文。

---

## 四、常见报错：`I can't find file main.tex`

在使用 HeuThesis 时，很多人在 VSCode 终端编译会遇到类似报错：

```text
! I can't find file 'main.tex'.
```

或者：

```text
! I can't find file 'heuthesis.ins'.
```

### 1. 问题现象

在 VSCode 终端运行 `xelatex main.tex`，终端报错如上，如下图所示：

![I can't find file 报错示例](/assets/blog_picture/latex-cant-find-file-error.webp){: loading="lazy"}

### 2. 问题原因

这个问题**几乎 100% 是因为当前终端路径不正确**。HeuThesis 模板的目录结构如下：

```text
HeuThesis-master
│
└─ heuthesis-master
    ├─ heuthesis.ins
    └─ examples
        ├─ art
        └─ book
            └─ bachelor
                ├─ main.tex
                ├─ thesis.tex
                ├─ reference.bib
                └─ figures
```

`main.tex` 的实际位置是 `heuthesis-master/examples/book/bachelor/main.tex`。如果你在上层目录执行编译，LaTeX 自然找不到文件。

### 3. 解决方法

**方法一：进入正确目录（推荐）**

先进入 `main.tex` 所在目录，然后编译：

```bash
cd examples/book/bachelor
xelatex main.tex
```

完整示例：

```bash
cd D:\Mi Yanjie\Documents\HeuThesis-master\heuthesis-master\examples\book\bachelor
xelatex main.tex
```

成功编译的终端界面参考：

![成功编译的终端界面](/assets/blog_picture/latex-compile-success.webp){: loading="lazy"}

**方法二：直接指定路径**

也可以直接编译指定路径，但不推荐：

```bash
xelatex examples/book/bachelor/main.tex
```

### 4. HeuThesis 正确编译流程

论文模板一般需要**多次编译**：

```bash
xelatex -shell-escape main.tex
bibtex main
xelatex -shell-escape main.tex
xelatex -shell-escape main.tex
splitindex main -- -s heuthesis.ist  # 自动生成索引
xelatex -shell-escape main.tex
```

### 5. VSCode 一键编译

如果安装了 **LaTeX Workshop 插件**，可以直接一键编译（快捷键 `Ctrl + Alt + B`），默认流程为：

```text
xelatex → bibtex → xelatex → xelatex
```

这样就不用每次手动输入命令。

### 6. 常见错误总结

| 错误 | 原因 | 解决方法 |
|------|------|----------|
| `I can't find file main.tex` | 终端路径不对 | 进入 `main.tex` 所在目录 |
| `I can't find file heuthesis.ins` | 不在模板根目录 | 进入 `heuthesis-master` |
| 中文乱码 | 没用 xelatex | 使用 xelatex 编译 |
| 参考文献不显示 | 没运行 bibtex | 按完整流程编译 |

---

## 五、总结

整个流程可以概括为：

1. 下载并解压 HeuThesis 模板
2. 使用 VSCode 打开项目目录
3. 在终端执行 `xelatex heuthesis.ins` 生成模板类文件
4. 进入 `examples/book/bachelor` 示例目录
5. 使用 `xelatex main.tex` 编译示例论文
6. 打开生成的 PDF 进行预览

HEUThesis 模板编译失败，大多数情况下不是 LaTeX 本身的问题，而是**终端路径错误**。只要保证在 `main.tex` 所在目录执行 `xelatex`，基本都可以正常编译。

## 参考

- [HeuThesis 官方仓库](https://github.com/Li-Wenhui/HeuThesis)
- [LaTeX Workshop 插件](https://marketplace.visualstudio.com/items?itemName=James-Yu.latex-workshop)
