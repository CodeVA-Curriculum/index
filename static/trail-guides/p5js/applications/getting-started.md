---
title: Getting Started with p5js
recommended: true
short:
long:
authors: Jon Stapleton
---

:::quick-take{src="/assets/circle-scatter.gif"}
Writing `p5js` programs involves writing commands inside two **function definitions**: `setup()` and `draw()`. You can get started by opening the [p5js web editor](https://editor.p5js.org/).

The computer follows the instructions written in the `setup()` function definition once at the very start, right when you test the program by pressing `Play`.

The computer follows the instructions written in the `draw()` function definition over and over again in a loop, starting after the `setup()` function is finished and continuing forever.
:::

:::code-and-terminal{name="Test"}
```python
print("A thing")
```
```
Output
```
:::

This trail guide is about writing Javascript programs using a library called [p5js](https://pj5s.org/). A library is just a set of commands that have been pre-written that allow you to do common useful things. In the case of `p5js`, these commands have been designed to help you make interactive visual art in the browser.

The easiest way to get started with `p5js` is to open the web editor at [https://editor.p5js.org](https://editor.p5js.org):

![the p5js editor](/assets/p5js-editor.png)

You'll see a section where you can type code with some Javascript code already available:

```js
function setup() {
  createCanvas(400, 400);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
}

function draw() {
  background(220);
}
```

Click the `Play` button in the top-left corner to see what the computer does based on the code (it's not much...).

:::code-and-image{src="/assets/starter-output.png" title="Default Starter Program"}
```js
function setup() {
  createCanvas(400, 400);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
}

function draw() {
  background(220);
}
```
:::

This starter program is divided into two "sections" called **function definitions**. These function definitions contain lists of instructions for the computer to follow. The computer **executes** these two different sets of instructions--`setup()` and `draw()`--differently from one another

The best way to learn more about this stuff is to experiment, so that's what we'll do next!

## `setup()`

The first section, called `setup()`, delete the function definition called `draw()` so your code looks like this:

```js
function setup() {
  createCanvas(400, 400);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
}
```

If you hit `Play` right now to test your program, it won't look like it's doing anything. Add a new command so the computer has more to show:

:::code-and-image{src="/assets/setup-circle.png" title="Draw a Circle in Setup"}
```js
function setup() {
  createCanvas(400, 400); 
  circle(200, 200, 100) // new code!
}
```
:::

I added a new line between the `{` and `}`, "inside" the function called `setup()`. This new line is a command from the `p5js` library that directs the computer to display a circle! There are a lot of commands to learn, and we'll cover more of them in other tutorials in the guide.

**The computer follows the instructions written in the `setup()` function definition once at the very start, right when you test the program by pressing `Play`.**

You can test this by adding another command:

:::code-and-image{src="/assets/setup-two-circles.png" title="Two Circles"}
```js
function setup() {
  createCanvas(400, 400);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
  
  circle(200, 200, 100) // first circle
  circle(125, 200, 50)  // second circle on top
}
```
:::

If you flip the order, the computer will display the circles accordingly:

:::code-and-image{src="/assets/setup-two-circles-overlap.png"}
```js
function setup() {
  createCanvas(400, 400);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
  
  circle(125, 200, 50)  // now the smaller circle is first...
  circle(200, 200, 100) // and the bigger one is on top
}
```
:::

## `draw()`

The `draw()` function definition is also a list of instructions, but the difference between `draw()` and `setup()` is pretty big.

**The computer follows the instructions written in the `draw()` function definition over and over again in a loop, starting after the `setup()` function is finished and continuing forever.**

This can be a hard idea to wrap your head around, and it has a lot of implications for how you design your programs. We'll get into this more in other tutorials, but for now here are a couple of programs to demonstrate this idea.

:::code-and-image{src="/assets/circle-scatter.gif"}
```js
function setup() {
  createCanvas(400, 400);
  background(255)
}

function draw() {
  circle(mouseX, mouseY, 25)
}
```
:::

The only command in `draw()` is for the computer to draw a circle, but the computer *keeps doing that over and over again*, making lots of circles! The circles from `setup()` are still there as well (but they get covered up pretty quickly).

Here's another example.

:::code-and-image{src="/assets/circle-move.gif"}
```js
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(255)
  circle(mouseX, mouseY, 25)
}
```
:::

In this version, I've added a `background(200)` command to cover up the old circles. This has the effect of making it look like there's just one circle moving around, but that's just an illusion--the computer is still drawing a million circles, it's just covering each one up with `background(200)` before drawing the next one.

We'll cover all this stuff a lot in other tutorials, so if you're not totally getting it yet don't worry!
