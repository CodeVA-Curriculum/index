---
title: String Operations
authors: Jon Stapleton
short:
long:
---

Strings, unlike numbers, can't be modified using most arithmetic operators. It wouldn't really make sense to do it that way--you can't easily do math with letters outside of algebra (and that's what variables are for). If you want the computer to modify a string or check its contents as part of an ["if" statement](/concepts/if-statements.md), you need to use one of the built-in Javascript functions designed for operating on string data.

Here's a table of string operations and methods discussed in this tutorial:

| Operation | Use Case |
| --------- | -------- |
| `charAt()` | Find the letter at a given position in a string |

## `charAt()`

The `charAt()` function lets you find the letter at a given position in a string. Here's an example of how you use it:

:::code-and-image{src="/assets/charAt.gif"}
```js
let message = "Two families, alike in dignity"
let i = 0

function setup() {
  createCanvas(200,200)
}

function draw() {
  background(255)
  textSize(12)
  text(message, 20, 20, 160)
  textSize(28)
  text(message.charAt(i), 90, 90)
}

function keyPressed() {
  i = i + 1
}
```
:::
