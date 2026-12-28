export default {
  slug: "generative-ai-for-beginners",
  title: "Generative AI for beginners: what to learn first",
  card: "What generative AI is, the skills that matter for jobs, and a simple learning order.",
  category: "Roadmaps",
  seo: {
    title: "Generative AI for Beginners: What to Learn First | Vinsup",
    description: "A simple guide to generative AI for beginners: what it is, how large language models work, prompt skills, building with AI APIs, and a step-by-step learning order.",
    keywords: "generative ai for beginners, gen ai course, learn generative ai, generative ai course in coimbatore, what is generative ai",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Generative AI is AI that creates new text, images, code or audio. To use it in a job, learn in this order: how it works and its limits, how to write clear prompts, Python basics, calling an AI model from code through an API, and connecting a model to your own documents. Build two or three small projects along the way.",
  sections: [
    {
      h2: "What generative AI is, simply",
      body: [
        "Tools like ChatGPT, Gemini and Claude are built on large language models (LLMs). An LLM is trained on huge amounts of text to predict the next word. Because it has seen so much writing, it can answer questions, summarise, translate and write code.",
        "Image tools work in a similar way with pictures. The result can look very confident even when it is wrong, so checking the output is a core skill.",
      ],
    },
    {
      h2: "Skills that matter for jobs",
      body: [
        {
          table: {
            head: ["Skill", "Who needs it"],
            rows: [
              ["Clear prompting and checking answers", "Everyone: marketers, analysts, designers, developers"],
              ["Using AI inside work tools", "Analysts (Excel, Power BI), marketers (content, ads), designers (Figma, Canva)"],
              ["Python and calling AI APIs", "Developers and data scientists"],
              ["Retrieval-augmented generation (RAG)", "Developers building chatbots on company data"],
              ["Evaluation and safety", "Anyone shipping AI features to users"],
            ],
          },
        },
      ],
    },
    {
      h2: "A learning order for beginners",
      body: [
        {
          steps: [
            { title: "Understand the basics", text: "What LLMs are, what tokens are, why models make mistakes (hallucinations), and what data you should never paste into them." },
            { title: "Prompting", text: "Give a role, the task, context, examples and the format you want. Then check and improve the answer." },
            { title: "Python basics", text: "Variables, lists, dictionaries, functions and reading files. See the Python developer roadmap." },
            { title: "Call a model from code", text: "Use an AI provider's API to send a prompt and use the reply in a small script." },
            { title: "Work with your own data", text: "Learn embeddings and RAG to let a model answer from your PDFs or notes." },
            { title: "Build projects", text: "A study-notes chatbot, a resume feedback tool or an email summariser." },
          ],
        },
      ],
    },
    {
      h2: "Common beginner mistakes",
      body: [
        {
          list: [
            "Trusting answers without checking facts, numbers and code.",
            "Pasting private or company data into public tools.",
            "Collecting certificates without building anything.",
            "Skipping the basics of Python and data, which every serious AI role needs.",
          ],
        },
        "Want to go deeper? Read [how to become a data scientist](/guides/how-to-become-a-data-scientist) and [how to become an AI automation engineer](/guides/how-to-become-an-ai-automation-engineer).",
      ],
    },
  ],
  faq: [
    { q: "Do I need coding to learn generative AI?", a: "Not to use AI tools well. To build AI apps or work as a developer or data scientist, you need Python." },
    { q: "Is prompt engineering a job by itself?", a: "Rarely on its own. It is a skill that most roles now use, alongside the main skills of that job." },
    { q: "How long does it take to learn the basics?", a: "Using AI tools well takes a few weeks of practice. Building AI apps with Python usually takes a few months." },
  ],
  courses: ["data-verse-pro", "ai-automation-engineering"],
  course: "Data Science with Gen AI",
};
