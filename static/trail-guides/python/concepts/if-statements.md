---
title: '"If" and "If-Else" Statements'
authors: Jon Stapleton
short: Learn about making automated decisions with "if" statements.
long: Learn about making automated decisions with "if" statements.
---
Variables are very powerful tools, but they don't allow the computer to make decisions. If your programs just include variables and function calls, the kinds of interactions your program can have with users are pretty limited.

**"If" statements are programming structures that direct the computer to selectively run or skip whole sections of code based on a rule you set.**

Check out this program, which uses two "if" statements to have the computer `print()` a different message depending on what the user enters on line 2:

```python
print("Type in a big number!")
num = int(input())

if num > 10:
	print("That's a big number!")
if num < 10:
	print("That's not so big of a number...")

print("Thanks!")
```

When the computer gets to the word `if`, it does the following:

1. Check the statement (usually a [relational expression](/concepts/relational-expressions.md)) that follows `if` to determine if it resolves to `True` or `False`
2. If the computer sees `True`, it will ***execute*** the sequence of commands indented below the line that starts with `if`
3. If the computer sees `False`, it will ***skip*** the sequence of commands indented below the line that starts with `if`
4. In either case, once it completes steps 3-4, the computer finds the next line after the indented "if" statement body and continues as normal

The code you write into the **body** of the "if" statement can be as long as you want:

```python
print("What song do you want me to sing--'Let It Be', or 'Camptown Races'?")
choice = input()

if choice == 'Let It Be':
	print("When I find myself in times of trouble,")
	print("Mother Mary comes to me")
	print("Speaking words of wisdom, let it be...")

if choice == 'Camptown Races':
	print("Camptown races sing this song,")
	print('"Doo-dah, doo-dah!"')
	print("Camptown races five miles long, all the 'doo-dah' day!")

print("*bows*")
```

> Note that the user's responses to the program above must *exactly* match the string that the computer checks for in the "if" statement condition (including capitalization). There are a bunch of ways to solve this problem, but I've left it in to help demonstrate how "if" statements work with a little more clarity.

## `if-else`

You can also write "if" statements to include an "else" clause, one that the computer executes if the condition is `False` instead of `True`. This pattern is helpful if you want the computer to execute one of two mutually-exclusive sequences of code:

```python
import time

print("What grade did you get in math?")
grade = input()

if grade == 'A':
	print("That's great! Nice job.")
else:
	print("That's pretty good, but it isn't an A...")

if grade == 'F':
	time.sleep(0.75)
	print("... Wait what??")
```

> This computer is being rude about the user's grade as a joke. You shouldn't treat people this way!

---

"If" and "if-else" statements are a fundamental building-block of Python programs, and understanding them and being able to predict how the computer will execute them is a critical skill for programmers to develop! Experiment with these examples, and think about ways you can use "if" statements to make useful, interesting, silly, or profound programs.