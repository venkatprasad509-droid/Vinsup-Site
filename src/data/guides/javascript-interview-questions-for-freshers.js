export default {
  slug: "javascript-interview-questions-for-freshers",
  title: "JavaScript interview questions for freshers",
  card: "Variables, functions, arrays, async code, the DOM and React basics, with answers and code.",
  category: "Interview questions",
  seo: {
    title: "JavaScript Interview Questions for Freshers | Vinsup",
    description: "JavaScript interview questions for freshers with simple answers and code: var vs let vs const, closures, promises, async/await, array methods and the DOM.",
    keywords: "javascript interview questions for freshers, javascript interview questions and answers, react interview questions for freshers",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Fresher JavaScript interviews test variables and scope, functions and closures, arrays and objects, asynchronous code (promises, async/await), the DOM and, for React roles, components, props, state and hooks. Expect at least one small coding task, so practise writing code by hand.",
  sections: [
    {
      h2: "Core JavaScript",
      body: [
        {
          qa: [
            { q: "var vs let vs const?", a: "var is function-scoped and can be redeclared. let and const are block-scoped. const cannot be reassigned, though objects it holds can still change." },
            { q: "== vs ===?", a: "== converts types before comparing (\"5\" == 5 is true). === checks value and type (\"5\" === 5 is false). Prefer ===." },
            { q: "What is hoisting?", a: "Declarations are moved to the top of their scope before code runs. var becomes undefined; let and const exist but cannot be used before the line where they are declared." },
            { q: "What is a closure?", a: "A function that remembers variables from where it was created, even after that outer function has finished.", code: "function counter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = counter();\nnext(); // 1\nnext(); // 2" },
            { q: "Arrow functions vs normal functions?", a: "Arrow functions are shorter and do not have their own this; they use this from the surrounding code." },
            { q: "map, filter and reduce?", a: "map changes each item, filter keeps matching items, reduce combines items into one value.", code: "const prices = [100, 250, 400];\nconst total = prices.filter(p => p > 150).reduce((sum, p) => sum + p, 0); // 650" },
          ],
        },
      ],
    },
    {
      h2: "Async code and the browser",
      body: [
        {
          qa: [
            { q: "What is a promise?", a: "An object for a value that will arrive later: pending, then fulfilled or rejected." },
            { q: "How does async/await work?", a: "It lets you write promise code that reads top to bottom. Use try/catch for errors.", code: "async function loadUser(id) {\n  try {\n    const res = await fetch(`/api/users/${id}`);\n    return await res.json();\n  } catch (err) {\n    console.error(err);\n  }\n}" },
            { q: "What is the event loop?", a: "JavaScript runs one task at a time. Waiting work (timers, network) is handed off, and its callbacks are queued to run when the main code is free." },
            { q: "What is the DOM?", a: "The browser's tree of page elements that JavaScript can read and change, for example with document.querySelector." },
            { q: "What is event bubbling?", a: "An event on an element also triggers on its parents, from inner to outer, unless stopped." },
          ],
        },
      ],
    },
    {
      h2: "React basics",
      body: [
        {
          qa: [
            { q: "Props vs state?", a: "Props are inputs passed from a parent and are read-only. State is data a component owns and can change, which re-renders it." },
            { q: "What does useEffect do?", a: "Runs code after render, such as fetching data, and can clean up when the component leaves or before it runs again." },
            { q: "Why do lists need a key?", a: "Keys help React track which items changed, were added or removed, so it updates the right elements." },
            { q: "What is the virtual DOM?", a: "React's in-memory copy of the UI. It compares changes and updates only what is needed in the real DOM." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "What JavaScript level do freshers need?", a: "Solid basics, array methods, async/await and DOM. React roles add components, props, state and hooks." },
    { q: "Will there be a coding round?", a: "Usually yes: a small function, array task or UI component." },
    { q: "Should I learn TypeScript?", a: "It is increasingly asked for. Learn JavaScript well first, then TypeScript is a short step." },
  ],
  courses: ["mern-stack", "devstack-fullstack-devops"],
  course: "AI-Integrated MERN Stack",
};
