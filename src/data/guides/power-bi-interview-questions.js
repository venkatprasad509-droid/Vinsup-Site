export default {
  slug: "power-bi-interview-questions",
  title: "Power BI interview questions for freshers",
  card: "Power BI basics, data modelling, DAX and service questions, with clear answers and examples.",
  category: "Interview questions",
  seo: {
    title: "Power BI Interview Questions for Freshers | Vinsup",
    description: "Power BI interview questions for freshers with simple answers: Power Query, data modelling, star schema, DAX measures vs calculated columns, CALCULATE and more.",
    keywords: "power bi interview questions, power bi interview questions for freshers, dax interview questions, power bi questions and answers",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Power BI interviews usually test four areas: Power Query (cleaning data), data modelling (relationships and star schema), DAX (measures and CALCULATE) and Power BI Service (publishing, refresh and security). Be ready to explain a report you built and why you designed it that way.",
  sections: [
    {
      h2: "Basics",
      body: [
        {
          qa: [
            { q: "What is Power BI?", a: "Microsoft's tool for connecting to data, cleaning it, modelling it and building interactive reports and dashboards." },
            { q: "What are the main parts of Power BI?", a: "Power BI Desktop (build reports), Power BI Service (publish and share online) and Power BI Mobile (view reports on phones)." },
            { q: "What is the difference between a report and a dashboard?", a: "A report can have many pages and is fully interactive. A dashboard in Power BI Service is a single page of pinned visuals from one or more reports." },
            { q: "What is Power Query?", a: "The tool for getting and cleaning data: changing types, removing columns, merging and appending tables. Each step is recorded and repeated on refresh." },
            { q: "Import vs DirectQuery?", a: "Import loads data into Power BI, which is fast. DirectQuery reads from the source each time, which keeps data current but can be slower." },
          ],
        },
      ],
    },
    {
      h2: "Data modelling",
      body: [
        {
          qa: [
            { q: "What is a star schema?", a: "A model with one central fact table (like sales) linked to dimension tables (like date, product, customer). It is simple and works best in Power BI." },
            { q: "What is cardinality?", a: "The type of relationship between tables: one-to-many, one-to-one or many-to-many. One-to-many is the most common." },
            { q: "Why do we need a date table?", a: "Time intelligence functions like year-to-date need a continuous date table marked as a date table." },
            { q: "What is cross-filter direction?", a: "Which way filters flow across a relationship. Single direction (from dimension to fact) is usually safest." },
          ],
        },
      ],
    },
    {
      h2: "DAX",
      body: [
        {
          qa: [
            { q: "Measure vs calculated column?", a: "A calculated column is computed for each row and stored. A measure is calculated when used in a visual, based on the current filters. Use measures for totals and ratios." },
            { q: "What does CALCULATE do?", a: "It evaluates an expression with changed filters. It is the most important DAX function.", code: "Chennai Sales = CALCULATE([Total Sales], Customers[City] = \"Chennai\")" },
            { q: "SUM vs SUMX?", a: "SUM adds a single column. SUMX goes row by row and adds the result of an expression.", code: "Revenue = SUMX(Sales, Sales[Qty] * Sales[Price])" },
            { q: "How do you calculate sales growth versus last year?", a: "Use SAMEPERIODLASTYEAR with DIVIDE to avoid divide-by-zero errors.", code: "Sales LY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date]))\nGrowth % = DIVIDE([Total Sales] - [Sales LY], [Sales LY])" },
            { q: "What is filter context?", a: "The set of filters applied to a calculation from slicers, visuals and rows. The same measure gives different results in different contexts." },
          ],
        },
      ],
    },
    {
      h2: "Service and security",
      body: [
        {
          qa: [
            { q: "How do you refresh data automatically?", a: "Publish to Power BI Service and set a scheduled refresh. On-premises sources need a data gateway." },
            { q: "What is row-level security?", a: "Rules that show each user only their rows, for example a regional manager sees only their region." },
            { q: "What is a workspace?", a: "A shared area in Power BI Service where a team keeps and manages reports and datasets." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Which Power BI topics matter most in interviews?", a: "Data modelling, DAX measures with CALCULATE, Power Query and how you designed your reports." },
    { q: "Will I have to build a report in the interview?", a: "Some companies give a small task or take-home assignment. Practise building one report end to end." },
    { q: "Is PL-300 needed?", a: "It is a plus, not a must, for freshers. Projects usually matter more." },
  ],
  courses: ["data-analytics"],
  course: "AI-Ready Data Analytics",
};
