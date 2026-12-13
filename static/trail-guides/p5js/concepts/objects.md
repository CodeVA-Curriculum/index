---
title: Making Objects
authors: Jon Stapleton
short:
long:
---

Variables are very useful, and as you've worked on your programs you might have started to notice that variables often belong in "groups". For example, if you have a circle that moves around the screen by modifying one variable for its `x` position and another for its `y` position, you might group those variables together in your code to help you remember that they are related to one another:

:::code-and-image{src="/assets/circle-float-diagonal.gif"}
```js
let x = 0
let y = 0

function setup() {
	createCanvas(200,200)
}
function draw()  {
	background(255)
	
	// movement code
	x = x + 1
	y = y + 1
	
	circle(x,y, 50)
}
```
:::

Grouping variables like this is great, but it can quickly get confusing if you have a lot of variables to keep track of. One way of organizing related variables together is to make an **object**.

:::code-and-image{src="/assets/circle-float-diagonal.gif"}
```js
// declaring an object!
let ball = {
	x: 0,
	y: 0
}

function setup() {
	createCanvas(200,200)
}
function draw()  {
	background(255)
	
	// movement code
	ball.x = ball.x + 1
	ball.y = ball.y + 1
	
	circle(ball.x, ball.y, 50)
}
```
:::

**Objects** are data structures made up of a bunch of **attributes**, which are like variables bundled together under the same name. To have the computer access an attribute, you can use the **dot operator**--`object.attribute`. Study the code above to see what this looks like in practice.

Making an object for a program with only two variables doesn't make that much sense, but if you had, say, 20 variables to keep track of, organizing them into different **namespaces** will help prevent you from getting confused.

## Assigning Attributes

There are a couple of things to be careful about here--first, just like with variables, you have to give an object an attribute before you can have the computer use that attribute as a value.

This program won't work because the object `ball` doesn't have an attribute called `radius`, and the code asks the computer to use `ball.radius` to set the size of the circle during the `draw()` function.

```js
// declaring an object!
let ball = {
	x: 0,
	y: 0
}

function setup() {
	createCanvas(200,200)
}
function draw()  {
	background(255)
	
	// movement code
	ball.x = ball.x + 1
	ball.y = ball.y + 1
	
	circle(ball.x, ball.y, ball.radius) // error!
}
```

In order to use `ball.radius`, you have to tell the computer to give it a value first. You can do that when you declare the variable like so:

```js
let ball = {
	x: 0,
	y: 0,
	radius: 30
}
```

...or you can do it during setup like so:

```js
let ball = {
	x: 0,
	y: 0
}

function setup() {
	createCanvas(200, 200)
	ball.radius = 30 // give the object another attribute
}
```

## Using Strings to Select Attributes

Sometimes, it's useful to access an object's attribute using a string rather than the dot operator. Here's what that looks like:

```js
function setup() {
	createCanvas(200, 200)
	
	// either way works
	ball["radius"] = 30
	ball.radius = 20
}
```

This allows you to have the computer select an attribute using a variable, which has all sorts of interesting use cases:

:::code-and-image{src="/assets/index-attribute-on-key.gif"}
```js
let obj = {
  a: "One message",
  b: "Another one for the b key",
  c: "When I press different keys...",
  d: "...the computer finds another string"
}
k = "a"

function setup() {
	createCanvas(200,200)
}
function draw()  {
	background(255)
	
	text(obj[k], 20, 100, 150, 150)
}

function keyPressed() {
	if(obj[key]) {
		k = key
	}
}
```
:::

The example above also shows how you can have the computer check to see if an object has an attribute or not. This is a good way of making sure you don't accidentally cause an error by having the computer attempt to use an attribute that doesn't exist.

