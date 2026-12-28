export default {
  slug: "machine-learning-interview-questions",
  title: "Machine learning interview questions for freshers",
  card: "Core ML ideas freshers are asked about: models, metrics, overfitting and feature engineering.",
  category: "Interview questions",
  seo: {
    title: "Machine Learning Interview Questions for Freshers | Vinsup",
    description: "Machine learning interview questions for freshers with simple answers: algorithms, bias and variance, overfitting, metrics, feature engineering and scikit-learn.",
    keywords: "machine learning interview questions, machine learning interview questions for freshers, ml interview questions and answers",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Fresher ML interviews test whether you understand the ideas, not whether you memorised formulas. Know the common algorithms, when to use each, how to measure a model, what overfitting is and how to prepare features. Be ready to show one model you trained yourself.",
  sections: [
    {
      h2: "Algorithms",
      body: [
        {
          qa: [
            { q: "What is linear regression?", a: "A model that predicts a number by fitting a straight-line relationship between inputs and the output, like predicting price from size." },
            { q: "How does a decision tree work?", a: "It splits the data step by step on the feature that best separates the outcomes, ending in leaves that give the prediction. Easy to explain, but can overfit." },
            { q: "What is a random forest?", a: "Many decision trees trained on random samples of data and features. Their votes are combined, which usually makes it more accurate and stable than one tree." },
            { q: "What is k-means clustering?", a: "An unsupervised method that groups data into k clusters by putting each point with its nearest cluster centre." },
            { q: "What is the difference between classification and regression?", a: "Classification predicts a category (spam or not). Regression predicts a number (next month's sales)." },
          ],
        },
      ],
    },
    {
      h2: "Training and evaluation",
      body: [
        {
          qa: [
            { q: "What is the bias-variance trade-off?", a: "High bias means the model is too simple and misses patterns. High variance means it is too complex and fits noise. A good model balances the two." },
            { q: "What is cross-validation?", a: "Splitting the data into several parts and training and testing the model on different combinations, to get a more reliable score." },
            { q: "Which metrics would you use for an imbalanced dataset?", a: "Accuracy can mislead. Use precision, recall, F1 score or ROC-AUC instead." },
            { q: "What is a confusion matrix?", a: "A table showing true positives, false positives, true negatives and false negatives, used to calculate classification metrics." },
            { q: "Show how to train and test a model in scikit-learn.", a: "Split the data, fit the model, then score it on the test set.", code: "from sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nmodel = RandomForestClassifier().fit(X_train, y_train)\nprint(model.score(X_test, y_test))" },
          ],
        },
      ],
    },
    {
      h2: "Features and data",
      body: [
        {
          qa: [
            { q: "What is feature engineering?", a: "Creating useful inputs from raw data, such as turning a date into day of week or month, which can improve a model a lot." },
            { q: "How do you handle categorical data?", a: "Convert it to numbers, for example with one-hot encoding for categories that have no order." },
            { q: "Why scale features?", a: "Models that use distances or gradients, like k-means or logistic regression, work better when features are on similar scales." },
            { q: "What is data leakage?", a: "When information from the answer slips into the training features, so the model looks great in testing but fails in real use." },
          ],
        },
      ],
    },
    {
      h2: "Deep learning and AI basics",
      body: [
        {
          qa: [
            { q: "What is a neural network?", a: "Layers of connected units that learn weights from data. Deep learning uses many layers and powers image recognition and language models." },
            { q: "What is the difference between machine learning and generative AI?", a: "Most ML predicts or classifies. Generative AI creates new content such as text, images or code, usually with large models trained on huge datasets." },
          ],
        },
        "Prepare the wider topics too with [data science interview questions](/guides/data-science-interview-questions).",
      ],
    },
  ],
  faq: [
    { q: "Do I need to know the maths behind every algorithm?", a: "For freshers, knowing the idea, when to use it and how to evaluate it is usually enough. Basic statistics helps a lot." },
    { q: "Which ML library should I learn first?", a: "scikit-learn. It covers most classic algorithms with simple, consistent code." },
    { q: "Will they ask about my projects?", a: "Almost always. Be ready to explain why you chose your model and metric." },
  ],
  courses: ["data-verse-pro"],
  course: "Data Science with Gen AI",
};
