---
title: '"While" Loops'
authors: Jon Stapleton
short: Learn about repeating sequences based on a condition using loops.
long: Learn about repeating sequences based on a condition using loops.
---
So far, your Python programs are probably made up of mostly sequences of commands that run from start to end, maybe selecting some commands or skipping them using ["if" statements](/concepts/if-statements.md). These types of programs are usually short and do something simple. More complex programs often involve using a **loop** of instructions that the computer completes over and over again, with "if" statements that direct the computer to do something different each time through the loop depending on the situation.

**"While" loops** are Python's simplest way of creating this kind of **iterative** behavior in your programs. They work sort of like ["if" statements](/concepts/if-statements.md), but instead of using a condition to have the computer skip or execute a sequence of code, the computer uses the condition in the "while" loop to determine whether it should run the loop again, or exit the loop and continue with the program. Check out this example:

```python
import time

print("It's time to do the time warp!")
i = 0

while(i < 10):
	print("Let's do the time warp agaaaiiin!")
	time.sleep(0.5)
	i = i + 1

print("And that's the time warp!")
```

If you run the code above, you'll notice that instead of playing the commands in order from top to bottom, the computer *repeats* the `print("Let's do the time warp...")` command a bunch of times!

> I used `time.sleep(0.5)` here to make the computer pause for a moment before moving on, which helps make the loop execution easier to observe. Try removing that line to see the difference!

The variable `i` in the program above plays a role called ***the loop control variable.*** The code directs the computer to do two important things with `i`:

- Check the value of `i` against another number in the `while(i < 10)` condition
- Modify the value of `i` *during* the loop execution so the value is different each time the computer checks it, eventually *ending* the loop by modifying `i` until the `while(i < 10)` test fails and the computer ends the loop

Try experimenting with the code to make the loop run more or fewer times!

:::prompt{title="Loop Experiment"}
Check out this program, which uses a "while" loop and a loop control variable called `count`:

```python
count = 0

while(count < 5):
	print(f"Count has a value of {count}")
	count = count - 1

print("The end!")
```

- Why doesn't the program end after `5` iterations through the loop?
- What could you change about the program to make it end after `5` iterations (hint: should the computer modify `count` so it gets bigger, or smaller, as the loop progresses?)
:::
## Infinite "while" loops

You can also use Python's "while" loops to make your program loop *forever* by replacing the condition with a boolean value of `True` (to end a program like this, you'll have to click the `Stop` button in your editor):

```python
i = 0

while(True):
	print(i)
	i = i + 1

```

This type of thing is generally discouraged, because it can make your program end unexpectedly which leads to problems in some situations. To have the computer "break" out of the loop without you intervening, you'll need to use the `break` keyword somewhere inside the loop:

```python
i = 0

while(True):
	print(i)
	i = i + 1
	if i > 10:
		break

```

You can accomplish exactly this behavior using the normal `while(i < 10)` type of condition instead, and that's usually the better plan unless you can't think of another way to make the computer do what you want without an infinite loop and a `break` command. There's nothing *wrong* with using infinite loops usually, but it's probably not a good habit to get into.