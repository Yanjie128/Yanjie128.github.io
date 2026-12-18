---
title: "How to Git Your First Commit Using the CLI"
date: 2026-04-05
excerpt: "A repeatable Git CLI workflow — verify your remote URL and SSH connection first, make deliberate changes, and confirm before pushing."
layout: single
author_profile: true
categories:
  - Blog
tags:
  - Git
  - GitHub
  - CLI
---

One of the most common stumbling blocks when you start using Git from the command line: your push fails, and it turns out the remote URL is wrong or your SSH key was never verified.

Below is a workflow that works every time — **verify the current state first, make changes deliberately, then confirm before you push**.

---

## Step 1: Check the Current Remote URL

```bash
git remote -v
```

View the existing remote addresses **before** modifying anything, so you never overwrite blindly.

---

## Step 2: Set the SSH Remote URL

```bash
git remote set-url origin git@github.com:USERNAME/REPOSITORY.git
```

Point `origin` directly to the correct SSH address. Take the exact URL from the output of Step 1 (or from your repository's GitHub page).

---

## Step 3: Verify the Update

```bash
git remote -v
```

**Expected output:**

```text
origin  git@github.com:USERNAME/REPOSITORY.git (fetch)
origin  git@github.com:USERNAME/REPOSITORY.git (push)
```

Confirm the address has been correctly updated.

---

## Step 4: Verify the SSH Connection (the crucial step most people skip)

```bash
ssh -T git@github.com
```

**Expected output:**

```text
Hi USERNAME! You've successfully authenticated, but GitHub does not provide shell access.
```

This step matters: confirm your SSH key is properly configured **before** pushing, so you don't run into connection failures halfway through.
{: .notice--success}

---

## Step 5: Check the Workspace Status

```bash
git status
```

---

## Step 6: Push

```bash
git push origin main
```

---

## Comparison Summary

| Aspect | Naive Workflow | This Workflow |
|--------|----------------|---------------|
| Command retries | 3 incomplete attempts | 0 |
| SSH verification | skipped | verified before push |
| Before modifying remote | overwrite directly | view first (`git remote -v`) |
| After modifying remote | no check | validate with `git remote -v` |

**Core principle: Inspect → Modify → Verify connection → Push.** Validating each stage ensures the final push succeeds without surprises.
