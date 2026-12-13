---
title: Variables Basics
authors: Michael Taylor
short: Store information in variables and change it as your program runs.
long: A variable is a name that holds a piece of information. Create variables, update them as your program runs, and learn the difference between numbers and text.
nodes:
  - simple-input-output.md
video:
---
A **variable** is a name that holds a piece of information. Think of it as a labeled box. You can put something in it, look inside, or swap what's there.

---

## Making a Variable

Use `=` to put a value into a variable:

```python
lives = 3
player = "Robin"

print(player, "has", lives, "lives")
```

In Python, `=` doesn't mean "equals." It means "store this value in this name."

---

## Naming Rules

Variable names can use letters, numbers, and underscores, but:

- They can't start with a number (`2cool` won't work, `cool2` will)
- They can't have spaces (use `high_score`, not `high score`)
- Capital letters matter (`Score` and `score` are two different variables)

Good names tell you what's inside. `coins` is easier to understand than `c`.

---

## Changing a Variable

Variables can change while your program runs. That's what makes them *variable*.

```python
coins = 10
print(coins)

coins = coins + 5
print(coins)
```

The line `coins = coins + 5` means "take what's in `coins`, add 5, and store the result back in `coins`."

Python also has a shortcut that does the same thing:

```python
coins += 5
```

:::prompt{title="Shortcut Operator"}
What do you think `coins -= 3` does?
:::

---

## Numbers and Text

Variables can hold different **types** of information. The two you'll use most are:

| Type | Example | What it is |
| ------- | ------------ | ----------------- |
| `int` | `7`, `-2` | A whole number |
| `str` | `"hello"` | Text (a string) |

You can ask Python what type something is:

```python
print(type(7))
print(type("7"))
```

`7` and `"7"` look alike, but to Python they're totally different. One is a number you can do math with. The other is just a character.

---

## Turning Text into a Number

Remember how `input()` always gives back text? `int()` turns text into a whole number so you can do math with it.

:::prompt{title="Text vs Number"}
```python
age = int(input("How old are you? "))
print("Next year you'll be", age + 1)
```

What happens if someone types `twelve` instead of `12`? Try it.
:::