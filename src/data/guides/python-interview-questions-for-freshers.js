export default {
  slug: "python-interview-questions-for-freshers",
  title: "Python interview questions for freshers",
  card: "Core Python, data structures, OOP and simple coding questions, with short answers and code.",
  category: "Interview questions",
  seo: {
    title: "Python Interview Questions for Freshers With Answers | Vinsup",
    description: "Python interview questions for freshers with simple answers and code: lists vs tuples, dictionaries, mutability, OOP, decorators, exceptions and common coding tasks.",
    keywords: "python interview questions for freshers, python interview questions and answers, python coding questions for interview",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Fresher Python interviews test core concepts (data types, mutability, functions), data structures (list, tuple, dict, set), OOP basics, error handling and a few small coding tasks. Practise writing code without an editor's help, and explain your thinking as you go.",
  sections: [
    {
      h2: "Core concepts",
      body: [
        {
          qa: [
            { q: "What are Python's key features?", a: "Easy to read, interpreted, dynamically typed, with a large standard library and many third-party packages." },
            { q: "List vs tuple?", a: "Lists are mutable (can change) and use []. Tuples are immutable and use (). Tuples are used for fixed data and can be dictionary keys." },
            { q: "What is a dictionary?", a: "A collection of key-value pairs with fast lookup by key.", code: "student = {\"name\": \"Arun\", \"marks\": 82}\nprint(student[\"name\"])" },
            { q: "What is a set?", a: "An unordered collection of unique values, useful for removing duplicates and checking membership quickly." },
            { q: "Mutable vs immutable?", a: "Mutable objects (list, dict, set) can change in place. Immutable ones (int, str, tuple) cannot; changing them creates a new object." },
            { q: "What is the difference between == and is?", a: "== compares values. is checks whether two names point to the same object." },
            { q: "What are *args and **kwargs?", a: "*args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dictionary." },
          ],
        },
      ],
    },
    {
      h2: "Functions, OOP and errors",
      body: [
        {
          qa: [
            { q: "What is a lambda?", a: "A small anonymous function written in one line.", code: "square = lambda x: x * x\nprint(square(5))  # 25" },
            { q: "What is list comprehension?", a: "A short way to build a list.", code: "evens = [n for n in range(10) if n % 2 == 0]" },
            { q: "What are classes and objects?", a: "A class is a blueprint; an object is one instance of it. __init__ sets up a new object.", code: "class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount" },
            { q: "What are the four OOP principles?", a: "Encapsulation, inheritance, polymorphism and abstraction." },
            { q: "How do you handle errors?", a: "With try, except, else and finally.", code: "try:\n    value = int(text)\nexcept ValueError:\n    value = 0" },
            { q: "What is a decorator?", a: "A function that wraps another function to add behaviour, written with @ above the function." },
          ],
        },
      ],
    },
    {
      h2: "Coding tasks",
      body: [
        {
          qa: [
            { q: "Reverse a string.", a: "Use slicing.", code: "text = \"vinsup\"\nprint(text[::-1])  # pusniv" },
            { q: "Check if a word is a palindrome.", a: "Compare it with its reverse.", code: "def is_palindrome(word):\n    word = word.lower()\n    return word == word[::-1]" },
            { q: "Count how often each word appears.", a: "Use a dictionary, or Counter from collections.", code: "from collections import Counter\nprint(Counter(\"to be or not to be\".split()))" },
            { q: "Find the largest number in a list without max().", a: "Loop and keep the biggest seen so far.", code: "def largest(nums):\n    best = nums[0]\n    for n in nums:\n        if n > best:\n            best = n\n    return best" },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Which Python topics are asked most?", a: "Data types, lists vs tuples, dictionaries, functions, OOP basics, exceptions and simple coding tasks." },
    { q: "Do data analyst interviews ask Python?", a: "Some do, mainly Pandas basics like reading files, filtering and groupby." },
    { q: "How should I practise?", a: "Solve small problems daily on HackerRank or LeetCode, and rebuild your projects without copying." },
  ],
  courses: ["python-fullstack", "python-with-database", "data-analytics"],
  course: "Python Full Stack Development",
};
