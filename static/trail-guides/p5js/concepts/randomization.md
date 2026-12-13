---
title: Basic Randomization
authors: Jon Stapleton
description: Learn how to have the computer generate random numbers to use in your game. This tutorial covers the `random(min,max)`, `Math.floor(n)`, `Math.ceil(n)`, and `Math.round(n)`
type: tutorial
---
:::quick-take{src="/assets/random-on-key.gif"}
Use the `random(min,max)` function to tell the computer to generate a random decimal number from the `min` number to the `max` number. This is useful for creating random variation between shapes. Use variables to have the computer store the random numbers, then use them in your sketch:

```javascript
let d, x, y
function setup() {
	createCanvas(200,200)
	d = random(5, 50)
	x = random(0,200)
	y = random(0,200)
}
function draw() {
	circle(x,y, d)
}

function keyPressed() {
  d = random(5, 50)
  x = random(0,200)
  y = random(0,200)
}
```

You can use math functions to make the random decimal numbers easier to work with if you want; `Math.floor(r)` returns a rounded-down version of `r`, `Math.ceil(r)` returns a rounded-up version, and `Math.round(r)` returns a version of `r` rounded to nearest whole number in the normal way.
:::