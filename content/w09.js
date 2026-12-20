COURSE.add({
  id: 9, slug: 'w09',
  title: 'Pointers and addresses',
  blurb: 'Memory as numbered bytes, & and *, pointers to arrays, and pass by reference.',
  questions: [
    { type: 'output',
      q: 'What does this print?',
      code: C`int n = 6;
int *p = &n;
*p = *p * 3;
printf("%d\n", n);`,
      answer: '18',
      explain: 'p holds the address of n, so `*p` is n itself. Writing through p changes n, even though n is never named on that line.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int a = 4, b = 7;
int *p = &b;
*p = 1;
p = &a;
*p += 10;
printf("%d %d\n", a, b);`,
      answer: '14 1',
      explain: 'First p points at b, so `*p = 1` writes into b. Then `p = &a` moves the pointer, and `*p += 10` changes a.',
      trace: { cols: ['after this line', 'a', 'b', 'p points at'],
        rows: [['int *p = &b;', '4', '7', 'b'], ['*p = 1;', '4', '1', 'b'], ['p = &a;', '4', '1', 'a'], ['*p += 10;', '14', '1', 'a']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int k = 3;
int *p = &k;
int *q = p;
*q = *q + 40;
printf("%d\n", *p);`,
      answer: '43',
      explain: '`q = p` copies the address. Both point at the same box, so a change through q shows through p.' },

    { type: 'mcq', tag: 'concept',
      q: 'After `double *a, b;` what are a and b?',
      choices: ['a is a pointer to double, and b is a plain double', 'Both are pointers to double', 'Both are doubles', 'A compile error'],
      answer: 0,
      explain: 'The `*` belongs to the name next to it, not to the type. For two pointers write `double *a, *b;`.' },

    { type: 'mcq', tag: 'concept',
      q: 'Given `int score = 50; int *ptr = &score;`, which line sets score to 99?',
      choices: ['*ptr = 99;', 'ptr = 99;', '&ptr = 99;', 'ptr = &99;'],
      answer: 0,
      explain: '`*ptr` is "the box ptr points at". `ptr = 99` would change the address stored in ptr, which is wrong. The other two are not valid C.' },

    { type: 'mcq', tag: 'concept',
      q: 'The star `*` has two jobs. Which statement describes them?',
      choices: ['In a declaration it means "is a pointer"; in an expression it means "go to the address"', 'It always multiplies', 'It always means "address of"', 'It only works with arrays'],
      answer: 0,
      explain: '`int *p = &x;` declares a pointer. Later, `*p = 5;` follows it. `&` is the other operator: it gives an address.' },

    { type: 'output',
      q: 'What does this print? (A typical 64-bit machine.)',
      code: C`int x = 5;
double d = 2.0;
int *p = &x;
printf("%zu %zu %zu\n", sizeof x, sizeof d, sizeof p);`,
      answer: '4 8 8',
      explain: 'A pointer holds an address, and on a 64-bit machine every address is 8 bytes, whatever type it points to.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[6] = {9, 8, 7, 6, 5, 4};
int *p = a + 3;
printf("%d %d\n", *p, p[2]);`,
      answer: '6 4',
      explain: 'An array name is the address of its first element, so `a + 3` points at a[3]. `p[2]` is the same as `*(p + 2)`, which is a[5].' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[5] = {11, 22, 33, 44, 55};
int *p = a + 2;
printf("%d %d %d\n", *p, *(p + 2), p[-1]);`,
      answer: '33 55 22',
      explain: 'p points at a[2]. `*(p + 2)` is a[4], and `p[-1]` is the element just before p: a[1].' },

    { type: 'mcq', tag: 'concept',
      q: '`double *d` holds the address 2000, and a double takes 8 bytes. What address does `d + 2` hold?',
      choices: ['2016', '2002', '2008', '2010'],
      answer: 0,
      explain: 'Pointer arithmetic moves by whole elements, not bytes: 2000 + 2 × 8 = 2016.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int a[3] = {12, 30, 7};
int *p = a;
int v = *p++;
printf("%d %d\n", v, *p);`,
      answer: '12 30',
      explain: '`*p++` reads `*p` (12) first, then moves p to the next element. So v is 12 and p now points at 30.',
      trace: { cols: ['step', 'p points at', 'v'],
        rows: [['int *p = a;', 'a[0] = 12', '?'], ['v = *p (read first)', 'a[0] = 12', '12'], ['p++ (then move)', 'a[1] = 30', '12']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[3] = {12, 30, 7};
int *p = a;
(*p)++;
printf("%d %d\n", a[0], *p);`,
      answer: '13 13',
      explain: 'With brackets, `(*p)++` adds 1 to the value p points at, and p stays where it is.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`void swap(int *p, int *q)
{
    int t = *p;
    *p = *q;
    *q = t;
}

int main(void)
{
    int a = 1, b = 2;
    swap(&a, &b);
    printf("%d %d\n", a, b);
    return 0;
}`,
      answer: '2 1',
      explain: 'The function gets the addresses of a and b, so it can reach main\'s variables through them. This is "pass by reference" in C.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`void bad_swap(int *p, int *q)
{
    int *t = p;
    p = q;
    q = t;
}

int main(void)
{
    int a = 1, b = 2;
    bad_swap(&a, &b);
    printf("%d %d\n", a, b);
    return 0;
}`,
      answer: '1 2',
      explain: 'It swaps the function\'s own copies of the addresses, but never writes through them with `*`. a and b stay the same.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`void min_max(int a[], int n, int *min, int *max)
{
    int i;
    *min = *max = a[0];
    for (i = 1; i < n; i++)
    {
        if (a[i] < *min) *min = a[i];
        if (a[i] > *max) *max = a[i];
    }
}

int main(void)
{
    int a[5] = {3, 8, 5, 2, 6}, lo, hi;
    min_max(a, 5, &lo, &hi);
    printf("%d %d\n", lo, hi);
    return 0;
}`,
      answer: '2 8',
      explain: 'A function returns only one value. To give back two, pass addresses and write the results through them.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`void twice(int *p)
{
    *p *= 2;
}

int main(void)
{
    int a[3] = {1, 2, 3};
    twice(&a[1]);
    twice(a);
    printf("%d %d %d\n", a[0], a[1], a[2]);
    return 0;
}`,
      answer: '2 4 3',
      explain: '`&a[1]` is the address of the middle element. `a` on its own is `&a[0]`. Each call doubles the element it is given.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int x = 2;
int *p = &x;
int **pp = &p;
**pp = 20;
*p *= 3;
printf("%d\n", x);`,
      answer: '60',
      explain: '`pp` points at p, and p points at x. So `**pp` is x, which becomes 20. Then `*p` is also x: 20 × 3 = 60.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int x;
scanf("%d", &x);
int *p = &x;
scanf("%d", p);
printf("%d\n", x);`,
      stdin: '4 7',
      answer: '7',
      explain: 'scanf needs an address. `&x` is one, and so is p, which already holds &x. So no `&` before p. The second read overwrites x with 7.' },

    { type: 'mcq', tag: 'compile',
      q: 'Which line does gcc reject?',
      code: C`int n = 5;
double d = 2.5;`,
      choices: ['int *p = &d;  (a double\'s address in an int pointer)', 'int *p = &n;', 'double *q = &d;', 'int *p = NULL;'],
      answer: 0,
      explain: 'The pointer type must match the variable type. gcc reports incompatible pointer types: it is an error in gcc 14 and later, and a warning in older versions.' },

    { type: 'mcq', tag: 'bug',
      q: 'What is wrong with this code?',
      code: C`int *p;
*p = 5;`,
      choices: ['p was never given an address, so *p writes to a random place', 'Nothing', '5 must be written as &5', 'p must be declared as int p*'],
      answer: 0,
      explain: 'An uninitialised pointer holds garbage. gcc only warns, and it may crash or quietly damage memory. Give every pointer an address, or NULL, when you declare it.' },

    { type: 'mcq', tag: 'bug',
      q: 'What happens here?',
      code: C`int *p = NULL;
*p = 5;`,
      choices: ['The program crashes: NULL points nowhere', 'p now holds 5', 'Compile error', 'It sets NULL to 5'],
      answer: 0,
      explain: 'Following NULL stops the program (a segmentation fault). gcc says nothing at compile time. Check with `if (p != NULL)` before using a pointer you are unsure about.' },

    { type: 'blank',
      q: 'Fill in the call so `inc` adds 1 to n.',
      code: C`void inc(int *p)
{
    (*p)++;
}

int main(void)
{
    int n = 41;
    inc(____);
    printf("%d\n", n);
    return 0;
}`,
      answer: ['&n'],
      expect: '42',
      explain: 'The function wants an address, so pass `&n`.' },

    { type: 'blank',
      q: 'Fill in the blank so the loop adds the array through the pointer p (no square brackets).',
      code: C`int a[4] = {2, 4, 6, 8};
int *p = a, i, s = 0;
for (i = 0; i < 4; i++)
    s += ____;
printf("%d\n", s);`,
      answer: ['*(p + i)', '*(i + p)', 'p[i]'],
      expect: '20',
      explain: '`*(p + i)` is element i. It means exactly the same as `p[i]` and `a[i]`.' },

    { type: 'mcq', tag: 'concept',
      q: 'Why does `scanf("%d", &x)` need the `&`, while `scanf("%s", name)` for `char name[20]` does not?',
      choices: ['An array name is already the address of its first element', 'Strings are passed by value', '%s ignores addresses', 'The & is optional for every type'],
      answer: 0,
      explain: 'scanf must know where to write. For an int you give its address with &. For an array, the name already is an address.' }
  ]
});
