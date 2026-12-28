// Career guides: one file per page. To add a page, create its file here and add it to this list.
//
// Text can use **bold** and [link text](/path). A section is { h2, body: [...] }, and each item of
// `body` is a paragraph (string) or one of:
//   { list: [...] }   { steps: [{ title, text }] }   { table: { head, rows } }   { quote: "..." }
//   { code: "..." }   { qa: [{ q, a, code? }] }  (interview questions)
//   { placements: [roles] }  real placements from the Placements sheet ([] = every role)
//
// `courses` lists course slugs; the page then ends with a "How Vinsup can help" section linking them.
// Use only facts that are true for Vinsup, and no invented student stories or numbers.

// Get a job
import freshersCoimbatore from "./it-jobs-for-freshers-in-coimbatore.js";
import careerGap from "./career-gap-it-jobs.js";
import noExperience from "./job-after-graduation-with-no-experience.js";
import nonItToIt from "./non-it-to-it-career-switch.js";
import internshipCoimbatore from "./internship-in-coimbatore.js";
import workFromHome from "./work-from-home-it-jobs-for-freshers.js";
// Choose a career
import withoutCoding from "./it-jobs-without-coding.js";
import dataAnalystCareer from "./is-data-analyst-a-good-career.js";
import digitalMarketingCareer from "./is-digital-marketing-a-good-career.js";
import uiUxCareer from "./is-ui-ux-design-a-good-career.js";
import testingCareer from "./is-software-testing-a-good-career.js";
import scienceVsAnalytics from "./data-science-vs-data-analytics.js";
import mernVsPython from "./mern-stack-vs-python-full-stack.js";
import manualVsAutomation from "./manual-vs-automation-testing.js";
import uiVsUx from "./ui-vs-ux-design.js";
import powerBiVsExcel from "./power-bi-vs-excel.js";
import afterBcom from "./best-course-after-bcom-for-job.js";
import after12th from "./it-courses-after-12th.js";
import analystWithoutCoding from "./data-analyst-without-coding.js";
import aiAndAnalysts from "./will-ai-replace-data-analysts.js";
import powerBiEasy from "./is-power-bi-easy-to-learn.js";
import dataScienceCareer from "./is-data-science-a-good-career.js";
import mernCareer from "./is-mern-stack-a-good-career.js";
import aiAndMarketers from "./will-ai-replace-digital-marketers.js";
import aiAndDesigners from "./will-ai-replace-ui-ux-designers.js";
// Roadmaps
import becomeDataAnalyst from "./how-to-become-a-data-analyst.js";
import becomeDataScientist from "./how-to-become-a-data-scientist.js";
import becomeFullStack from "./how-to-become-a-full-stack-developer.js";
import becomeUiUx from "./how-to-become-a-ui-ux-designer.js";
import becomeGraphic from "./how-to-become-a-graphic-designer.js";
import becomeDigitalMarketer from "./how-to-become-a-digital-marketer.js";
import becomeTester from "./how-to-become-a-software-tester.js";
import becomeDevops from "./how-to-become-a-devops-engineer.js";
import becomeCyber from "./how-to-become-a-cyber-security-analyst.js";
import becomeEthicalHacker from "./how-to-become-an-ethical-hacker.js";
import becomeMobile from "./how-to-become-a-mobile-app-developer.js";
import becomePython from "./how-to-become-a-python-developer.js";
import becomeAiAutomation from "./how-to-become-an-ai-automation-engineer.js";
import genAiBeginners from "./generative-ai-for-beginners.js";
import aiForDevelopers from "./ai-tools-for-developers.js";
import aiForMarketing from "./ai-tools-for-digital-marketing.js";
import aiForDesigners from "./ai-tools-for-ui-ux-designers.js";
import aiForAnalysts from "./ai-tools-for-data-analysts.js";
// Interview questions
import prepareInterview from "./how-to-prepare-for-interview-as-a-fresher.js";
import hrQuestions from "./hr-interview-questions-for-freshers.js";
import aptitude from "./aptitude-test-preparation-for-it-jobs.js";
import sqlQuestions from "./sql-interview-questions-for-freshers.js";
import dataAnalystQuestions from "./data-analyst-interview-questions.js";
import powerBiQuestions from "./power-bi-interview-questions.js";
import excelQuestions from "./excel-interview-questions.js";
import pythonQuestions from "./python-interview-questions-for-freshers.js";
import javascriptQuestions from "./javascript-interview-questions-for-freshers.js";
import testingQuestions from "./manual-testing-interview-questions.js";
import digitalMarketingQuestions from "./digital-marketing-interview-questions.js";
import uiUxQuestions from "./ui-ux-designer-interview-questions.js";
import dataScienceQuestions from "./data-science-interview-questions.js";
import mlQuestions from "./machine-learning-interview-questions.js";
import reactQuestions from "./react-interview-questions-for-freshers.js";
import nodeQuestions from "./node-js-interview-questions-for-freshers.js";
// Resume and portfolio
import resume from "./resume-for-freshers-it-jobs.js";
import linkedin from "./linkedin-profile-for-freshers.js";
import uiUxPortfolio from "./ui-ux-portfolio-for-freshers.js";
import dataProjects from "./data-analyst-projects-for-beginners.js";
import dataScienceProjects from "./data-science-projects-for-beginners.js";
import mernProjects from "./mern-stack-projects-for-beginners.js";

// Headings on the guides page, in this order.
export const CATEGORIES = ["Get a job", "Choose a career", "Roadmaps", "Interview questions", "Resume and portfolio"];

const guides = [
  freshersCoimbatore, careerGap, noExperience, nonItToIt, internshipCoimbatore, workFromHome,
  withoutCoding, dataAnalystCareer, digitalMarketingCareer, uiUxCareer, testingCareer, scienceVsAnalytics,
  mernVsPython, manualVsAutomation, uiVsUx, powerBiVsExcel, afterBcom, after12th, analystWithoutCoding,
  aiAndAnalysts, powerBiEasy, dataScienceCareer, mernCareer, aiAndMarketers, aiAndDesigners,
  becomeDataAnalyst, becomeDataScientist, becomeFullStack, becomeUiUx, becomeGraphic, becomeDigitalMarketer,
  becomeTester, becomeDevops, becomeCyber, becomeEthicalHacker, becomeMobile, becomePython, becomeAiAutomation,
  genAiBeginners, aiForDevelopers, aiForMarketing, aiForDesigners, aiForAnalysts,
  prepareInterview, hrQuestions, aptitude, sqlQuestions, dataAnalystQuestions, powerBiQuestions, excelQuestions,
  pythonQuestions, javascriptQuestions, testingQuestions, digitalMarketingQuestions, uiUxQuestions,
  dataScienceQuestions, mlQuestions, reactQuestions, nodeQuestions,
  resume, linkedin, uiUxPortfolio, dataProjects, dataScienceProjects, mernProjects,
];

export const guidePath = (guide) => `/guides/${guide.slug}`;

// Short link text for the header menu: the title before any ":" or ", with ...".
// Interview links drop "for freshers", since the column heading already says it.
const navLabel = (guide) => {
  const label = guide.title.split(":")[0].replace(/, with .*$/, "");
  return guide.category === "Interview questions" ? label.replace(/ for freshers$/, "") : label;
};

// The header's Guides menu: only names and links, so the full guide text never reaches the browser's JavaScript.
export const guideMenu = () =>
  CATEGORIES.map((title) => ({
    title,
    items: guides.filter((g) => g.category === title).map((g) => ({ href: guidePath(g), label: navLabel(g) })),
  }));

export default guides;
