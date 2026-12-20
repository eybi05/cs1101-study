COURSE.add({
  id: 1, slug: 'w01',
  title: 'First programs',
  blurb: 'printf, variables, scanf, integer arithmetic and math functions.',
  questions: [
    { type: 'mcq', tag: 'concept',
      q: 'Which line must a program have before it can call `printf`?',
      choices: ['#include <stdio.h>', '#include <math.h>', '#include <printf.h>', 'using namespace std;'],
      answer: 0,
      explain: '`printf` and `scanf` are declared in `<stdio.h>`, the standard input/output header.' },

    { type: 'mcq', tag: 'concept',
      q: 'How many `main` functions does a complete C program have?',
      choices: ['Exactly one', 'At least one in every file', 'None if it has no input', 'One for each function it calls'],
      answer: 0,
      explain: 'Execution starts at `main`. A program has exactly one, even when its code is spread over several files.' },

    { type: 'output', exact: true,
      q: 'Exactly what does this print? Spaces count here.',
      code: C`printf("Good\n mor\nning!\n");`,
      answer: 'Good\n mor\nning!',
      explain: 'Each `\\n` starts a new line. The space after the first `\\n` is printed too, so the second line starts with a space.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`printf("%d %d\n", 17 / 5, 17 % 5);`,
      answer: '3 2',
      explain: '`17 / 5` is integer division, so the decimals are dropped: 3. `17 % 5` is the remainder: 17 = 3·5 + 2.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a = 7, b = 2;
printf("%d\n", a / b * b + a % b);`,
      answer: '7',
      explain: '`a / b` is 3, times 2 is 6, plus `a % b` (1) is 7. For positive ints, `(a / b) * b + a % b` always gives back `a`.' },

    { type: 'mcq', tag: 'concept', run: true,
      q: 'What does this print?',
      code: C`printf("%.1f\n", 1 / 2 * 4.0);`,
      choices: ['0.0', '2.0', '0.5', '4.0'],
      answer: 0,
      explain: 'The expression is read left to right: `1 / 2` comes first, and both are ints, so it is 0. Then `0 * 4.0` is 0.0. The double came too late to help.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`printf("%.2f\n", 7 / 2.0);`,
      answer: '3.50',
      explain: 'One side is a double, so the division keeps the decimals: 3.5. `%.2f` prints two digits after the point.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int x = 5;
int y = x++ + 10;
printf("%d %d\n", x, y);`,
      answer: '6 15',
      explain: '`x++` gives the old value (5) to the expression, then adds 1 to x. So y = 5 + 10 = 15 and x ends as 6.',
      trace: { cols: ['after this line', 'x', 'y'],
        rows: [['int x = 5;', '5', '?'], ['int y = x++ + 10;', '6', '15']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int x = 5;
int y = ++x * 2;
printf("%d %d\n", x, y);`,
      answer: '6 12',
      explain: '`++x` adds 1 first and then gives the new value: 6 × 2 = 12.' },

    { type: 'mcq', tag: 'bug',
      q: 'The program should read a number into `x`, but it crashes. Which line is wrong?',
      code: C`int x;
scanf("%d", x);
printf("%d\n", x * 2);`,
      choices: ['Line 2: it must be scanf("%d", &x);', 'Line 1: x must be set to 0 first', 'Line 3: x * 2 needs brackets', 'Line 2: the format must be "%i"'],
      answer: 0,
      explain: '`scanf` needs to know where `x` lives in memory, so it needs its address: `&x`. Without `&` it writes to a random address.' },

    { type: 'blank',
      q: 'Fill in the blank so the program reads a double. Input: `2.5`',
      code: C`double d;
scanf("%lf", ____);
printf("%.2f\n", d * 2);`,
      answer: ['&d'],
      stdin: '2.5', expect: '5.00',
      explain: 'For a double, `scanf` uses `%lf` and needs the address of the variable: `&d`.' },

    { type: 'mcq', tag: 'concept',
      q: 'Which `printf` format prints a `double`?',
      choices: ['%f', '%d', '%c', '%s'],
      answer: 0,
      explain: '`%f` is for float and double in `printf`. `%d` is for int, `%c` for a char and `%s` for a string. (In `scanf`, a double needs `%lf`.)' },

    { type: 'output', exact: true,
      q: 'Exactly what does this print? Spaces count here.',
      code: C`printf("[%5d]\n", 42);`,
      answer: '[   42]',
      explain: '`%5d` uses at least 5 places and pushes the number to the right: three spaces, then 42.' },

    { type: 'output', exact: true,
      q: 'Exactly what does this print? Spaces count here.',
      code: C`printf("[%-5d]\n", 42);`,
      answer: '[42   ]',
      explain: 'The minus sign moves the number to the left of its 5 places, so the spaces come after it.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`printf("%.3f\n", 2.0 / 3);`,
      answer: '0.667',
      explain: '2.0 / 3 is 0.6666…, and `%.3f` rounds it to 3 decimals: 0.667.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`printf("%d\n", 2 + 3 * 4 - 6 / 4);`,
      answer: '13',
      explain: '`*` and `/` come first: 3 * 4 = 12 and 6 / 4 = 1 (int division). Then 2 + 12 - 1 = 13.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`printf("%d\n", (2 + 3) * 4 % 6);`,
      answer: '2',
      explain: 'Brackets first: 5. Then `*` and `%` have the same level and go left to right: 5 * 4 = 20, and 20 % 6 = 2.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`printf("%.1f %.0f\n", sqrt(81), pow(2, 10));`,
      answer: '9.0 1024',
      explain: '`sqrt(81)` is 9.0. `pow(2, 10)` is 1024.0, and `%.0f` prints no decimals. Both come from `<math.h>` and return doubles.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`printf("%.1f %.1f\n", ceil(2.1), floor(-2.1));`,
      answer: '3.0 -3.0',
      explain: '`ceil` rounds up to the next whole number: 3. `floor` rounds down, and down from -2.1 is -3, not -2.' },

    { type: 'mcq', tag: 'compile',
      q: 'On Linux, `gcc app.c -o app` stops with "undefined reference to `sqrt`". What fixes it?',
      choices: ['gcc app.c -o app -lm', 'Add #include <stdlib.h>', 'Rename app.c to app.cpp', 'Write sqrt with a capital S'],
      answer: 0,
      explain: 'The math functions live in a separate library. `-lm` tells the linker to add it.' },

    { type: 'mcq', tag: 'concept',
      q: 'Which of these is NOT a valid variable name?',
      choices: ['2nd_place', 'second_place', '_count', 'totalSum'],
      answer: 0,
      explain: 'A name may use letters, digits and `_`, but it cannot start with a digit.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int a = 10;
a += 5;
a *= 2;
a -= 3;
a /= 4;
printf("%d\n", a);`,
      answer: '6',
      explain: '10 → 15 → 30 → 27 → 27 / 4 = 6 (int division drops the .75).',
      trace: { cols: ['after this line', 'a'],
        rows: [['int a = 10;', '10'], ['a += 5;', '15'], ['a *= 2;', '30'], ['a -= 3;', '27'], ['a /= 4;', '6']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int n = 1234;
printf("%d %d\n", n % 10, n / 100);`,
      answer: '4 12',
      explain: '`% 10` gives the last digit, 4. `/ 100` drops the last two digits: 12.' },

    { type: 'blank',
      q: 'Fill in the blank so the program prints the last two digits of n.',
      code: C`int n = 4567;
printf("%d\n", n % ____);`,
      answer: ['100'],
      expect: '67',
      explain: 'The remainder after dividing by 100 is the last two digits: 4567 % 100 = 67.' },

    { type: 'mcq', tag: 'concept', run: true,
      q: 'What does this print?',
      code: C`double x = 7 / 2;
printf("%.1f\n", x);`,
      choices: ['3.0', '3.5', '4.0', '3'],
      answer: 0,
      explain: 'The right side is worked out first, as int division: 3. Only then is it stored in the double, as 3.0.' },

    { type: 'output',
      q: 'The input is `-7 2`. What does this print?',
      code: C`int a, b;
scanf("%d %d", &a, &b);
printf("%d %d\n", a / b, a % b);`,
      stdin: '-7 2',
      answer: '-3 -1',
      explain: 'C drops the decimals toward zero: -3.5 becomes -3, not -4. The remainder keeps the sign of `a`: -7 = -3·2 + (-1).' },

    { type: 'mcq', tag: 'concept',
      q: 'What does `return 0;` at the end of `main` tell the system?',
      choices: ['The program finished successfully', 'main returns the number of lines printed', 'The screen should be cleared', 'Run main again from the start'],
      answer: 0,
      explain: '`main` returns a status code. 0 means success, and other values usually mean an error.' },

    { type: 'mcq', tag: 'compile',
      q: 'What happens with this line?',
      code: C`printf("Total: %d\n", total)`,
      choices: ['Compile error: the statement has no semicolon', 'It prints Total: and the value', 'It prints Total: %d', 'Link error: printf not found'],
      answer: 0,
      explain: 'Every statement ends with `;`. Without it gcc reports "expected \';\'".' }
  ]
});
