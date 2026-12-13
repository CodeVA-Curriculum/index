---
title: Making the Slides & Stairs Board & Pieces
authors: Jon Stapleton
---

Now that you know the basics of making programs with `p5js`, we can build the game board and the pieces for the "slides & stairs". To accomplish this, I need to do a few things:

1. Display a word to serve as the game board using a monospaced font, where each letter is the same width (eventually, we'll use the letters to determine if the space the player lands on is a "slide" that makes them move backward, or a "stair" that advances their piece).
2. Display two game pieces for the two players to move.
3. Write code that lets the players move along the word by pressing keys (using `keyPressed()` and `lastKey`)

## Step 1: Display a Word

To have the computer display a word, I'll use the `text()` command and a variable storing the string I want the computer to display:

:::code-and-image{src="/assets/slides-stairs-text.png"}
```js
let board = "two families, alike in dignity"

function setup() {
  createCanvas(600, 200)
}

function draw() {
  background(255)
  text(board, 40, 100)
}
```
:::

I need to use a different font than the default, though. The reason will become clear by the end of this tutorial--basically, I need each letter to be the same width so the computer can move the pieces letter-by-letter using arithmetic. Here's what I used to load the monospaced font I'd like:

:::code-and-image{src="/assets/slides-stairs-new-font.png"}
```js
let board = "two families, alike in dignity"

function setup() {
  createCanvas(600, 200)
  let font = await loadFont("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;0,900;1,900&family=Rubik+Mono+One&display=swap")
  textFont(font)
}

function draw() {
  background(255)
  text(board, 40, 100)
}
```
:::

## Step 2: Display Two Pieces

I'll use the `square()` command to display two squares, one for each player, representing the game pieces. I've positioned them near the first letter of the message, which will represent the starting space on the game board:

```js
function draw() {
  background(255)
  
  text(board, 20, 100)
  square(20, 70, 10)
  square(20, 110, 10)
  
}
```

Both squares are the same color, which isn't ideal. I'll use the `fill()` command to [change the color](/applications/colors.md) of the squares and set the text color to black:

:::code-and-image{src="/assets/slides-stairs-fill-squares.png"}
```js
let board = "two families, alike in dignity"

async function setup() {
  createCanvas(600, 200)
  let font = await loadFont("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;0,900;1,900&family=Rubik+Mono+One&display=swap")
  textFont(font)
}

function draw() {
  background(255)

  fill('black')
  text(board, 20, 100)

  fill('blue')
  square(20, 70, 10)

  fill('red')
  square(20, 110, 10)
  
}
```
:::

This code works fine, but I can make an improvement. The pieces' starting points are the same as the location of the "game board" text, so I'll use a variable so I don't have to remember that number:

:::code-and-image{src="/assets/slides-stairs-fill-squares.png"}
```js
let board = "two families, alike in dignity"
let start = 20

async function setup() {
  createCanvas(600, 200)
  let font = await loadFont("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;0,900;1,900&family=Rubik+Mono+One&display=swap")
  textFont(font)
}

function draw() {
  background(255)

  fill('black')
  text(board, start, 100)

  fill('blue')
  square(start, 70, 10)

  fill('red')
  square(start, 110, 10)
  
}
```
:::

## Step 3: Moving the Pieces

To have the computer "move" the pieces, I need a variable for each piece that the computer can update. Right now, I'm using the `start` variable to position the text and both squares on the x-axis. What if I had the computer [modify that variable](/concepts/manipulating-variables.md) when the user [presses a key](/applications/keypressed-event.md)?

:::code-and-image{src="/assets/slides-stairs-all-move.gif"}
```js
let board = "two families, alike in dignity"
let start = 20

async function setup() {
  createCanvas(600, 200)
  let font = await loadFont("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;0,900;1,900&family=Rubik+Mono+One&display=swap")
  textFont(font)
}

function draw() {
  background(255)

  fill('black')
  text(board, start, 100)

  fill('blue')
  square(start, 70, 10)

  fill('red')
  square(start, 110, 10)
  
}

function keyPressed() {
  start = start + 10.2
}
```
:::

Oops! That moves *all* of the shapes at once! I'd like the text to remain still so the pieces move from letter to letter. To accomplish that, I'll need to make a separate variables for the pieces, and have the computer modify *those* variables instead:

:::code-and-image{src="/assets/slides-stairs-squares-move.gif"}
```js
let board = "two families, alike in dignity"
let start = 20
let piece1 = 0
let piece2 = 0

async function setup() {
  createCanvas(600, 200)
  let font = await loadFont("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;0,900;1,900&family=Rubik+Mono+One&display=swap")
  textFont(font)
}

function draw() {
  background(255)

  fill('black')
  text(board, start, 100)

  fill('blue')
  square(start + piece1, 70, 10)

  fill('red')
  square(start + piece2, 110, 10)
  
}

function keyPressed() {
  piece1 = piece1 + 10.2
  piece2 = piece2 + 10.2
}
```
:::

I used an **arithmetic expression** to have the computer calculate the position of the pieces--take the `start`, and add `piece1` or `piece2` to it to find where the computer should display the squares.

That's all well and good, but I need the pieces to be able to move independently from one another. I'd like to have one player move back and forth by pressing the `a` and `d` keys, and the other player move by pressing the `j` and `l` keys. To accomplish this, I need to write some ["if" statements](/concepts/if-statements.md) that direct the computer to do different things based on the value of `key` (a built-in variable that always contains the value of the last key the computer sensed being pressed):

:::code-and-image{src="/assets/slides-stairs-squares-move-alone.gif"}
```js
let board = "two families, alike in dignity"
let start = 20
let piece1 = 0
let piece2 = 0

async function setup() {
  createCanvas(600, 200)
  let font = await loadFont("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;0,900;1,900&family=Rubik+Mono+One&display=swap")
  textFont(font)
}

function draw() {
  background(255)

  fill('black')
  text(board, start, 100)

  fill('blue')
  square(start + piece1, 70, 10)

  fill('red')
  square(start + piece2, 110, 10)
  
}

function keyPressed() {
  if(key == 'd') {
    piece1 = piece1 + 10.2  
  }
  if(key == 'l') {
    piece2 = piece2 + 10.2
  } 
}
```
:::

The amount the computer modifies the `piece1` and `piece2` variables by is determined by the width of the letters in the phrase. This is why we chose a monospaced font--all the letters are the same width, so I just experimented until I found the right number.

Finally, we have the beginnings of the game! Honestly this is already playable--you can race a friend to the end, or roll a dice to determine how far to move and take turns to see who gets to the end first.

## Extending the Example

:::prompt{title="Backwards Movement"}
In order for the game to work properly later on, we also need to be able to move the square *backwards*. Add some code to the `keyPressed()` function from the example above, following the pattern for moving the squares forward. Here's some code to get you started:

```js
function keyPressed() {
  if(key == 'd') {
    piece1 = piece1 + 10.2  
  }
  if(key == 'a') {
    // add code here  
  }
  if(key == 'l') {
    piece2 = piece2 + 10.2
  } 
  // add another "if" statement here
}
```
:::

:::prompt{title="Using Longer Phrases"}
If you want to use a long phrase that won't fit on the canvas, you can have the computer modify the `start` variable periodically so the pieces remain visible. To do this, you'll have the computer modify `start` when a key is pressed, but only if the piece that's being moved isn't on the screen (i.e., its variable is either less than `0` or greater than the width, which for the examples above was `600`).
:::
