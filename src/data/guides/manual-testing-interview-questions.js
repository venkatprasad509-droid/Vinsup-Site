export default {
  slug: "manual-testing-interview-questions",
  title: "Manual testing interview questions for freshers",
  card: "SDLC, STLC, test cases, bug life cycle, test types and practical questions, with answers.",
  category: "Interview questions",
  seo: {
    title: "Manual Testing Interview Questions for Freshers | Vinsup",
    description: "Manual testing interview questions for freshers with simple answers: SDLC, STLC, test case vs scenario, bug life cycle, severity vs priority, regression and more.",
    keywords: "manual testing interview questions, manual testing interview questions for freshers, software testing interview questions",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Manual testing interviews check your testing basics (SDLC, STLC, test levels and types), how you write test cases and bug reports, the bug life cycle, and practical thinking, such as “how would you test this login page?”. Clear, organised answers with examples matter more than definitions alone.",
  sections: [
    {
      h2: "Basics",
      body: [
        {
          qa: [
            { q: "What is software testing?", a: "Checking that software works as required and finding defects before users do." },
            { q: "What is SDLC and STLC?", a: "SDLC is the software development life cycle (requirements, design, build, test, deploy, maintain). STLC is the testing life cycle inside it (requirement analysis, test planning, test case design, environment setup, execution, closure)." },
            { q: "Verification vs validation?", a: "Verification checks we are building the product right (reviews, walkthroughs). Validation checks we built the right product (actually testing it)." },
            { q: "What are the levels of testing?", a: "Unit, integration, system and acceptance testing." },
            { q: "Functional vs non-functional testing?", a: "Functional tests what the system does (login works). Non-functional tests how well it works (speed, security, usability)." },
          ],
        },
      ],
    },
    {
      h2: "Test cases and bugs",
      body: [
        {
          qa: [
            { q: "Test scenario vs test case?", a: "A scenario is what to test (“check login”). A test case gives exact steps, data and the expected result." },
            { q: "What does a good bug report contain?", a: "A clear title, environment, steps to reproduce, expected result, actual result, screenshots or logs, severity and priority." },
            { q: "Severity vs priority?", a: "Severity is how badly the bug affects the system. Priority is how soon it must be fixed. A spelling mistake in the company name on the home page is low severity but high priority." },
            { q: "Explain the bug life cycle.", a: "New → Assigned → Open → Fixed → Retest → Closed. It can also go to Reopened, Rejected, Duplicate or Deferred." },
            { q: "Regression vs retesting?", a: "Retesting checks that a specific fixed bug is really fixed. Regression testing checks that the fix did not break other features." },
            { q: "Smoke vs sanity testing?", a: "Smoke testing is a quick check that a new build's main functions work. Sanity testing is a narrow check of one area after a small change." },
          ],
        },
      ],
    },
    {
      h2: "Practical questions",
      body: [
        {
          qa: [
            { q: "How would you test a login page?", a: "Valid login; wrong password; unregistered email; empty fields; very long input; password hidden; “forgot password” link; locked account after many failures; works on mobile and different browsers; error messages are clear; SQL injection-like input is rejected." },
            { q: "What are boundary value and equivalence partitioning?", a: "If an age field accepts 18 to 60, boundary values test 17, 18, 60 and 61. Equivalence partitioning tests one value from each group: below 18, 18–60, above 60." },
            { q: "What would you do if a developer says your bug is not a bug?", a: "Check the requirement, reproduce it again with evidence, and discuss calmly. If still unclear, ask the business analyst or product owner." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Do testing interviews include SQL?", a: "Often basic SQL, such as SELECT with WHERE and joins, to check data." },
    { q: "Will they ask automation questions too?", a: "Many companies do, at least basics of Selenium. See [manual vs automation testing](/guides/manual-vs-automation-testing)." },
    { q: "How should I practise?", a: "Write test cases for real apps and practise explaining them aloud." },
  ],
  courses: ["software-testing"],
  course: "Software Testing",
};
