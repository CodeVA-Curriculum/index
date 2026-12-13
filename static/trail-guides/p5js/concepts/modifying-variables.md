---
title: Manipulating Variable Values
authors: Jon Stapleton
description: Learn how to have the computer read and modify the values of primitive variables. This tutorial covers the `+`, `-`, `/`, and `*` with `number` and `String` variables.
type: tutorial
---
:::quick-take{src="/assets/circle-float.gif"}
Use arithmetic operators like `+`, `-`, `*`, and `/` with the assignment operator (`=`) to have the computer modify the values of number variables or object attributes (like the location of a shape).

```javascript
let x = 0

function setup() {
	createCanvas(200, 200)
}

function draw() {
	background(255)
	x = x + 1 // increase x by 1
	circle(x, 100, 50)
}
```

When you have the computer modify variable values in the `draw()` function, you can create simple animations where shapes or text move around based on the variable values.
:::