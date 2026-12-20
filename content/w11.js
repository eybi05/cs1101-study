COURSE.add({
  id: 11, slug: 'w11',
  title: 'Enums, unions and bit fields',
  blurb: 'Padding and sizeof, names for numbers, one box with several names, and fields smaller than a byte.',
  questions: [
    { type: 'output',
      q: 'What does this print?',
      code: C`struct M { char tag; int count; char flag; char mark; };
struct N { int count; char tag; char flag; char mark; };

int main(void)
{
    printf("%zu %zu\n", sizeof(struct M), sizeof(struct N));
    return 0;
}`,
      answer: '12 8',
      explain: 'M: tag, 3 bytes of padding, count (4), flag, mark, 2 bytes of padding = 12. N: count (4), then the three chars and 1 byte of padding = 8. Same fields, different order, different size.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`struct P { char a; double d; char b; };
struct Q { double d; char a; char b; };

int main(void)
{
    printf("%zu %zu\n", sizeof(struct P), sizeof(struct Q));
    return 0;
}`,
      answer: '24 16',
      explain: 'The double must start at a multiple of 8, so P needs 7 bytes of padding after a. The total is then rounded up to a multiple of 8. Q, with the largest field first, wastes less.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`struct S { int a; char b; };

int main(void)
{
    printf("%zu\n", sizeof(struct S));
    return 0;
}`,
      answer: '8',
      explain: '4 + 1 = 5 bytes of data, rounded up to a multiple of the largest field (4): 8. This keeps every element of an array of S aligned.' },

    { type: 'mcq', tag: 'concept',
      q: 'Which field order usually gives the smallest struct?',
      choices: ['Largest fields first, smallest last', 'Smallest fields first', 'Alphabetical order', 'The order makes no difference'],
      answer: 0,
      explain: 'Big fields first leaves the fewest gaps. Still, always ask with sizeof: the exact padding depends on the machine.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`enum color { RED, GREEN, BLUE };

int main(void)
{
    enum color c = BLUE;
    printf("%d %d %d\n", RED, GREEN, c);
    return 0;
}`,
      answer: '0 1 2',
      explain: 'The first name is 0, and each one after it is one more. `%d` prints the number, never the name.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`enum Color { RED, GREEN = 5, BLUE, PINK = 2, GRAY };

int main(void)
{
    printf("%d %d %d %d %d\n", RED, GREEN, BLUE, PINK, GRAY);
    return 0;
}`,
      answer: '0 5 6 2 3',
      explain: 'Each name without a value is one more than the name before it: BLUE follows GREEN (6), and GRAY follows PINK (3).' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef enum { MON = 1, TUE, WED, THU, FRI, SAT, SUN } Day;

int main(void)
{
    Day d;
    int weekend = 0;
    for (d = MON; d <= SUN; d++)
        switch (d)
        {
            case SAT:
            case SUN: weekend++; break;
            default: break;
        }
    printf("%d %d\n", SUN, weekend);
    return 0;
}`,
      answer: '7 2',
      explain: 'MON = 1 makes SUN 7. An enum works well in a switch, and the two empty cases share one action.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`enum fruit { APPLE, PEAR, PLUM, FIG };
const char *name[] = {"apple", "pear", "plum", "fig"};

int main(void)
{
    enum fruit f = PLUM;
    printf("%s %d\n", name[f], f + 1);
    return 0;
}`,
      answer: 'plum 3',
      explain: 'An array of strings indexed by the enum is the usual way to print a name. It only works because the values start at 0 with no gaps.' },

    { type: 'mcq', tag: 'concept',
      q: '`enum color { RED, GREEN, BLUE }; enum color c = 7;` What does gcc do?',
      choices: ['Accepts it: an enum is just an int, and C does not check the value', 'Compile error: 7 is not a colour', 'It stores BLUE', 'It stores 7 % 3 = 1'],
      answer: 0,
      explain: 'The names help the reader, but they don\'t guard anything. Checking the value is still your job.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`union cell { int n; double x; char label[20]; };

int main(void)
{
    printf("%zu\n", sizeof(union cell));
    return 0;
}`,
      answer: '24',
      explain: 'A union is as big as its largest field (label, 20 bytes), rounded up to a multiple of its widest type (double, 8): 24.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`union U { short s; double d; char c; };
struct S { short s; double d; char c; };

int main(void)
{
    printf("%zu %zu\n", sizeof(union U), sizeof(struct S));
    return 0;
}`,
      answer: '8 24',
      explain: 'In the union all three fields share the same 8 bytes. The struct gives each field its own place: 2 + 6 padding + 8 + 1 + 7 padding = 24.' },

    { type: 'mcq', tag: 'concept',
      q: 'In a union, what is true about the fields?',
      choices: ['They all start at the same address, so only the last one written holds a real value', 'Each has its own memory, as in a struct', 'Only the first field can be used', 'They are stored in reverse order'],
      answer: 0,
      explain: 'A union gives several names to one block of memory. Writing one field overwrites the others.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`union U { int i; char c; };

int main(void)
{
    union U u;
    u.i = 0;
    u.c = 'A';
    u.i = 66;
    printf("%d %c\n", u.i, u.c);
    return 0;
}`,
      answer: '66 B',
      explain: 'The last write was `u.i = 66`. On our machines the low byte of an int comes first in memory, so c shares that byte and reads as 66, which is \'B\'.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef enum { CIRCLE, RECT } Kind;
typedef struct
{
    Kind kind;
    union
    {
        double radius;
        struct { double w, h; } rect;
    } dim;
} Shape;

double area(Shape s)
{
    if (s.kind == CIRCLE)
        return 3.0 * s.dim.radius * s.dim.radius;
    return s.dim.rect.w * s.dim.rect.h;
}

int main(void)
{
    Shape a = {CIRCLE, {.radius = 2}};
    Shape b;
    b.kind = RECT;
    b.dim.rect.w = 3;
    b.dim.rect.h = 4;
    printf("%.1f\n", area(a) + area(b));
    return 0;
}`,
      answer: '24.0',
      explain: 'This is a tagged union: the enum records which field of the union is in use. Using π ≈ 3, 3 × 2 × 2 = 12, and the rectangle is 3 × 4 = 12.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`struct Status
{
    unsigned int ready : 1;
    unsigned int mode  : 2;
};

int main(void)
{
    struct Status s;
    int v = 6;
    s.ready = 1;
    s.mode = v;
    printf("%u %u\n", s.ready, s.mode);
    return 0;
}`,
      answer: '1 2',
      explain: 'mode has 2 bits, so it holds 0 to 3. 6 is 110 in binary, and only the last 2 bits (10) are kept: 2.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`struct T { unsigned int x : 4; };

int main(void)
{
    struct T t;
    t.x = 15;
    t.x++;
    printf("%u\n", t.x);
    return 0;
}`,
      answer: '0',
      explain: '4 bits hold 0 to 15. 15 + 1 = 16 is 10000 in binary, and the last 4 bits are 0000. It wraps around.' },

    { type: 'mcq', tag: 'concept',
      q: 'How many different values can an `unsigned int f : 5;` bit field hold?',
      choices: ['32 (0 to 31)', '5', '16 (0 to 15)', '64'],
      answer: 0,
      explain: 'n bits give 2ⁿ values: 2⁵ = 32, which is 0 to 31.' },

    { type: 'mcq', tag: 'compile',
      q: 'Which line does gcc reject? (`f` is a struct with a bit field `level`.)',
      choices: ['unsigned int *p = &f.level;', 'f.level = 3;', 'printf("%u", f.level);', 'unsigned int x = f.level;'],
      answer: 0,
      explain: 'A bit field may start in the middle of a byte, so it has no address of its own. `&` on it is an error, and for the same reason it cannot be read with scanf directly.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`struct Date
{
    unsigned int day   : 5;
    unsigned int month : 4;
    unsigned int year  : 12;
};

int main(void)
{
    struct Date d = {31, 12, 2026};
    printf("%u.%u.%u %zu\n", d.day, d.month, d.year, sizeof d);
    return 0;
}`,
      answer: '31.12.2026 4',
      explain: '5 + 4 + 12 = 21 bits fit in one 4-byte unsigned int. 5 bits are enough for 31, 4 for 12, and 12 for 2026 (they hold up to 4095).' },

    { type: 'blank',
      q: 'Fill in the bit-field width: the smallest number of bits that holds a value from 0 to 100.',
      code: C`struct Score { unsigned int pct : ____; };

int main(void)
{
    struct Score s;
    s.pct = 100;
    printf("%u\n", s.pct);
    return 0;
}`,
      answer: ['7'],
      expect: '100',
      explain: '6 bits hold up to 63, which is too small. 7 bits hold up to 127.' },

    { type: 'blank',
      q: 'Fill in the enum so that LOW = 10, MID = 20 and HIGH = 30.',
      code: C`enum level { LOW = 10, MID = ____, HIGH = MID + 10 };

int main(void)
{
    printf("%d %d %d\n", LOW, MID, HIGH);
    return 0;
}`,
      answer: ['20', 'LOW + 10', 'LOW * 2', '2 * LOW'],
      expect: '10 20 30',
      explain: 'Any constant expression works, including the names defined before it.' }
  ]
});
