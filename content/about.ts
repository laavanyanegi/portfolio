import type { About } from "@/lib/types";

// Source: resume + project-assets/other-section-details.md.
export const about: About = {
  // To update the CV: replace public/laavanya-negi-resume.pdf. Never publish one with a phone number or address.
  resume: { href: "/laavanya-negi-resume.pdf", fileName: "Resumé-Laavanya_Negi.pdf", label: "Download resume" },
  experience: [
    {
      title: "Editorial Executive",
      org: "Jagran New Media",
      location: "Noida",
      period: "Jan 2025 – Sept 2026",
      highlights: [
        "Contributed to CMS usability testing and iterative product improvements; onboarded and trained 12+ authors.",
        "Used GA4, Google Sheets, Chartbeat and CoreAxis to analyse pageviews, lifting average scroll depth from 4 to 12 seconds.",
        "Accredited in Advanced SEO, Creative Writing and Advance Quality Check (in-house training).",
      ],
    },
    {
      title: "Editorial Intern",
      org: "India Today",
      location: "Noida",
      period: "Sept 2024 – Dec 2024",
      highlights: [
        "Supported editorial operations through research, content preparation and publication coordination across 7+ print assignments.",
        "Researched artists, made youth magazine visuals in Photoshop and InDesign, and kept structured research notes.",
      ],
    },
    {
      title: "Content Intern",
      org: "Fever FM (HT Media Ltd.)",
      location: "Noida",
      period: "May 2024 – Aug 2024",
      highlights: [
        "Built SEO-led organic content strategy for the Indie'N Folk Project, growing YouTube views from 690K to 1M in 2 months.",
        "Coordinated scripting, editing and scheduling for interview series with artists including Daler Mehndi, Kavita Seth and King.",
      ],
    },
    {
      title: "Communications Intern",
      org: "ASER Centre",
      location: "Delhi",
      period: "July 2023 – Aug 2023",
      highlights: [
        "Turned field-level education survey data from government reports into publication-ready content for the 'Beyond Basics' campaign.",
        "Supported report preparation and quality checks across research outputs.",
      ],
    },
    {
      title: "Marketing Intern",
      org: "Findonic",
      location: "Delhi",
      period: "June 2023 – July 2023",
      highlights: [
        "Ran an SEO-led content strategy for an agritech company, contributing to a 12% rise in website traffic in 2 months.",
      ],
    },
    {
      title: "Marketing Intern",
      org: "PaperWorks India",
      location: "Gurugram",
      period: "Jan 2023 – Apr 2023",
      highlights: [
        "Managed Instagram and LinkedIn content and creatives, and tracked campaigns in an Excel content calendar.",
      ],
    },
  ],
  education: [
    {
      title: "Diploma, German (in progress)",
      org: "St. Stephen's College, University of Delhi",
      period: "Sept 2026 – April 2027 (expected)",
    },
    {
      title: "Certificate, German Language and Literature",
      org: "St. Stephen's College, University of Delhi",
      period: "Sept 2025 – April 2026",
    },
    {
      title: "BA (Hons.) Multi Media and Mass Communication (Minor: Sociology)",
      org: "Indraprastha College for Women, University of Delhi",
      period: "Nov 2021 – June 2024",
    },
    {
      title: "CBSE (Humanities), High School",
      org: "S. S. Mota Singh Sr. Sec. Model School, Delhi",
      period: "April 2019 – June 2021",
    },
  ],
  activities: [
    {
      title: "Finalist, The Social Room Marketing Competition",
      org: "Masters' Union",
      period: "2023",
      summary: "Reached the finals after clearing two rounds of an MBA case competition: a fictitious movie launch and an Orkut rebrand campaign.",
    },
    {
      title: "Runner-Up, AdMad Competition",
      org: "Janki Devi Memorial College, University of Delhi",
      period: "2023",
    },
    {
      title: "'Rajdhani Na Raas: From Folk to Film', Student Documentary Film Screening",
      org: "Saptrang Short Fest",
      period: "2024",
    },
    {
      title: "Social Impact Intern",
      org: "Pratham Education Foundation, Delhi",
      period: "Jan 2025 – Feb 2025",
      summary: "Managed and analysed student and programme data, tracked participation and prepared structured Excel reports.",
    },
    {
      title: "Partnerships Member",
      org: "Girl Up India Leadership Summit, Delhi",
      period: "Feb 2023 – Oct 2023",
      summary: "Onboarded stakeholders and made high-CTR creatives for the country's first flagship UN event.",
    },
    {
      title: "Graphic Design Intern",
      org: "The Pet Story, Delhi",
      period: "Nov 2022 – Feb 2023",
      summary: "Designed social media assets and kept structured design archives for a student-led NGO.",
    },
    {
      title: "Staff Writer",
      org: "Oghma, English Editorial Society, Indraprastha College for Women",
      period: "Oct 2022 – June 2024",
      summary: "Brought in 2 partnerships for the college's annual cultural fest, Shruti '23, and published reports for the annual magazine.",
    },
    {
      title: "Graphic Design Intern",
      org: "Girl Up Aashayein, Delhi",
      period: "Sept 2022 – Sept 2023",
      summary: "Managed campaign documentation, joined welfare drives and supported cross-team coordination.",
    },
  ],
  skills: [
    {
      category: "Product",
      items: [
        "Product Strategy",
        "Product Analytics",
        "User Research",
        "Writing PRDs",
        "Growth Strategy",
        "GTM Strategy",
        "Agile Methodologies",
        "Scrum",
        "Prototyping",
      ],
    },
    { category: "Analytics", items: ["MySQL 8", "GA4", "Excel / Google Sheets", "Power BI"] },
    { category: "Design", items: ["Figma", "Framer", "Miro", "draw.io", "Canva"] },
    { category: "GenAI", items: ["Claude", "ChatGPT", "Gemini", "Lovable AI", "Notion AI"] },
    { category: "Tools", items: ["Google Workspace", "MS Office", "Adobe CC"] },
    { category: "Languages", items: ["Hindi", "English", "German (A2)", "Garhwali (Native)"] },
  ],
  certificates: [
    {
      title: "UI/UX Designer Professional Certificate",
      org: "IBM",
      period: "2026",
    },
    {
      title: "Fundamentals of Digital Marketing",
      org: "Google",
      period: "2024",
    },
    { title: "Claude Code 101", org: "Claude Academy", period: "2026" },
    { title: "Introduction to Feature Journalism", org: "University of Cape Town", period: "2024" },
    { title: "Introduction to Digital Journalism", org: "Reuters", period: "2024" },
    { title: "Fundamentals of Journalism", org: "NBCU Academy", period: "2024" },
  ],
};
