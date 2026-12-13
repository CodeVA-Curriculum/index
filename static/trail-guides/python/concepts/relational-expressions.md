---
title: Relational Expressions
authors: Michael Taylor
short: Compare values in Python and get True or False answers.
long: Programs make decisions by asking questions. Is this bigger than that? Are these the same? Use relational expressions to compare numbers and strings and get back a True or False answer.
---
Before a program can make a decision, it has to ask a question. **Relational expressions** are yes-or-no questions that compare two values.

---

## True or False

A relational expression always answers with one of two values, `True` or `False`. These are called **Booleans**.

```python
print(10 > 3)
print(10 < 3)
```

```
True
False
```

---

## The Comparison Operators

| Operator | Question it asks | Example | Result |
| -------- | -------------------------------- | --------- | ------- |
| `==` | Are these equal? | `5 == 5` | `True` |
| `!=` | Are these different? | `5 != 5` | `False` |
| `>` | Is the left bigger? | `8 > 2` | `True` |
| `<` | Is the left smaller? | `8 < 2` | `False` |
| `>=` | Is the left bigger or the same? | `4 >= 4` | `True` |
| `<=` | Is the left smaller or the same? | `3 <= 1` | `False` |

---

## One Equals or Two?

This trips up almost everyone at first:

- `=` **stores** a value: `score = 10`
- `==` **compares** two values: `score == 10`

```python
score = 10
print(score == 10)
print(score == 12)
```

---

## Comparing Variables

Relational expressions really shine with variables, because the answer can change as the program runs:

```python
temperature = int(input("What's the temperature? "))
print("Is it freezing?", temperature <= 32)
```

---

## Comparing Strings

You can compare strings, too. They have to match *exactly*, including capital letters and spaces.

```python
answer = input("What color is the sky? ")
print(answer == "blue")
```

Try typing `Blue` with a capital B. Why is the answer `False`? How could `.lower()` from **String Operations** help?

---

## Predict, Then Check

Guess each result before you run the code:

```python
apples = 7
oranges = 12
print(apples > oranges)
print(apples + 5 == oranges)
print("A" != "a")
print(len("pizza") >= 5)
```
