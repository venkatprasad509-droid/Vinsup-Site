export default {
  slug: "data-science-interview-questions",
  title: "Data science interview questions for freshers",
  card: "Statistics, Python, SQL, machine learning and project questions, with short answers.",
  category: "Interview questions",
  seo: {
    title: "Data Science Interview Questions for Freshers | Vinsup",
    description: "Data science interview questions for freshers with simple answers: statistics, Python and pandas, SQL, machine learning basics, model evaluation and projects.",
    keywords: "data science interview questions, data science interview questions for freshers, data scientist interview questions and answers",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Fresher data science interviews usually cover five areas: statistics, Python with pandas, SQL, machine learning basics and your own projects. Expect to explain one project end to end: the problem, the data, the model you chose, how you measured it and what you would improve.",
  sections: [
    {
      h2: "Statistics",
      body: [
        {
          qa: [
            { q: "What is the difference between mean and median?", a: "The mean is the average. The median is the middle value when sorted. The median is better when there are outliers, like a few very high salaries." },
            { q: "What is standard deviation?", a: "A measure of how spread out values are around the mean. A small standard deviation means values are close together." },
            { q: "What is a p-value?", a: "The probability of seeing results at least this extreme if there were really no effect. A small p-value (often below 0.05) suggests the effect is unlikely to be random chance." },
            { q: "What is the difference between correlation and causation?", a: "Correlation means two things move together. Causation means one causes the other. Ice-cream sales and drowning both rise in summer, but one does not cause the other." },
            { q: "What is a normal distribution?", a: "A bell-shaped distribution where most values are near the mean and fewer are far away, symmetric on both sides." },
          ],
        },
      ],
    },
    {
      h2: "Python and pandas",
      body: [
        {
          qa: [
            { q: "How do you find and fill missing values in pandas?", a: "Use isnull().sum() to count them and fillna() or dropna() to handle them.", code: "df.isnull().sum()\ndf['age'] = df['age'].fillna(df['age'].median())" },
            { q: "How do you group and summarise data?", a: "Use groupby with an aggregate function.", code: "df.groupby('city')['sales'].sum().sort_values(ascending=False)" },
            { q: "What is the difference between a list and a NumPy array?", a: "A list can hold mixed types and is slower for maths. A NumPy array holds one type and does fast vector maths." },
            { q: "How do you merge two DataFrames?", a: "Use merge on a common column, like a SQL join.", code: "orders.merge(customers, on='customer_id', how='left')" },
          ],
        },
      ],
    },
    {
      h2: "Machine learning",
      body: [
        {
          qa: [
            { q: "What is the difference between supervised and unsupervised learning?", a: "Supervised learning uses labelled data to predict an answer, like house prices. Unsupervised learning finds groups or patterns without labels, like customer segments." },
            { q: "What is overfitting and how do you prevent it?", a: "The model learns the training data too well, including noise, and does badly on new data. Use more data, simpler models, regularisation and cross-validation." },
            { q: "Why split data into train and test sets?", a: "To check how the model performs on data it has never seen, which is how it will be used in real life." },
            { q: "What are precision and recall?", a: "Precision: of the items predicted positive, how many were right. Recall: of the real positives, how many the model found. Fraud detection usually cares a lot about recall." },
            { q: "When would you use logistic regression?", a: "For yes/no predictions, such as whether a customer will leave, when you also want an easy-to-explain model." },
          ],
        },
      ],
    },
    {
      h2: "Projects and AI",
      body: [
        {
          qa: [
            { q: "Walk me through one of your projects.", a: "Use this order: the business question, the data source, cleaning steps, the model and why, the metric and result, and what you would do next. Keep it to two minutes." },
            { q: "How have you used generative AI tools?", a: "Be honest and specific, for example using an AI assistant to draft code that you then tested and fixed, or building a small app that calls a language model API." },
            { q: "What is a large language model?", a: "A model trained on large amounts of text to predict the next word, which lets it answer questions, summarise and write. ChatGPT, Gemini and Claude are examples." },
          ],
        },
        "Brush up on SQL too: see [SQL interview questions](/guides/sql-interview-questions-for-freshers) and [Python interview questions](/guides/python-interview-questions-for-freshers).",
      ],
    },
  ],
  faq: [
    { q: "Is there a coding test in data science interviews?", a: "Often, yes. Expect pandas or SQL tasks, and sometimes a small take-home project." },
    { q: "How much maths is asked?", a: "For freshers, mostly basic statistics and probability, plus understanding how common models work." },
    { q: "What projects impress interviewers?", a: "Projects with a clear business question, honest results and a well-written GitHub README. See data science projects for beginners." },
  ],
  courses: ["data-verse-pro"],
  course: "Data Science with Gen AI",
};
