---
title: '"If" Statements & Relational Expressions'
authors: Jon Stapleton
short:
long:
type: tutorial
---

Variables are very powerful tools, but they don't allow the computer to make decisions. If your programs just include variables and function calls, the kinds of interactions your program can have with users are pretty limited.

**"If" statements are programming structures that direct the computer to selectively run or skip whole sections of code based on a rule you set.**

The simplest demonstration involves preventing a variable from increasing past a given limit. Check out this program:

:::code-example{src="/assets/circle-float.gif"}
```js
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
:::

The circle floats "off" the screen because the variable called `x` eventually becomes larger than `200`, positioning the circle past the right edge of the canvas. If I use an "if" statement, I can prevent the computer from letting the `x` variable get that big:

:::code-example{src="/assets/circle-float-limit.gif"}
```js
let x = 0

function setup() {
	createCanvas(200, 200)
}

function draw() {
	background(255)
	
	if(x < 200) {
		x = x + 1 // increase x by 1		
	}
	
	circle(x, 100, 50)
}
```
:::

The "if" statement has two parts you should note:

- The **condition**, which is written inside the parentheses after `if`; in the example above the condition is `x < 200`
- The **body**, which is written between the `{` and `}` brackets

The **condition** is a test the computer runs when it executes the "if" statement. If the computer checks the condition and "sees" a `true` statement, then it runs the code in the body between the `{` and `}` brackets. If it "sees" a value of `false`, it skips the body and moves on with whatever instructions come after the `}`. 

You can use "if" statements for all sorts of things; they are a very powerful tool! One slightly more interesting example is making arcade-style controls to move a shape around in combination with the global built-in variable `keyIsPressed`:

:::code-and-image{src="/assets/circle-float-keys.gif"}
```js
let x = 100

function setup() {
	createCanvas(200, 200)
}

function draw() {
	background(255)
	
	if(keyIsPressed) {
		if(key == "a") {
			x = x - 1
		}
		if(key == "d") {
			x = x + 1
		}		
	}
	
	circle(x, 100, 50)
}
```
:::

## Relational Expressions

In the example above, the test is called a **relational expression**. Relational expressions compare two values using a **relational operator**, and output a value of either `true` or `false` based on the comparison. 

In the example above, the variable called `x` starts with a value of `0`. When the computer checks condition in the "if" statement, it evaluates the relational expression `x < 200`, comparing the value of the variable `x` to the number `200`. If `x` has a value less than `200`, the expression is `true` and the computer runs the code in the "if" statement body and increments `x` by `1`. When the variable `x` finally gets to `200` after a while, however, the computer starts to see `false` when it evaluates the expression because if `x` is `200`, then `x < 200` isn't a true statement anymore!

The values that result from relational expressions are called **boolean values**. A boolean value is simply a value of either `true` or `false`. In the same way that arithmetic expressions like `5 + 5` result in number values, ***relational expressions result in boolean values.***

Sometimes people use *truth tables* to analyze relational expressions and "if" statements; here's a truth table for the "if" statement in the example program above:


| `x < 200` |
=============================
| `x` | Result of Expression | Program Outcome |
| ---- | ---- | ---------- | ---------- |
| `150` | `true` | Increment `x` from `150` to `151` |
| `210` | `false` | Do nothing (skip "if" statement body) |
| `200` |  `false` | Do nothing |

## Relational Operators

There are several relational operators to choose from. Most of them are inequalities. Pay special attention to the equality operator, called `==`. Lots of people get confused because it's really similar to the **assignment operator**, `=`. Remember--a single equal sign (`=`) tells the computer to *modify* a variable value, while the double equal sign (`==`) tells the computer to *compare* two values to see if they are equal.

| Operator | Name | Example | Example Result |
| --- | --- | --- | --- |
| `<` | less than | `5 < 3` | `false` |
| `>` | greater than | `5 > 3` | `true` |
| `==` | equal to | "hello" == "hello" | `true` |
| `==` | equal to | 100 == 99 | `false` |
| `<=` | less than or equal to | `3 <= 10` | `true` |
| `>=` | greater than or equal to | `10 >= 10` | `true` |
| `!=` | not equal to | `5 != 5` | `false` |
