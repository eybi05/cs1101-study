COURSE.add({
  id: 2, slug: 'w02',
  title: 'Types and decisions',
  blurb: 'sizeof, floating point, char, if/else, logical operators, the ternary and switch.',
  questions: [
    { type: 'output',
      q: 'What does this print on a typical 64-bit machine?',
      code: C`printf("%zu %zu %zu\n", sizeof(char), sizeof(int), sizeof(double));`,
      answer: '1 4 8',
      explain: 'A `char` is always 1 byte. On the machines we use, `int` is 4 bytes and `double` is 8. `sizeof` gives a `size_t`, printed with `%zu`.' },

    { type: 'mcq', tag: 'concept', run: true,
      q: 'What does this print?',
      code: C`double a = 0.1 + 0.2;
if (a == 0.3)
    printf("equal\n");
else
    printf("different\n");`,
      choices: ['different', 'equal', 'Nothing', 'A compile error'],
      answer: 0,
      explain: '0.1 and 0.2 cannot be stored exactly in binary, so their sum is 0.30000000000000004. Never compare doubles with `==`. Check that `fabs(a - b)` is tiny instead.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char c = 'A';
printf("%c %d\n", c + 2, c);`,
      answer: 'C 65',
      explain: 'A char is a small number. \'A\' is 65, so `c + 2` is 67, which `%c` prints as C.' },

    { type: 'mcq', tag: 'bug', run: true,
      q: 'x is 10. What does this print?',
      code: C`int x = 10;
if (1 <= x <= 5)
    printf("in\n");
else
    printf("out\n");`,
      choices: ['in', 'out', 'Nothing: it is a compile error', 'in, then out'],
      answer: 0,
      explain: 'C reads it as `(1 <= x) <= 5`. `1 <= 10` is 1 (true), and `1 <= 5` is also true, so it prints "in". To check a range write `1 <= x && x <= 5`.' },

    { type: 'mcq', tag: 'bug', run: true,
      q: 'What does this print?',
      code: C`int x = 5;
if (x = 0)
    printf("zero\n");
else
    printf("not zero: %d\n", x);`,
      choices: ['not zero: 0', 'zero', 'not zero: 5', 'A compile error'],
      answer: 0,
      explain: '`x = 0` is an assignment, not a comparison. It stores 0 in x, and its value (0) counts as false. So the else part runs, and x is now 0.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int a = 0, b = 5;
if (a != 0 && b / a > 1)
    printf("big\n");
printf("%d %d\n", a, b);`,
      answer: '0 5',
      explain: '`a != 0` is false, so `&&` stops right there and never works out `b / a`. That is why this does not crash on a division by zero.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int a = 1, b = 1;
if (a > 0 || b++ > 0)
    a++;
printf("%d %d\n", a, b);`,
      answer: '2 1',
      explain: 'The left side of `||` is already true, so the right side never runs, and `b++` never happens. Then `a++` makes a = 2.',
      trace: { cols: ['step', 'a', 'b'],
        rows: [['start', '1', '1'], ['a > 0 is true, || stops, b++ is skipped', '1', '1'], ['a++', '2', '1']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`printf("%d %d %d\n", 5 > 3, 5 == 3, !5);`,
      answer: '1 0 0',
      explain: 'Comparisons give 1 for true and 0 for false. `!` turns any non-zero value into 0.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int x = 7;
printf("%s\n", x % 2 == 0 ? "even" : "odd");`,
      answer: 'odd',
      explain: '`cond ? a : b` gives a when cond is true and b otherwise. 7 % 2 is 1, so the condition is false: "odd".' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int x = 2;
switch (x)
{
    case 1: printf("one ");
    case 2: printf("two ");
    case 3: printf("three ");
    default: printf("other ");
}
printf("\n");`,
      answer: 'two three other',
      explain: 'There is no `break`, so after jumping to `case 2` the program keeps going through every case below it. This is called fall-through.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int x = 5;
switch (x)
{
    case 1: printf("one\n"); break;
    case 5: printf("five\n"); break;
    default: printf("other\n");
}`,
      answer: 'five',
      explain: 'It jumps to `case 5`, prints "five" and then `break` leaves the switch.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char g = 'b';
switch (g)
{
    case 'a':
    case 'A': printf("excellent\n"); break;
    case 'b':
    case 'B': printf("good\n"); break;
    default:  printf("unknown\n");
}`,
      answer: 'good',
      explain: 'Empty cases fall through on purpose: `case \'b\':` drops into `case \'B\':`. This is how one switch handles both lower and upper case.' },

    { type: 'mcq', tag: 'compile',
      q: 'Why does gcc reject this?',
      code: C`double d = 2.5;
switch (d)
{
    case 2.5: printf("yes\n"); break;
}`,
      choices: ['switch only works on integer values like int and char', 'case needs braces', 'A switch needs a default', 'd must be declared const'],
      answer: 0,
      explain: 'A switch needs an integer expression, and each case label must be an integer constant. For doubles or ranges, use if/else.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int x = 3, y = 8;
if (x > 5)
    if (y > 5)
        printf("A\n");
else
    printf("B\n");
printf("end\n");`,
      answer: 'end',
      explain: 'An `else` belongs to the nearest `if`, whatever the indentation says. Here it pairs with `if (y > 5)`. Since `x > 5` is false, the whole inner block is skipped, so only "end" prints.' },

    { type: 'output',
      q: 'The input is `85`. What does this print?',
      code: C`int s;
scanf("%d", &s);
if (s >= 90) printf("A\n");
else if (s >= 80) printf("B\n");
else if (s >= 70) printf("C\n");
else printf("F\n");`,
      stdin: '85',
      answer: 'B',
      explain: 'The checks go from the top. 85 fails `>= 90` and passes `>= 80`, and the rest of the chain is skipped.' },

    { type: 'output',
      q: 'The input is `85`. What does this print? (Look at the ifs carefully.)',
      code: C`int s;
scanf("%d", &s);
if (s >= 90) printf("A");
if (s >= 80) printf("B");
if (s >= 70) printf("C");
printf("\n");`,
      stdin: '85',
      answer: 'BC',
      explain: 'These are three separate ifs, not an if-else chain, so every true one runs: 85 >= 80 and 85 >= 70.' },

    { type: 'blank',
      q: 'Fill in the condition so it prints "leap" for leap years: divisible by 4, but not by 100 unless also by 400. y is 2000.',
      code: C`int y = 2000;
if (____)
    printf("leap\n");
else
    printf("common\n");`,
      answer: ['(y % 4 == 0 && y % 100 != 0) || y % 400 == 0', 'y % 400 == 0 || (y % 4 == 0 && y % 100 != 0)', 'y % 4 == 0 && y % 100 != 0 || y % 400 == 0', 'y % 400 == 0 || y % 4 == 0 && y % 100 != 0'],
      expect: 'leap',
      explain: '2000 is divisible by 400, so it is a leap year. `&&` binds tighter than `||`, so the brackets are optional, but they make it easier to read.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a = 5, b = 10;
int m = a > b ? a : b;
printf("%d\n", m * 2);`,
      answer: '20',
      explain: '`a > b` is false, so m gets b, which is 10. Then 10 × 2 = 20.' },

    { type: 'mcq', tag: 'concept',
      q: 'Does C have a separate true/false type in the basic language we use?',
      choices: ['No: 0 is false, and any other value is true', 'Yes: true and false are built in without any header', 'Only for doubles', 'Yes, but only inside if statements'],
      answer: 0,
      explain: 'In C, conditions are just numbers: 0 means false and anything else means true. (`<stdbool.h>` adds `bool`, but it is still 0 and 1 underneath.)' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int x = -4;
if (x)
    printf("true\n");
else
    printf("false\n");`,
      answer: 'true',
      explain: 'Only 0 is false. -4 is not 0, so it counts as true.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a = 3, b = 0;
printf("%d %d %d\n", a && b, a || b, !b);`,
      answer: '0 1 1',
      explain: '`&&` needs both sides true: b is 0, so the result is 0. `||` needs one: 1. `!0` is 1.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`printf("%.2f\n", (double) 10 / 4);`,
      answer: '2.50',
      explain: 'The cast turns 10 into 10.0 before the division, so it is a double division: 2.5.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`printf("%.2f\n", (double) (10 / 4));`,
      answer: '2.00',
      explain: 'The brackets come first: `10 / 4` is int division, giving 2. The cast only turns that 2 into 2.0.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int i = 3.99;
printf("%d\n", i);`,
      answer: '3',
      explain: 'Storing a double in an int cuts off the decimals. It does not round, so 3.99 becomes 3.' }
  ]
});
