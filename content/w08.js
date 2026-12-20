COURSE.add({
  id: 8, slug: 'w08',
  title: 'Several files and var-args',
  blurb: 'Headers, include guards, which error comes from which step, and functions with any number of values.',
  questions: [
    { type: 'mcq', tag: 'concept',
      q: 'What belongs in a header file such as `stats.h`?',
      choices: ['Prototypes and type definitions: double mean(int a[], int n);', 'Function bodies: double mean(int a[], int n) { ... }', 'The main function', 'Calls such as mean(a, 5);'],
      answer: 0,
      explain: 'A header tells other files what exists: prototypes, typedefs, struct definitions and constants. The bodies go in a .c file.' },

    { type: 'mcq', tag: 'concept',
      q: 'What does `#include "stats.h"` do?',
      choices: ['The preprocessor pastes the text of stats.h in place of that line', 'It links stats.c into the program', 'It runs stats.h', 'It checks that stats.c exists'],
      answer: 0,
      explain: '`#include` is plain text pasting, done before compiling. Quotes look in your folder first. Angle brackets, as in `<stdio.h>`, look in the system folders.' },

    { type: 'mcq', tag: 'compile',
      q: 'app.c calls `total(list, 5)` but does not include stats.h. It is built with `gcc app.c stats.c -o app`. What does gcc complain about?',
      choices: ['implicit declaration of function total: the compiler never saw a prototype', 'undefined reference to total', 'multiple definition of total', 'Nothing: stats.c is on the command line'],
      answer: 0,
      explain: 'Each .c file is compiled on its own. While compiling app.c, gcc has never heard of total. A missing #include gives "implicit declaration".' },

    { type: 'mcq', tag: 'compile',
      q: 'app.c includes stats.h (the prototype of total), but the build is `gcc app.c -o app`. What happens?',
      choices: ['It compiles, but the linker reports undefined reference to total', 'implicit declaration of function total', 'It runs and total returns 0', 'multiple definition of total'],
      answer: 0,
      explain: 'The prototype satisfies the compiler. But the body is in stats.c, which was never given to gcc, so the linker cannot find it. A missing .c file gives "undefined reference".' },

    { type: 'mcq', tag: 'compile',
      q: 'A header has an include guard and contains a full function body. app.c and stats.c both include it. What happens when they are built together?',
      code: C`/* util.h */
#ifndef UTIL_H
#define UTIL_H
int twice(int v) { return 2 * v; }
#endif`,
      choices: ['multiple definition of twice: each .c file gets its own copy, and the guard cannot stop that', 'It builds, because the guard pastes the body only once', 'undefined reference to twice', 'implicit declaration of twice'],
      answer: 0,
      explain: 'A guard only stops a header from being pasted twice into the **same** .c file. Each .c file still gets one copy of the body, and the linker then finds two. Keep bodies out of headers.' },

    { type: 'mcq', tag: 'concept',
      q: 'What problem do include guards (`#ifndef X_H / #define X_H / #endif`) solve?',
      choices: ['The same header being pasted twice into one .c file, through nested includes', 'Two .c files defining the same function', 'A missing .c file at link time', 'Headers being too slow to compile'],
      answer: 0,
      explain: 'If a.h includes b.h and main.c includes both, b.h would be pasted twice and every typedef in it would repeat. The guard skips the second paste.' },

    { type: 'mcq', tag: 'concept',
      q: 'Which command builds a program from main.c, list.c and list.h?',
      choices: ['gcc main.c list.c -o app', 'gcc main.c list.h -o app', 'gcc main.c -o app', 'gcc list.h list.c main.c -o app'],
      answer: 0,
      explain: 'Name every .c file and never a header. Headers come in through #include.' },

    { type: 'mcq', tag: 'concept',
      q: 'Put the build steps in order.',
      choices: ['preprocess (#include) → compile each .c → link them together', 'compile → preprocess → link', 'link → compile → preprocess', 'compile → link → preprocess'],
      answer: 0,
      explain: 'First the preprocessor pastes the headers. Then each .c file is compiled, and "implicit declaration" errors come from this step. Last, the linker joins the pieces, and "undefined reference" and "multiple definition" come from there.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int sum(int count, ...)
{
    va_list args;
    int i, total = 0;
    va_start(args, count);
    for (i = 0; i < count; i++)
        total += va_arg(args, int);
    va_end(args);
    return total;
}

int main(void)
{
    printf("%d %d\n", sum(4, 1, 2, 3, 4), sum(2, 10, 20));
    return 0;
}`,
      answer: '10 30',
      explain: 'The first argument says how many values follow. 1+2+3+4 = 10 and 10+20 = 30.' },

    { type: 'output',
      q: 'What does this print? Note that the count is smaller than the list.',
      code: C`int sum(int count, ...)
{
    va_list args;
    int i, total = 0;
    va_start(args, count);
    for (i = 0; i < count; i++)
        total += va_arg(args, int);
    va_end(args);
    return total;
}

int main(void)
{
    printf("%d\n", sum(2, 5, 6, 7));
    return 0;
}`,
      answer: '11',
      explain: 'The function believes count. It reads only 2 values, 5 and 6, and the 7 is ignored.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int count_even(int count, ...)
{
    va_list args;
    int i, even = 0;
    va_start(args, count);
    for (i = 0; i < count; i++)
        if (va_arg(args, int) % 2 == 0)
            even++;
    va_end(args);
    return even;
}

int main(void)
{
    printf("%d\n", count_even(6, 3, 8, 10, 7, 2, 5));
    return 0;
}`,
      answer: '3',
      explain: 'Each `va_arg` call takes the next value. The even ones are 8, 10 and 2.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int max_of(int first, ...)
{
    va_list args;
    int x, max = first;
    va_start(args, first);
    x = va_arg(args, int);
    while (x != -1)
    {
        if (x > max) max = x;
        x = va_arg(args, int);
    }
    va_end(args);
    return max;
}

int main(void)
{
    printf("%d\n", max_of(4, 9, 2, 11, 3, -1));
    return 0;
}`,
      answer: '11',
      explain: 'This one has no count. A stop value, -1, marks the end of the list. The largest value before it is 11.',
      trace: { cols: ['x read', 'max'],
        rows: [['(first = 4)', '4'], ['9', '9'], ['2', '9'], ['11', '11'], ['3', '11'], ['-1: stop', '11']] } },

    { type: 'mcq', tag: 'bug',
      q: '`max_of` (it stops at -1) is called as `max_of(4, 9, 2)`. What happens?',
      choices: ['It keeps calling va_arg past the end of the list and reads whatever is in memory', 'It returns 9', 'Compile error: -1 is missing', 'It returns -1'],
      answer: 0,
      explain: 'C does not record how many values were passed. Without the stop value, the loop runs off the end. That is undefined behaviour.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`double average(int count, ...)
{
    va_list args;
    int i;
    double s = 0;
    va_start(args, count);
    for (i = 0; i < count; i++)
        s += va_arg(args, double);
    va_end(args);
    return s / count;
}

int main(void)
{
    printf("%.2f\n", average(3, 1.5, 2.0, 4.0));
    return 0;
}`,
      answer: '2.50',
      explain: '(1.5 + 2.0 + 4.0) / 3 = 7.5 / 3 = 2.5.' },

    { type: 'mcq', tag: 'bug',
      q: 'The same `average` (it reads doubles) is called as `average(3, 1, 2, 4)`. What is the result?',
      choices: ['Garbage: ints were passed but read as doubles', '2.33', '2.00', 'A compile error'],
      answer: 0,
      explain: 'The type in `va_arg(args, double)` must match what was really passed. The compiler cannot check it, so write `1.0, 2.0, 4.0`.' },

    { type: 'mcq', tag: 'concept',
      q: 'Put the four var-args steps in order.',
      choices: ['va_list args; → va_start(args, last); → va_arg(args, type) for each value → va_end(args);', 'va_start → va_list → va_end → va_arg', 'va_arg → va_start → va_list → va_end', 'va_list → va_arg → va_start → va_end'],
      answer: 0,
      explain: 'Declare the list, start it after the last named parameter, take values one by one, then end it. All of these come from `<stdarg.h>`.' },

    { type: 'mcq', tag: 'compile',
      q: 'Which declaration is not allowed?',
      choices: ['int f(...);', 'int f(int n, ...);', 'double f(int n, double x, ...);', 'void f(const char *fmt, ...);'],
      answer: 0,
      explain: 'At least one named parameter must come before the `...`, because `va_start` needs it as the starting point.' },

    { type: 'blank',
      q: 'Fill in the blank so the function multiplies all its int arguments.',
      code: C`int product(int count, ...)
{
    va_list ap;
    int i, p = 1;
    va_start(ap, count);
    for (i = 0; i < count; i++)
        p *= ____;
    va_end(ap);
    return p;
}

int main(void)
{
    printf("%d\n", product(3, 2, 3, 4));
    return 0;
}`,
      answer: ['va_arg(ap, int)', 'va_arg(ap,int)'],
      expect: '24',
      explain: '`va_arg(ap, int)` takes the next value as an int: 2 × 3 × 4 = 24.' },

    { type: 'mcq', tag: 'bug',
      q: 'What prints?',
      code: C`int x = 5;
printf("%d %d\n", x);`,
      choices: ['5 and then a garbage number: printf is told two values but gets one', 'Compile error', '5 5', '5 0, always'],
      answer: 0,
      explain: 'printf is a var-args function. It trusts the format string and reads a second value that was never passed. gcc may warn, but it still builds.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`#define SIZE 3
#define SQUARE(x) ((x) * (x))

int main(void)
{
    printf("%d %d\n", SIZE * 2, SQUARE(SIZE + 1));
    return 0;
}`,
      answer: '6 16',
      explain: '`#define` replaces text before compiling. SQUARE(SIZE + 1) becomes ((3 + 1) * (3 + 1)) = 16. The brackets in the macro matter.' },

    { type: 'output',
      q: 'What does this print? (The macro has no brackets.)',
      code: C`#define SQ(x) x * x

int main(void)
{
    printf("%d\n", SQ(1 + 2));
    return 0;
}`,
      answer: '5',
      explain: 'Plain text pasting gives `1 + 2 * 1 + 2` = 1 + 2 + 2 = 5, not 9. Always put brackets around macro parameters.' }
  ]
});
