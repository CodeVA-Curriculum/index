---
title: Simple Text Output
authors: Jon Stapleton
short: Learn how to use `print()` statements to create text output with Python.
long: In this tutorial, you'll learn how to write simple Python programs that use the `print()` function. It covers writing `print()` statements, functions, arguments, and distinguishing strings from numbers.
---
The simplest way to make your Python programs display information to users is by using the `print()` command. Try running the program below by copying and pasting the code into your editor and hitting the `Run` button to see how it works!

:::code-and-terminal
```python
print("Hello!")
```
```
Hello!
```
:::

The code above is a one-line Python program with only one thing for the computer to  do: output the word `Hello!`. The word `print` is called a **function**--a command that tells the computer to do something. Python programs are made up of functions, and programmers write a bunch of them in a **sequence** to make computers do things. Here's another example:

:::prompt{title="Tracing Print Statements"}
```python
print("Hi!")
print('I am a computer')
print("Here is my favorite number:")
print(101)
print("What is your favorite number?")
```

What do you think this program will output?
:::

You might have noticed a pattern in the program above--all of the `print()` functions have some *data* between the `(` and `)` parentheses following the word `print`. These data are called **arguments**; they are **inputs** to the different `print` functions. When we provide an argument to a function, you can describe that as having **passed an argument** into the function.

Check out the difference between these two lines of code:

:::code-and-terminal
```python
print("Here is my favorite number:")
print(101)
```
```
Here is my favorite number
101
```
:::

One of them directs the computer to output text, also called a **string** (that's the first line), and one outputs a number (in this case, `101`). The computer interprets these two different **data types** differently:

- Strings *always* are surrounded by matching `"` or `'` quotation marks, and represent text data
- Numbers don't use quotation marks, and represent a quantity.

These distinctions will be more important when you learn about [doing arithmetic](/concepts/arithmetic-expressions.md), [variables](/concepts/variables-basics.md), [collecting input](/concepts/simple-input.md), and working with [string data](/concepts/strings), but for now just know that when you want the computer to print just a number, you don't need to enclose it quotes. If you want to print text, however, don't forget the (matching) quotation marks!

When a computer executes a function, we say that it is *calling* the function. The `print` statement does the same thing every time; it outputs whatever **argument** is written between the parentheses. All functions have parentheses after them (that's a good way of identifying functions), but not all functions require parameters. Check this out:

```python
print("Hey!")
print()
print("Did you say something?")
```

Try running this program. What do you notice? Did it work the way you expected?

