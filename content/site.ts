// Site address and the words search engines and link previews show.
// If the site moves to a custom domain, change `url` here.
export const site = {
  url: "https://laavanyanegi.vercel.app",
  name: "Laavanya Negi",
  title: "Laavanya Negi — Product Marketing & Growth",
  jobTitle: "Product Marketing & Growth",
  tagline: "Product Marketing & Growth", // shown under her name at the top left of home and on the ID card
  cities: ["Delhi", "Bengaluru"],
  description:
    "Portfolio of Laavanya Negi, Product Marketing & Growth, in Delhi and Bengaluru: case studies and writing, set inside a pixel-art bedroom.",
  twitter: "@laavanyanegi",
  /** the small tag under the desk animation on every "coming soon" placeholder */
  placeholderTag: "Under construction",
  /** 1200×630 pictures shown when a section's link is shared; case studies set their own (content/projects.ts) */
  sharePictures: {
    projects: { src: "/share/projects.jpg", alt: "Projects: Laavanya Negi, Product Marketing & Growth, at the desk in the pixel-art bedroom." },
    about: { src: "/share/about.jpg", alt: "About: Laavanya Negi, Product Marketing & Growth, beside the bookshelf in the pixel-art bedroom." },
    contact: { src: "/share/contact.jpg", alt: "Contact: Laavanya Negi, Product Marketing & Growth, by the door of the pixel-art bedroom." },
  },
  pages: {
    projects: "Case studies, campaigns, artefacts and articles by Laavanya Negi, including a redesign of an Airtel Payments Bank recharge journey.",
    about: "Laavanya Negi's work experience, skills, education, awards and certificates.",
    contact: "Get in touch with Laavanya Negi by email, LinkedIn, GitHub and other profiles.",
  },
};
