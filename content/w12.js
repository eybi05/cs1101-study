COURSE.add({
  id: 12, slug: 'w12',
  title: 'Pointer arithmetic and dynamic memory',
  blurb: 'Walking arrays with pointers, pointer differences, malloc, calloc, realloc and free.',
  questions: [
    { type: 'output',
      q: 'What does this print?',
      code: C`int a[6] = {3, 6, 9, 12, 15, 18};
int *p = &a[1];
int *q = &a[5];
printf("%d %d\n", (int) (q - p), *q - *p);`,
      answer: '4 12',
      explain: '`q - p` counts the elements between the two pointers: 5 - 1 = 4. `*q - *p` subtracts the values: 18 - 6 = 12.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int sum(int *a, int n)
{
    int total = 0, *p;
    for (p = a; p < a + n; p++)
        total += *p;
    return total;
}

int main(void)
{
    int a[5] = {1, 2, 3, 4, 5};
    printf("%d\n", sum(a + 1, 3));
    return 0;
}`,
      answer: '9',
      explain: 'The function gets the address of a[1] and walks 3 elements: 2 + 3 + 4. `p < a + n` stops just past the last one.',
      trace: { cols: ['p points at', '*p', 'total'],
        rows: [['a[1]', '2', '2'], ['a[2]', '3', '5'], ['a[3]', '4', '9'], ['a[4]: p < a + n is false, stop', '—', '9']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[4] = {5, 8, 2, 9};
int *p = a;
p += 2;
*p = *p * 10;
(*p)++;
printf("%d %d\n", a[2], p[-1]);`,
      answer: '21 8',
      explain: 'p moves to a[2]. 2 becomes 20, then 21. `p[-1]` is the element just before p: a[1] = 8.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char word[] = "computer";
char *s = word + 3;
printf("%s %c\n", s, *(s + 3));`,
      answer: 'puter e',
      explain: 's starts at the fourth letter, and `%s` prints up to the `\\0`. `s + 3` is three letters further: e.' },

    { type: 'mcq', tag: 'concept',
      q: 'For `int a[5]` and `int *p = a;`, which of these is NOT the same as `a[3]`?',
      choices: ['*p + 3', '*(a + 3)', 'p[3]', '*(p + 3)'],
      answer: 0,
      explain: '`*p + 3` reads a[0] and adds 3 to the value. The brackets matter: `*(p + 3)` moves first, then reads.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int len(const char *s)
{
    const char *p = s;
    while (*p != '\0')
        p++;
    return p - s;
}

int main(void)
{
    printf("%d\n", len("pointer"));
    return 0;
}`,
      answer: '7',
      explain: 'p walks forward until it reaches the `\\0`. The distance between the two pointers is the length. This is how strlen works.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int *smallest(int *a, int n)
{
    int *best = a, *p;
    for (p = a + 1; p < a + n; p++)
        if (*p < *best) best = p;
    return best;
}

int main(void)
{
    int a[5] = {7, 4, 9, 1, 6};
    int *m = smallest(a, 5);
    printf("%d %d\n", *m, (int) (m - a));
    *m = 100;
    printf("%d\n", a[3]);
    return 0;
}`,
      answer: '1 3\n100',
      explain: 'The function returns the address of the smallest element. `m - a` is its index. Writing through m changes the array itself.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int *a = malloc(2 * sizeof(int));
if (a == NULL) return 1;
a[0] = 5; a[1] = 7;
int *tmp = realloc(a, 4 * sizeof(int));
if (tmp == NULL) { free(a); return 1; }
a = tmp;
a[2] = a[1] - a[0];
a[3] = a[2] + a[1];
printf("%d %d %d\n", a[1], a[2], a[3]);
free(a);`,
      answer: '7 2 9',
      explain: 'realloc keeps the old values when it grows the block. a[2] = 7 - 5 = 2, and a[3] = 2 + 7 = 9.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int *b = calloc(4, sizeof(int));
if (b == NULL) return 1;
b[1] = 7;
printf("%d %d %d\n", b[0], b[1], b[3]);
free(b);`,
      answer: '0 7 0',
      explain: '`calloc` sets every byte to 0. malloc does not, and its memory holds garbage until you write to it.' },

    { type: 'mcq', tag: 'bug',
      q: 'The programmer wants room for n ints. What is wrong?',
      code: C`int *a = malloc(n);`,
      choices: ['It asks for n bytes, not n ints: write malloc(n * sizeof(int))', 'malloc needs a cast to compile in C', 'n must be a constant', 'Nothing'],
      answer: 0,
      explain: 'malloc counts bytes. An int is 4 bytes, so `malloc(n)` gives room for only about n/4 of them.' },

    { type: 'mcq', tag: 'bug',
      q: 'Why is this check useless?',
      code: C`int *a = malloc(n * sizeof(int));
printf("%zu\n", sizeof(a));   // to see how much we got`,
      choices: ['sizeof(a) is the size of the pointer (8), not of the block', 'It prints n * 4', 'sizeof cannot be used on pointers', 'It prints 0'],
      answer: 0,
      explain: 'Once you only have a pointer, the size of the block is lost. Keep n in a variable yourself.' },

    { type: 'mcq', tag: 'concept',
      q: 'Match the mistake: `free(p);` then later `printf("%d", p[0]);`',
      choices: ['Use after free: undefined, garbage or a crash', 'Memory leak', 'Double free', 'Nothing wrong'],
      answer: 0,
      explain: 'After free the memory belongs to the system again. Setting `p = NULL;` right after free turns this into a clear crash instead of a hidden bug.' },

    { type: 'mcq', tag: 'concept',
      q: 'A function calls malloc in a loop and never calls free. What is this called?',
      choices: ['A memory leak', 'A dangling pointer', 'A stack overflow', 'A double free'],
      answer: 0,
      explain: 'The memory stays taken until the program ends, and a long-running program slowly runs out. Every malloc needs exactly one free.' },

    { type: 'mcq', tag: 'bug',
      q: 'What is risky about this line?',
      code: C`a = realloc(a, 2 * n * sizeof(int));`,
      choices: ['If realloc fails it returns NULL, and the only pointer to the old block is lost', 'realloc cannot grow a block', 'It frees a twice', 'Nothing'],
      answer: 0,
      explain: 'Store the result in a temporary pointer first. If it is NULL, the old block is still valid and can still be freed.' },

    { type: 'mcq', tag: 'bug',
      q: 'Why is this function wrong?',
      code: C`int *make(void)
{
    int a[3] = {1, 2, 3};
    return a;
}`,
      choices: ['a is a local array: it no longer exists after the function returns', 'Arrays cannot be returned as pointers', 'It returns a copy, which wastes memory', 'Nothing'],
      answer: 0,
      explain: 'Local variables die when their function ends. Memory from malloc does not: a function may return a malloc\'d block, and the caller frees it.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int *evens(const int a[], int n, int *count)
{
    int i, k = 0;
    int *r = malloc(n * sizeof(int));
    if (r == NULL) return NULL;
    for (i = 0; i < n; i++)
        if (a[i] % 2 == 0) r[k++] = a[i];
    *count = k;
    return r;
}

int main(void)
{
    int a[7] = {14, 9, 20, 3, 11, 4, 6}, k, i;
    int *e = evens(a, 7, &k);
    for (i = 0; i < k; i++) printf("%d ", e[i]);
    printf("(%d)\n", k);
    free(e);
    return 0;
}`,
      answer: '14 20 4 6 (4)',
      explain: 'The function builds a new block on the heap and returns it, with the count given back through a pointer. The caller must free it.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char *repeat(char c, int n)
{
    char *s = malloc(n + 1);
    int i;
    if (s == NULL) return NULL;
    for (i = 0; i < n; i++) s[i] = c;
    s[n] = '\0';
    return s;
}

int main(void)
{
    char *s = repeat('*', 4);
    printf("[%s] %zu\n", s, strlen(s));
    free(s);
    return 0;
}`,
      answer: '[****] 4',
      explain: 'A string of n characters needs n + 1 bytes, the last one for the `\\0`. A char is 1 byte, so `malloc(n + 1)` is right.' },

    { type: 'blank',
      q: 'Fill in the size so the copy of s fits exactly, terminator included.',
      code: C`char s[] = "hello";
char *c = malloc(____);
strcpy(c, s);
printf("%s\n", c);
free(c);`,
      answer: ['strlen(s) + 1', 'strlen(s)+1', '(strlen(s) + 1) * sizeof(char)', 'sizeof s', 'sizeof(s)'],
      expect: 'hello',
      explain: '`strlen(s)` does not count the `\\0`, so add 1. (Here `sizeof s` also works, but only because s is an array, not a pointer.)' },

    { type: 'blank',
      q: 'Fill in the request for n doubles.',
      code: C`int n = 4, i;
double *d = ____;
if (d == NULL) return 1;
for (i = 0; i < n; i++) d[i] = i / 2.0;
printf("%.1f\n", d[3]);
free(d);`,
      answer: ['malloc(n * sizeof(double))', 'malloc(sizeof(double) * n)', 'calloc(n, sizeof(double))', 'malloc(n * sizeof *d)', 'malloc(n * sizeof(*d))'],
      expect: '1.5',
      explain: 'Ask for the number of elements times the size of one element. Writing `sizeof *d` stays correct even if the type changes later.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[5] = {2, 4, 6, 8, 10};
int *lo = a, *hi = a + 4, t;
while (lo < hi)
{
    t = *lo; *lo = *hi; *hi = t;
    lo++; hi--;
}
printf("%d %d %d\n", a[0], a[2], a[4]);`,
      answer: '10 6 2',
      explain: 'Two pointers move in from both ends and swap until they meet. The middle element stays where it is.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { char name[10]; int age; } P;

int main(void)
{
    P g[3] = {{"Ali", 19}, {"Nur", 22}, {"Elif", 20}};
    P *p;
    int s = 0;
    for (p = g; p < g + 3; p++)
        s += p->age;
    printf("%d %s\n", s, (g + 1)->name);
    return 0;
}`,
      answer: '61 Nur',
      explain: 'Pointer arithmetic works on structs too: p++ moves one whole struct. `(g + 1)->name` is `g[1].name`.' }
  ]
});
