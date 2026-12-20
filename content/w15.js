COURSE.add({
  id: 15, slug: 'w15', label: 'From the final review',
  title: 'Command line and qsort',
  blurb: 'argc and argv, turning arguments into numbers, and sorting anything with a comparator.',
  questions: [
    { type: 'output',
      q: 'The program is run as `./prog blue 58`. What does it print?',
      args: ['blue', '58'],
      code: C`int main(int argc, char *argv[])
{
    printf("%d %s %c\n", argc, argv[1], argv[2][1]);
    return 0;
}`,
      answer: '3 blue 8',
      explain: 'argc counts ./prog, blue and 58, so it is 3. argv[2] is the string "58", and its character [1] is \'8\'.' },

    { type: 'output',
      q: 'The program is run as `./sum 10 20 5`. What does it print?',
      args: ['10', '20', '5'],
      code: C`int main(int argc, char *argv[])
{
    int i, s = 0;
    for (i = 1; i < argc; i++)
        s += atoi(argv[i]);
    printf("%d\n", s);
    return 0;
}`,
      answer: '35',
      explain: 'Every argv[i] is a string, so atoi turns it into a number. The loop starts at 1 to skip the program name.' },

    { type: 'mcq', tag: 'bug', run: true,
      q: 'Run as `./add 2 3`. What does this print?',
      args: ['2', '3'],
      code: C`int main(int argc, char *argv[])
{
    printf("%s\n", argv[1] + 1 == argv[2] ? "same" : "different");
    printf("%d\n", atoi(argv[1]) + atoi(argv[2]));
    return 0;
}`,
      choices: ['different\n5', 'same\n5', 'different\n23', 'same\n23'],
      answer: 0,
      explain: '`argv[1] + 1` is pointer arithmetic on a string, not adding 1 to the number 2, and it is compared to another address. Convert with atoi first: 2 + 3 = 5.' },

    { type: 'output',
      q: 'The program is run as `./greet sami`. What does it print?',
      args: ['sami'],
      code: C`int main(int argc, char *argv[])
{
    if (argc != 3)
    {
        printf("Usage: %s <name> <age>\n", "greet");
        return 1;
    }
    printf("%s is %d\n", argv[1], atoi(argv[2]));
    return 0;
}`,
      answer: 'Usage: greet <name> <age>',
      explain: 'Only one word follows the name, so argc is 2, not 3. Checking argc first stops the program from reading argv[2], which does not exist.' },

    { type: 'mcq', tag: 'concept',
      q: 'For `./copy in.txt out.txt`, what is `argv[0]`?',
      choices: ['"./copy", the program name', '"in.txt"', 'The number of arguments', 'NULL'],
      answer: 0,
      explain: 'argv[0] is the name the program was started with. The real arguments start at argv[1], and argv[argc] is NULL.' },

    { type: 'output',
      q: 'Run as `./prog hello world`. What does this print?',
      args: ['hello', 'world'],
      code: C`int main(int argc, char *argv[])
{
    int i, total = 0;
    for (i = 1; i < argc; i++)
        total += strlen(argv[i]);
    printf("%d %c\n", total, argv[argc - 1][0]);
    return 0;
}`,
      answer: '10 w',
      explain: '"hello" and "world" are 5 letters each. `argv[argc - 1]` is the last argument, and `[0]` is its first letter.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int cmp(const void *a, const void *b)
{
    int x = *(const int *) a;
    int y = *(const int *) b;
    return (x > y) - (x < y);
}

int main(void)
{
    int a[5] = {42, 7, 19, 3, 25}, i;
    qsort(a, 5, sizeof(int), cmp);
    for (i = 0; i < 5; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}`,
      answer: '3 7 19 25 42',
      explain: 'qsort calls cmp to compare two elements. A negative result means a goes first, so this sorts from smallest to largest.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int desc(const void *a, const void *b)
{
    int x = *(const int *) a;
    int y = *(const int *) b;
    return (y > x) - (y < x);
}

int main(void)
{
    int a[4] = {5, 1, 9, 3}, i;
    qsort(a, 4, sizeof(int), desc);
    for (i = 0; i < 4; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}`,
      answer: '9 5 3 1',
      explain: 'Swapping x and y in the comparison reverses the order: largest first.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int by_last_digit(const void *a, const void *b)
{
    int x = *(const int *) a % 10;
    int y = *(const int *) b % 10;
    return (x > y) - (x < y);
}

int main(void)
{
    int a[5] = {47, 13, 28, 50, 6}, i;
    qsort(a, 5, sizeof(int), by_last_digit);
    for (i = 0; i < 5; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}`,
      answer: '50 13 6 47 28',
      explain: 'The comparator decides what "smaller" means. Here only the last digit counts: 0, 3, 6, 7, 8.',
      trace: { cols: ['value', 'last digit'],
        rows: [['50', '0'], ['13', '3'], ['6', '6'], ['47', '7'], ['28', '8']] } },

    { type: 'mcq', tag: 'concept',
      q: 'What must a qsort comparator return when `a` should come BEFORE `b`?',
      choices: ['A negative number', 'A positive number', '0', '1, always'],
      answer: 0,
      explain: 'Negative: a goes first. Zero: they are equal. Positive: b goes first. This is the same rule as strcmp.' },

    { type: 'mcq', tag: 'bug',
      q: 'This comparator often works but is risky. Why?',
      code: C`int cmp(const void *a, const void *b)
{
    return *(const int *) a - *(const int *) b;
}`,
      choices: ['For very large or very negative values the subtraction can overflow and give the wrong sign', 'It sorts in reverse', 'It must return a double', 'It does not compile'],
      answer: 0,
      explain: 'INT_MAX - (-1) does not fit in an int. `(x > y) - (x < y)` always gives -1, 0 or 1 safely.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int by_name(const void *a, const void *b)
{
    const char *x = *(const char **) a;
    const char *y = *(const char **) b;
    return strcmp(x, y);
}

int main(void)
{
    const char *w[4] = {"pear", "apple", "fig", "Banana"};
    int i;
    qsort(w, 4, sizeof(w[0]), by_name);
    for (i = 0; i < 4; i++) printf("%s ", w[i]);
    printf("\n");
    return 0;
}`,
      answer: 'Banana apple fig pear',
      explain: 'For an array of strings, each element is a `char *`, so qsort passes pointers to them: `const char **`. strcmp puts capitals before small letters.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { char name[10]; double gpa; } Student;

int by_gpa_then_name(const void *a, const void *b)
{
    const Student *s = a;
    const Student *t = b;
    if (s->gpa > t->gpa) return -1;
    if (s->gpa < t->gpa) return 1;
    return strcmp(s->name, t->name);
}

int main(void)
{
    Student g[5] = {{"Rauf", 3.5}, {"Gunel", 3.8}, {"Samir", 3.5},
                    {"Aynur", 3.5}, {"Kenan", 3.1}};
    int i;
    qsort(g, 5, sizeof(Student), by_gpa_then_name);
    for (i = 0; i < 5; i++) printf("%s ", g[i].name);
    printf("\n");
    return 0;
}`,
      answer: 'Gunel Aynur Rauf Samir Kenan',
      explain: 'The highest gpa comes first. The three students on 3.5 are tied, so the name breaks the tie, in alphabetical order.' },

    { type: 'blank',
      q: 'Fill in the qsort call to sort the n doubles in d with the comparator `cmpd`.',
      code: C`int cmpd(const void *a, const void *b)
{
    double x = *(const double *) a, y = *(const double *) b;
    return (x > y) - (x < y);
}

int main(void)
{
    double d[4] = {2.5, -1.0, 9.75, 0.5};
    int n = 4, i;
    ____;
    for (i = 0; i < n; i++) printf("%.2f ", d[i]);
    printf("\n");
    return 0;
}`,
      answer: ['qsort(d, n, sizeof(double), cmpd)', 'qsort(d, n, sizeof d[0], cmpd)', 'qsort(d, n, sizeof(d[0]), cmpd)', 'qsort(d, 4, sizeof(double), cmpd)'],
      expect: '-1.00 0.50 2.50 9.75',
      explain: 'qsort(array, how many, size of one element, comparator). qsort works for any type because it is told the element size.' },

    { type: 'blank',
      q: 'Fill in the line inside the comparator that reads the int that `a` points to.',
      code: C`int cmp(const void *a, const void *b)
{
    int x = ____;
    int y = *(const int *) b;
    return (x > y) - (x < y);
}

int main(void)
{
    int v[3] = {3, 1, 2};
    qsort(v, 3, sizeof(int), cmp);
    printf("%d %d %d\n", v[0], v[1], v[2]);
    return 0;
}`,
      answer: ['*(const int *) a', '*(const int *)a', '*(int *) a', '*(int *)a', '*(const int*)a'],
      expect: '1 2 3',
      explain: 'A `void *` cannot be followed directly. Cast it to the real pointer type first, then follow it with `*`.' },

    { type: 'mcq', tag: 'concept',
      q: 'Why do qsort comparators take `const void *` parameters?',
      choices: ['So one qsort can sort any type: the comparator turns the pointer back into the real type', 'Because void is faster', 'So the comparator can change the elements', 'qsort only sorts void arrays'],
      answer: 0,
      explain: 'qsort does not know what it is sorting. It only moves blocks of the size you give, and asks your function which of two blocks goes first.' },

    { type: 'output',
      q: 'Run as `./grade 72 95 58`. What does this print?',
      args: ['72', '95', '58'],
      code: C`int main(int argc, char *argv[])
{
    int i, pass = 0;
    for (i = 1; i < argc; i++)
        if (atoi(argv[i]) >= 60) pass++;
    printf("%d of %d passed\n", pass, argc - 1);
    return 0;
}`,
      answer: '2 of 3 passed',
      explain: 'There are argc - 1 = 3 real arguments, and 72 and 95 are at least 60.' }
  ]
});
