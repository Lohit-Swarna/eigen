/**
 * Language tracks: short, practical courses in programming languages, separate
 * from the book curriculum. Each lesson opens on a real-world situation, draws
 * the language's core idea, runs code where the browser can, and ends with
 * practice problems checked in the page.
 *
 * This file is plain data (no imports) so scripts can read it.
 * To add a lesson: write src/tracks/<track>/<lesson>.tsx, then add it here.
 */
export type RunMode = 'live' | 'traced'

export interface TrackLesson {
  id: string
  title: string
  /** the real-world situation the lesson opens on */
  world: string
  summary: string
  minutes: number
  released: string
  /** optional heading that groups lessons on the track page */
  part?: string
}

export interface Track {
  id: string
  name: string
  /** one line on what the language is for */
  tagline: string
  /** how code runs in the lessons: live in the page, or stepped through from prepared runs */
  run: RunMode
  runNote: string
  status: 'open' | 'planned'
  lessons: TrackLesson[]
}

export const tracks: Track[] = [
  {
    id: 'python',
    name: 'Python',
    tagline: 'The language of data work, scripts and automation. A complete course, from installing it to a finished project.',
    run: 'live',
    runNote: 'Real Python 3 runs in the page.',
    status: 'open',
    lessons: [
      { part: 'Part 1 · First steps', id: 'install-and-run', title: 'Installing Python and running your first program', world: 'Thirty lab laptops being set up for a Python course', summary: 'Checking for Python, installing it properly, the >>> prompt, .py files, and a first program traced line by line.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'variables', title: 'Variables: names for values', world: 'A bus conductor keeping count of seats', summary: 'Names, values and types; reassigning, swapping, and when two names share one list.', minutes: 11, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'numbers', title: 'Numbers and arithmetic', world: 'A canteen totting up bills and trays', summary: 'The seven operators, why 0.1 + 0.2 isn’t 0.3, converting text to numbers, and splitting a bill.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'text-cleaning', title: 'Strings: cleaning names from a sign-up form', world: 'A college fest’s registration form, full of messy typing', summary: 'Strip, slice, split and f-strings, traced in memory, until three hundred messy names are badge-ready.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'input-output', title: 'Input, output and f-strings', world: 'A billing screen that lines up its columns', summary: 'print’s options, formatting numbers in f-strings, and input() returning text.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 2 · Decisions and repetition', id: 'conditions', title: 'Conditions: if, elif and else', world: 'A results portal turning marks into grades', summary: 'Comparisons, if/elif/else, and/or/not, and why empty values count as false.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 2 · Decisions and repetition', id: 'loops', title: 'Loops: for and while', world: 'A restaurant adding up the day’s orders', summary: 'for, range, while, break and continue, and enumerate, with every pass traced.', minutes: 13, released: '2026-12-27' },
      { part: 'Part 3 · Collections', id: 'lists', title: 'Lists', world: 'A music app’s playlist', summary: 'Indexing, changing, slicing and sorting a list, and the classic .sort() mistake.', minutes: 11, released: '2026-12-27' },
      { part: 'Part 3 · Collections', id: 'tuples-and-sets', title: 'Tuples and sets', world: 'Map locations and a website’s unique visitors', summary: 'Fixed records, returning several values, sets for one-of-each and comparing groups.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 3 · Collections', id: 'counting-with-dicts', title: 'Dictionaries: counting votes', world: 'A class election counted from paper slips', summary: 'Tallies, Counter, ranking by value and a tally per classroom, step by step.', minutes: 11, released: '2026-12-27' },
      { part: 'Part 3 · Collections', id: 'comprehensions', title: 'Comprehensions', world: 'A shop adding GST to every price', summary: 'Lists, dicts and sets built in one readable line, with filters and choices.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 4 · Functions and modules', id: 'functions', title: 'Functions', world: 'A billing app reusing one tax calculation', summary: 'def, return, None, functions calling functions, and returning early.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 4 · Functions and modules', id: 'arguments-and-scope', title: 'Arguments, scope and lambdas', world: 'A café taking “one regular, please”', summary: 'Defaults, named arguments, *args, **kwargs, local and global names, and lambda.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 4 · Functions and modules', id: 'modules-and-packages', title: 'Modules, packages and pip', world: 'A weather app pulling in libraries', summary: 'import, from, as, the standard library, pip and virtual environments, and your own modules.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 5 · Real programs', id: 'files', title: 'Files: text, CSV and JSON', world: 'A notes app that remembers your list', summary: 'Writing, appending and reading files, tables in CSV and settings in JSON.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 5 · Real programs', id: 'errors', title: 'Errors and exceptions', world: 'A price list scraped with gaps in it', summary: 'Reading errors, try and except, catching the right kind, and raising your own.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 5 · Real programs', id: 'classes', title: 'Classes and objects', world: 'A wallet app with millions of accounts', summary: 'Classes, objects, __init__, self, methods, and class attributes.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 5 · Real programs', id: 'inheritance', title: 'Inheritance and special methods', world: 'A transport app with cars, bikes and autos', summary: 'Subclasses, super(), overriding, polymorphism, and __len__ and __repr__.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 6 · Going further', id: 'iterators-and-generators', title: 'Iterators and generators', world: 'A bank’s token display calling one customer at a time', summary: 'What for really does, yield, lazy pipelines and generator expressions.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 6 · Going further', id: 'decorators-and-context-managers', title: 'Decorators and context managers', world: 'A payments team logging every calculation', summary: 'Functions as values, @decorators, with, and writing your own context manager.', minutes: 13, released: '2026-12-27' },
      { part: 'Part 6 · Going further', id: 'dates-and-times', title: 'Dates and times', world: 'A study planner counting down to exams', summary: 'date, datetime and timedelta; formatting and parsing; and why time zones matter.', minutes: 11, released: '2026-12-27' },
      { part: 'Part 6 · Going further', id: 'testing', title: 'Testing your code', world: 'A shop’s discount code that can’t afford mistakes', summary: 'assert, testing the edges, regression tests, and pytest.', minutes: 11, released: '2026-12-27' },
      { part: 'Part 6 · Going further', id: 'type-hints-and-dataclasses', title: 'Type hints and dataclasses', world: 'A food app passing orders around its code', summary: 'Hints for people and tools, @dataclass, comparing by value and frozen records.', minutes: 11, released: '2026-12-27' },
      { part: 'Project', id: 'final-project', title: 'Final project: an expense tracker', world: 'A student’s allowance that runs out by the 20th', summary: 'Everything together: dataclasses, a tracker class, errors, summaries and saving to CSV.', minutes: 20, released: '2026-12-27' },
    ],
  },
  {
    id: 'sql',
    name: 'SQL',
    tagline: 'The language for asking databases questions.',
    run: 'live',
    runNote: 'A real SQLite database runs in the page.',
    status: 'open',
    lessons: [
      { part: 'Part 1 · Asking questions', id: 'tables-and-rows', title: 'Tables, rows and columns', world: 'A class register', summary: 'What a table is, SELECT and FROM, picking columns, and renaming them with AS.', minutes: 8, released: '2026-12-27' },
      { part: 'Part 1 · Asking questions', id: 'finding-trains', title: 'Filtering rows with WHERE', world: 'A railway enquiry counter answering “which train?”', summary: 'WHERE, AND, OR and comparisons on a real timetable.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 1 · Asking questions', id: 'sorting-and-limits', title: 'Sorting and the top few', world: 'A cricket leaderboard', summary: 'ORDER BY, DESC, LIMIT and DISTINCT.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 1 · Asking questions', id: 'patterns-and-ranges', title: 'Patterns, lists and ranges', world: 'Your phone’s contacts and a shop’s price slider', summary: 'LIKE with %, IN for lists, and BETWEEN for ranges.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 1 · Asking questions', id: 'missing-values', title: 'Missing values: NULL', world: 'A sign-up sheet full of blanks', summary: 'IS NULL, the = NULL trap, and COALESCE for fallbacks.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 1 · Asking questions', id: 'calculated-columns', title: 'Calculated columns', world: 'A stationery shop adding GST and stock labels', summary: 'Arithmetic in SELECT, AS, ROUND, and CASE WHEN rules.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 2 · Summaries', id: 'counting-and-totals', title: 'Counting and totals', world: 'A college canteen’s takings', summary: 'COUNT, SUM, AVG, MIN and MAX, and WHERE before them.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 2 · Summaries', id: 'grouping', title: 'Groups with GROUP BY', world: 'Which canteen counter earns the most', summary: 'GROUP BY piles, a summary per pile, and HAVING to filter piles.', minutes: 11, released: '2026-12-27' },
      { part: 'Part 2 · Summaries', id: 'dates-in-sql', title: 'Dates in SQL', world: 'A gym spotting members who stopped coming', summary: 'Dates as text, strftime, date arithmetic and julianday.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 3 · Many tables', id: 'joining-orders', title: 'Joining tables', world: 'A food delivery app’s orders and customers', summary: 'JOIN … ON, LEFT JOIN for the unmatched, and grouping after a join.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 3 · Many tables', id: 'subqueries', title: 'Questions inside questions', world: 'A shop’s pricier half and its big spenders', summary: 'Subqueries that return one value or a list, and finding the record holder.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 4 · Changing data', id: 'create-and-insert', title: 'Creating tables and adding rows', world: 'Starting a library from an empty shelf', summary: 'CREATE TABLE with types, a primary key and defaults; INSERT one or many rows.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 4 · Changing data', id: 'update-and-delete', title: 'Changing and removing rows', world: 'A shop raising prices and clearing sold-out stock', summary: 'UPDATE … SET, DELETE FROM, and why WHERE comes first.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 4 · Changing data', id: 'keys-and-constraints', title: 'Keys and rules', world: 'A library that refuses bad records', summary: 'PRIMARY KEY, UNIQUE, NOT NULL and FOREIGN KEY, and what the database says when you break them.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 4 · Changing data', id: 'transactions', title: 'Transactions: all or nothing', world: 'A bank transfer interrupted halfway', summary: 'BEGIN, COMMIT and ROLLBACK, and CHECK rules that guard money.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 5 · Going further', id: 'ctes-and-views', title: 'Named steps and saved queries', world: 'A canteen’s daily report, built step by step', summary: 'WITH for readable steps, steps on steps, and CREATE VIEW.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 5 · Going further', id: 'window-functions', title: 'Ranks and running totals', world: 'A city marathon and a bank passbook', summary: 'OVER, RANK, PARTITION BY and running sums, without losing rows.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 5 · Going further', id: 'indexes', title: 'Indexes: finding fast', world: 'A phone book with 20,000 numbers', summary: 'Scans and searches, CREATE INDEX, EXPLAIN QUERY PLAN and what indexes cost.', minutes: 9, released: '2026-12-27' },
      { part: 'Project', id: 'project-cafe', title: 'Project: a café’s month in data', world: 'A café owner’s December report', summary: 'Joins, groups, named steps and running totals answering real business questions.', minutes: 15, released: '2026-12-27' },
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    tagline: 'The language of the web page you are reading.',
    run: 'live',
    runNote: 'Your browser runs the code directly.',
    status: 'open',
    lessons: [
      { part: 'Part 1 · First steps', id: 'hello-console', title: 'Hello, browser', world: 'Every web page you open runs JavaScript', summary: 'console.log, let and const, and what happens when you change a const.', minutes: 8, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'values-and-types', title: 'Numbers, text and true or false', world: 'A shop’s price tag', summary: 'number, string and boolean, the "5" + 1 trap, and template strings.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'decisions', title: 'Decisions', world: 'A food app’s delivery charges', summary: 'if, else if, else, === versus ==, and the one-line ? :.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'loops', title: 'Loops', world: 'A restaurant till adding up orders', summary: 'for…of, counting loops, and while.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'functions', title: 'Functions', world: 'A GST machine for any price', summary: 'function, return, arrow functions, defaults, and passing functions around.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 2 · Data', id: 'arrays', title: 'Arrays', world: 'A music app’s queue', summary: 'Indexes from 0, push and shift, includes, indexOf and slice.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 2 · Data', id: 'objects', title: 'Objects', world: 'A contact card and a delivery order', summary: 'Labelled fields, nested objects, and pulling fields out with { }.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 2 · Data', id: 'cart-totals', title: 'filter, map and reduce', world: 'The cart on an online stationery shop', summary: 'Keep some, change each, fold into one: a cart total in one chain.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 2 · Data', id: 'copies-and-references', title: 'Copies and shared values', world: 'Two shopping lists that turn out to be one', summary: 'Why b = a shares, and copying with [...a] and { ...o }.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 3 · The browser', id: 'the-page', title: 'Changing the page', world: 'A café’s web page', summary: 'The DOM tree, querySelector, textContent, classList, createElement and append, in a live page.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 3 · The browser', id: 'events', title: 'Clicks and typing', world: 'A like button and a name box', summary: 'addEventListener, click and input events, and handlers that change the page.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 3 · The browser', id: 'waiting-for-food', title: 'Waiting without freezing', world: 'A food delivery page that keeps working while it waits', summary: 'One thread, timers, the promise and timer queues, and async/await.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 3 · The browser', id: 'json-and-fetch', title: 'JSON and talking to servers', world: 'A weather app asking a server', summary: 'JSON.stringify and parse, fetch with await, and checking res.ok.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 4 · Going further', id: 'errors', title: 'Errors', world: 'Saved settings that got cut off', summary: 'Thrown errors, try and catch, and throwing your own.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 4 · Going further', id: 'classes', title: 'Classes', world: 'A wallet app and taxi fares', summary: 'class, constructor, this, extends, super and getters.', minutes: 10, released: '2026-12-27' },
      { part: 'Project', id: 'project-todo', title: 'Project: a to-do app', world: 'Your own day, planned in a page you built', summary: 'Data, a render function and events: a working to-do app that remembers.', minutes: 15, released: '2026-12-27' },
    ],
  },
  {
    id: 'rust',
    name: 'Rust',
    tagline: 'Fast, low-level code where the compiler guards your memory.',
    run: 'traced',
    runNote: 'Every output is what the real Rust compiler printed; labs open in the Rust playground.',
    status: 'open',
    lessons: [
      { part: 'Part 1 · First steps', id: 'hello-cargo', title: 'Hello, Rust', world: 'Command-line tools that run in a blink', summary: 'cargo new and cargo run, compile-then-run, and println! templates.', minutes: 8, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'variables-and-mut', title: 'Variables and mut', world: 'A bus conductor’s seat counter', summary: 'Fixed by default, mut when it changes, and shadowing a name.', minutes: 8, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'types', title: 'Numbers and types', world: 'A canteen bill that won’t add up', summary: 'u8, i32, i64 and f64, whole-number division, and converting with as.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'control-flow', title: 'Choices and loops', world: 'Delivery fees, table numbers and a sack of rice', summary: 'if as a value, ranges, and loop with break value.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'functions', title: 'Functions', world: 'A typed GST machine', summary: 'Typed parameters, the last expression as the answer, and returning tuples.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 2 · Ownership', id: 'ownership', title: 'Ownership: one book, one owner', world: 'A library where each book is with one person at a time', summary: 'Moves, borrows with &, and changes with &mut, checked by the compiler.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 2 · Ownership', id: 'slices-and-strings', title: 'Strings and slices', world: 'Phone numbers and sign-up names', summary: '&str and String, slices as views, and returning a slice.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 3 · Data', id: 'structs', title: 'Structs and methods', world: 'A wallet app’s accounts', summary: 'struct, impl, &self and &mut self, and Type::new.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 3 · Data', id: 'enums-and-match', title: 'Enums and match', world: 'Ways to pay, and traffic lights', summary: 'One of several kinds with data, match, and the compiler catching a missing case.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 3 · Data', id: 'maybe-and-errors', title: 'Option and Result', world: 'A cinema app looking up seats and reading typed ages', summary: 'Some and None, Ok and Err, and the ? operator.', minutes: 11, released: '2026-12-27' },
      { part: 'Part 3 · Data', id: 'vectors-and-hashmaps', title: 'Vec and HashMap', world: 'A song queue and a vote count', summary: 'Growable lists, maps from keys to values, and counting with entry.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 4 · Going further', id: 'iterators-and-closures', title: 'Iterators and closures', world: 'Prices through a pipeline', summary: 'filter, map, sum and collect, lazy iterators, and closures that remember.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 4 · Going further', id: 'traits', title: 'Traits', world: 'Shapes, map points and money', summary: 'Shared promises, impl for a type, derive, and Display.', minutes: 10, released: '2026-12-27' },
      { part: 'Project', id: 'project-inventory', title: 'Project: a shop inventory', world: 'A stationery shop that never sells what it doesn’t have', summary: 'Enums, structs, Result and HashMap together in one safe program.', minutes: 14, released: '2026-12-27' },
    ],
  },
  {
    id: 'go',
    name: 'Go',
    tagline: 'Simple, quick-to-build servers and tools, with concurrency built in.',
    run: 'traced',
    runNote: 'Every output is what the real Go compiler printed; labs open in the Go playground.',
    status: 'open',
    lessons: [
      { part: 'Part 1 · First steps', id: 'hello-go', title: 'Hello, Go', world: 'Command-line tools and servers that ship as one file', summary: 'go run, package main, Printf templates, and why unused variables are errors.', minutes: 8, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'variables-and-types', title: 'Variables and types', world: 'A bus’s seats and a cab fare', summary: 'var and :=, zero values, and converting int to float64 yourself.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'control-flow', title: 'Choices and loops', world: 'Delivery fees, a sack of rice and the weekend', summary: 'if / else, for as every loop, and switch.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 1 · First steps', id: 'functions', title: 'Functions', world: 'A GST machine and a bill split three ways', summary: 'Typed parameters, several return values, and ...int.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 2 · Data', id: 'slices', title: 'Slices', world: 'A playlist and an over of cricket', summary: 'append, len, windows with s[a:b], and why windows share.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 2 · Data', id: 'maps', title: 'Maps', world: 'A menu and a vote count', summary: 'Keys to values, missing keys, counting, and sorting keys to print.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 2 · Data', id: 'structs-and-methods', title: 'Structs and methods', world: 'Wallet accounts and room sizes', summary: 'Fields, methods, and why a value receiver changes only a copy.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 2 · Data', id: 'pointers', title: 'Pointers', world: 'An address slip to your balance', summary: '&, *, and pointer receivers that change the original.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 2 · Data', id: 'interfaces', title: 'Interfaces', world: 'Shapes, money and notifications', summary: 'Job descriptions any type can fit, and fmt.Stringer.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 2 · Data', id: 'payments', title: 'Errors', world: 'A wallet app refusing a payment it can’t cover', summary: '(value, error), if err != nil, and wrapping with %w.', minutes: 10, released: '2026-12-27' },
      { part: 'Part 3 · Concurrency', id: 'ticket-counter', title: 'Goroutines and channels', world: 'A railway booking office opening a second counter', summary: 'go, WaitGroup, channels as hatches, and workers sharing a queue.', minutes: 12, released: '2026-12-27' },
      { part: 'Part 3 · Concurrency', id: 'select-and-timeouts', title: 'select and timeouts', world: 'A cab and an auto racing to you', summary: 'Waiting on several channels and giving up after a set time.', minutes: 9, released: '2026-12-27' },
      { part: 'Project', id: 'project-orders', title: 'Project: a shop that takes orders', world: 'A stationery shop during a flash sale', summary: 'Structs, maps, errors and a Mutex together.', minutes: 14, released: '2026-12-27' },
    ],
  },
  {
    id: 'rattle',
    name: 'Rattle',
    tagline: 'Anthropic’s Rust-like language where code must prove it keeps its promises.',
    run: 'traced',
    runNote: 'Examples come from Anthropic’s Rattle guide (Apache 2.0). Rattle is a research preview, so this course reads and reasons about code rather than running it.',
    status: 'open',
    lessons: [
      { part: 'Part 1 · The idea', id: 'meet-rattle', title: 'Meet Rattle', world: 'Code that arrives with the reason it’s right', summary: 'Safe, proved, and down to the machine code: what Rattle checks and why it exists.', minutes: 7, released: '2026-12-27' },
      { part: 'Part 1 · The idea', id: 'contracts', title: 'Contracts: requires and ensures', world: 'A vector read with no bounds check', summary: 'What callers must prove, what a function promises, and specs that never run.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 2 · The language', id: 'total-and-unconfined', title: 'Total and unconfined', world: 'Pure logic inside, printing at the edge', summary: '#[total], #[unconfined], #[partial], and panics that abort.', minutes: 7, released: '2026-12-27' },
      { part: 'Part 2 · The language', id: 'old-and-new', title: 'Before and after', world: 'A vector before and after push', summary: '.now for shared references, .old and .new for &mut.', minutes: 7, released: '2026-12-27' },
      { part: 'Part 2 · The language', id: 'operators-need-proofs', title: 'Operators need proofs', world: 'Two bytes that must not overflow', summary: 'Overflow and indexing as proof goals, and prove! for a shared step.', minutes: 7, released: '2026-12-27' },
      { part: 'Part 3 · Proving', id: 'invariants-and-models', title: 'Invariants and models', world: 'A number that is always even', summary: 'Ghost fields, models, and what loops need: an invariant and a measure.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 3 · Proving', id: 'proofs-in-antt', title: 'Reading a proof', world: 'The two branches of max', summary: 'Goals from the compiler, elim, grind_qf and a default tactic.', minutes: 9, released: '2026-12-27' },
      { part: 'Part 3 · Proving', id: 'building-and-trust', title: 'Building and trust', world: 'Knowing what a green build means', summary: 'Bazel builds that verify, unproved builds, and the limits of the proofs.', minutes: 8, released: '2026-12-27' },
    ],
  },
  { id: 'typescript', name: 'TypeScript', tagline: 'JavaScript with types that catch mistakes before they run.', run: 'live', runNote: '', status: 'planned', lessons: [] },
  { id: 'java', name: 'Java', tagline: 'Large, long-lived systems in banks, phones and enterprises.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
  { id: 'c', name: 'C', tagline: 'The language underneath operating systems and devices.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
  { id: 'cpp', name: 'C++', tagline: 'Games, browsers and anything that must be very fast.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
  { id: 'r', name: 'R', tagline: 'Statistics and charts, by statisticians.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
  { id: 'kotlin', name: 'Kotlin', tagline: 'Modern Android apps and server code.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
  { id: 'swift', name: 'Swift', tagline: 'Apps for iPhone, iPad and Mac.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
]

export const trackById = (id: string) => tracks.find((t) => t.id === id)
/** Lesson ids in the reading record are namespaced so they never clash with book lessons. */
export const recordId = (track: string, lesson: string) => `track/${track}/${lesson}`
export const findTrackLesson = (track: string, lesson: string) => {
  const t = trackById(track)
  const i = t ? t.lessons.findIndex((l) => l.id === lesson) : -1
  return t && i >= 0 ? { track: t, lesson: t.lessons[i], index: i } : null
}
