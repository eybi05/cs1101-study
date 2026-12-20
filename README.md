# CSCI 1101 study

Notes, practice questions and mock exams for CSCI 1101 Programming Principles I (C), one module per week.

- **Notes:** a short explanation of each week's topics, with examples.
- **Practice:** choose-one, "what does it print?" and fill-in-the-blank questions, each with an explanation. Some have a step-through table that shows the variables changing line by line.
- **Mock exam:** random questions from the weeks you pick, in the shape of the real quiz (Part I is 1 point each, Part II predict-the-output is 2 points each), on a timer, followed by a weak-spot report for each week.

Progress is saved in the browser (localStorage). There is no server and no build step.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, go to **Settings → Pages**, set the source to **Deploy from a branch**, then pick `main` and `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/`.

## Run it locally

The notes are loaded with `fetch`, so open the site through a web server rather than as a file:

```
python3 -m http.server 8000
# then open http://localhost:8000
```

## Add or change questions

Each week has two files in `content/`:

- `wNN.md`: the notes (`##` headings, ``` code blocks, `-` lists, `>` tips, `| tables |`).
- `wNN.js`: the questions. Wrap C code in ``C`...` `` so that `\n` stays as it is.

```js
{ type: 'output',                  // 'mcq' | 'output' | 'blank'
  q: 'What does this print?',
  code: C`printf("%d\n", 7 / 2);`,
  answer: '3',                     // mcq: index of the right choice; blank: list of accepted answers
  explain: 'int / int drops the decimals.',
  trace: { cols: [...], rows: [[...]] }   // optional step-through table
}
```

Optional fields: `stdin`, `args` (command-line words), `files` (input files, shown with the question), `exact: true` (spaces count), `run: true` (an mcq whose right choice is the program output), `expect` (the output after a blank is filled in), `compileError: true`.

After an edit, raise `VERSION` in `assets/core.js` and the `?v=` numbers in the three HTML files, so browsers fetch the new files.

## Check every answer with gcc

```
node tools/verify.mjs          # all weeks
node tools/verify.mjs w05      # one week
```

The script compiles and runs every output question, every `run: true` choice and every filled-in blank, and compares the stored answer with what gcc actually prints. Run it before you publish.
