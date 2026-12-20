COURSE.add({
  id: 5, slug: 'w05',
  title: 'Arrays',
  blurb: 'Declaring and walking arrays, search, min and max, reversing, and bubble sort.',
  questions: [
    { type: 'output',
      q: 'What does this print?',
      code: C`int a[5] = {1, 2, 3};
printf("%d %d %d\n", a[0], a[2], a[4]);`,
      answer: '1 3 0',
      explain: 'When an array has fewer starting values than places, the rest are set to 0. So a[3] and a[4] are 0.' },

    { type: 'mcq', tag: 'concept',
      q: '`int a[10];` What are the valid indexes?',
      choices: ['0 to 9', '1 to 10', '0 to 10', '1 to 9'],
      answer: 0,
      explain: 'Indexes start at 0, so the last one is size - 1. `a[10]` is outside the array.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[] = {4, 8, 15, 16, 23, 42};
printf("%zu\n", sizeof a / sizeof a[0]);`,
      answer: '6',
      explain: 'With empty brackets, the size comes from the list: 6 ints. Total bytes divided by the bytes in one element gives the number of elements.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int a[5] = {3, 1, 4, 1, 5};
int i, s = 0;
for (i = 0; i < 5; i++)
    if (a[i] > 2)
        s += a[i];
printf("%d\n", s);`,
      answer: '12',
      explain: 'Only the values above 2 are added: 3 + 4 + 5 = 12.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[5] = {10, 20, 30, 40, 50};
int i;
for (i = 4; i >= 0; i -= 2)
    printf("%d ", a[i]);
printf("\n");`,
      answer: '50 30 10',
      explain: 'It walks backwards in steps of 2: indexes 4, 2 and 0.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[4] = {1, 2, 3, 4};
int i;
for (i = 1; i < 4; i++)
    a[i] = a[i] + a[i - 1];
printf("%d %d %d %d\n", a[0], a[1], a[2], a[3]);`,
      answer: '1 3 6 10',
      explain: 'Each element adds the new value of the one before it, which already holds a running total: 1, 1+2, 3+3, 6+4.',
      tag: 'trace',
      trace: { cols: ['i', 'a[i] = a[i] + a[i-1]', 'array'],
        rows: [['1', '2 + 1 = 3', '1 3 3 4'], ['2', '3 + 3 = 6', '1 3 6 4'], ['3', '4 + 6 = 10', '1 3 6 10']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[4] = {1, 2, 3, 4};
int i;
for (i = 0; i < 3; i++)
    a[i] = a[i + 1];
printf("%d %d %d %d\n", a[0], a[1], a[2], a[3]);`,
      answer: '2 3 4 4',
      explain: 'Each element takes the value on its right: a shift to the left. The last element is not changed, so 4 appears twice.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[6] = {7, 2, 9, 2, 5, 2};
int i, pos = -1;
for (i = 0; i < 6; i++)
    if (a[i] == 2)
    {
        pos = i;
        break;
    }
printf("%d\n", pos);`,
      answer: '1',
      explain: 'Linear search with `break` stops at the first match, at index 1. Without break it would keep going and end with the last match.' },

    { type: 'output',
      q: 'What does this print? (No break this time.)',
      code: C`int a[6] = {7, 2, 9, 2, 5, 2};
int i, pos = -1;
for (i = 0; i < 6; i++)
    if (a[i] == 2)
        pos = i;
printf("%d\n", pos);`,
      answer: '5',
      explain: 'Without break, every match overwrites pos, so it ends with the last match: index 5.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[6] = {4, -2, 7, -9, 3, 0};
int i, min = a[0], at = 0;
for (i = 1; i < 6; i++)
    if (a[i] < min)
    {
        min = a[i];
        at = i;
    }
printf("%d %d\n", min, at);`,
      answer: '-9 3',
      explain: '"Best so far" starts at the first element. -9 at index 3 is the smallest.' },

    { type: 'mcq', tag: 'bug',
      q: 'This should find the largest value, but for {-5, -3, -8} it gives the wrong answer. Why?',
      code: C`int max = 0;
for (i = 0; i < n; i++)
    if (a[i] > max) max = a[i];`,
      choices: ['max should start at a[0], not 0', 'The loop should start at i = 1', 'It should use >= instead of >', 'n is too small'],
      answer: 0,
      explain: 'All the values are below 0, so none is bigger than the starting 0, and it reports 0. Start with the first element.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int a[5] = {1, 2, 3, 4, 5};
int i, t;
for (i = 0; i < 5 / 2; i++)
{
    t = a[i];
    a[i] = a[4 - i];
    a[4 - i] = t;
}
for (i = 0; i < 5; i++)
    printf("%d ", a[i]);
printf("\n");`,
      answer: '5 4 3 2 1',
      explain: 'It swaps the first and last elements, then the second and second-to-last. It stops at the middle (n / 2 = 2 swaps), so nothing gets swapped back.',
      trace: { cols: ['i', 'swaps', 'array'],
        rows: [['0', 'a[0] ↔ a[4]', '5 2 3 4 1'], ['1', 'a[1] ↔ a[3]', '5 4 3 2 1']] } },

    { type: 'output',
      q: 'What does this print? (The loop now goes all the way to n.)',
      code: C`int a[4] = {1, 2, 3, 4};
int i, t;
for (i = 0; i < 4; i++)
{
    t = a[i];
    a[i] = a[3 - i];
    a[3 - i] = t;
}
printf("%d %d %d %d\n", a[0], a[1], a[2], a[3]);`,
      answer: '1 2 3 4',
      explain: 'The first half of the passes reverses the array and the second half swaps everything back. Reversing must stop at n / 2.' },

    { type: 'mcq', tag: 'bug',
      q: 'What is wrong with this swap?',
      code: C`a[i] = a[j];
a[j] = a[i];`,
      choices: ['The old a[i] is lost: both end up equal to a[j]', 'Nothing, it swaps correctly', 'It only works when i < j', 'Arrays cannot be assigned element by element'],
      answer: 0,
      explain: 'After the first line, the original a[i] is gone. Save it first: `t = a[i]; a[i] = a[j]; a[j] = t;`.' },

    { type: 'output', tag: 'trace',
      q: 'This is one pass of bubble sort. What does the array look like after it?',
      code: C`int a[5] = {5, 1, 4, 2, 8};
int j, t;
for (j = 0; j < 4; j++)
    if (a[j] > a[j + 1])
    {
        t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
    }
for (j = 0; j < 5; j++)
    printf("%d ", a[j]);
printf("\n");`,
      answer: '1 4 2 5 8',
      explain: 'One pass compares neighbours and swaps them when they are out of order. The largest value bubbles to the end.',
      trace: { cols: ['j', 'compare', 'array after'],
        rows: [['0', '5 > 1 swap', '1 5 4 2 8'], ['1', '5 > 4 swap', '1 4 5 2 8'], ['2', '5 > 2 swap', '1 4 2 5 8'], ['3', '5 > 8 no', '1 4 2 5 8']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[5] = {3, 5, 1, 4, 2};
int i, j, t;
for (i = 0; i < 4; i++)
    for (j = 0; j < 4 - i; j++)
        if (a[j] < a[j + 1])
        {
            t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
        }
for (i = 0; i < 5; i++)
    printf("%d ", a[i]);
printf("\n");`,
      answer: '5 4 3 2 1',
      explain: 'The test is `<`, so it swaps when the left one is smaller: this sorts from largest to smallest.' },

    { type: 'mcq', tag: 'compile',
      q: 'What happens here?',
      compileError: true,
      code: C`int a[3] = {1, 2, 3};
int b[3];
b = a;`,
      choices: ['Compile error: an array cannot be assigned with =', 'b becomes a copy of a', 'b points to a', 'It copies only the first element'],
      answer: 0,
      explain: 'Arrays cannot be copied with `=`. Copy element by element in a loop.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`void fill(int a[], int n)
{
    int i;
    for (i = 0; i < n; i++)
        a[i] = i * i;
}

int main(void)
{
    int a[4];
    fill(a, 4);
    printf("%d %d\n", a[2], a[3]);
    return 0;
}`,
      answer: '4 9',
      explain: 'A function that gets an array gets its address, not a copy. So `fill` changes main\'s array directly.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`void update(int n, int v[])
{
    n = n * 10;
    v[1] = v[1] * 10;
}

int main(void)
{
    int n = 4, v[3] = {4, 5, 6};
    update(n, v);
    printf("%d %d\n", n, v[1]);
    return 0;
}`,
      answer: '4 50',
      explain: 'n is passed as a copy, so main\'s n stays 4. The array is passed as its address, so v[1] really changes to 50.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a[5] = {2, 7, 4, 9, 6};
int i, s = 0, c = 0;
for (i = 0; i < 5; i++) s += a[i];
for (i = 0; i < 5; i++)
    if (a[i] * 5 > s) c++;
printf("%d %d\n", s, c);`,
      answer: '28 3',
      explain: 'The sum is 28 and the average is 5.6. Comparing `a[i] * 5 > s` avoids doubles. 7, 9 and 6 are above the average.' },

    { type: 'blank',
      q: 'Fill in the blank so the loop counts how many elements are equal to `key`.',
      code: C`int a[6] = {3, 8, 3, 1, 3, 9};
int i, key = 3, c = 0;
for (i = 0; i < 6; i++)
    if (____)
        c++;
printf("%d\n", c);`,
      answer: ['a[i] == key', 'key == a[i]'],
      expect: '3',
      explain: 'Compare each element with key using `==`. 3 appears three times.' },

    { type: 'blank',
      q: 'Fill in the loop condition so it reverses n elements without swapping back.',
      code: C`int a[6] = {1, 2, 3, 4, 5, 6};
int n = 6, i, t;
for (i = 0; ____; i++)
{
    t = a[i]; a[i] = a[n - 1 - i]; a[n - 1 - i] = t;
}
for (i = 0; i < n; i++) printf("%d ", a[i]);
printf("\n");`,
      answer: ['i < n / 2', 'i < n/2', '2 * i < n', 'i < 3'],
      expect: '6 5 4 3 2 1',
      explain: 'Stop at the middle: `i < n / 2`.' },

    { type: 'mcq', tag: 'concept',
      q: 'What does C do when you read `a[10]` from `int a[5]`?',
      choices: ['Nothing checks it: you get whatever is in that memory, or a crash', 'It gives a compile error', 'It returns 0', 'It wraps around to a[0]'],
      answer: 0,
      explain: 'C does not check indexes. Reading or writing outside an array is undefined behaviour: garbage, damaged variables, or a crash.' }
  ]
});
