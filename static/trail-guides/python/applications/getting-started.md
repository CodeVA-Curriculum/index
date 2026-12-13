---
title: Getting Started with Python
recommended: true
authors: Michael Taylor
short: Learn how to write and run your very first Python program.
long: Python is a programming language that reads a lot like English. Write and run your first Python program, leave notes in your code, and learn what to do when Python tells you something went wrong.
---

Python is a programming language used to build websites, run science experiments, animate movies, and make games. It's also one of the easiest languages to read. A lot of Python looks almost like plain English.

---

## Find a Place to Write Python

To write Python, you need an **editor**, which is a place to type your code and a button (or command) to run it. Some editors run right in your web browser, and others are programs you install on your computer.

Whichever one you use, look for two things:

- A space to type your code
- A **Run** button, and an area where your program's output shows up

For this project, you have a lot of options that will work. We recommend using [Online Python](https://www.online-python.com/) for this project because we only need text input and output, no graphics or anything fancy like that.

---

## Your First Program

Type this into your editor and run it:

```python
print("Hello, world!")
```

Python follows your instructions one line at a time, from top to bottom. Try adding a few more lines:

```python
print("Hello, world!")
print("My name is Python.")
print("I can count: 1, 2, 3")
```

What happens if you swap the order of the lines?

---

## Leave Yourself Notes

Any line that starts with `#` is a **comment**. Python skips it completely. Comments are notes for the humans reading your code.

```python
# This program says hello
print("Hello, world!")  # Comments can go at the end of a line, too
```

---

## When Things Go Wrong

Every programmer sees error messages. They're Python's way of saying "I don't understand." Try running this on purpose:

```python
print("Hello, world!"
```

Python points to where it got confused and gives the error a name, like `SyntaxError`. Here, the closing `)` is missing.

Some things that often cause errors:

- A missing quotation mark or parenthesis
- Typing `Print` instead of `print` (capital letters matter in Python)
- Extra spaces at the start of a line

Reading error messages is a skill. The more you see, the faster you'll fix them.
