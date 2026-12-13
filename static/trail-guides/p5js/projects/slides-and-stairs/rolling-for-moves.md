---
title: Rolling for Moves
authors: Jon Stapleton
short:
long:
---

In games like "chutes and ladders", players determine how far to move by drawing cards or rolling dice. Drawing cards in a `p5js` program is pretty complicated, but rolling dice is easy!

To demonstrate, I'll use `random(1,6)` and `Math.ceil()` to set the value of a new variable called `dice` during the `setup()` function, and I'll have the computer display it in the top-left corner:

:::code-and-image{src="/assets/slides-stairs-dice-init.png"}
```js
let start = 20
let piece1 = 0
let piece2 = 0
let board = "two families, alike in dignity"
let dice = 0

async function setup() {
  createCanvas(600, 200)
  const font = await loadFont("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;0,900;1,900&family=Rubik+Mono+One&display=swap")
  textFont(font)
  
  dice = Math.floor(random(1, 7))
}

function draw() {
  background(255)

  text(dice, 10, 20)

  fill('black')
  text(board, start, 100)
  fill("blue")
  square(start + piece1, 70, 10)
  fill('red')
  square(start + piece2, 110, 10)
}

function keyPressed() {
  
  if(key == 'd') {
	piece1 = piece1 + 10.22
  }
  if(key == 'a') {
	piece1 = piece1 - 10.22
  }
  
  if(key == 'l') {
	piece2 = piece2 + 10.22
  }
  if(key == 'j') {
	piece2 = piece2 - 10.22
  }
}
```
:::

If you press the `Play` button a couple of times, you'll notice that the number changes each time. That's because the *computer* is choosing the number randomly, just like rolling a dice!

In our game, we want the players to take turns rolling the die and moving their pieces. I'll make it so the computer "rolls the die" when the player pressed the `space` key rather than at the beginning of the game:

:::code-and-image{src="/assets/slides-stairs-dice-onkey.gif"}
```js
let start = 20
let piece1 = 0
let piece2 = 0
let board = "two families, alike in dignity"
let dice = 0

async function setup() {
  createCanvas(600, 200)
  const font = await loadFont("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;0,900;1,900&family=Rubik+Mono+One&display=swap")
  textFont(font)
}

function draw() {
  background(255)

  fill('black')
  text(dice, 10, 20)  
  text(board, start, 100)
  
  fill("blue")
  square(start + piece1, 70, 10)
  fill('red')
  square(start + piece2, 110, 10)
}

function keyPressed() {
  
  if(key == 'd') {
	piece1 = piece1 + 10.22
  }
  if(key == 'a') {
	piece1 = piece1 - 10.22
  }
  
  if(key == 'l') {
	piece2 = piece2 + 10.22
  }
  if(key == 'j') {
	piece2 = piece2 - 10.22
  }

  if(key == ' ') {
     dice = Math.floor(random(1, 7))
  }
}
```
:::

That's enough to play the game in a basic way, but I also want to add a couple of niceties to enhance things:

1. Count down the number as the player moves
2. Change the color of the number to show which player's turn it is

The first goal is the easier one--I'll just have the computer modify the value of `dice` based on which direction the player is moving along with modifying the `piece1` or `piece2` variables in `keyPressed()`.

:::code-and-image{src="/assets/slides-stairs-dice-count.gif"}
```js
// ... other code left out for space

function keyPressed() {
  
  if(key == 'd') {
	piece1 = piece1 + 10.22
	dice = dice - 1
  }
  if(key == 'a') {
	piece1 = piece1 - 10.22
	dice = dice + 1
  }
  
  if(key == 'l') {
	piece2 = piece2 + 10.22
	dice = dice - 1
  }
  if(key == 'j') {
	piece2 = piece2 - 10.22
	dice = dice + 1
  }

  if(key == ' ') {
     dice = Math.floor(random(1, 7))
  }
}
```
:::

The problem now is the computer doesn't know whose turn it is, so it modifies `dice` no matter whose piece moves. I'd like it to keep track of whose turn it is and only modify `dice` when that player moves their piece.

To accomplish #2, we need the computer to keep track of whose turn it's supposed to be using a [variable](/concepts/variables.md). I'll use a variable called `turn` to track this information--if the value of `turn` is an odd number, then the computer should show that it's the blue piece's turn. If `turn` is an even number, then it's the red piece's turn. Also, the computer should only modify `dice` when it senses key presses from the player whose turn it is. We can accomplish all of this by adding more ["if" statements](/concepts/if-statements.md) to `keyPressed()`.

:::code-and-image{src="/assets/slides-stairs-turn.gif"}
```js
let turn = 0
// ... code omitted for space
function draw() {
  background(255)
  if(turn % 2 == 0) {
    fill('blue')
  }
  if(turn % 2 == 1) {
    fill('red')
  }
  text(dice, 10, 20)
  // ... code omitted for space
}
function keyPressed() {
    if(turn % 2 == 0) {
      if(key == 'd') {
        piece1 = piece1 + 10.22
        dice = dice - 1
      }
      if(key == 'a') {
        piece1 = piece1 - 10.22
        dice = dice + 1
      }
    }
  
    if(turn % 2 == 1) {
      if(key == 'l') {
        piece2 = piece2 + 10.22
        dice = dice - 1
      }
      if(key == 'j') {
        piece2 = piece2 - 10.22
        dice = dice + 1
      }
    }
    if(key == ' ') {
      if(dice == 0) {
	     dice = Math.floor(random(1, 7))
	  }
	}
}
```
:::

I also added `fill()` commands to [change the color of the dice text](/applications/colors.md) based on the value of `turn`. I used a special operator called **modulo** which is useful for determining if a number is even or odd--if `turn` is an even number, then `turn % 2` will give a result of `0`. If `turn` is an odd number, then `turn % 2` will give a result of `1`! This is just one way to implement this kind of feature (and it's not even the simplest one), so feel free to experiment if you can think of another way.

The last step is to have the computer update the value of `turn` when its time for the next player to go. I've set us up to accomplish this task pretty easily--all we have to do is add `1` to the value of the `turn` variable when the player rolls the dice, as long as the `dice` value is `0`!

:::code-and-image{src="/assets/slides-stairs-rolling.gif"}
```js
function keyPressed() {
    // .. code omitted for space
    if(key == ' ') {
      if(dice == 0) {
	     dice = Math.floor(random(1, 7))
	     turn = turn + 1
	  }
	}
}
```
:::

Here's all the code at once so you can see the whole thing with all the changes I made at this point:

```js
let start = 20
let piece1 = 0
let piece2 = 0
let board = "two families, alike in dignity"
let dice = 0
let turn = -1

async function setup() {
  createCanvas(600, 200)
  const font = await loadFont("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,800;0,900;1,900&family=Rubik+Mono+One&display=swap")
  textFont(font)
}

function draw() {
  background(255)

  if(turn % 2 == 0) {
    fill('blue')
  }
  if(turn % 2 == 1) {
    fill('red')
  }
  text(dice, 10, 20)  
  
  fill('black')
  text(board, start, 100)
  
  fill("blue")
  square(start + piece1, 70, 10)
  fill('red')
  square(start + piece2, 110, 10)
}
function keyPressed() {
    if(turn % 2 == 0) {
      if(key == 'd') {
        piece1 = piece1 + 10.22
        dice = dice - 1
      }
      if(key == 'a') {
        piece1 = piece1 - 10.22
        dice = dice + 1
      }
    }
  
    if(turn % 2 == 1) {
      if(key == 'l') {
        piece2 = piece2 + 10.22
        dice = dice - 1
      }
      if(key == 'j') {
        piece2 = piece2 - 10.22
        dice = dice + 1
      }
    }
    if(key == ' ') {
      if(dice == 0) {
	     dice = Math.floor(random(1, 7))
	     turn = turn + 1
	  }
	}
}
```

## Next Steps

The last part of the project is implementing the "chutes" and "ladders" part of the game. We came up with the idea of using a string of text for the game board in order to make this feature easy to implement--hopefully that sort of weird design choice starts to make sense! In order to set up this last part of the game, we need to:

1. Figure out which letter the player is over each time their counter reaches `0`
2. Make some letters "chutes" and some as "ladders", forcing the player to move back or allowing them to move forward depending
3. Modify `dice` to add moves or subtract them based on which letter the player landed on