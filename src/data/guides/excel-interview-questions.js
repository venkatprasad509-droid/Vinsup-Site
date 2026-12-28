export default {
  slug: "excel-interview-questions",
  title: "Excel interview questions for freshers",
  card: "Formulas, lookups, pivot tables, cleaning and shortcuts that interviewers ask about most.",
  category: "Interview questions",
  seo: {
    title: "Excel Interview Questions for Freshers With Answers | Vinsup",
    description: "Excel interview questions for freshers with answers: VLOOKUP vs XLOOKUP, INDEX MATCH, pivot tables, IF, COUNTIFS, data cleaning and shortcuts.",
    keywords: "excel interview questions, excel interview questions for freshers, advanced excel interview questions, excel formulas for interview",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Excel interviews for analyst, MIS and accounts roles usually test lookups (VLOOKUP, XLOOKUP, INDEX-MATCH), conditional formulas (IF, SUMIFS, COUNTIFS), pivot tables, data cleaning and charts. Many give a short practical task, so practise on real files, not only by reading.",
  sections: [
    {
      h2: "Formulas",
      body: [
        {
          qa: [
            { q: "What is the difference between VLOOKUP and XLOOKUP?", a: "VLOOKUP looks only to the right and needs a column number. XLOOKUP can look in any direction, uses exact match by default, and can return a custom value if nothing is found.", code: "=XLOOKUP(A2, Products!A:A, Products!C:C, \"Not found\")" },
            { q: "Why use INDEX-MATCH?", a: "It looks up in any direction and works in older Excel versions without XLOOKUP.", code: "=INDEX(C:C, MATCH(A2, A:A, 0))" },
            { q: "How do you sum with conditions?", a: "Use SUMIFS (and COUNTIFS for counting).", code: "=SUMIFS(D:D, B:B, \"Coimbatore\", C:C, \">=\"&DATE(2026,1,1))" },
            { q: "What is the difference between relative and absolute references?", a: "A1 changes when copied; $A$1 stays fixed. Mixed references like $A1 fix only the column." },
            { q: "How do you handle errors in formulas?", a: "Wrap them in IFERROR, and fix the cause if possible.", code: "=IFERROR(B2/C2, 0)" },
          ],
        },
      ],
    },
    {
      h2: "Data work",
      body: [
        {
          qa: [
            { q: "How do you remove duplicates?", a: "Data → Remove Duplicates, or the UNIQUE function in newer Excel. Check which columns define a duplicate first." },
            { q: "How do you clean text data?", a: "TRIM removes extra spaces, PROPER/UPPER/LOWER fix case, and Text to Columns or TEXTSPLIT separates values." },
            { q: "What is a pivot table?", a: "A tool that summarises data by dragging fields into rows, columns, values and filters, for example sales by region and month." },
            { q: "What is conditional formatting?", a: "Automatic colours based on rules, such as highlighting sales below target in red." },
            { q: "What is data validation?", a: "Rules that limit what can be entered in a cell, such as a dropdown list of cities." },
            { q: "What is Power Query in Excel?", a: "A tool to import, clean and combine data with recorded steps that can be refreshed." },
          ],
        },
      ],
    },
    {
      h2: "Practical and shortcut questions",
      body: [
        {
          qa: [
            { q: "Name a few shortcuts you use.", a: "Ctrl+Shift+L (filters), Ctrl+T (table), Ctrl+Arrow (jump to the edge of data), Alt+= (AutoSum), F4 (toggle $ in references)." },
            { q: "Why use Excel Tables (Ctrl+T)?", a: "Ranges grow automatically, formulas copy down, and names make formulas clearer." },
            { q: "What are macros?", a: "Recorded or VBA-written steps that automate repeated tasks." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "What Excel level is expected for freshers?", a: "Lookups, SUMIFS/COUNTIFS, pivot tables, charts and basic cleaning. Advanced roles add Power Query and macros." },
    { q: "Will there be an Excel test?", a: "Often yes for analyst, MIS and accounts roles. You may get a file and 20 to 30 minutes to answer questions." },
    { q: "Is Excel still important with Power BI?", a: "Yes. Most analysts use both. See [Power BI vs Excel](/guides/power-bi-vs-excel)." },
  ],
  courses: ["data-analytics"],
  course: "AI-Ready Data Analytics",
};
