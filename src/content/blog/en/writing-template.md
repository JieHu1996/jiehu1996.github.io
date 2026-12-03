---
title: Your first post
description: A template you can edit directly — explaining one thing well beats explaining many things.
date: 2026-12-03
tags: ['guide']
draft: true
lang: en
---

This is a template. It has `draft: true`, so it will **not appear on the site**
and will not be included in the RSS feed. Remove the line (or set it to `false`)
when you want to publish it.

## How to write one

Open with the problem this post solves. Do not start with background — readers
only want to know whether it is worth their time.

### Suggested structure

- **Problem**: which situation caused which friction
- **Approach**: what you tried, and why you picked this one
- **Result**: numbers, a comparison, or an honest "it did not work"

### Code blocks

```python
def normalize(x, eps=1e-8):
    """Label units as you go — future you will be grateful."""
    return (x - x.mean()) / (x.std() + eps)
```

### Tables

| Method | Accuracy | Train time |
| --- | --- | --- |
| baseline | 82.3 | 1.2h |
| ours | 85.7 | 1.5h |

### Quotes

> When quoting someone, cite the source.

## Checklist before publishing

- [ ] `description` is written (it shows in listings and search results)
- [ ] `draft: true` is removed
- [ ] Title is under 60 characters
