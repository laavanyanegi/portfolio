import type { About } from "@/lib/types";

// Source: resume + project-assets/other-section-details.md.
export const about: About = {
  // Version C, chosen by Laavanya 2026-12-15. Marketing-led, enthusiast framing, light product mention.
  intro: [
    "I started in digital media, shaping stories for newsrooms and a radio station, and kept noticing that the stories that grew were built on a real understanding of the audience. That curiosity is taking me into marketing strategy, with a focus on product marketing and growth: understanding customers, telling a product's story clearly and growing its reach. My case studies add a product lens, and an interest in how products grow.",
    "Beyond work, I'm a storyteller at heart. I speak Hindi, English and Garhwali, with German on the way.",
  ],
  // To update the CV: replace public/laavanya-negi-resume.pdf. Never publish one with a phone number or address.
  resume: { href: "/laavanya-negi-resume.pdf", fileName: "Resumé-Laavanya_Negi.pdf", label: "Download resume" },
  experience: [
    {
      title: "Editorial Executive",
      org: "Jagran New Media",
      location: "Noida",
      period: "Jan 2025 – Sept 2026",
      highlights: [
        "Drove 16M+ page views in two months with a self-led editorial and content strategy.",
        "Tripled average scroll depth time, from 4 to 12 seconds, over six months.",
      ],
    },
    {
      title: "Editorial Intern",
      org: "India Today",
      location: "Noida",
      period: "Sept 2024 – Dec 2024",
      highlights: ["Produced research and visuals for 7+ print assignments for Cosmopolitan India, a lifestyle magazine."],
    },
    {
      title: "Content Intern",
      org: "Fever FM (HT Media Ltd.)",
      location: "Noida",
      period: "May 2024 – Aug 2024",
      highlights: [
        "Grew organic YouTube views 45%, from 690K to 1M in 60 days, with an SEO-led content strategy.",
        "Ran a producer's workload end to end for an artist interview series featuring Daler Mehndi and Kavita Seth.",
      ],
    },
    {
      title: "Communications Intern",
      org: "ASER Centre",
      location: "Delhi",
      period: "July 2023 – Aug 2023",
      highlights: ["Turned education survey data into campaign content for “Beyond Basics”."],
    },
    {
      title: "Marketing Intern",
      org: "Findonic",
      location: "Delhi",
      period: "June 2023 – July 2023",
      highlights: [
        "Lifted website traffic 12% in two months with an SEO-led content plan for an agritech brand.",
      ],
    },
    {
      title: "Marketing Intern",
      org: "PaperWorks India",
      location: "Gurugram",
      period: "Jan 2023 – Apr 2023",
      highlights: [
        "Ran Instagram and LinkedIn content and creatives, and planned campaigns in a content calendar.",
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
  // Marketing first, product near the end (rebrand, approved by Laavanya 2026-12-15).
  skills: [
    {
      category: "Product Marketing",
      items: ["Go-to-Market Strategy", "Positioning & Messaging", "Customer Research"],
    },
    {
      category: "Growth",
      items: ["Growth Strategy", "SEO", "Content Strategy", "Social Media Marketing", "Audience Analytics"],
    },
    { category: "Brand", items: ["Storytelling", "Copywriting", "Editorial Writing", "Campaign Design"] },
    { category: "Analytics", items: ["GA4", "Chartbeat", "Excel / Google Sheets", "Power BI", "MySQL 8"] },
    { category: "Design", items: ["Canva", "Adobe CC", "Figma", "Framer", "Miro", "draw.io"] },
    {
      category: "AI & Tools",
      items: ["Claude", "ChatGPT", "Gemini", "Lovable AI", "Notion AI", "Google Workspace", "MS Office"],
    },
    {
      category: "Product",
      items: ["Product Strategy", "Product Analytics", "Writing PRDs", "Prototyping", "Agile & Scrum"],
    },
    { category: "Languages", items: ["Hindi", "English", "German (A2)", "Garhwali (Native)"] },
  ],
  certificates: [
    {
      title: "Fundamentals of Digital Marketing",
      org: "Google",
      period: "2024",
    },
    {
      title: "UI/UX Designer Professional Certificate",
      org: "IBM",
      period: "2026",
    },
    { title: "Claude Code 101", org: "Claude Academy", period: "2026" },
    { title: "Introduction to Feature Journalism", org: "University of Cape Town", period: "2024" },
    { title: "Introduction to Digital Journalism", org: "Reuters", period: "2024" },
    { title: "Fundamentals of Journalism", org: "NBCU Academy", period: "2024" },
  ],
};
