COURSE.add({
  id: 4, slug: 'w04',
  title: 'Functions and recursion',
  blurb: 'Defining and calling, prototypes, scope, call by value, and functions that call themselves.',
  questions: [
    { type: 'output',
      q: 'What does this print?',
      code: C`int square(int x)
{
    return x * x;
}

int main(void)
{
    printf("%d\n", square(3) + square(4));
    return 0;
}`,
      answer: '25',
      explain: '`square(3)` returns 9 and `square(4)` returns 16. Their sum is 25.' },

    { type: 'mcq', tag: 'concept',
      q: 'What is a prototype for?',
      code: C`int square(int x);`,
      choices: ['It tells the compiler the name, parameters and return type before the body appears', 'It runs the function once at startup', 'It makes the function global', 'It is the function body'],
      answer: 0,
      explain: 'With a prototype above `main`, you can call the function in main and write its body later. The compiler can then check every call.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`void change(int x)
{
    x = 100;
}

int main(void)
{
    int x = 1;
    change(x);
    printf("%d\n", x);
    return 0;
}`,
      answer: '1',
      explain: 'Call by value: `change` gets a copy of x. Setting the copy to 100 does not touch main\'s x.',
      trace: { cols: ['step', "main's x", "change's x"],
        rows: [['int x = 1;', '1', '—'], ['change(x): copy made', '1', '1'], ['x = 100; (the copy)', '1', '100'], ['back in main', '1', '—']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`void swap(int a, int b)
{
    int t = a;
    a = b;
    b = t;
}

int main(void)
{
    int a = 1, b = 2;
    swap(a, b);
    printf("%d %d\n", a, b);
    return 0;
}`,
      answer: '1 2',
      explain: 'The swap happens to the copies inside the function. main\'s a and b never change. (Week 9 fixes this with pointers.)' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int g = 5;

void f(void)
{
    g = g * 2;
}

int main(void)
{
    f();
    f();
    printf("%d\n", g);
    return 0;
}`,
      answer: '20',
      explain: 'g is global, so there is only one g, shared by every function. Each call doubles it: 5 → 10 → 20.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int x = 10;

void show(void)
{
    printf("%d ", x);
}

int main(void)
{
    int x = 3;
    show();
    printf("%d\n", x);
    return 0;
}`,
      answer: '10 3',
      explain: '`show` can only see the global x (10). Inside main, the local x (3) hides the global one.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int x = 1;
{
    int x = 2;
    printf("%d ", x);
}
printf("%d\n", x);`,
      answer: '2 1',
      explain: 'A variable declared inside `{ }` lives only in that block. Inside the block it hides the outer x, and after the block the outer x is back.' },

    { type: 'output', tag: 'trace',
      q: 'What does this print?',
      code: C`int fact(int n)
{
    if (n <= 1)
        return 1;
    return n * fact(n - 1);
}

int main(void)
{
    printf("%d\n", fact(5));
    return 0;
}`,
      answer: '120',
      explain: '5 × 4 × 3 × 2 × 1 = 120. The calls go down to the base case `fact(1)`, and the results multiply on the way back up.',
      trace: { cols: ['call', 'returns'],
        rows: [['fact(1)', '1 (base case)'], ['fact(2)', '2 × 1 = 2'], ['fact(3)', '3 × 2 = 6'], ['fact(4)', '4 × 6 = 24'], ['fact(5)', '5 × 24 = 120']] } },

    { type: 'output',
      q: 'What does this print?',
      code: C`int f(int n)
{
    if (n <= 2) return 2;
    return n + f(n - 3);
}

int main(void)
{
    printf("%d\n", f(11));
    return 0;
}`,
      answer: '26',
      explain: 'f(11) = 11 + f(8) = 11 + 8 + f(5) = 11 + 8 + 5 + f(2), and f(2) = 2. Total: 11 + 8 + 5 + 2 = 26.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int sumd(int n)
{
    if (n < 10) return n;
    return n % 10 + sumd(n / 10);
}

int main(void)
{
    printf("%d\n", sumd(9475));
    return 0;
}`,
      answer: '25',
      explain: 'Each call takes off the last digit: 5 + 7 + 4 + 9 = 25.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`void p(int n)
{
    if (n == 0) return;
    p(n - 1);
    printf("%d ", n);
}

int main(void)
{
    p(4);
    printf("\n");
    return 0;
}`,
      answer: '1 2 3 4',
      explain: 'The print comes after the recursive call. So the deepest call (n = 1) prints first, then the rest print on the way back up.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`void p(int n)
{
    if (n == 0) return;
    printf("%d ", n);
    p(n - 1);
}

int main(void)
{
    p(4);
    printf("\n");
    return 0;
}`,
      answer: '4 3 2 1',
      explain: 'Here the print comes before the recursive call, so each call prints first and then goes deeper.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int fib(int n)
{
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

int main(void)
{
    printf("%d\n", fib(7));
    return 0;
}`,
      answer: '13',
      explain: 'Fibonacci: 0 1 1 2 3 5 8 13. fib(7) is the 8th number, counting fib(0) = 0 as the first.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int power(int b, int e)
{
    if (e == 0) return 1;
    return b * power(b, e - 1);
}

int main(void)
{
    printf("%d\n", power(3, 4));
    return 0;
}`,
      answer: '81',
      explain: '3 × 3 × 3 × 3 × 1 = 81. The base case: anything to the power 0 is 1.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int gcd(int a, int b)
{
    if (b == 0) return a;
    return gcd(b, a % b);
}

int main(void)
{
    printf("%d\n", gcd(48, 18));
    return 0;
}`,
      answer: '6',
      explain: 'This is Euclid\'s method: gcd(48, 18) → gcd(18, 12) → gcd(12, 6) → gcd(6, 0) = 6.' },

    { type: 'mcq', tag: 'bug',
      q: 'What goes wrong when you call `down(3)`?',
      code: C`int down(int n)
{
    return n + down(n - 1);
}`,
      choices: ['There is no base case, so it calls itself until the program crashes (stack overflow)', 'It returns 6', 'It returns 3', 'Compile error: a function cannot call itself'],
      answer: 0,
      explain: 'Every recursive function needs a base case that stops it. Here nothing ever returns without calling again.' },

    { type: 'mcq', tag: 'compile',
      q: 'gcc says "implicit declaration of function \'area\'". What is the most likely cause?',
      compileError: true,
      code: C`int main(void)
{
    printf("%d\n", area(2, 3));
    return 0;
}

int area(int w, int h) { return w * h; }`,
      choices: ['area is used before any prototype or definition', 'area has two parameters', 'main must come last', 'printf cannot print a function result'],
      answer: 0,
      explain: 'The compiler reads from top to bottom. At the call it has not seen area yet. Add `int area(int w, int h);` above main.' },

    { type: 'mcq', tag: 'concept',
      q: 'What does this function return when n is 0?',
      code: C`int sign(int n)
{
    if (n > 0) return 1;
    if (n < 0) return -1;
}`,
      choices: ['Nothing defined: a non-void function must return on every path', '0', '1', '-1'],
      answer: 0,
      explain: 'For n = 0 neither return runs, so the result is garbage (undefined behaviour). Add `return 0;` at the end.' },

    { type: 'blank',
      q: 'Fill in the base case so `count(5)` returns 5 (1 + 1 + 1 + 1 + 1).',
      code: C`int count(int n)
{
    if (____) return 0;
    return 1 + count(n - 1);
}

int main(void)
{
    printf("%d\n", count(5));
    return 0;
}`,
      answer: ['n == 0', 'n <= 0', 'n < 1', '!n'],
      expect: '5',
      explain: 'Stop at 0: count(0) is 0, and each level above adds 1.' },

    { type: 'blank',
      q: 'Fill in the return so `is_even(n)` gives 1 for even numbers and 0 for odd ones.',
      code: C`int is_even(int n)
{
    return ____;
}

int main(void)
{
    printf("%d %d\n", is_even(4), is_even(7));
    return 0;
}`,
      answer: ['n % 2 == 0', '!(n % 2)', '(n % 2 == 0)', '1 - n % 2'],
      expect: '1 0',
      explain: 'A comparison already gives 1 or 0, so you can return it directly.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int counter(void)
{
    static int c = 0;
    c++;
    return c;
}

int main(void)
{
    counter();
    counter();
    printf("%d\n", counter());
    return 0;
}`,
      answer: '3',
      explain: 'A `static` local is created once and keeps its value between calls. Without `static`, it would print 1.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int twice(int x)
{
    return 2 * x;
}

int main(void)
{
    printf("%d\n", twice(twice(twice(1))));
    return 0;
}`,
      answer: '8',
      explain: 'The innermost call runs first: 1 → 2 → 4 → 8.' },

    { type: 'mcq', tag: 'concept',
      q: 'Which of these is a correct function that returns nothing and takes no arguments?',
      choices: ['void hello(void) { printf("hi\\n"); }', 'hello() void { printf("hi\\n"); }', 'void hello(void) { return 1; }', 'int hello(void);'],
      answer: 0,
      explain: '`void` before the name means nothing is returned, and `(void)` means no parameters. Returning a value from a void function is an error, and `int hello(void);` is only a prototype, with no body.' },

    { type: 'output',
      q: 'What does this print?',
      code: C`int is_prime(int n)
{
    int d;
    if (n < 2) return 0;
    for (d = 2; d * d <= n; d++)
        if (n % d == 0) return 0;
    return 1;
}

int main(void)
{
    int i, c = 0;
    for (i = 1; i <= 20; i++)
        c += is_prime(i);
    printf("%d\n", c);
    return 0;
}`,
      answer: '8',
      explain: 'The primes up to 20 are 2, 3, 5, 7, 11, 13, 17 and 19. Testing divisors only up to the square root is enough.' }
  ]
});
