// Site address and the words search engines and link previews show.
// If the site moves to a custom domain, change `url` here.
export const site = {
  url: "https://laavanyanegi.vercel.app",
  name: "Laavanya Negi",
  title: "Laavanya Negi — Product Manager",
  jobTitle: "Product Manager",
  tagline: "Product Manager & Creative", // shown under her name at the top left of home
  cities: ["Delhi", "Bengaluru"],
  description:
    "Portfolio of Laavanya Negi, a Product Manager in Delhi and Bengaluru: case studies and writing, set inside a pixel-art bedroom.",
  twitter: "@laavanyanegi",
  /** the playful line under the desk animation on "coming soon" placeholders */
  placeholderCaption: "Fresh pixels loading…",
  /** 1200×630 pictures shown when a section's link is shared; case studies set their own (content/projects.ts) */
  sharePictures: {
    projects: { src: "/share/projects.jpg", alt: "Projects: Laavanya Negi, Product Manager, at the desk in the pixel-art bedroom." },
    about: { src: "/share/about.jpg", alt: "About: Laavanya Negi, Product Manager, beside the bookshelf in the pixel-art bedroom." },
    contact: { src: "/share/contact.jpg", alt: "Contact: Laavanya Negi, Product Manager, by the door of the pixel-art bedroom." },
  },
  pages: {
    projects: "Case studies, artefacts and articles by Laavanya Negi, including a redesign of an Airtel Payments Bank recharge journey.",
    about: "Laavanya Negi's work experience, skills, education, awards and certificates.",
    contact: "Get in touch with Laavanya Negi by email, LinkedIn, GitHub and other profiles.",
  },
};
