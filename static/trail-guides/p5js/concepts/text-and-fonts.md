---
title: Displaying Text & Loading Fonts
authors: Jon Stapleton
---

To display text in a `p5js` program, you can use the `text()` function:

:::code-and-image{src="/assets/simple-text.png"}
```js
function setup() {
  createCanvas(200, 200);
}

function draw() {
  background(255)
  text("Hey!", 100, 100)
}
```
:::

Most of the time, it makes sense to store the text you want to display in a **variable** first rather than writing the string directly into the function call.

:::code-and-image{src="/assets/simple-text.png"}
```js
let message = "Something to say!"

function setup() {
  createCanvas(200, 200);
}

function draw() {
  background(255)
  text(message, 100, 100)
}
```
:::

This version looks exactly the same, but sometimes it's easier to make changes if the strings are organized at the top of the file in variables instead of in the `draw()` function.

## Changing Font

To modify the font `p5js` uses for `text()` commands, you need to

1. Load a new font during `setup()`
2. Set the font the computer should use

After that, all the subsequent `text()` commands will use the font you loaded and set instead of the default font. Here are some examples.

The easiest way to load a new font is to load one from Google's online font library.

:::code-and-image{src="/assets/new-font.png" title="Loading a Google Font"}
```js
async function setup() {
  createCanvas(200, 200);
  const font = await loadFont("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;0,900;1,900&family=Rubik+Mono+One&display=swap")
  textFont(font)
}

function draw() {
  background(255)
  text("Hey!", 100, 100)
}
```
:::

One change in the program above that's easy to miss is the use of the `async` keyword before the `function setup()` on the first line. We need this in the program because of the `await` keyword before `loadFont()`. This is an **asynchronous function**, which is basically a fancy way of saying that `setup()` might take a little while, and the computer should wait for the `loadFont()` command to finish running before moving on. This is a complicated topic that you don't really need to know a lot about to use fonts--just remember that if your `setup()` function has an `await` in it, you need to add `async` before `function setup()` for things to work properly. 

You can run my code to use the font I chose. To use a different font, you need to find the link associated with the font you want to use. The easiest way to do this is:

1. Search for a font on [Google's font library](https://fonts.google.com/), click `Get font`.
2. Find and click the `Get embed code` button
3. Under the `Web` tab, select `@import` and copy the string inside the `url()` function call
4. Replace the string in `loadFont()` in the program above with your new URL.

> To learn the basics of variables, check out [/concepts/variables.md]
