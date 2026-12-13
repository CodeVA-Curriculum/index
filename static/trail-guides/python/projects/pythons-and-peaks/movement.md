---
title: Move the Game Piece
authors: Michael Taylor
short: Move a game piece along the Pythons & Peaks board and show where it lands.
long: Bring the Pythons & Peaks board to life. Ask the player where their piece is, move it forward, and print the board with a marker showing exactly where it landed.
---

You have a board. Now it needs a game piece. In Pythons & Peaks, your piece is just a number: the index of the square you're standing on.

---

## Where Are You?

Since the game runs one turn at a time, each turn starts by asking the player where they are. Everyone starts on square `0`.

```python
board = "OOO1OOO2OOO1OO2OOOX"
position = int(input("What square are you on? "))
```

`int()` matters here. Without it, `position` would be text, and you couldn't do math with it.

---

## Move Forward

Moving is just addition. For testing purposes, I'm going to make the move `3` every time. You'll swap in a real "spinner" later.

```python
spin = 3
position = position + spin
print("You are on square", position)
```

---

## What Did You Land On?

Use the position as an index to check the square:

```python
print("You landed on:", board[position])
```

If it prints `1`, that's a peak. If it prints `2`, that's a python. Your game doesn't react to them yet, but it already knows they're there.

---

## Show the Piece on the Board

Here's the fun part. Using the slicing trick from **String Operations**, you can draw the piece right onto the board. This line swaps the character at `position` for a `*`:

```python
print(board[:position] + "*" + board[position + 1:])
```

```
OOO1OO*2OOO1OO2OOOX
```

The original `board` doesn't change. You're printing a brand-new string that shows where the piece is.

---

## Tracking the Player's Position

```python
board = "OOO1OOO2OOO1OO2OOOX"

position = int(input("What square are you on? "))

spin = 3
position = position + spin

print(board[:position] + "*" + board[position + 1:])
print("You landed on:", board[position])
print("You are on square", position)
```

Run it a few times, typing in a different starting square each time. Here are some things to explore:

- Try a different marker than `*`.
- What happens if you start on square 17? Something odd happens near the finish line. You'll fix it at the summit.
