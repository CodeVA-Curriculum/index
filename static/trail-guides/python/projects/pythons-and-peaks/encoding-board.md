---
title: Encoding the Game Board as a String
authors: Michael Taylor
short: Build the Pythons & Peaks game board out of a single string.
long: A board game doesn't need cardboard. Build the entire Pythons & Peaks game board out of one string, where every character is a square, and use indexes to find out what's on any square.
nodes:
  - concepts/strings.md
  - trailhead.md {optional}
video:
---

A board game doesn't need cardboard. In Pythons & Peaks, the entire board is one string, and every character in it is a square.

---

## A Board Made of Text

```python
board = "OOO1OOO2OOO1OO2OOOX"
```

| Character | Square |
| --------- | ------------------------------ |
| `O` | Regular square |
| `1` | Peak: climb ahead 2 squares |
| `2` | Python: slide back 2 squares |
| `X` | Finish line |

Turning something into a code like this is called **encoding**. Anyone who knows the code can read the board.

---

## Squares Have Numbers

Since the board is a string, every square has an index. The first square is square `0`.

```
 O  O  O  1  O  O  O  2  O  O  O  1  O  O  2  O  O  O  X
 0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18
```

That means you can check any square with square brackets:

```python
board = "OOO1OOO2OOO1OO2OOOX"
print(board[3])
print(board[7])
```

```
1
2
```

Square 3 is a peak. Square 7 is a python.

---

## Where's the Finish?

`len()` tells you how many squares are on the board. Since counting starts at 0, the finish line is always one less than the length.

```python
board = "OOO1OOO2OOO1OO2OOOX"
finish = len(board) - 1
print("The finish line is square", finish)
```

This works no matter how long you make the board, so you can redesign it later without changing this line.

---

## Design Your Own Board

The sample board is just a starting point. Some things to try:

- Make the board longer or shorter.
- Change where the peaks and pythons sit.
- What happens if a peak sends you onto a python?

```python
board = "OOO1OOO2OOO1OO2OOOX"
print("Your board has", len(board), "squares")
print("Square 11 is", board[11])
```

> **Keep it fair:** A peak near the end could launch a player past the finish line, and a python near the start could send them below square 0. Leave a little room around the edges.
