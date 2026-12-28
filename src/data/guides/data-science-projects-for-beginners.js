export default {
  slug: "data-science-projects-for-beginners",
  title: "Data science projects for beginners",
  card: "Seven project ideas, from prediction to a small AI app, and how to present them.",
  category: "Resume and portfolio",
  seo: {
    title: "Data Science Projects for Beginners: 7 Ideas | Vinsup",
    description: "Seven data science project ideas for beginners using Python, machine learning and generative AI, with what each should show and how to present it on GitHub.",
    keywords: "data science projects for beginners, machine learning projects for beginners, data science portfolio projects, ai projects for students",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Choose projects that answer a real question and show the full process: cleaning, exploring, modelling, measuring and explaining. Three to four good projects, including one machine learning model and one small generative AI app, make a strong beginner portfolio.",
  sections: [
    {
      h2: "Seven project ideas",
      body: [
        {
          table: {
            head: ["Project", "What it shows", "Tools"],
            rows: [
              ["House or rent price prediction", "Regression, feature engineering", "pandas, scikit-learn"],
              ["Customer churn prediction", "Classification, handling imbalanced data", "pandas, scikit-learn"],
              ["Customer segmentation", "Clustering and explaining groups", "scikit-learn, charts"],
              ["Sales forecasting", "Time series and seasonality", "pandas, statsmodels"],
              ["Review sentiment analysis", "Text cleaning and NLP", "Python, scikit-learn or a pre-trained model"],
              ["Chat with your PDFs", "Generative AI with your own data (RAG)", "Python, an LLM API"],
              ["Model as a web app", "Deploying a model others can use", "Streamlit or Flask"],
            ],
          },
        },
        "Use free data from Kaggle, data.gov.in or the UCI Machine Learning Repository.",
      ],
    },
    {
      h2: "What every project should include",
      body: [
        {
          steps: [
            { title: "A clear question", text: "For example: which customers are likely to stop using the service?" },
            { title: "Data cleaning", text: "What was missing or wrong and how you fixed it." },
            { title: "Exploration", text: "Three or four charts that explain the data." },
            { title: "Model and metric", text: "Why you chose the model, and an honest score on test data." },
            { title: "Business answer", text: "What the result means and what a company should do." },
          ],
        },
      ],
    },
    {
      h2: "How to present it",
      body: [
        {
          list: [
            "One GitHub repository per project, with a README at the top.",
            "README: question, data source, approach, results, screenshots and how to run it.",
            "Put the best project in your resume and LinkedIn Featured section.",
            "If possible, deploy one project so recruiters can try it in a browser.",
          ],
        },
        "See also [resume for freshers](/guides/resume-for-freshers-it-jobs) and [data science interview questions](/guides/data-science-interview-questions).",
      ],
    },
  ],
  faq: [
    { q: "Are Titanic and Iris projects enough?", a: "They are fine for practice, but recruiters see them everywhere. Pick a dataset and question that is more your own." },
    { q: "Should I include a generative AI project?", a: "Yes, one small, working AI app shows you can use current tools, as long as you can explain how it works." },
    { q: "How long should one project take?", a: "Usually one to three weeks for a beginner, including the README." },
  ],
  courses: ["data-verse-pro"],
  course: "Data Science with Gen AI",
};
