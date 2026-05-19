# LeetCode Blind Mode

A lightweight Chrome extension that hides LeetCode problem difficulty labels so you can practice without psychological bias.

---

# Features

* Hide Easy / Medium / Hard difficulty labels
* Automatically reveal difficulty after solving
* Works across dynamic LeetCode pages
* Handles SPA navigation automatically
* Lightweight and fast
* Beginner-friendly codebase

---

# Blind Practice Workflow

## Before Solving

When you open a LeetCode problem:

```text
Difficulty is hidden
```

This prevents psychological bias while solving.

---

## After Successful Submission

After your solution gets:

```text
Accepted
```

The extension automatically reveals the difficulty.

This allows you to:

* Solve blindly
* Benchmark yourself afterward
* Build intuition naturally

---

## Opening Another Problem

When navigating to another problem:

```text
Difficulty becomes hidden again
```

The extension automatically resets itself.

---

# Installation Guide

## Step 1 — Download the Extension

Clone or download this repository.

Or:

1. Click the green **Code** button
2. Click **Download ZIP**
3. Extract the ZIP file

---

## Step 2 — Open Chrome Extensions Page

Open:

```text
chrome://extensions
```

---

## Step 3 — Enable Developer Mode

Turn on:

```text
Developer mode
```

in the top-right corner.

---

## Step 4 — Load the Extension

1. Click:

```text
Load unpacked
```

2. Select the extracted extension folder

Done.

---

# Usage

1. Open LeetCode
2. Open any problem
3. Difficulty labels disappear automatically
4. Solve the problem normally
5. Submit your solution
6. After Accepted status, difficulty becomes visible

---

# File Structure

```text
leetcode-blind-mode/
│
├── manifest.json
├── content.js
├── styles.css
└── README.md
```

---

Note:

The extension mainly relies on JavaScript-based detection because LeetCode frequently changes CSS class names.

---

# How It Works

## MutationObserver

LeetCode is a React SPA (Single Page Application).

Pages change dynamically without full refreshes.

The extension uses:

```javascript
MutationObserver
```

to continuously:

* watch DOM changes
* detect submissions
* detect navigation
* re-hide difficulty labels

---

# Development Workflow

Whenever you change the extension code:

1. Open:

```text
chrome://extensions
```

2. Click:

```text
Reload
```

on the extension card.

3. Refresh LeetCode

---

# Future Improvements

Potential upgrades:

* Toggle ON/OFF popup
* Hide acceptance rate
* Hide company tags
* Hide discussion counts
* Focus mode
* Timer mode
* Firefox support
* Edge support
* User settings sync
* Keyboard shortcuts


---

# Disclaimer

LeetCode frequently updates its UI and DOM structure. Some selectors may require updates over time.

---
