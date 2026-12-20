COURSE.add({
  id: 13, slug: 'w13',
  title: 'Text files',
  blurb: 'fopen and its modes, fscanf, fgets and fgetc, sscanf and sprintf, copying and appending.',
  questions: [
    { type: 'mcq', tag: 'concept',
      q: 'A file called `log.txt` already holds 3 lines. It is opened with `fopen("log.txt", "w")` and closed again without writing anything. What does it hold now?',
      choices: ['Nothing: "w" empties the file when it opens it', 'The same 3 lines', 'The 3 lines plus an empty line', 'fopen fails because the file exists'],
      answer: 0,
      explain: '"w" creates the file, or empties it if it exists. Use "a" to add to the end, and "r" to read.' },

    { type: 'mcq', tag: 'concept',
      q: 'What does `fopen("missing.txt", "r")` return when the file does not exist?',
      choices: ['NULL', 'An empty file', 'EOF', '0 bytes, but a valid FILE *'],
      answer: 0,
      explain: 'Opening can fail: a wrong name, a missing file, no permission. Always check `if (f == NULL)` before using f.' },

    { type: 'output',
      q: 'scores.txt holds the numbers below. What does this print?',
      files: { 'scores.txt': '62\n91\n78\n85\n49\n' },
      code: C`int main(void)
{
    FILE *f = fopen("scores.txt", "r");
    int x, n = 0, s = 0;
    if (f == NULL) return 1;
    while (fscanf(f, "%d", &x) == 1)
    {
        s += x;
        n++;
    }
    fclose(f);
    printf("%d %d\n", n, s / n);
    return 0;
}`,
      answer: '5 73',
      explain: '`fscanf` returns how many values it read, and it stops returning 1 at the end of the file. 365 / 5 = 73.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int main(void)
{
    FILE *f = fopen("p.txt", "w");
    int x, n = 0;
    fprintf(f, "12 7 9\n4 z 5\n");
    fclose(f);
    f = fopen("p.txt", "r");
    while (fscanf(f, "%d", &x) == 1)
        n++;
    fclose(f);
    printf("%d\n", n);
    return 0;
}`,
      answer: '4',
      explain: 'It reads 12, 7, 9 and 4. Then it meets the z, which is not a number, so fscanf returns 0 and the loop stops before the 5.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int main(void)
{
    FILE *f = fopen("p.txt", "w");
    int c, n = 0;
    fprintf(f, "hey\nyo\n");
    fclose(f);
    f = fopen("p.txt", "r");
    while ((c = fgetc(f)) != EOF)
        if (c != '\n') n++;
    fclose(f);
    printf("%d\n", n);
    return 0;
}`,
      answer: '5',
      explain: 'fgetc reads h e y \\n y o \\n, one character at a time: 7 characters, and 5 of them are not line ends.' },

    { type: 'mcq', tag: 'concept',
      q: 'Why is `c` declared as `int` and not `char` in `while ((c = fgetc(f)) != EOF)`?',
      choices: ['EOF is a value (-1) that no real character has, and only an int can hold it as well as every char', 'fgetc returns a double', 'char cannot be compared with !=', 'It is only a style choice'],
      answer: 0,
      explain: 'fgetc returns either a character (0 to 255) or EOF. Stored in a char, EOF could look like a real character, or never be seen at all.' },

    { type: 'output',
      q: 'notes.txt holds the lines below. What does this print?',
      files: { 'notes.txt': 'Save early.\nSave often.\nBack up files.\n' },
      code: C`int main(void)
{
    char line[100];
    int n = 0, found = 0;
    FILE *f = fopen("notes.txt", "r");
    if (f == NULL) return 1;
    while (fgets(line, sizeof line, f) != NULL)
    {
        n++;
        if (strstr(line, "f") != NULL) found++;
    }
    fclose(f);
    printf("%d of %d\n", found, n);
    return 0;
}`,
      answer: '2 of 3',
      explain: '`fgets` reads one line per call and returns NULL at the end. "Save often." and "Back up files." contain an f, but "Save early." does not.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int main(void)
{
    char line[50];
    FILE *f = fopen("t.txt", "w");
    fprintf(f, "hi\nthere\n");
    fclose(f);
    f = fopen("t.txt", "r");
    fgets(line, sizeof line, f);
    printf("%zu\n", strlen(line));
    fclose(f);
    return 0;
}`,
      answer: '3',
      explain: '`fgets` keeps the newline: line holds "hi\\n", which is 3 characters. Remove it with `line[strcspn(line, "\\n")] = \'\\0\';`.' },

    { type: 'mcq', tag: 'bug', run: true,
      q: 'nums.txt holds `1 2 3` and a newline. This loop uses feof. What does it print?',
      files: { 'nums.txt': '1 2 3\n' },
      code: C`int main(void)
{
    int x = 0, s = 0;
    FILE *f = fopen("nums.txt", "r");
    while (!feof(f))
    {
        fscanf(f, "%d", &x);
        s += x;
    }
    fclose(f);
    printf("%d\n", s);
    return 0;
}`,
      choices: ['9', '6', '3', '0'],
      answer: 0,
      explain: 'feof only becomes true after a read has already failed. The last fscanf fails, x keeps 3, and 3 is added a second time: 1+2+3+3 = 9. Loop on the return value of fscanf instead.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char text[] = "Sevda 19 3.75";
char name[20];
int age;
double gpa;
int n = sscanf(text, "%s %d %lf", name, &age, &gpa);
printf("%d %s %d %.1f\n", n, name, age + 1, gpa);`,
      answer: '3 Sevda 20 3.8',
      explain: '`sscanf` is scanf reading from a string. It returns how many values it filled: 3. `%.1f` rounds 3.75 to 3.8.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char line[] = "10 abc";
int a = 0, b = 0;
int n = sscanf(line, "%d %d", &a, &b);
printf("%d %d %d\n", n, a, b);`,
      answer: '1 10 0',
      explain: 'The first %d reads 10. The second meets "abc" and fails, so only 1 value was filled and b keeps its 0. Checking the return value catches bad lines.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char name[30];
int i;
for (i = 1; i <= 3; i++)
{
    sprintf(name, "report_%02d.txt", i);
    printf("%s ", name);
}
printf("\n");`,
      answer: 'report_01.txt report_02.txt report_03.txt',
      explain: '`sprintf` builds a string the same way printf would print it. `%02d` pads the number with a 0 to make 2 digits. This is a common way to build file names.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int main(void)
{
    FILE *f;
    int x, n = 0;
    f = fopen("a.txt", "w"); fprintf(f, "1 2\n"); fclose(f);
    f = fopen("a.txt", "a"); fprintf(f, "3\n");   fclose(f);
    f = fopen("a.txt", "a"); fprintf(f, "4\n");   fclose(f);
    f = fopen("a.txt", "r");
    while (fscanf(f, "%d", &x) == 1) n += x;
    fclose(f);
    printf("%d\n", n);
    return 0;
}`,
      answer: '10',
      explain: '"a" adds to the end and keeps what is already there: 1 + 2 + 3 + 4 = 10.' },

    { type: 'output',
      q: 'What does this print? (Same as before, but the last open is "w".)',
      code: C`int main(void)
{
    FILE *f;
    int x, n = 0;
    f = fopen("a.txt", "w"); fprintf(f, "1 2\n"); fclose(f);
    f = fopen("a.txt", "a"); fprintf(f, "3\n");   fclose(f);
    f = fopen("a.txt", "w"); fprintf(f, "4\n");   fclose(f);
    f = fopen("a.txt", "r");
    while (fscanf(f, "%d", &x) == 1) n += x;
    fclose(f);
    printf("%d\n", n);
    return 0;
}`,
      answer: '4',
      explain: 'The last "w" empties the file before writing, so only the 4 is left.' },

    { type: 'output',
      q: 'students.txt holds a name and a gpa on each line. What does this print?',
      files: { 'students.txt': 'Orxan 3.6\nSevda 2.8\nFidan 3.2\nElvin 3.0\n' },
      code: C`int main(void)
{
    char name[20];
    double gpa;
    int c = 0;
    FILE *f = fopen("students.txt", "r");
    if (f == NULL) return 1;
    while (fscanf(f, "%19s %lf", name, &gpa) == 2)
        if (gpa >= 3.2)
        {
            printf("%s ", name);
            c++;
        }
    fclose(f);
    printf("(%d)\n", c);
    return 0;
}`,
      answer: 'Orxan Fidan (2)',
      explain: 'Each call reads one whole record: a name and a gpa. The loop keeps going while both are read, so the test is `== 2`.' },

    { type: 'output',
      q: 'notes.txt holds the lines below. What does this print?',
      files: { 'notes.txt': 'one two\n\nthree four five\n' },
      code: C`int main(void)
{
    int c, lines = 0, words = 0, chars = 0, in = 0;
    FILE *f = fopen("notes.txt", "r");
    if (f == NULL) return 1;
    while ((c = fgetc(f)) != EOF)
    {
        chars++;
        if (c == '\n') lines++;
        if (isspace(c)) in = 0;
        else if (!in) { in = 1; words++; }
    }
    fclose(f);
    printf("%d %d %d\n", lines, words, chars);
    return 0;
}`,
      answer: '3 5 25',
      explain: '3 newlines give 3 lines. A word starts at a non-space character that follows a space: that happens 5 times. Characters: 8 + 1 + 16 = 25, newlines included.' },

    { type: 'mcq', tag: 'bug',
      q: 'The program writes to a file with fprintf, but the file is empty afterwards. Which line is missing?',
      code: C`FILE *f = fopen("out.txt", "w");
fprintf(f, "result: %d\n", 42);
/* ... the program then crashes or exits suddenly ... */`,
      choices: ['fclose(f); right after the writing', 'fflush(stdin);', 'f = NULL;', 'fopen(f, "r");'],
      answer: 0,
      explain: 'fprintf writes into a buffer in memory first. fclose (or fflush) pushes it to the disk. If the program crashes before that, the text is lost.' },

    { type: 'mcq', tag: 'compile',
      q: 'Which call has the arguments in the right order?',
      choices: ['fprintf(f, "%d\\n", x);', 'fprintf("%d\\n", x, f);', 'fprintf("%d\\n", f, x);', 'fprintf(x, f, "%d\\n");'],
      answer: 0,
      explain: 'The file comes first, then the format, as in printf. The same goes for fscanf.' },

    { type: 'mcq', tag: 'bug',
      q: 'What is wrong with `fopen("data.txt", \'r\')`?',
      choices: ['The mode must be a string, "r", not the character \'r\'', 'The name must be a char', 'Nothing', 'r is not a valid mode'],
      answer: 0,
      explain: 'fopen takes two strings. A char in single quotes is a number, so gcc reports a type error (it is only a warning on older versions).' },

    { type: 'blank',
      q: 'Fill in the loop condition so it reads every line of the file.',
      files: { 'in.txt': 'alpha\nbeta\ngamma\n' },
      code: C`int main(void)
{
    char line[80];
    int n = 0;
    FILE *f = fopen("in.txt", "r");
    if (f == NULL) return 1;
    while (____)
        printf("%d: %s", ++n, line);
    fclose(f);
    return 0;
}`,
      answer: ['fgets(line, sizeof line, f) != NULL', 'fgets(line, sizeof(line), f) != NULL', 'fgets(line, 80, f) != NULL', 'fgets(line, sizeof line, f)', 'fgets(line, 80, f)', 'fgets(line, sizeof(line), f)'],
      expect: '1: alpha\n2: beta\n3: gamma',
      explain: 'fgets returns NULL when there are no more lines. The line keeps its \\n, so the printf needs none.' },

    { type: 'blank',
      q: 'Fill in the mode so the program adds a line at the end of the file instead of erasing it.',
      code: C`int main(void)
{
    FILE *f = fopen("log.txt", "w");
    char line[40];
    fprintf(f, "start\n");
    fclose(f);
    f = fopen("log.txt", ____);
    fprintf(f, "next\n");
    fclose(f);
    f = fopen("log.txt", "r");
    while (fgets(line, sizeof line, f)) printf("%s", line);
    fclose(f);
    return 0;
}`,
      answer: ['"a"'],
      expect: 'start\nnext',
      explain: '"a" is append: write at the end and keep what is there.' }
  ]
});
