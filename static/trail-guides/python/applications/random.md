---
title: Randomization
authors: Michael Taylor
short: Make your programs unpredictable with Python's random module.
long: Games, simulations, and surprises all need a little chance. Use Python's random module to pick random numbers and random choices, so your program does something different every time it runs.
---

Most programs do the exact same thing every time they run. But games, simulations, and surprises need a little chance. Python's `random` module brings that to your code.

---

## Bringing in random

`random` isn't built into every program. You have to bring it in, or **import** it, at the top of your code:

```python
import random
```

---

## Random Whole Numbers

`random.randint()` picks a whole number between two numbers, and *both* ends can be picked.

:::prompt{title="Experimenting With Random"}
```python
import random

roll = random.randint(1, 6)
print("You rolled a", roll)
```

Run the program above several times. Do you ever see a 1? A 6? A 7?
:::

---

## Random Choices

`random.choice()` picks one item at random. Give it a string, and it picks one character:

```python
import random

letter = random.choice("ABCDE")
print("Your grade on this pop quiz:", letter)
```

You can also give it a list of options inside square brackets:

```python
import random

snack = random.choice(["apple", "pretzels", "popcorn"])
print("Today's snack is", snack)
```

---

## Is It Really Random?

Computers follow instructions exactly, so they can't truly be random. Instead, they use math to make **pseudorandom** numbers. These follow a pattern so complicated that it looks random to us. For games, that's plenty.

---

## Ideas to Try

- Roll two dice and add them together.
- Build a fortune teller that picks a random fortune.
- Flip a coin 5 times by picking from `"HT"` each time.

```python
import random

die1 = random.randint(1, 6)
die2 = random.randint(1, 6)
print("You rolled", die1, "and", die2, "for a total of", die1 + die2)
```
