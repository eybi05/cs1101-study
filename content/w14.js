COURSE.add({
  id: 14, slug: 'w14',
  title: 'Seeking and binary files',
  blurb: 'Searching a file, ftell and fseek, file sizes, and fwrite and fread for arrays and structs.',
  questions: [
    { type: 'output',
      q: 'scores.txt holds one number per line, as below. What does this print?',
      files: { 'scores.txt': '62\n91\n78\n85\n49\n' },
      code: C`int main(void)
{
    int x;
    FILE *f = fopen("scores.txt", "r");
    if (f == NULL) return 1;
    printf("%ld ", ftell(f));
    fscanf(f, "%d", &x);
    printf("%ld ", ftell(f));
    fscanf(f, "%d", &x);
    printf("%ld\n", ftell(f));
    fclose(f);
    return 0;
}`,
      answer: '0 2 5',
      explain: 'The position is the number of the next byte. Each line is 3 bytes: two digits and a \\n. After reading 62 the next byte is the \\n at 2. After 91 it is 5. Print a long with `%ld`.' },

    { type: 'output',
      q: 'notes.txt holds exactly the text below. What does this print?',
      files: { 'notes.txt': 'Read the file.\nSeek a byte.\nClose it.\n' },
      code: C`int main(void)
{
    FILE *f = fopen("notes.txt", "r");
    if (f == NULL) return 1;
    fseek(f, 0, SEEK_END);
    printf("%ld\n", ftell(f));
    fclose(f);
    return 0;
}`,
      answer: '38',
      explain: 'Jumping to the end and asking for the position gives the size of the file in bytes: 15 + 13 + 10 = 38, newlines included.' },

    { type: 'output', tag: 'trace',
      q: 'notes.txt holds the same 38 bytes ("Read the file.\\nSeek a byte.\\nClose it.\\n"). What does this print?',
      files: { 'notes.txt': 'Read the file.\nSeek a byte.\nClose it.\n' },
      code: C`int main(void)
{
    FILE *f = fopen("notes.txt", "r");
    int c;
    if (f == NULL) return 1;
    fseek(f, 5, SEEK_SET);
    c = fgetc(f);
    printf("%c %ld\n", c, ftell(f));
    fseek(f, 3, SEEK_CUR);
    c = fgetc(f);
    printf("%c %ld\n", c, ftell(f));
    fseek(f, -3, SEEK_END);
    c = fgetc(f);
    printf("%c %ld\n", c, ftell(f));
    fclose(f);
    return 0;
}`,
      answer: 't 6\nf 10\nt 36',
      explain: 'SEEK_SET counts from the start, SEEK_CUR from where you are now, and SEEK_END from the end. Each fgetc then moves one byte further.',
      trace: { cols: ['call', 'position', 'fgetc reads', 'now at'],
        rows: [['fseek(f, 5, SEEK_SET)', '5', "'t'", '6'], ['fseek(f, 3, SEEK_CUR)', '9', "'f'", '10'], ['fseek(f, -3, SEEK_END)', '35', "'t'", '36']] } },

    { type: 'mcq', tag: 'concept',
      q: 'Which call goes back to the very start of the file?',
      choices: ['rewind(f);  (the same as fseek(f, 0, SEEK_SET))', 'fseek(f, 0, SEEK_END);', 'fseek(f, -1, SEEK_CUR);', 'ftell(f) = 0;'],
      answer: 0,
      explain: '`rewind(f)` moves the position back to byte 0. This is handy for reading a file twice, for example to count first and then to read.' },

    { type: 'output',
      q: 'scores.txt holds the numbers below. The program searches for 85. What does it print?',
      files: { 'scores.txt': '62 91 78 85 49\n' },
      code: C`int main(void)
{
    int x, i = 0, target = 85;
    FILE *f = fopen("scores.txt", "r");
    if (f == NULL) return 1;
    while (fscanf(f, "%d", &x) == 1)
    {
        if (x == target)
        {
            printf("found at %d\n", i + 1);
            fclose(f);
            return 0;
        }
        i++;
    }
    printf("not found in %d\n", i);
    fclose(f);
    return 0;
}`,
      answer: 'found at 4',
      explain: 'This is the same linear search as on an array, but each number comes from fscanf. 85 is the 4th number.' },

    { type: 'mcq', tag: 'concept',
      q: 'How many bytes does the number 123456 take in a text file, compared to a binary file written with fwrite (int)?',
      choices: ['6 bytes in text, 4 bytes in binary', '4 bytes in both', '6 bytes in both', '4 bytes in text, 6 in binary'],
      answer: 0,
      explain: 'Text stores one byte per digit character. Binary stores the int\'s bytes straight from memory: always sizeof(int), which is 4, whatever the value.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int main(void)
{
    int a[5] = {10, 20, 30, 40, 50}, b[5] = {0};
    size_t w, r;
    FILE *f = fopen("data.bin", "wb");
    w = fwrite(a, sizeof(int), 5, f);
    fclose(f);
    f = fopen("data.bin", "rb");
    r = fread(b, sizeof(int), 5, f);
    fclose(f);
    printf("%zu %zu %d\n", w, r, b[4]);
    return 0;
}`,
      answer: '5 5 50',
      explain: 'fwrite and fread return how many **items** they handled, not bytes. The whole array goes out and comes back in one call each.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int main(void)
{
    int a[8] = {3, 1, 4, 1, 5, 9, 2, 6}, x;
    FILE *f = fopen("p.bin", "wb");
    fwrite(a, sizeof(int), 8, f);
    fclose(f);
    f = fopen("p.bin", "rb");
    fseek(f, -3 * (long) sizeof(int), SEEK_END);
    fread(&x, sizeof(int), 1, f);
    printf("%d %ld\n", x, ftell(f));
    fclose(f);
    return 0;
}`,
      answer: '9 24',
      explain: 'The file is 8 × 4 = 32 bytes. Three ints before the end is byte 20, which holds a[5] = 9. Reading it moves the position to byte 24.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int main(void)
{
    int a[4] = {7, 8, 9, 10};
    long size;
    FILE *f = fopen("a.bin", "wb");
    fwrite(a, sizeof(int), 4, f);
    fclose(f);
    f = fopen("a.bin", "rb");
    fseek(f, 0, SEEK_END);
    size = ftell(f);
    printf("%ld %ld\n", size, size / (long) sizeof(int));
    fclose(f);
    return 0;
}`,
      answer: '16 4',
      explain: 'The size in bytes divided by the size of one item gives the number of records in the file.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`typedef struct { char name[12]; int id; double gpa; } Student;

int main(void)
{
    Student g[3] = {{"Orxan", 1, 3.6}, {"Sevda", 2, 2.8}, {"Fidan", 3, 3.2}};
    Student s;
    int k = 2;
    FILE *f = fopen("st.bin", "wb");
    fwrite(g, sizeof(Student), 3, f);
    fclose(f);
    f = fopen("st.bin", "rb");
    fseek(f, k * (long) sizeof(Student), SEEK_SET);
    fread(&s, sizeof(Student), 1, f);
    printf("%s %.1f\n", s.name, s.gpa);
    fclose(f);
    return 0;
}`,
      answer: 'Fidan 3.2',
      explain: 'Every record has the same size, so record k starts at byte k × sizeof(Student). You can jump straight to it without reading the ones before.',
      trace: { cols: ['record', 'starts at byte'],
        rows: [['0 (Orxan)', '0'], ['1 (Sevda)', '1 × 24 = 24'], ['2 (Fidan)', '2 × 24 = 48  ← fseek here']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { int id; double gpa; } Rec;

int main(void)
{
    Rec r[3] = {{1, 2.0}, {2, 3.0}, {3, 3.5}}, t;
    int i;
    FILE *f = fopen("r.bin", "wb");
    fwrite(r, sizeof(Rec), 3, f);
    fclose(f);

    f = fopen("r.bin", "r+b");
    fseek(f, 1 * (long) sizeof(Rec), SEEK_SET);
    fread(&t, sizeof(Rec), 1, f);
    t.gpa = 4.0;
    fseek(f, 1 * (long) sizeof(Rec), SEEK_SET);
    fwrite(&t, sizeof(Rec), 1, f);
    fclose(f);

    f = fopen("r.bin", "rb");
    for (i = 0; i < 3; i++)
    {
        fread(&t, sizeof(Rec), 1, f);
        printf("%.1f ", t.gpa);
    }
    printf("\n");
    fclose(f);
    return 0;
}`,
      answer: '2.0 4.0 3.5',
      explain: '"r+b" opens for reading and writing without erasing. Read record 1, change it, seek back to the same place (reading moved the position) and write it over the old one.' },

    { type: 'mcq', tag: 'bug',
      q: 'The record was changed and written back, but the wrong record got overwritten. What is missing?',
      code: C`fseek(f, k * (long) sizeof(Rec), SEEK_SET);
fread(&t, sizeof(Rec), 1, f);
t.gpa = 4.0;
fwrite(&t, sizeof(Rec), 1, f);`,
      choices: ['A second fseek back to record k before fwrite: fread moved the position to record k + 1', 'fflush(stdin)', 'The file must be closed between fread and fwrite', 'Nothing: fwrite always writes where fread started'],
      answer: 0,
      explain: 'Every read or write moves the position forward. After reading record k you are at the start of record k + 1.' },

    { type: 'mcq', tag: 'concept',
      q: 'Which mode opens an existing binary file for reading AND writing, without erasing it?',
      choices: ['"r+b"', '"wb"', '"ab"', '"rb"'],
      answer: 0,
      explain: '"wb" would empty it. "ab" only writes at the end. "rb" only reads. "r+b" lets you read and write anywhere.' },

    { type: 'mcq', tag: 'concept',
      q: 'What does `fread(b, sizeof(int), 10, f)` return if the file holds only 6 ints?',
      choices: ['6', '10', '24', 'EOF'],
      answer: 0,
      explain: 'It returns the number of complete items it actually read. Compare it with the number you asked for to spot the end of the file.' },

    { type: 'blank',
      q: 'Fill in the fseek offset so the program reads record k (0-based) from a file of ints.',
      code: C`int main(void)
{
    int a[5] = {11, 22, 33, 44, 55}, x, k = 3;
    FILE *f = fopen("n.bin", "wb");
    fwrite(a, sizeof(int), 5, f);
    fclose(f);
    f = fopen("n.bin", "rb");
    fseek(f, ____, SEEK_SET);
    fread(&x, sizeof(int), 1, f);
    printf("%d\n", x);
    fclose(f);
    return 0;
}`,
      answer: ['k * sizeof(int)', 'k * (long) sizeof(int)', 'k * sizeof x', 'k * sizeof(x)', 'k * 4', 'sizeof(int) * k'],
      expect: '44',
      explain: 'Record k starts at byte k × sizeof(record): 3 × 4 = 12, which holds 44.' },

    { type: 'blank',
      q: 'Fill in the fwrite call so the whole array g of n Students is saved.',
      code: C`typedef struct { char name[10]; int age; } S;

int main(void)
{
    S g[2] = {{"Ali", 19}, {"Nur", 21}}, h[2];
    int n = 2;
    FILE *f = fopen("s.bin", "wb");
    ____;
    fclose(f);
    f = fopen("s.bin", "rb");
    fread(h, sizeof(S), n, f);
    fclose(f);
    printf("%s %d\n", h[1].name, h[1].age);
    return 0;
}`,
      answer: ['fwrite(g, sizeof(S), n, f)', 'fwrite(g, sizeof(S), 2, f)', 'fwrite(g, sizeof g[0], n, f)', 'fwrite(g, sizeof(g[0]), n, f)'],
      expect: 'Nur 21',
      explain: 'fwrite(where, size of one item, how many, file). This is the same order as fread.' },

    { type: 'mcq', tag: 'concept',
      q: 'You open a binary file of ints in a text editor. What do you see?',
      choices: ['Mostly unreadable symbols: the bytes are not character codes', 'The numbers, one per line', 'The numbers separated by commas', 'An empty file'],
      answer: 0,
      explain: 'Binary files hold the raw bytes from memory. They are compact and fast to jump around in, but only a program, or a hex viewer, can read them.' }
  ]
});
