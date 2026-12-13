---
title: Responding to Keystroke Events
authors: Jon Stapleton
short:
long:
---

:::quick-take{src="/assets/arcade-move-on-key.gif"}
The computer executes the instructions written in the `keyPressed()` function definition at the moment the computer senses a key on the keyboard was pressed.

Use the global built-in `p5js` variables `key` and/or `keyCode` along with ["if" statements](/concepts/if-statements.md) to have the computer modify variables based on which key the user pressed.
:::

With just the `setup()` and `draw()` function definitions, you can do a lot of stuff. However, if you want the computer to run some code in response to a keystroke (like changing a variable value when the user presses an arrow key), you need to add another function definition to your program.

:::code-and-image{src="/assets/move-on-key.gif"}
```js
let x = 10

function setup() {
	createCanvas(200,200)
}
function draw() {
    background(255)
	circle(x,100, 30)
}

function keyPressed() {
  x = x + 10
}
```
:::

Note that I've written the `keyPressed()` function definition *under* `draw()`, not inside of it like shape commands or other similar function calls. Like `setup()` and `draw()`, the computer will only execute the instructions written in `keyPressed()` under certain conditions.

**The computer executes the instructions written in the `keyPressed()` function definition at the moment the computer senses a key on the keyboard was pressed.**

Using "if" statements along with the built-in variable `key` (which the computer updates automatically with value of the last keystroke it sensed) lets you direct the computer to modify different variables based on which key was pressed.

:::code-and-image{src="/assets/arcade-move-on-key.gif"}
```js
let x = 100
let y = 100

function setup() {
	createCanvas(200,200)
}
function draw() {
    background(255)
	circle(x,y, 30)
}

function keyPressed() {
	if(key == "a") {
		x = x - 10	
	}
	if(key == "d") {
		x = x + 10	
	}
	if(key == "w") {
		y = y - 10	
	}
	if(key == "s") {
		y = y + 10	
	}
}
```
:::


