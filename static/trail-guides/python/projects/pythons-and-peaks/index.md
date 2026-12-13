---
title: Pythons & Peaks
difficulty: "2"
authors: Michael Taylor, Jon Stapleton
short: Build a text-based version of Chutes & Ladders that runs in the terminal with Python.
long: In this project, learn the fundamentals of Python by building your own text-based version of the classic board game Chutes and Ladders that runs in the terminal (Pythons & Peaks, get it?). The project introduces input, output, variables, and "if" statements through a simple game you (might) already know how to play.
video: https://youtube.com/embed/OroISAxaJwo
nodes:
  - ./trailhead.md
  - applications/getting-started.md
  - concepts/simple-output.md
  - concepts/variables-basics.md {optional}
  - concepts/simple-input.md
  - concepts/strings.md
  - ./encoding-board.md
  - ./movement.md
  - applications/random.md
  - ./spinner.md
  - concepts/relational-expressions.md
  - concepts/if-statements.md
  - concepts/while-loops.md
  - ./summit.md
---

On this trail, you'll build a board game out of text. At this stage there will not be pictures or game pieces, you will use a few lines of Python and a string of letters and numbers.

---

## What You'll Build

**Pythons & Peaks** works a lot like Chutes and Ladders. Each time you run the program, it spins a spinner, moves your piece, and shows you where you landed.

```
What square are you on? 2
You spun a 1
A Peak! Climb ahead 2 squares.
OOO1O*O2OOO1OO2OOOX
You are on square 5
```

The whole game board is a single string:

```python
board = "OOO1OOO2OOO1OO2OOOX"
```

| Character | What it means |
| --------- | ------------------------------------ |
| `O` | A regular square |
| `1` | A **peak** that sends you ahead 2 squares |
| `2` | A **python** that sends you back 2 squares |
| `X` | The finish line |

Once your game works, the board is yours to redesign. Make it longer, add more pythons, or invent new kinds of squares.
