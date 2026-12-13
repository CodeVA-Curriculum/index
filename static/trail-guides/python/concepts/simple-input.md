---
title: User Input with the Terminal
authors: Jon Stapleton
short: Learn how to collect data from users using `input()`
long: In this tutorial, you'll learn how to use the `input()` function to collect information from users. This is easiest way to make interactive text-based programs using Python; it allows you to accept data from users by having them type responses into the same terminal interface where `print()` messages appear.
---

While `print()` statements allow your Python programs to produce output to the terminal, your programs won't be all that useful until they accept **input** from users. The easiest way to accomplish this is by using the `input()` function, which causes the program to pause execution and accept data via the terminal.

Try out this program in your Python editor:

```python
print("Hello! I am a computer. What is your name?")
input()
print("Silly human! Don't tell computers true things!")
```

You'll notice that instead of displaying both `print()` messages like it would normally, the computer *stops* when it gets to the `input()` command before it executes the second `print()` function.

In order to continue with the program, you'll need to act in the role of the user and provide some input via the terminal. Type a response into the terminal, and press `Enter` to submit it to the computer:

:::code-and-image{src="/assets/text-input.gif}
```python
print("Hello! I am a computer. What is your name?")
input()
print("Silly human! Don't tell computers true things!")
```
:::

That's all well and good, but most Python programs need to *do* something with the information users enter. In order to capture users' responses, we need to direct the computer to store the user's response in a **variable**:

:::code-and-image{src="/assets/input-copy.gif"}
```python
print("Hello! I am a parrot computer. What is your name?")
response = input() # store whatever they type in a variable
print(response)    # print the value of that variable
print(response)
print(response)
```
:::

Most of the time, if you want the computer to display the user's response back to them you'll want it to insert the response into a sentence. The easiest way to do that is with an **[f-string](/concepts/strings.md)**. You can learn more about f-strings and other string manipulation tricks [here](/concepts/strings.md).

:::code-and-image{src="/assets/input-fstring.gif"}
```python
print("Hello! I am a nice, polite computer. What is your name?")
response = input() # store whatever they type in a variable
print(f"I'm sorry {response}, but I lied. I am not polite.")
print(f"{response} is a dork!!!")
```
:::

If you want to include instructions with your `input()` prompt, you can pass a string as an argument to `input()`:

```python
print("Hello! Welcome to my home.")
input("Press ENTER to enter:")
```

