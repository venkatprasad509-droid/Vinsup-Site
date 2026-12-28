export default {
  slug: "data-analyst-projects-for-beginners",
  title: "Data analyst projects for beginners",
  card: "Eight project ideas with the questions to answer, the tools to use and how to present them.",
  category: "Resume and portfolio",
  seo: {
    title: "Data Analyst Projects for Beginners: 8 Ideas | Vinsup",
    description: "Eight data analyst project ideas for beginners using Excel, SQL, Power BI and Python, with the business questions to answer and how to present them on GitHub.",
    keywords: "data analyst projects for beginners, data analytics projects, power bi projects for beginners, sql projects for data analyst",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Pick projects that answer a clear business question, not just “analyse this dataset”. Use free public data from sites like Kaggle or government open data portals, show cleaning, analysis and a dashboard, and write a short README with your findings. Three good projects using Excel, SQL and Power BI or Python are enough to start applying.",
  sections: [
    {
      h2: "Eight project ideas",
      body: [
        {
          table: {
            head: ["Project", "Question to answer", "Tools"],
            rows: [
              ["Retail sales analysis", "Which products, months and regions drive sales?", "Excel, Power BI"],
              ["Customer churn", "Which customers stop buying, and why?", "SQL, Python"],
              ["Hospital visits", "When are clinics busiest, and where are waits longest?", "Excel, Power BI"],
              ["E-commerce funnel", "Where do shoppers drop off before buying?", "SQL, Power BI"],
              ["HR attrition", "Which factors relate to employees leaving?", "Python, Power BI"],
              ["Bank transactions", "What spending patterns and unusual transactions appear?", "SQL, Python"],
              ["Food delivery ratings", "What affects restaurant ratings and delivery time?", "Excel, Python"],
              ["Public data project", "Pick an Indian open dataset, like rainfall or crop yield, and find a trend", "Python, Power BI"],
            ],
          },
        },
      ],
    },
    {
      h2: "What each project should show",
      body: [
        {
          steps: [
            { title: "The question", text: "One clear business question at the top." },
            { title: "Cleaning", text: "What was wrong with the data and how you fixed it." },
            { title: "Analysis", text: "Queries, formulas or code that answer the question." },
            { title: "Dashboard or charts", text: "A few clear visuals, not twenty." },
            { title: "Findings", text: "Three insights and one recommendation in plain words." },
          ],
        },
      ],
    },
    {
      h2: "How to present on GitHub",
      body: [
        "Create one repository per project with a README containing: the question, data source, tools, a screenshot of the dashboard, the key findings, and how to open the files. Link the repository on your resume and LinkedIn. See [resume for freshers](/guides/resume-for-freshers-it-jobs).",
      ],
    },
  ],
  faq: [
    { q: "Where can I find free datasets?", a: "Kaggle, data.gov.in and other open data portals, and sample databases that come with MySQL or Power BI." },
    { q: "How many projects do I need?", a: "Three good projects that use different tools are enough to start applying." },
    { q: "Can I use course projects in my portfolio?", a: "Yes, but add your own twist, such as a different question or dataset, so it stands out." },
  ],
  courses: ["data-analytics"],
  course: "AI-Ready Data Analytics",
};
