---
title: Finalizing the Pythons & Peaks Project
authors: Michael Taylor
short: Bring everything together and finish your Pythons & Peaks game.
long: Bring everything together and finish Pythons & Peaks. Make peaks lift you up, make pythons drag you down, keep players from overshooting the finish line, and declare a winner.
---

Your piece moves, and your spinner spins. Now it's time to make Pythons & Peaks a real game, with peaks that lift you up, pythons that drag you down, and a finish line you have to land on exactly.

A complete Pythons & Peaks turn should:

1. Determine which square the player is on
2. Spin a number from `1` to `6`
3. Keep the player in place if the spin would carry them past the finish line
4. Send the player ahead on a peak or back on a python
5. Show the board with the player's piece on it
6. Announce a winner when the player lands exactly on `X`; if there isn't a winner, start the next turn

---

## Landing Exactly on the Finish

The finish line is the last square, which the computer can calculate with `len(board) - 1`. If a spin would carry the player past it, they stay where they are. That's a job for a relational expression:

```python
new_position > finish
```

:::prompt{title="Sample Game"}
```python
import random

board = "OOO1OOO2OOO1OO2OOOX"
finish = len(board) - 1

position = int(input("What square are you on? "))

spin = random.randint(1, 6)
print("You spun a", spin)

new_position = position + spin

if new_position > finish:
    print("Too far! You have to land exactly on the finish. Stay put.")
    new_position = position
elif board[new_position] == "1":
    print("A Peak! Climb ahead 2 squares.")
    new_position = new_position + 2
elif board[new_position] == "2":
    print("A Python! Slide back 2 squares.")
    new_position = new_position - 2

position = new_position

print(board[:position] + "*" + board[position + 1:])

if board[position] == "X":
    print("You reached the finish! You win!")
else:
    print("You are on square", position)
```

Why does the overshoot check come *first*? Try moving it below the peak and python checks, then start on square 17 and see what happens.
:::

## Looping Turns

So far, our game has taken one turn at a time and has asked the player to keep track of their space on the "board". The last improvement I'll make to my version of *Pythons & Peaks* is having the *computer* track that information, and restart the player's turn if they haven't won the game yet. 

I can accomplish this pretty easily by wrapping all of the code for the turn in a "while" loop. There's two ways to set this up. The easiest one is to make an "infinite" loop using `while(True):` that the computer breaks out of after it prints the winning message:

```python
import random

board = "OOO1OOO2OOO1OO2OOOX"
finish = len(board) - 1
position = 0 # I added this line to give `position` its initial value

while(True):
	position = int(input("What square are you on? "))
	# ... code omitted for space
	if board[position] == "X":
	    print("You reached the finish! You win!")
	    break # NEW: end the loop (and the game)
	else:
	    print("You are on square", position)
```

This code is fine, but it's generally not an awesome idea to make `while(True)` loops--if you forget to add `break` or put it in the wrong spot, the program can get to a point where it doesn't end properly. It's usually a better idea to use a condition to end the `while()` loop. 

The game should end when the `position` variable *exactly equals* the `finish` variable. The [relational expression](/concepts/relational-expressions.md) that matches that condition uses the equality comparison operator: `position == finish`. But I need the loop *end* when that condition is `True`, and *continue* if it's `False`. So to make the computer loop when the player *hasn't* reached the end, we need the opposite expression: `position != finish`.

```python
import random

board = "OOO1OOO2OOO1OO2OOOX"
finish = len(board) - 1
position = 0 # I added this line to give `position` its initial value

while(position != finish):
	position = int(input("What square are you on? "))
	# ... code omitted for space
	if board[position] == "X":
	    print("You reached the finish! You win!")
	    break # NEW: end the loop (and the game)
	else:
	    print("You are on square", position)
```

This way of writing the loop has the added benefit of expressing how the game actually works! It's always a good idea to make the code *read* the way it actually works in the most obvious way possible so your programs are easy to understand.

## Tracking Turns & Finishing Up

The last thing we need the computer to do is track the position of the player between turns. Luckily, we already have this worked out! Since we added the loop, the computer keeps the `position` variable in memory between turns. To set up the automatic position tracking, I'll just remove the line that asks for input from the player and move the `print()` statement displaying which space the player is on from the end of the loop to the beginning of each turn. Here's a list of all the improvements I made to finish up the game:

- Remove `position = int(input("What square are you on? "))` from the beginning of the loop
- Move `print("You are on square", position)` from the end of the loop to the beginning
- Add `input("Press Enter to spin!")` before the spinner to make sure the game pauses before moving on with the player's turn (otherwise the game will play itself instantly, which is sort of a cool bug but not what I want the game to do)
- Added `\n` to some of the `print()` messages to make space between `print()` statements (helps make the output easier to read)

```python
import random

board = "OOO1OOO2OOO1OO2OOOX"
finish = len(board) - 1
position = 0 # I added this line to give `position` its initial value

while(position != finish):
    # we don't need this line anymore!
    # position = int(input("What square are you on? "))
    
    print("\n\n\nYou are on square", position)
    
    input("Press Enter to spin!\n")
    spin = random.randint(1, 6)
    print("You spun a", spin)
    
    new_position = position + spin
    
    if new_position > finish:
        print("Too far! You have to land exactly on the finish. Stay put.\n")
        new_position = position
    elif board[new_position] == "1":
        print("A Peak! Climb ahead 2 squares.\n")
        new_position = new_position + 2
    elif board[new_position] == "2":
        print("A Python! Slide back 2 squares.\n")
        new_position = new_position - 2
    
    position = new_position
    
    print(board[:position] + "*" + board[position + 1:])
    
    if board[position] == "X":
        print("\nYou reached the finish! You win!\n")
        # I removed the `else` part because I moved it to the top of the loop

```

---

### Make It Yours

- Redesign the board. Make it longer, add more peaks and pythons, or move them around.
- Make peaks and pythons different sizes. What if `3` were a giant python that sends you back 5 squares?
- Invent a new square, like one that gives you a bonus spin, or one that sends you back to the start.
- Add personality to your messages with `random.choice()`.

### Testing Checklist

- [ ] Starting on square 0 and running the program moves the piece forward 1 to 6 squares
- [ ] Landing on a peak moves the piece ahead
- [ ] Landing on a python moves the piece back
- [ ] A spin that would go past the finish keeps the piece in place
- [ ] Landing exactly on `X` announces a win
- [ ] The board shows the piece in the right spot every time

---

## Next Steps

:::prompt{title="Extending Pythons & Peaks"}
Here are some ideas for taking Pythons & Peaks further.

- **Race a Friend:** Add a second player by adding another variable to track `position` with a different name, a new variable to track whose turn it is, and some code to "switch turns" after each player's turn ends
- **Board Builder:** Let the player type in their own board string at the start of the game.
- **Unlucky Streak:** Add a square that makes the player skip their next turn. How would players keep track of that between runs?
- :::
