import type { IdCard } from "@/lib/types";
import { site } from "./site";

// Never add DOB, gender or phone number here.
export const idCard: IdCard = {
  handle: "@laavanyanegi",
  name: "LAAVANYA NEGI",
  title: site.tagline,
  location: "DEL/BLR",
  email: "laavanyanegiofficial@gmail.com",
  languages: ["Hindi", "English", "German (A2)", "Garhwali (Native)"],
  headshot: "/headshot.webp",
  connectUrl: "https://laavanyanegi.carrd.co",
  pdfLight: "/id-card-light.pdf",
  pdfDark: "/id-card-dark.pdf",
};
