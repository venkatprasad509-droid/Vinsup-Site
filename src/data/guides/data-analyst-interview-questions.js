export default {
  slug: "data-analyst-interview-questions",
  title: "Data analyst interview questions for freshers",
  card: "Questions on data cleaning, statistics, Excel, SQL, dashboards and your projects, with answers.",
  category: "Interview questions",
  seo: {
    title: "Data Analyst Interview Questions for Freshers | Vinsup",
    description: "Data analyst interview questions for freshers with simple answers: data cleaning, statistics, Excel, SQL, Power BI, case questions and project questions.",
    keywords: "data analyst interview questions for freshers, data analyst interview questions and answers, data analytics interview questions",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Data analyst interviews usually mix four things: concept questions (cleaning, statistics), tool questions (Excel, SQL, Power BI), a small case or task, and questions about your projects. The best answers are short, use an example, and show how you think about the business, not only the tool.",
  sections: [
    {
      h2: "Concepts",
      body: [
        {
          qa: [
            { q: "What does a data analyst do?", a: "Collects, cleans and analyses data to answer business questions, and shares the results through reports and dashboards." },
            { q: "What steps do you follow in an analysis?", a: "Understand the question, collect data, clean it, explore it, analyse, visualise, and explain the findings with a recommendation." },
            { q: "How do you handle missing values?", a: "First find why they are missing. Then remove the rows, fill them (with average, median or a default), or flag them, depending on how much is missing and how it affects the result." },
            { q: "What is an outlier and how do you treat it?", a: "A value far from the others. Check if it is an error or real. Fix errors; keep real outliers but note their effect, or analyse them separately." },
            { q: "Mean, median and mode: when do you use median?", a: "Use median when data has extreme values, like salaries, because the mean gets pulled by a few very large numbers." },
            { q: "What is the difference between correlation and causation?", a: "Correlation means two things move together. Causation means one causes the other. Ice-cream sales and AC sales rise together in summer, but one doesn't cause the other." },
          ],
        },
      ],
    },
    {
      h2: "Tools",
      body: [
        {
          qa: [
            { q: "VLOOKUP or XLOOKUP?", a: "XLOOKUP is newer and more flexible: it can look left, returns exact matches by default and handles missing values. VLOOKUP still appears in older files." },
            { q: "What is a pivot table used for?", a: "Summarising large data quickly, for example total sales by region and month, without formulas." },
            { q: "Write a SQL query for monthly sales.", a: "Group by month.", code: "SELECT DATE_FORMAT(order_date, '%Y-%m') AS month,\n       SUM(amount) AS sales\nFROM orders\nGROUP BY month\nORDER BY month;" },
            { q: "What makes a good dashboard?", a: "It answers a few clear questions, shows the most important number first, uses simple charts, and lets users filter what they need." },
            { q: "What is a KPI?", a: "A key performance indicator: a number that shows if a goal is being met, like monthly revenue or customer churn rate." },
          ],
        },
        "More tool questions: [SQL](/guides/sql-interview-questions-for-freshers), [Excel](/guides/excel-interview-questions) and [Power BI](/guides/power-bi-interview-questions).",
      ],
    },
    {
      h2: "Case and project questions",
      body: [
        {
          qa: [
            { q: "Sales dropped 20% last month. How would you find out why?", a: "Check the data is correct first. Then break sales down by region, product, channel and customer type to see where the drop is. Compare with last year, and check events like price changes, stock issues or competitor offers." },
            { q: "Explain one of your projects.", a: "Use four parts: the question, the data and tools, what you found, and what you would recommend. Keep it to two minutes." },
            { q: "What was the hardest part of your project?", a: "Usually cleaning or understanding the data. Explain the specific issue and how you solved it." },
            { q: "How do you explain results to non-technical people?", a: "Start with the answer in one sentence, show one simple chart, and give one action they can take." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "What do data analyst interviews focus on for freshers?", a: "SQL, Excel, basic statistics, one dashboard tool and your projects." },
    { q: "Will there be a practical test?", a: "Often yes: an Excel task, SQL queries or a small dashboard to build." },
    { q: "How should I prepare?", a: "Practise queries daily, rebuild your projects from scratch, and explain them aloud." },
  ],
  courses: ["data-analytics"],
  course: "AI-Ready Data Analytics",
};
