COURSE.add({
  id: 7, slug: 'w07',
  title: 'Tables and random numbers',
  blurb: '2D arrays, rows and columns, diagonals, and rand with srand.',
  questions: [
    { type: 'output',
      q: 'What does this print?',
      code: C`int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
printf("%d %d\n", m[0][2], m[1][0]);`,
      answer: '3 4',
      explain: 'The first index is the row and the second is the column. m[0][2] is row 0, column 2: 3. m[1][0] is row 1, column 0: 4.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[3][3] = {{1, 2}, {3}};
printf("%d %d %d\n", m[0][1], m[1][1], m[2][2]);`,
      answer: '2 0 0',
      explain: 'Missing values become 0, row by row. Row 1 only got {3}, and row 2 got nothing.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[2][3] = {1, 2, 3, 4, 5, 6};
printf("%d\n", m[1][1]);`,
      answer: '5',
      explain: 'Without inner braces, the values fill row 0 first, then row 1. Row 1 is 4 5 6, so m[1][1] is 5.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[3][4];
printf("%zu %zu\n", sizeof m / sizeof m[0], sizeof m[0] / sizeof m[0][0]);`,
      answer: '3 4',
      explain: 'm is made of 3 rows, and each row is an array of 4 ints. Dividing sizes gives the number of rows and the number of columns.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int m[3][3] = {{2, 0, 4},
               {1, 6, 3},
               {8, 5, 7}};
int i, s = 0;
for (i = 0; i < 3; i++)
    s += m[i][2 - i];
printf("%d\n", s);`,
      answer: '18',
      explain: 'm[0][2] + m[1][1] + m[2][0] = 4 + 6 + 8. This is the other diagonal, where row + column = n - 1.',
      trace: { cols: ['i', 'cell', 'value', 's'],
        rows: [['0', 'm[0][2]', '4', '4'], ['1', 'm[1][1]', '6', '10'], ['2', 'm[2][0]', '8', '18']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[3][3] = {{1, 2, 3},
               {4, 5, 6},
               {7, 8, 9}};
int i, s = 0;
for (i = 0; i < 3; i++)
    s += m[i][i];
printf("%d\n", s);`,
      answer: '15',
      explain: 'The main diagonal is where the row equals the column: 1 + 5 + 9.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
int r, c, s;
for (r = 0; r < 2; r++)
{
    s = 0;
    for (c = 0; c < 3; c++)
        s += m[r][c];
    printf("%d ", s);
}
printf("\n");`,
      answer: '6 15',
      explain: 'The sum restarts at 0 for each row: 1+2+3 and 4+5+6.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
int r, c, s;
for (c = 0; c < 3; c++)
{
    s = 0;
    for (r = 0; r < 2; r++)
        s += m[r][c];
    printf("%d ", s);
}
printf("\n");`,
      answer: '5 7 9',
      explain: 'The outer loop runs over columns this time, so it gives column sums: 1+4, 2+5, 3+6.' },

    { type: 'mcq', tag: 'bug', run: true,
      q: 'The programmer wanted the row sums 6 and 15. What does this print?',
      code: C`int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
int r, c, s = 0;
for (r = 0; r < 2; r++)
{
    for (c = 0; c < 3; c++)
        s += m[r][c];
    printf("%d ", s);
}
printf("\n");`,
      choices: ['6 21', '6 15', '21 21', '15 6'],
      answer: 0,
      explain: 's is set to 0 only once, before the loops, so the second row is added on top of the first. Reset it inside the outer loop.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[3][3] = {{4, 9, 2},
               {3, 5, 7},
               {8, 1, 6}};
int r, c, br = 0, bc = 0;
for (r = 0; r < 3; r++)
    for (c = 0; c < 3; c++)
        if (m[r][c] > m[br][bc])
        {
            br = r;
            bc = c;
        }
printf("%d at %d,%d\n", m[br][bc], br, bc);`,
      answer: '9 at 0,1',
      explain: 'This is "best so far" with two indexes: keep the row and column of the largest value. 9 is at row 0, column 1.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[3][3] = {{1, 2, 3},
               {4, 5, 6},
               {7, 8, 9}};
int r, c, s = 0;
for (r = 0; r < 3; r++)
    for (c = 0; c < 3; c++)
        if (r > c)
            s += m[r][c];
printf("%d\n", s);`,
      answer: '19',
      explain: '`r > c` picks the cells below the main diagonal: 4, 7 and 8.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
int t[3][2], r, c;
for (r = 0; r < 2; r++)
    for (c = 0; c < 3; c++)
        t[c][r] = m[r][c];
printf("%d %d %d\n", t[0][1], t[2][0], t[1][1]);`,
      answer: '4 3 5',
      explain: 'A transpose swaps rows and columns: t[c][r] = m[r][c]. So t[0][1] = m[1][0] = 4, t[2][0] = m[0][2] = 3, and t[1][1] = m[1][1] = 5.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[3][3] = {{1, 2, 3},
               {4, 5, 6},
               {7, 8, 9}};
int r, c;
for (r = 0; r < 3; r++)
{
    for (c = 0; c < 3; c++)
        printf("%d", m[2 - c][r]);
    printf("\n");
}`,
      answer: '741\n852\n963',
      explain: 'Each printed row reads one original column from the bottom up. That turns the table 90° clockwise.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int m[2][2] = {{1, 2}, {3, 4}};
int r, c;
for (r = 0; r < 2; r++)
    for (c = 0; c < 2; c++)
        m[r][c] *= m[r][c];
printf("%d %d %d %d\n", m[0][0], m[0][1], m[1][0], m[1][1]);`,
      answer: '1 4 9 16',
      explain: 'Every cell is squared in place.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int sum_all(int m[][3], int rows)
{
    int r, c, s = 0;
    for (r = 0; r < rows; r++)
        for (c = 0; c < 3; c++)
            s += m[r][c];
    return s;
}

int main(void)
{
    int m[2][3] = {{1, 1, 1}, {2, 2, 2}};
    printf("%d\n", sum_all(m, 2));
    return 0;
}`,
      answer: '9',
      explain: 'When a 2D array is passed to a function, the number of columns must be given (`[][3]`), and the rows are passed separately.' },

    { type: 'mcq', tag: 'compile',
      q: 'Which parameter declaration is wrong?',
      choices: ['void f(int m[][])', 'void f(int m[][4])', 'void f(int m[3][4])', 'void f(int rows, int m[][4])'],
      answer: 0,
      explain: 'The compiler needs the number of columns to find `m[r][c]`, which is `r * columns + c` places from the start. Only the first size may be left out.' },

    { type: 'mcq', tag: 'concept',
      q: 'Which expression gives a random whole number from 1 to 6?',
      choices: ['rand() % 6 + 1', 'rand() % 7', 'rand(6)', 'rand() % 6'],
      answer: 0,
      explain: '`rand() % 6` gives 0 to 5. Adding 1 moves that to 1 to 6. In general, `rand() % (hi - lo + 1) + lo` gives a number from lo to hi.' },

    { type: 'mcq', tag: 'concept',
      q: 'What range does `rand() % 21 - 10` give?',
      choices: ['-10 to 10', '0 to 21', '-10 to 11', '-21 to 21'],
      answer: 0,
      explain: '`rand() % 21` is 0 to 20. Subtracting 10 moves it to -10 to 10.' },

    { type: 'mcq', tag: 'concept',
      q: 'A program calls `rand()` but never `srand`. What happens each time you run it?',
      choices: ['It gets the same "random" numbers every run', 'It gets different numbers every run', 'rand() returns 0', 'It does not compile'],
      answer: 0,
      explain: 'rand() makes a fixed sequence from a starting value called the seed. With no srand the seed is always 1, so the sequence repeats. `srand(time(NULL))` uses the clock to start somewhere new.' },

    { type: 'mcq', tag: 'bug',
      q: 'Why does this print the same number five times?',
      code: C`for (i = 0; i < 5; i++)
{
    srand(time(NULL));
    printf("%d\n", rand() % 100);
}`,
      choices: ['srand is called in the loop, so every pass restarts the same sequence within the same second', 'rand() % 100 is always the same', 'time(NULL) is 0', 'printf caches the value'],
      answer: 0,
      explain: 'Call `srand` once, at the start of main. Re-seeding with the same second restarts the sequence from the same place.' },

    { type: 'blank',
      q: 'Fill in the expression for a random number from 50 to 100, inclusive.',
      code: C`int x = ____;`,
      answer: ['rand() % 51 + 50', '50 + rand() % 51'],
      explain: '100 - 50 + 1 = 51 possible values, starting at 50.' },

    { type: 'blank',
      q: 'Fill in the condition so the loop adds only the border cells of a 4×4 table (first or last row, first or last column).',
      code: C`int m[4][4], r, c, s = 0;
for (r = 0; r < 4; r++)
    for (c = 0; c < 4; c++)
        m[r][c] = 1;
for (r = 0; r < 4; r++)
    for (c = 0; c < 4; c++)
        if (____)
            s += m[r][c];
printf("%d\n", s);`,
      answer: ['r == 0 || r == 3 || c == 0 || c == 3', 'r == 0 || c == 0 || r == 3 || c == 3'],
      expect: '12',
      explain: 'A 4×4 table has 16 cells and 4 inner ones, so the border holds 12.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char g[3][4] = {"abc", "def", "ghi"};
printf("%s %c\n", g[1], g[2][0]);`,
      answer: 'def g',
      explain: 'A 2D char array holds one string per row. `g[1]` is the whole second row as a string, and `g[2][0]` is a single character.' }
  ]
});
