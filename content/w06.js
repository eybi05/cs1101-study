COURSE.add({
  id: 6, slug: 'w06',
  title: 'Characters and strings',
  blurb: 'Character codes, ctype.h, the \\0 at the end, and the string.h library.',
  questions: [
    { type: 'output',
      q: 'What does this print?',
      code: C`char ch = 'G';
printf("%d\n", ch - 'A');`,
      answer: '6',
      explain: 'Letter codes are consecutive, and G is six letters after A.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char d = '7';
printf("%d %d\n", d, d - '0');`,
      answer: '55 7',
      explain: 'The character \'7\' has code 55, not 7. Subtracting \'0\' (48) turns a digit character into its value.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char c = 'a';
printf("%c%c\n", c - 32, toupper('q'));`,
      answer: 'AQ',
      explain: 'Lower-case letters are 32 above their capitals: \'a\' is 97 and \'A\' is 65. `toupper` does the same safely.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char s[16] = "Baku";
printf("%zu %zu\n", strlen(s), sizeof s);`,
      answer: '4 16',
      explain: '`strlen` counts the characters before the `\\0`: 4. `sizeof` gives the size of the whole array: 16 bytes.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char s[] = "cat";
printf("%zu %zu\n", strlen(s), sizeof s);`,
      answer: '3 4',
      explain: 'With empty brackets, the array is made just big enough for the text plus the `\\0`: 4 bytes.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char s[20] = "Sunday";
s[3] = '\0';
printf("%s %zu\n", s, strlen(s));`,
      answer: 'Sun 3',
      explain: 'A string ends at the first `\\0`. Putting one at index 3 cuts the text to "Sun". The rest stays in memory but is not part of the string.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char s[20] = "c-lang";
int i;
for (i = 0; s[i]; i++)
    s[i] = toupper(s[i]);
puts(s);`,
      answer: 'C-LANG',
      explain: '`s[i]` as a condition stays true until the `\\0`, whose value is 0. `toupper` leaves the \'-\' alone. `puts` prints the string and a newline.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char s[] = "Programming 101!";
int i, L = 0, D = 0, O = 0;
for (i = 0; s[i] != '\0'; i++)
{
    if (isalpha(s[i])) L++;
    else if (isdigit(s[i])) D++;
    else O++;
}
printf("%d %d %d\n", L, D, O);`,
      answer: '11 3 2',
      explain: '"Programming" has 11 letters, "101" has 3 digits, and the other two are the space and the "!".' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char a[20] = "Lemon";
char b[20] = "Lemon";
printf("%d\n", strcmp(a, b));`,
      answer: '0',
      explain: '`strcmp` returns 0 when the two strings hold the same text.' },

    { type: 'mcq', tag: 'bug', run: true,
      q: 'What does this print?',
      code: C`char a[20] = "Kiwi";
char b[20] = "Kiwi";
if (a == b)
    printf("same\n");
else
    printf("different\n");`,
      choices: ['different', 'same', 'A compile error', 'Kiwi'],
      answer: 0,
      explain: '`==` compares where the two arrays start in memory, not their text. They are two separate arrays, so it says different. Use `strcmp(a, b) == 0`.' },

    { type: 'mcq', tag: 'concept',
      q: 'What sign does `strcmp("apple", "banana")` return?',
      choices: ['Negative: "apple" comes first', 'Positive', 'Zero', 'The difference in length'],
      answer: 0,
      explain: 'It compares character by character. \'a\' < \'b\', so the result is negative. Only the sign is guaranteed, not the exact number.' },

    { type: 'mcq', tag: 'concept', run: true,
      q: 'What does this print?',
      code: C`printf("%d\n", strcmp("Zebra", "apple") < 0);`,
      choices: ['1', '0', '-1', 'Zebra'],
      answer: 0,
      explain: 'Capitals have lower codes than small letters: \'Z\' is 90 and \'a\' is 97. So "Zebra" comes first and the result is negative, which makes the comparison 1.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char s[50] = "Sun";
strcat(s, "flower");
printf("%s %zu\n", s, strlen(s));`,
      answer: 'Sunflower 9',
      explain: '`strcat` adds the second string to the end of the first: 3 + 6 = 9 characters. The `\\0` is not counted.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char res[20];
strncpy(res, "Programming" + 3, 4);
res[4] = '\0';
puts(res);`,
      answer: 'gram',
      explain: 'Starting 3 characters in ("gramming"), it copies 4 characters. `strncpy` does not always add a `\\0`, so the code adds it.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char s[100];
int n = 2048;
sprintf(s, "%d", n);
printf("%zu %c\n", strlen(s), s[2]);`,
      answer: '4 4',
      explain: '`sprintf` writes "2048" into s: four characters. s[2] is the character \'4\'.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int a = atoi("42abc");
int b = atoi("x42");
printf("%d %d\n", a + 1, b);`,
      answer: '43 0',
      explain: '`atoi` reads digits from the start and stops at the first non-digit. "x42" starts with a letter, so it gives 0.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char *p = strstr("banana split", "na");
printf("%s\n", p);`,
      answer: 'nana split',
      explain: '`strstr` returns a pointer to the first place where "na" appears. Printing from there gives the rest of the text.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char t[] = "abcabc";
if (strstr(t, "cb") == NULL)
    printf("no\n");
else
    printf("yes\n");`,
      answer: 'no',
      explain: '"cb" never appears, so `strstr` returns NULL.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`char s[] = "hello";
int i = 0, j = strlen(s) - 1;
char t;
while (i < j)
{
    t = s[i]; s[i] = s[j]; s[j] = t;
    i++; j--;
}
printf("%s\n", s);`,
      answer: 'olleh',
      explain: 'Two indexes move in from both ends and swap until they meet: an in-place reverse.',
      trace: { cols: ['i', 'j', 's'],
        rows: [['0', '4', 'oellh'], ['1', '3', 'olleh'], ['2', '2', 'stop: i < j is false']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`char s[] = "banana";
int i, k = 0;
for (i = 0; s[i]; i++)
    if (s[i] != 'a')
        s[k++] = s[i];
s[k] = '\0';
printf("%s\n", s);`,
      answer: 'bnn',
      explain: 'k is where the next kept character goes. Every \'a\' is skipped. The final `\\0` cuts off what is left over.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`char s[] = "HAL";
int i;
for (i = 0; s[i]; i++)
    s[i] = (s[i] - 'A' + 1) % 26 + 'A';
printf("%s\n", s);`,
      answer: 'IBM',
      explain: 'This is a Caesar shift by 1: each letter moves one place forward in the alphabet, and % 26 wraps Z back to A. H→I, A→B, L→M.' },

    { type: 'mcq', tag: 'concept',
      q: 'The input line is `Leyla Mammadova`. What does `scanf("%s", name)` store in name?',
      choices: ['Leyla', 'Leyla Mammadova', 'Mammadova', 'Nothing'],
      answer: 0,
      explain: '`%s` stops at the first space. To read the whole line, use `fgets(name, sizeof name, stdin)`. Also note that a string needs no `&` in scanf.' },

    { type: 'mcq', tag: 'concept',
      q: 'After `fgets(s, sizeof s, stdin)` reads the line "hi", what is in s?',
      choices: ['"hi\\n": the newline is kept', '"hi"', '"hi\\0\\n"', '"\\nhi"'],
      answer: 0,
      explain: '`fgets` keeps the newline when it fits. Remove it with `s[strcspn(s, "\\n")] = \'\\0\';`.' },

    { type: 'blank',
      q: 'Fill in the blank so the loop counts the vowels a, e, i, o, u (case ignored).',
      code: C`char s[] = "Education";
int i, c = 0;
for (i = 0; s[i]; i++)
    if (strchr("aeiou", ____) != NULL)
        c++;
printf("%d\n", c);`,
      answer: ['tolower(s[i])'],
      expect: '5',
      explain: '`strchr(set, ch)` finds a character in a string. Lowering s[i] first makes \'E\' count too: E, u, a, i, o.' },

    { type: 'blank',
      q: 'Fill in the copy so `b` gets the text of `a`.',
      code: C`char a[20] = "copy me";
char b[20];
____;
printf("%s\n", b);`,
      answer: ['strcpy(b, a)', 'strcpy(b,a)'],
      expect: 'copy me',
      explain: '`strcpy(destination, source)`: the one being changed comes first, as in an assignment. `b = a` would not compile.' },

    { type: 'mcq', tag: 'bug',
      q: 'What is wrong here?',
      code: C`char s[5];
strcpy(s, "Hello");`,
      choices: ['"Hello" needs 6 bytes with its \\0, but s has only 5', 'strcpy needs & before s', 'Nothing: it fits exactly', 'strcpy only copies numbers'],
      answer: 0,
      explain: 'The `\\0` needs a place too. strcpy writes past the end of s, and nothing checks it. Make the array at least `strlen + 1` long.' }
  ]
});
