export default {
  slug: "sql-interview-questions-for-freshers",
  title: "SQL interview questions for freshers, with answers",
  card: "The SQL questions freshers are asked most, with short answers and example queries.",
  category: "Interview questions",
  seo: {
    title: "SQL Interview Questions for Freshers With Answers | Vinsup",
    description: "Common SQL interview questions for freshers with simple answers and example queries: joins, GROUP BY, HAVING, keys, subqueries, window functions and more.",
    keywords: "sql interview questions for freshers, sql interview questions and answers, sql queries for interview, sql joins interview questions",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Fresher SQL interviews usually test basic queries, filtering, GROUP BY with HAVING, joins, keys, subqueries and sometimes window functions. Many also ask you to write a query live, such as finding the second highest salary. Practise writing queries by hand, not only reading answers.",
  sections: [
    {
      h2: "Basics",
      body: [
        {
          qa: [
            { q: "What is SQL?", a: "Structured Query Language, used to store, read, change and manage data in relational databases like MySQL, PostgreSQL and SQL Server." },
            { q: "What is the difference between DDL, DML and DQL?", a: "DDL defines structure (CREATE, ALTER, DROP). DML changes data (INSERT, UPDATE, DELETE). DQL reads data (SELECT)." },
            { q: "What is a primary key and a foreign key?", a: "A primary key uniquely identifies each row and cannot be NULL. A foreign key in one table points to the primary key of another table, linking them." },
            { q: "What is the difference between DELETE, TRUNCATE and DROP?", a: "DELETE removes chosen rows and can use WHERE. TRUNCATE removes all rows quickly but keeps the table. DROP removes the whole table." },
            { q: "What is the difference between WHERE and HAVING?", a: "WHERE filters rows before grouping. HAVING filters groups after GROUP BY.", code: "SELECT city, COUNT(*) AS customers\nFROM customers\nWHERE active = 1\nGROUP BY city\nHAVING COUNT(*) > 50;" },
            { q: "What is NULL?", a: "A missing or unknown value. Check it with IS NULL or IS NOT NULL, not with = NULL." },
          ],
        },
      ],
    },
    {
      h2: "Joins",
      body: [
        {
          qa: [
            { q: "What are the types of joins?", a: "INNER JOIN returns matching rows from both tables. LEFT JOIN returns all rows from the left table plus matches. RIGHT JOIN is the opposite. FULL JOIN returns all rows from both (MySQL needs a UNION to do this)." },
            { q: "Write a query to list orders with customer names.", a: "Use an INNER JOIN on the customer id.", code: "SELECT o.order_id, c.name, o.amount\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id;" },
            { q: "Find customers who have never ordered.", a: "Use a LEFT JOIN and keep rows where no order matched.", code: "SELECT c.name\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL;" },
            { q: "What is a self join?", a: "A table joined with itself, for example to show each employee with their manager from the same employees table." },
          ],
        },
      ],
    },
    {
      h2: "Common query tasks",
      body: [
        {
          qa: [
            { q: "Find the second highest salary.", a: "One simple way uses a subquery.", code: "SELECT MAX(salary) AS second_highest\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);" },
            { q: "Find duplicate emails.", a: "Group by the column and keep groups with more than one row.", code: "SELECT email, COUNT(*) AS times\nFROM users\nGROUP BY email\nHAVING COUNT(*) > 1;" },
            { q: "Show the top 3 products by sales.", a: "Sum, sort and limit.", code: "SELECT product, SUM(amount) AS sales\nFROM orders\nGROUP BY product\nORDER BY sales DESC\nLIMIT 3;" },
            { q: "What is a subquery?", a: "A query inside another query, used in WHERE, FROM or SELECT." },
          ],
        },
      ],
    },
    {
      h2: "Step-up questions",
      body: [
        {
          qa: [
            { q: "What are window functions?", a: "Functions that calculate across related rows without collapsing them into one, using OVER(). Examples: ROW_NUMBER, RANK, DENSE_RANK, LAG, running totals." },
            { q: "What is the difference between RANK and DENSE_RANK?", a: "Both give equal values the same rank. RANK skips numbers after a tie (1, 1, 3); DENSE_RANK does not (1, 1, 2).", code: "SELECT name, salary,\n       DENSE_RANK() OVER (ORDER BY salary DESC) AS salary_rank\nFROM employees;" },
            { q: "What is an index?", a: "A structure that helps the database find rows faster, like a book index. It speeds up reads but adds some cost to inserts and updates." },
            { q: "What is normalization?", a: "Organising tables to reduce repeated data and update problems, usually up to third normal form (3NF)." },
            { q: "What is a CTE?", a: "A Common Table Expression: a named temporary result created with WITH, which makes long queries easier to read." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Which SQL topics are most important for freshers?", a: "SELECT with WHERE, GROUP BY with HAVING, joins, subqueries and basic window functions." },
    { q: "Which database should I practise on?", a: "MySQL or PostgreSQL. The core SQL is nearly the same in both." },
    { q: "How do I practise SQL for interviews?", a: "Write queries daily on sample tables, then try timed problems on practice sites like HackerRank or LeetCode." },
  ],
  courses: ["data-analytics", "python-with-database"],
  course: "AI-Ready Data Analytics",
};
