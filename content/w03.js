COURSE.add({
  id: 3, slug: 'w03',
  title: 'Loops',
  blurb: 'for, while and do-while, accumulators, break and continue, nested loops, digits.',
  questions: [
    { type: 'output',
      q: 'What does this print?',
      code: C`int i;
for (i = 0; i < 5; i++)
    printf("%d ", i);
printf("\n");`,
      answer: '0 1 2 3 4',
      explain: 'It starts at 0 and stops as soon as `i < 5` is false, so 5 itself never prints. `i < n` from 0 runs n times.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int i;
for (i = 10; i > 0; i -= 3)
    printf("%d ", i);
printf("\n");`,
      answer: '10 7 4 1',
      explain: 'It counts down by 3: 10, 7, 4, 1. The next value, -2, fails `i > 0`.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int i, s = 0;
for (i = 1; i <= 4; i++)
    s += i * i;
printf("%d\n", s);`,
      answer: '30',
      explain: 'This is an accumulator: 1 + 4 + 9 + 16 = 30.',
      trace: { cols: ['pass', 'i', 's after'],
        rows: [['1', '1', '1'], ['2', '2', '5'], ['3', '3', '14'], ['4', '4', '30'], ['i = 5: i <= 4 is false, stop', '5', '30']] } },

    { type: 'output',
      q: 'What value of i does this print after the loop?',
      code: C`int i;
for (i = 0; i < 7; i += 2)
    ;
printf("%d\n", i);`,
      answer: '8',
      explain: 'The loop body is empty (just `;`). i goes 0, 2, 4, 6, 8, and 8 fails `i < 7`, so the loop stops with i = 8.' },

    { type: 'mcq', tag: 'bug', run: true,
      q: 'What does this print?',
      code: C`int i, s = 0;
for (i = 1; i <= 3; i++);
    s += i;
printf("%d\n", s);`,
      choices: ['4', '6', '3', '0'],
      answer: 0,
      explain: 'The `;` right after `for (...)` is the whole loop body. The loop runs on its own and leaves i = 4. Then `s += i` runs once: s = 4.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int i, s = 0;
for (i = 1; i <= 12; i++)
{
    if (i % 4 == 0) continue;
    if (i > 9) break;
    s += i;
}
printf("%d\n", s);`,
      answer: '33',
      explain: 'It adds 1, 2, 3, 5, 6, 7 and 9. `continue` skips 4 and 8. At i = 10, `break` leaves the loop: 1 + 2 + 3 + 5 + 6 + 7 + 9 = 33.',
      trace: { cols: ['i', 'what happens', 's'],
        rows: [['1', 'add', '1'], ['2', 'add', '3'], ['3', 'add', '6'], ['4', 'continue', '6'], ['5', 'add', '11'], ['6', 'add', '17'], ['7', 'add', '24'], ['8', 'continue', '24'], ['9', 'add', '33'], ['10', 'break', '33']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int n = 0;
while (n < 3)
{
    printf("%d", n);
    n++;
}
printf(" %d\n", n);`,
      answer: '012 3',
      explain: 'It prints 0, 1 and 2 with no spaces. When n reaches 3 the loop stops, and the last printf shows n = 3.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int n = 10;
while (n < 5)
    n++;
printf("%d\n", n);`,
      answer: '10',
      explain: 'A while loop checks first. `10 < 5` is false from the start, so the body runs zero times.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int n = 10;
do
{
    n++;
} while (n < 5);
printf("%d\n", n);`,
      answer: '11',
      explain: 'do-while checks at the end, so the body always runs at least once: n becomes 11, then `11 < 5` is false.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int n = 4096, s = 0;
while (n > 0)
{
    s += n % 10;
    n /= 10;
}
printf("%d\n", s);`,
      answer: '19',
      explain: 'This is the digit loop: `n % 10` takes the last digit and `n /= 10` drops it. 6 + 9 + 0 + 4 = 19.',
      trace: { cols: ['n before', 'n % 10', 's', 'n after'],
        rows: [['4096', '6', '6', '409'], ['409', '9', '15', '40'], ['40', '0', '15', '4'], ['4', '4', '19', '0']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int n = 1203, r = 0;
while (n > 0)
{
    r = r * 10 + n % 10;
    n /= 10;
}
printf("%d\n", r);`,
      answer: '3021',
      explain: 'Each pass moves the last digit of n onto the end of r: 3, 30, 302, 3021. The number is reversed.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int n = 0, c = 0;
do
{
    c++;
    n /= 10;
} while (n > 0);
printf("%d\n", c);`,
      answer: '1',
      explain: 'Counting digits with do-while gives 1 for n = 0, which is right: 0 has one digit. A while loop would give 0.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int i, j;
for (i = 1; i <= 3; i++)
{
    for (j = 1; j <= i; j++)
        printf("*");
    printf("\n");
}`,
      answer: '*\n**\n***',
      explain: 'The inner loop runs i times, so row i gets i stars. The newline comes after each row.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int i, j, c = 0;
for (i = 0; i < 4; i++)
    for (j = 0; j < 3; j++)
        c++;
printf("%d\n", c);`,
      answer: '12',
      explain: 'The inner loop runs fully (3 times) for every one of the 4 outer passes: 4 × 3 = 12.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int i, j, c = 0;
for (i = 0; i < 4; i++)
    for (j = i; j < 4; j++)
        c++;
printf("%d\n", c);`,
      answer: '10',
      explain: 'The inner loop starts at i, so it runs 4, 3, 2, 1 times: 10 in total.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int i, j;
for (i = 0; i < 3; i++)
{
    for (j = 0; j < 3; j++)
    {
        if (j == 1) break;
        printf("%d%d ", i, j);
    }
}
printf("\n");`,
      answer: '00 10 20',
      explain: '`break` only leaves the inner loop. For each i, j = 0 prints and then j = 1 breaks. The outer loop keeps going.' },

    { type: 'output',
      q: 'The input is `5 3 8 -1 4`. What does this print?',
      code: C`int x, s = 0;
scanf("%d", &x);
while (x != -1)
{
    s += x;
    scanf("%d", &x);
}
printf("%d\n", s);`,
      stdin: '5 3 8 -1 4',
      answer: '16',
      explain: '-1 is a sentinel: it marks the end, and it is not added. Reading stops there, so the 4 is never read. 5 + 3 + 8 = 16.' },

    { type: 'output',
      q: 'The input is `3 10 20 30`. The first number says how many follow. What does this print?',
      code: C`int n, i, x, max;
scanf("%d", &n);
scanf("%d", &max);
for (i = 1; i < n; i++)
{
    scanf("%d", &x);
    if (x > max) max = x;
}
printf("%d\n", max);`,
      stdin: '3 10 20 30',
      answer: '30',
      explain: 'The first value starts as the best so far. The loop reads the other n - 1 values and keeps the largest.' },

    { type: 'output',
      q: 'The input is `4 7 2 9`. What does this print?',
      code: C`int x, c = 0;
while (scanf("%d", &x) == 1)
    if (x % 2 == 1) c++;
printf("%d\n", c);`,
      stdin: '4 7 2 9',
      answer: '2',
      explain: '`scanf` returns how many values it read. At the end of the input it stops returning 1, so the loop reads until the input runs out. 7 and 9 are odd.' },

    { type: 'blank',
      q: 'Fill in the condition so the loop prints 1 2 4 8 16 32 64.',
      code: C`int p;
for (p = 1; ____; p *= 2)
    printf("%d ", p);
printf("\n");`,
      answer: ['p <= 64', 'p < 128', 'p < 65', 'p <= 127'],
      expect: '1 2 4 8 16 32 64',
      explain: 'p doubles each time. The loop must allow 64 and stop before 128, so `p <= 64` (or anything up to `p < 128`) works.' },

    { type: 'blank',
      q: 'Fill in the update so the loop prints 20 15 10 5.',
      code: C`int i;
for (i = 20; i > 0; ____)
    printf("%d ", i);
printf("\n");`,
      answer: ['i -= 5', 'i = i - 5'],
      expect: '20 15 10 5',
      explain: 'Each step goes down by 5. After 5 it becomes 0, and `0 > 0` is false.' },

    { type: 'mcq', tag: 'concept',
      q: 'Which loop is the best fit for "keep asking until the user types a positive number"?',
      choices: ['do-while: the question must be asked at least once', 'for with a fixed count', 'A while loop with no body', 'switch'],
      answer: 0,
      explain: 'The input has to be read before you can test it, so the body must run at least once: that is exactly what do-while gives.' },

    { type: 'mcq', tag: 'bug',
      q: 'This loop never ends. Why?',
      code: C`int i = 0;
while (i < 10)
    printf("%d\n", i);
    i++;`,
      choices: ['Without braces only printf is in the loop, so i never changes', 'i must start at 1', 'printf cannot be used in a while loop', 'while needs a semicolon after the condition'],
      answer: 0,
      explain: 'Indentation means nothing to C. Without `{ }`, the loop body is only the next statement. Put both lines in braces.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int i, j;
for (i = 0, j = 10; i < j; i += 2, j -= 2)
    printf("%d-%d ", i, j);
printf("\n");`,
      answer: '0-10 2-8 4-6',
      explain: 'The comma lets a for loop set and update two variables. After 4-6, i = 6 and j = 4, so `i < j` is false.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int n = 12, d, c = 0;
for (d = 1; d <= n; d++)
    if (n % d == 0)
        c++;
printf("%d\n", c);`,
      answer: '6',
      explain: 'It counts the divisors of 12: 1, 2, 3, 4, 6 and 12.' }
  ]
});
