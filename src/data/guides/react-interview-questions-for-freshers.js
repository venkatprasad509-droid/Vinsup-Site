export default {
  slug: "react-interview-questions-for-freshers",
  title: "React interview questions for freshers",
  card: "Components, props, state, hooks, lists and keys, with short answers and code.",
  category: "Interview questions",
  seo: {
    title: "React Interview Questions for Freshers With Answers | Vinsup",
    description: "React interview questions for freshers with simple answers and code: JSX, components, props vs state, useState, useEffect, keys, forms, routing and performance.",
    keywords: "react interview questions, react interview questions for freshers, react js interview questions and answers, react hooks interview questions",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Fresher React interviews focus on components, JSX, props and state, the useState and useEffect hooks, rendering lists with keys, handling forms and basic routing. Many include a small live task, like building a counter or fetching and showing data from an API.",
  sections: [
    {
      h2: "Basics",
      body: [
        {
          qa: [
            { q: "What is React?", a: "A JavaScript library for building user interfaces from reusable components. React updates only the parts of the page that change." },
            { q: "What is JSX?", a: "A syntax that looks like HTML inside JavaScript. It is turned into normal JavaScript function calls before running." },
            { q: "What is a component?", a: "A reusable piece of UI written as a function that returns JSX.", code: "function Greeting({ name }) {\n  return <h2>Hello, {name}</h2>;\n}" },
            { q: "What is the difference between props and state?", a: "Props are passed in from a parent and are read-only inside the component. State is data the component owns and can change, which re-renders it." },
            { q: "What is the virtual DOM?", a: "A lightweight copy of the page in memory. React compares the new and old versions and updates only what changed in the real page." },
          ],
        },
      ],
    },
    {
      h2: "Hooks",
      body: [
        {
          qa: [
            { q: "How does useState work?", a: "It returns the current value and a function to update it.", code: "const [count, setCount] = useState(0);\nreturn <button onClick={() => setCount(count + 1)}>{count}</button>;" },
            { q: "What is useEffect used for?", a: "Running side effects after render, such as fetching data or setting a timer. The dependency array controls when it runs.", code: "useEffect(() => {\n  fetch('/api/courses')\n    .then((res) => res.json())\n    .then(setCourses);\n}, []); // runs once after the first render" },
            { q: "What happens if you leave out the dependency array?", a: "The effect runs after every render, which can cause extra network calls or loops." },
            { q: "What are the rules of hooks?", a: "Call hooks only at the top level of a component or custom hook, never inside loops, conditions or normal functions." },
            { q: "What is a custom hook?", a: "Your own function starting with 'use' that reuses hook logic, such as useFetch for loading data." },
          ],
        },
      ],
    },
    {
      h2: "Lists, forms and routing",
      body: [
        {
          qa: [
            { q: "Why do lists need keys?", a: "Keys help React track which item changed. Use a stable id, not the array index, when items can be added, removed or reordered.", code: "{students.map((s) => <li key={s.id}>{s.name}</li>)}" },
            { q: "What is a controlled input?", a: "An input whose value comes from state and updates through onChange, so React is the single source of truth." },
            { q: "How do you share state between components?", a: "Lift the state up to their nearest common parent and pass it down as props. For app-wide data, use context or a state library." },
            { q: "How is routing done in React?", a: "With a router library such as React Router, or the built-in routing of a framework like Next.js." },
          ],
        },
      ],
    },
    {
      h2: "Step-up questions",
      body: [
        {
          qa: [
            { q: "What is React.memo / useMemo used for?", a: "Avoiding unnecessary re-renders or recalculations when inputs have not changed. Use them only when there is a real performance problem." },
            { q: "What is the difference between React and Next.js?", a: "React is a UI library. Next.js is a framework built on React that adds routing, server rendering and other features useful for SEO and speed." },
          ],
        },
        "Revise JavaScript first: [JavaScript interview questions](/guides/javascript-interview-questions-for-freshers). For the back end, see [Node.js and Express interview questions](/guides/node-js-interview-questions-for-freshers).",
      ],
    },
  ],
  faq: [
    { q: "Do I need to know class components?", a: "Mostly function components and hooks are used today, but knowing that class components exist helps with older code." },
    { q: "What live tasks are common?", a: "A counter, a to-do list, a search filter, or fetching data from an API and showing it in a list." },
    { q: "Should I learn TypeScript too?", a: "It is a plus. Learn React with JavaScript first, then add TypeScript." },
  ],
  courses: ["mern-stack"],
  course: "AI-Integrated MERN Stack",
};
