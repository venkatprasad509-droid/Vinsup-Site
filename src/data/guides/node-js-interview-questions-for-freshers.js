export default {
  slug: "node-js-interview-questions-for-freshers",
  title: "Node.js and Express interview questions for freshers",
  card: "The event loop, async code, Express routes, middleware, REST APIs and MongoDB basics.",
  category: "Interview questions",
  seo: {
    title: "Node.js & Express Interview Questions for Freshers | Vinsup",
    description: "Node.js and Express interview questions for freshers with simple answers and code: event loop, async/await, modules, routes, middleware, REST APIs, JWT and MongoDB.",
    keywords: "node js interview questions, node js interview questions for freshers, express js interview questions, mern stack interview questions",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Fresher Node.js interviews check that you understand how Node handles many requests with one thread, how async code works, how to build routes and middleware in Express, how REST APIs are designed and how to store data in MongoDB. Expect to write a small API endpoint.",
  sections: [
    {
      h2: "Node.js basics",
      body: [
        {
          qa: [
            { q: "What is Node.js?", a: "A runtime that runs JavaScript outside the browser, mostly used for servers and tools." },
            { q: "What is the event loop?", a: "The mechanism that lets Node handle many tasks on one thread. Slow work like file or network access runs in the background, and its callback runs when it finishes." },
            { q: "Why should you not block the event loop?", a: "Heavy synchronous work, like a huge loop, stops Node from answering any other request until it finishes." },
            { q: "What is the difference between require and import?", a: "require is CommonJS, the older Node module system. import is ES modules, the modern standard. Both load code from other files." },
            { q: "What is npm?", a: "Node's package manager, used to install libraries and run scripts listed in package.json." },
          ],
        },
      ],
    },
    {
      h2: "Async code",
      body: [
        {
          qa: [
            { q: "What are callbacks, promises and async/await?", a: "Three ways to handle results that arrive later. Callbacks can nest deeply. Promises chain with then. async/await lets you write async code that reads like normal code." },
            { q: "How do you handle errors with async/await?", a: "Wrap the awaited calls in try/catch.", code: "async function getUser(id) {\n  try {\n    return await User.findById(id);\n  } catch (err) {\n    console.error(err);\n    throw err;\n  }\n}" },
            { q: "What does Promise.all do?", a: "Runs several promises at the same time and waits for all of them. It fails if any one fails." },
          ],
        },
      ],
    },
    {
      h2: "Express and REST APIs",
      body: [
        {
          qa: [
            { q: "Write a simple Express route.", a: "Create an app, add a route, and start listening.", code: "const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.get('/api/courses', async (req, res) => {\n  const courses = await Course.find();\n  res.json(courses);\n});\n\napp.listen(5000);" },
            { q: "What is middleware?", a: "A function that runs between the request and the response, for example to log requests, parse JSON or check login. It calls next() to pass control on." },
            { q: "What are the main HTTP methods in REST?", a: "GET reads, POST creates, PUT or PATCH updates, DELETE removes." },
            { q: "What status codes should you know?", a: "200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Server Error." },
            { q: "How does JWT login work?", a: "After a correct login, the server sends a signed token. The client sends it with later requests, and the server checks the signature before allowing access." },
            { q: "What is CORS?", a: "A browser rule that blocks requests to a different domain unless that server allows it. In Express, the cors package sets the allowed origins." },
          ],
        },
      ],
    },
    {
      h2: "MongoDB",
      body: [
        {
          qa: [
            { q: "What is the difference between SQL and MongoDB?", a: "SQL databases store rows in tables with a fixed schema. MongoDB stores flexible JSON-like documents in collections." },
            { q: "What is Mongoose?", a: "A library that adds schemas, validation and easy queries on top of MongoDB for Node.js apps." },
            { q: "Why keep secrets in environment variables?", a: "So passwords and keys are not stored in the code or pushed to GitHub. Load them from a .env file that is never committed." },
          ],
        },
        "Practise the front end too with [React interview questions](/guides/react-interview-questions-for-freshers).",
      ],
    },
  ],
  faq: [
    { q: "Is Node.js single-threaded?", a: "Your JavaScript runs on one main thread, but Node uses background threads for things like file access, so it can still handle many requests." },
    { q: "What small task might I be asked to build?", a: "A CRUD API for something simple, like students or products, with validation and proper status codes." },
    { q: "Do I need to know deployment?", a: "It helps. Being able to deploy your API to a cloud host shows you can finish a project." },
  ],
  courses: ["mern-stack"],
  course: "AI-Integrated MERN Stack",
};
