import type { Stage } from './types'
// SAMPLE CONTENT. Every lesson here is flagged sample:true and shown as such in the app.
// The curriculum is plain data so it can later be replaced by database rows (see docs/SUPABASE_SETUP.md).
export const curriculum: Stage[] = [
  { id: 's1', n: 1, title: 'Programming Foundations', summary: 'What a program is and how to think step by step.', criteria: 'Pass all exercises in every lesson of this stage.',
    modules: [{ id: 's1m1', title: 'How programs work', lessons: [
      { id: 'l-what-is-program', title: 'What is a program?', minutes: 8, sample: true,
        objectives: ['Explain what a program is in your own words', 'Know that a computer runs instructions in order'],
        content: [
          { t: 'p', text: 'A program is a list of instructions. The computer reads them from top to bottom and does each one in order.' },
          { t: 'p', text: 'Python is a language for writing those instructions. Here is the smallest useful one:' },
          { t: 'code', text: 'print("Hello, Python!")' },
          { t: 'p', text: 'print() shows text on the screen. The text goes inside quotes.' } ],
        exercises: [
          { id: 'x-order', title: 'Which line runs first?', type: 'mcq', difficulty: 'Beginner',
            prompt: 'A program has three lines: print("A"), print("B"), print("C"). In what order does the output appear?',
            choices: ['C, B, A', 'A, B, C', 'Random order', 'Only A'], answer: 1, hints: ['Think about how the computer reads the list.'],
            explanation: 'The computer runs instructions from top to bottom, so you see A, B, C.' },
          { id: 'x-predict-print', title: 'Predict the output', type: 'predict', difficulty: 'Beginner',
            prompt: 'What does this print?\n\nprint("Hi")\nprint("there")', choices: ['Hi there', 'Hi\nthere', 'Hithere', 'Nothing'], answer: 1,
            hints: ['Each print() starts a new line.'], explanation: 'Every print() ends with a new line, so the words are on separate lines.' } ] } ] }] },
  { id: 's2', n: 2, title: 'Python Fundamentals', summary: 'Output, variables, numbers, text and decisions.', criteria: 'Pass all exercises in every lesson of this stage.',
    modules: [{ id: 's2m1', title: 'First steps', lessons: [
      { id: 'l-print', title: 'Printing output', minutes: 10, sample: true,
        objectives: ['Use print() to show text', 'Fix a simple syntax error'],
        content: [
          { t: 'p', text: 'print() writes text to the output console. Text must be inside quotes.' },
          { t: 'code', text: 'print("Hello World")\nprint("Python is fun")' },
          { t: 'p', text: 'Open the exercise and press Run to see it work.' } ],
        exercises: [
          { id: 'x-hello', title: 'Hello World', type: 'code', difficulty: 'Beginner',
            prompt: 'Write a program that prints exactly:\n\nHello World', starter: '# Write your code below\n',
            hints: ['Use print().', 'The text goes inside quotes: print("...")'],
            tests: [{ label: 'Prints Hello World', expected: 'Hello World' }] },
          { id: 'x-two-lines', title: 'Two lines', type: 'code', difficulty: 'Beginner',
            prompt: 'Print your first line "Python" and then a second line "Academy".', starter: '',
            hints: ['Use two print() calls, one per line.'],
            tests: [{ label: 'Prints both lines', expected: 'Python\nAcademy' }] } ] },
      { id: 'l-variables', title: 'Variables and input', minutes: 12, sample: true,
        objectives: ['Store a value in a variable', 'Read text with input()', 'Join text with an f-string'],
        content: [
          { t: 'p', text: 'A variable is a name for a value.' },
          { t: 'code', text: 'name = "Sam"\nprint(f"Hello, {name}!")' },
          { t: 'p', text: 'input() reads a line the user types. In this app, type the input in the Input box before you press Run.' },
          { t: 'code', text: 'name = input()\nprint(f"Hello, {name}!")' } ],
        exercises: [
          { id: 'x-greet', title: 'Greet by name', type: 'code', difficulty: 'Easy',
            prompt: 'Read a name with input() and print: Hello, <name>!\n\nExample: input Sam -> Hello, Sam!', starter: '',
            hints: ['name = input()', 'Use an f-string: f"Hello, {name}!"'],
            tests: [{ label: 'Input Sam', stdin: 'Sam', expected: 'Hello, Sam!' }, { label: 'Input Ahmed', stdin: 'Ahmed', expected: 'Hello, Ahmed!' }, { label: 'Hidden check', stdin: 'Zed', expected: 'Hello, Zed!', hidden: true }] } ] } ] }] },
  { id: 's3', n: 3, title: 'Functions and Data Structures', summary: 'Reusable code, lists and dictionaries.', criteria: 'Pass all exercises in every lesson of this stage.',
    modules: [{ id: 's3m1', title: 'Functions', lessons: [
      { id: 'l-functions', title: 'Writing functions', minutes: 15, sample: true,
        objectives: ['Define a function with def', 'Return a value'],
        content: [
          { t: 'p', text: 'A function is a named block of code you can reuse.' },
          { t: 'code', text: 'def double(x):\n    return x * 2\n\nprint(double(4))' },
          { t: 'p', text: 'return sends a value back to the caller.' } ],
        exercises: [
          { id: 'x-add', title: 'Write add(a, b)', type: 'code', difficulty: 'Easy',
            prompt: 'Define a function add(a, b) that returns the sum of a and b.', starter: 'def add(a, b):\n    # your code here\n    pass\n',
            hints: ['Use return.', 'return a + b'],
            tests: [{ label: 'add(2, 3) is 5', call: 'add(2, 3)', expected: '5' }, { label: 'add(-1, 1) is 0', call: 'add(-1, 1)', expected: '0' }, { label: 'Hidden check', call: 'add(10, 32)', expected: '42', hidden: true }] } ] } ] } ] },
  { id: 's4', n: 4, title: 'Intermediate Python', summary: 'Files, errors, modules and classes.', criteria: 'Not written yet.', modules: [] },
  { id: 's5', n: 5, title: 'Professional Python Development', summary: 'Testing, packaging, style and tools.', criteria: 'Not written yet.', modules: [] },
  { id: 's6', n: 6, title: 'APIs, Backend and Automation', summary: 'HTTP, FastAPI and scripts. Browser lessons here are simulated.', criteria: 'Not written yet.', modules: [] },
  { id: 's7', n: 7, title: 'Python for Applied AI', summary: 'Data handling and calling AI services.', criteria: 'Not written yet.', modules: [] },
  { id: 's8', n: 8, title: 'Portfolio and Real-World Engineering', summary: 'Projects you can show to others.', criteria: 'Not written yet.', modules: [] }
]
export const allLessons = curriculum.flatMap((s) => s.modules.flatMap((m) => m.lessons.map((l) => ({ ...l, stageId: s.id }))))
export const findExercise = (id: string) => { for (const l of allLessons) { const e = l.exercises.find((x) => x.id === id); if (e) return { ex: e, lesson: l } } return null }
