---
title: Implementing Slides & Stairs
authors: Jon Stapleton
short:
long:
---

It's finally time to finish the *Slides & Stairs* game! At this point, you should have a version of the game that lets the players take turns rolling a die and moving across the "game board", which for this version of the game is a word or phrase (each letter being a space).

:::code-and-image{src="/assets/slides-stairs-rolling.gif"}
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
        piece2 = piece2 - 10.2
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
:::

The last thing we need to do is implement the "chutes" and "ladders" part of the game. Here's how I plan to accomplish this:

1. Make an object containing information about which letters are "chutes" and which ones are "ladders"
2. When a player finishes their move and `dice` reaches `0`, use `charAt()` to determine which letter they are above
3. Use that letter to select the matching attribute from the object, and add the resulting number to `dice` before switching turns (extending the player's turn)

## Step 1: Figure Out the Letter

This is probably the trickiest change we have to make. Right now, the number we add to `piece1` or `piece2` is equal to the width of an individual letter in the font. We determined this experimentally, which worked for the moment but might now lead to some problems.

I need to use `charAt()` to find the letter each piece is on, but I don't have any variables I can use for that purpose right now. The variables I'm using to track the positions of the pieces are `piece1` and `piece2`, but those numbers represent the position of the squares on the screen (meaning they are a value somewhere between `0` and `600`) and can't be used directly to find the letter.

I'm going to solve this problem by changing the way I use `piece1` and `piece2` in the program. Instead of having `piece1` and `piece2` be big numbers used to position the squares, I'm going to **refactor** my code so `piece1` and `piece2` are *small* numbers representing which letter the square should be near. A value of `0` for `piece1` should position the square over the first letter, a value of `1` should position it over the second, etc.

To accomplish this, I'm going to change `keyPressed()` and the section of `draw()` where I display the squares:

:::code-and-image{src="/assets/slides-stairs-letter-count.gif"}
```js
// ... code omitted for space
function draw() {
  //  ... code omitted for space
  fill("blue")
  square(start + piece1 * 10.22, 70, 10) // added * 10.22
  fill('red')
  square(start + piece2 * 10.22, 110, 10) // added * 10.22
  
  // debugging
  fill('black')
  text("piece1: " + piece1, 20, 20)
  text("piece2: " + piece2, 20, 20)
}
function keyPressed() {
    if(turn % 2 == 0) {
      if(key == 'd') {
        piece1 = piece1 + 1 // changed from 10.22
        dice = dice - 1
      }
      if(key == 'a') {
        piece1 = piece1 - 1 // changed from 10.22
        dice = dice + 1
      }
    }
  
    if(turn % 2 == 1) {
      if(key == 'l') {
        piece2 = piece2 + 1 // changed from 10.22
        dice = dice - 1
      }
      if(key == 'j') {
        piece2 = piece2 - 1 // changed from 10.22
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
:::

I've used extra `text()` commands so you can see all the variables as they change. I no longer use `piece1` and `piece2` directly to position the squares--instead, I have the computer calculate the position of the squares by *multiplying* the values of `piece1` and `piece2` by the letter width. Now, I can use `piece1` and `piece2` to figure out which letter the pieces are on!

:::code-and-image{src="/assets/slides-stairs-charAt.gif"}
```js
// ... code omitted for space
function draw() {
  //  ... code omitted for space
  fill("blue")
  square(start + piece1 * 10.22, 70, 10)
  fill('red')
  square(start + piece2 * 10.22, 110, 10)
  
  // debugging
  fill('black')
  text("piece1 is on: " + board.charAt(piece1), 20, 20)
  text("piece2 is on: " + board.charAt(piece2), 20, 20)
}
// ... code omitted for space
```
:::

## Step 2: Make the Object

The first thing I'll do is add an object definition to the variables section of my game (the part above `setup()`). 

> I've left out the rest of the code just for the sake of keeping things succinct, but I haven't deleted anything! Make sure you keep `setup()`, `draw()`, and `keyPressed()` in your program as you follow along!

```js
let spaces = {
	"a": 3, // landing on letter a gives you three more moves
	"t": -1 // landing on letter t takes away one move
}
... etc.
```

The `spaces` object associates a couple of letters with how many moves the letter should give the player if they land on it. Positive numbers mean more moves, and negative ones mean less.

## Step 3: Putting It All Together

Finally, we can implement the "chutes" and "ladders" feature by adding code to the `keyPressed()` function. I want the computer to do the following each time it senses a key being pressed:

1. If the key that was pressed is `a`, add `1` to `dice` and subtract `1` from `piece1`
2. If the key that was pressed is `j`, add `1` to `dice` and subtract `1` from `piece2`
3. If the key that was pressed is `d`, subtract `1` from `dice` and add `1` to `piece1`
4. If the key that was pressed is `l`, subtract `1` from `dice` and add `1` to `piece2`
5. Calculate the letter the player whose turn it is landed on using `charAt()` and either `piece1` or `piece2` (depending on whose turn it is)
6. If there is an attribute matching the letter in `spaces`, add the number associated with that letter to `dice` (otherwise do nothing) 
7. If the key that was pressed is `space` and `dice` is zero, start the next player's turn by setting `dice` to a random number and adding `1` to `turn` (otherwise do nothing)

That's a lot of steps! But we've already done most of it. Here's the new part, steps 5-7:

```js
// ... code omitted
let spaces = {
	"a": 3, // landing on letter a gives you three more moves
	"t": -1 // landing on letter t takes away one move
}
// ... code omitted
function keyPressed() {
// ...
	let letter = ""
	if(turn % 2 == 0) {
		letter = board.charAt(piece1)
	}
	if(turn % 2 == 1) {
		letter = board.charAt(piece2)
	}
	// this is necessary because not every letter will have
	// a corresponding attribute in `spaces`
	if(spaces[letter]) {
		dice = dice + spaces[letter]
	}
	if(lastKey == ' ' && dice == 0) {
		dice = Math.floor(random(1, 7)) // roll again
		turn = turn + 1 // advance to the next turn
	}
// ...
}
```

Here's the whole thing (plus some extra niceties to make the game a little easier to play)!

:::code-and-image{src="/assets/slides-stairs-complete.gif"}
```js
let start = 20
let piece1 = 0
let piece2 = 0
let board = "two families, alike in dignity"
let dice = 0
let turn = -1
let message = "press space to roll"

let spaces = {
  "a": 3,
  "t": -1,
  "o": 4
}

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
  text(message, 40, 20)
  fill('black')
  text(board, start, 100)
  fill("blue")
  square(start + piece1 * 10.22, 70, 10)
  fill('red')
  square(start + piece2 * 10.22, 110, 10)
}

function keyPressed() {
    message = "keep going!"

    if(piece1 > board.length) {
      message = "Blue wins!"
      return
    }
    if(piece2 > board.length) {
      message = "Red wins!"
      return
    }
  
    if(turn % 2 == 0) {
      if(key == 'd') {
        piece1 = piece1 + 1
        dice = dice - 1
      }
      if(key == 'a') {
        piece1 = piece1 - 1
        dice = dice + 1
      }
    }
  
    if(turn % 2 == 1) {
      if(key == 'l') {
        piece2 = piece2 + 1
        dice = dice - 1
      }
      if(key == 'j') {
        piece2 = piece2 - 1
        dice = dice + 1
      }
    }

    if(dice == 0) {
      message = "press space to continue"
    }
  
	let letter = ""
	if(turn % 2 == 0) {
		letter = board.charAt(piece1)
	}
	if(turn % 2 == 1) {
		letter = board.charAt(piece2)
	}
	
	if(key == ' ') {
        if(dice == 0) {
          // this is necessary because not every letter will have
    	  // a corresponding attribute in `spaces`
          if(spaces[letter]) {
      		dice = dice + spaces[letter]
              message = "keep going!"
      	  }
          if(!spaces[letter]) {
      		dice = Math.floor(random(1, 7)) // roll again
      		turn = turn + 1 // advance to the next turn
              message = "move your piece!"
          }
        }
	}
}
```

You can [play the game we made in this project here!](https://editor.p5js.org/jonstapleton/full/9cgQWyVVb).