---
title: Make the Spinner
authors: Michael Taylor
short: Add a random spinner to Pythons & Peaks so every turn is a surprise.
long: A board game isn't a game until chance gets involved. Replace the fixed move in Pythons & Peaks with a spinner that picks a random number from 1 to 6 each turn.
nodes:
  - movement.md
  - random.md
video:
---

Right now, your piece always moves 3 squares. That's not much of a game. Time to let chance decide.

---

## Spin It

The spinner in Pythons & Peaks lands on a number from 1 to 6. One line does the job:

```python
spin = random.randint(1, 6)
```

Don't forget to import `random` at the very top of your program.

---

## Swap It In

Replace the old `spin = 3` with the spinner, and tell the player what they got:

```python
import random

board = "OOO1OOO2OOO1OO2OOOX"

position = int(input("What square are you on? "))

spin = random.randint(1, 6)
print("You spun a", spin)

position = position + spin

print(board[:position] + "*" + board[position + 1:])
print("You landed on:", board[position])
print("You are on square", position)
```

Run it several times from square 0. Every turn is different now.

---

## Make It Feel Like a Spinner

A real spinner builds suspense before it stops. Here are some ways to add drama:

- Print a few dots or a message like `"Spinning..."` before showing the number.
- Use `random.choice()` to pick a random cheer, like `"Nice!"` or `"Ouch!"`.
- Change the spinner's range. How does a spinner from 1 to 3 change the game? What about 1 to 10?
