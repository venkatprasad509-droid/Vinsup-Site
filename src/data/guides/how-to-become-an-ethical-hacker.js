export default {
  slug: "how-to-become-an-ethical-hacker",
  title: "How to become an ethical hacker: roadmap",
  card: "The legal way into penetration testing: basics, tools, labs, reports and certifications.",
  category: "Roadmaps",
  seo: {
    title: "How to Become an Ethical Hacker: Legal Roadmap | Vinsup",
    description: "How to become an ethical hacker: networking, Linux, the phases of hacking, Nmap, Burp Suite, Metasploit, CTF labs, reporting and certifications, all done legally.",
    keywords: "how to become an ethical hacker, ethical hacking roadmap, penetration tester roadmap, ethical hacking for beginners",
  },
  published: "2026-12-21",
  updated: "2026-12-21",
  answer: "Learn networking, Linux and how web applications work. Then learn the phases of a penetration test (reconnaissance, scanning, exploitation, reporting) and the main tools: Nmap, Burp Suite and Metasploit. Practise only in legal labs and capture-the-flag (CTF) challenges, and learn to write clear reports, because that is what clients pay for.",
  sections: [
    {
      h2: "The legal rule comes first",
      body: [
        "Ethical hacking means testing systems with written permission. Testing anyone else's website, Wi-Fi or account without permission is a crime under Indian law, even “just to learn”. Use your own lab, practice platforms and bug bounty programs that clearly invite testing.",
      ],
    },
    {
      h2: "The roadmap",
      body: [
        {
          steps: [
            { title: "Foundations", text: "Networking, Linux commands and how websites work (HTTP, cookies, sessions)." },
            { title: "Phases of hacking", text: "Reconnaissance, scanning, gaining access, maintaining access, reporting." },
            { title: "Recon and scanning", text: "OSINT, Nmap and service enumeration." },
            { title: "Web hacking", text: "OWASP Top 10 and Burp Suite." },
            { title: "Exploitation", text: "Metasploit, password attacks and privilege escalation in labs." },
            { title: "Reporting", text: "Findings, risk, evidence and how to fix each issue." },
          ],
        },
      ],
    },
    {
      h2: "Practice and proof",
      body: [
        {
          list: [
            "Complete CTF challenges and write short walkthroughs.",
            "Build a home lab with deliberately vulnerable virtual machines.",
            "Join bug bounty programs once you are confident, and follow their rules exactly.",
          ],
        },
        "Certifications such as EC-Council's CEH are known in India. Practical lab skill is what interviews check.",
      ],
    },
  ],
  faq: [
    { q: "Is ethical hacking legal in India?", a: "Yes, when you have written permission from the owner of the system. Without permission it is illegal." },
    { q: "Can a fresher become an ethical hacker?", a: "Many start in SOC or security analyst roles and move into penetration testing with experience and labs." },
    { q: "Do ethical hackers need coding?", a: "Scripting in Python or Bash helps a lot, and reading web code helps find bugs." },
    { q: "What is the difference between cyber security and ethical hacking?", a: "Cyber security is the whole field of protection. Ethical hacking is one part: testing defences by attacking them legally." },
  ],
  courses: ["ethical-hacking", "cyber-security"],
  course: "Ethical Hacking",
};
