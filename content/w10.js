COURSE.add({
  id: 10, slug: 'w10',
  title: 'Structs',
  blurb: 'Grouping fields, typedef, arrays of structs, the dot and the arrow, and structs in functions.',
  questions: [
    { type: 'output',
      q: 'What does this print?',
      code: C`struct point { int x; int y; };

int main(void)
{
    struct point p = {3, 4};
    p.x += 10;
    printf("%d %d\n", p.x, p.y);
    return 0;
}`,
      answer: '13 4',
      explain: 'The values fill the fields in order: x = 3 and y = 4. A field such as `p.x` is used like any int variable.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct
{
    char name[10];
    int  age;
} Person;

int main(void)
{
    Person a = {"Nigar", 21};
    Person b = a;
    b.age += 2;
    strcpy(b.name, "Rauf");
    printf("%s %d %s %d\n", a.name, a.age, b.name, b.age);
    return 0;
}`,
      answer: 'Nigar 21 Rauf 23',
      explain: '`b = a` copies every field, including the array inside. After that a and b are separate, and changing b does not touch a.' },

    { type: 'mcq', tag: 'compile',
      q: 'Which line does gcc reject? (`s` is a Student with a field `char name[20]`.)',
      choices: ['s.name = "Leyla";', 'strcpy(s.name, "Leyla");', 's.name[0] = \'L\';', 'printf("%s", s.name);'],
      answer: 0,
      explain: 'A name field is an array, and arrays cannot be assigned with `=`. gcc says "assignment to expression with array type". Use strcpy.' },

    { type: 'mcq', tag: 'compile',
      q: 'The struct is declared as `struct student { ... };` with no typedef. Which declaration works?',
      choices: ['struct student s;', 'student s;', 'Student s;', 'typedef s;'],
      answer: 0,
      explain: 'Without a typedef, the type is named with two words: `struct student`. `student s;` gives "unknown type name".' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { char name[20]; double gpa; } Student;

int main(void)
{
    Student g[3] = {{"Aysel", 3.4}, {"Murad", 2.9}, {"Leyla", 3.7}};
    int i, best = 0;
    for (i = 1; i < 3; i++)
        if (g[i].gpa > g[best].gpa) best = i;
    printf("%s %.1f\n", g[best].name, g[best].gpa);
    return 0;
}`,
      answer: 'Leyla 3.7',
      explain: 'This is the "best so far" loop again, comparing one field. `g[i].gpa` means: first pick the student, then the field.' },

    { type: 'mcq', tag: 'compile',
      q: '`Student group[30];` Which expression is the gpa of the student at index 2?',
      choices: ['group[2].gpa', 'group.gpa[2]', 'group->gpa[2]', 'gpa.group[2]'],
      answer: 0,
      explain: 'The brackets go on the array: first the student, then the field. `group.gpa[2]` would mean group is one struct with a gpa array inside.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { int day, month, year; } Date;
typedef struct { char name[20]; Date born; } Person;

int main(void)
{
    Person p = {"Kamran", {14, 3, 2006}};
    p.born.year++;
    printf("%d/%d/%d\n", p.born.day, p.born.month, p.born.year);
    return 0;
}`,
      answer: '14/3/2007',
      explain: 'For a struct inside a struct, use one dot per level: `p.born.year`.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`typedef struct { char name[20]; double gpa; } Student;

void raise(Student s)
{
    s.gpa = 4.0;
}

int main(void)
{
    Student s = {"Aysel", 3.4};
    raise(s);
    printf("%.1f\n", s.gpa);
    return 0;
}`,
      answer: '3.4',
      explain: 'A struct is passed by value: the function gets a full copy and changes only the copy.',
      trace: { cols: ['step', "main's s.gpa", "raise's s.gpa"],
        rows: [['Student s = ...', '3.4', '—'], ['raise(s): copy made', '3.4', '3.4'], ['s.gpa = 4.0 (the copy)', '3.4', '4.0'], ['back in main', '3.4', '—']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { char name[20]; double gpa; } Student;

void raise(Student *s)
{
    s->gpa = 4.0;
}

int main(void)
{
    Student s = {"Aysel", 3.4};
    raise(&s);
    printf("%.1f\n", s.gpa);
    return 0;
}`,
      answer: '4.0',
      explain: 'Now the function gets the address. `s->gpa` reaches main\'s student, so the change stays.' },

    { type: 'mcq', tag: 'concept',
      q: '`Student *p = &s;` Which expression is the same as `p->gpa`?',
      choices: ['(*p).gpa', '*p.gpa', '*(p.gpa)', '&p.gpa'],
      answer: 0,
      explain: 'The arrow is a short way to write "follow the pointer, then take the field". The brackets in `(*p).gpa` are needed, because `.` binds tighter than `*`.' },

    { type: 'mcq', tag: 'compile',
      q: '`Student s;` (a struct, not a pointer). Which line is wrong?',
      choices: ['s->gpa = 3.5;', 's.gpa = 3.5;', '(&s)->gpa = 3.5;', 'Student *p = &s; p->gpa = 3.5;'],
      answer: 0,
      explain: 'Use the dot on a struct and the arrow on an address. gcc says "invalid type argument of ->". Check what you are holding before you follow gcc\'s "did you mean" hint.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { int x, y; } Point;

Point add(Point a, Point b)
{
    Point r = {a.x + b.x, a.y + b.y};
    return r;
}

int main(void)
{
    Point p = add((Point){1, 2}, (Point){10, 20});
    printf("%d %d\n", p.x, p.y);
    return 0;
}`,
      answer: '11 22',
      explain: 'A function can return a whole struct, and it is copied back to the caller. `(Point){1, 2}` creates a Point value on the spot.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { char name[20]; double gpa; } Student;

int count_above(const Student s[], int n, double limit)
{
    int i, c = 0;
    for (i = 0; i < n; i++)
        if (s[i].gpa > limit) c++;
    return c;
}

int main(void)
{
    Student g[5] = {{"A", 2.5}, {"B", 3.5}, {"C", 3.0}, {"D", 3.9}, {"E", 3.2}};
    printf("%d\n", count_above(g, 5, 3.0));
    return 0;
}`,
      answer: '3',
      explain: '`> 3.0` is strict, so the 3.0 itself does not count. 3.5, 3.9 and 3.2 do.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { int id; double gpa; } Student;

Student *find_by_id(Student s[], int n, int id)
{
    int i;
    for (i = 0; i < n; i++)
        if (s[i].id == id) return &s[i];
    return NULL;
}

int main(void)
{
    Student g[3] = {{101, 3.1}, {102, 2.5}, {103, 3.6}};
    Student *p = find_by_id(g, 3, 102);
    if (p != NULL) p->gpa = 3.0;
    printf("%.1f %s\n", g[1].gpa, find_by_id(g, 3, 999) ? "found" : "none");
    return 0;
}`,
      answer: '3.0 none',
      explain: 'The function returns the address of the matching element, so changing it through p changes g[1]. An unknown id gives NULL, which counts as false.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { char name[10]; int score; } Player;

void bonus(Player t[], int n)
{
    int i;
    for (i = 0; i < n; i++) t[i].score += 5;
}

int main(void)
{
    Player t[2] = {{"Ali", 10}, {"Nur", 20}};
    bonus(t, 2);
    printf("%d %d\n", t[0].score, t[1].score);
    return 0;
}`,
      answer: '15 25',
      explain: 'An array of structs is passed by address, like any array, so the changes reach main. A single struct would be copied.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { char name[10]; double gpa; } Student;

int main(void)
{
    Student g[3] = {{"A", 2.5}, {"B", 3.9}, {"C", 3.1}};
    Student t;
    int i, j;
    for (i = 0; i < 2; i++)
        for (j = 0; j < 2 - i; j++)
            if (g[j].gpa < g[j + 1].gpa)
            {
                t = g[j]; g[j] = g[j + 1]; g[j + 1] = t;
            }
    for (i = 0; i < 3; i++) printf("%s ", g[i].name);
    printf("\n");
    return 0;
}`,
      answer: 'B C A',
      explain: 'Sort by one field, but swap whole structs, so each name stays with its gpa. `<` puts the highest gpa first.' },

    { type: 'mcq', tag: 'concept',
      q: 'Can two structs be compared with `==`, as in `if (a == b)`?',
      choices: ['No: compare them field by field', 'Yes, it compares every field', 'Yes, but only with typedef', 'Only if they have no arrays inside'],
      answer: 0,
      explain: 'C does not allow `==` on structs. Assignment (`b = a`) works, but comparison does not. For names, use strcmp.' },

    { type: 'mcq', tag: 'bug',
      q: 'Which `scanf` call reads into the name field of `Student s` correctly?',
      choices: ['scanf("%19s", s.name);', 'scanf("%19s", &s.name);', 'scanf("%19s", s->name);', 'scanf("%s", &s);'],
      answer: 0,
      explain: '`s.name` is an array, so it is already an address. For a number field you still need `&`: `scanf("%lf", &s.gpa)`.' },

    { type: 'blank',
      q: 'Fill in the blank: through the pointer p, add 1 to the score.',
      code: C`typedef struct { char name[10]; int score; } Player;

int main(void)
{
    Player a = {"Ali", 7};
    Player *p = &a;
    ____ += 1;
    printf("%d\n", a.score);
    return 0;
}`,
      answer: ['p->score', '(*p).score'],
      expect: '8',
      explain: 'p is an address, so use the arrow: `p->score`.' },

    { type: 'blank',
      q: 'Fill in the parameter type so `reset` can change the caller\'s Point.',
      code: C`typedef struct { int x, y; } Point;

void reset(____)
{
    p->x = 0;
    p->y = 0;
}

int main(void)
{
    Point a = {5, 6};
    reset(&a);
    printf("%d %d\n", a.x, a.y);
    return 0;
}`,
      answer: ['Point *p'],
      expect: '0 0',
      explain: 'The function receives `&a`, an address, so its parameter must be a pointer: `Point *p`.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`typedef struct { char name[10]; int marks[3]; } Rec;

int main(void)
{
    Rec r = {"Zara", {70, 85, 90}};
    int i, s = 0;
    for (i = 0; i < 3; i++) s += r.marks[i];
    printf("%s %d\n", r.name, s / 3);
    return 0;
}`,
      answer: 'Zara 81',
      explain: 'Here the brackets go on the field, because the struct holds the array. 245 / 3 = 81 (int division).' }
  ]
});
