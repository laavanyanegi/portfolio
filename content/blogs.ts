import type { Blog } from "@/lib/types";

// New Medium posts appear on the Projects page automatically from this feed (refreshed hourly).
export const MEDIUM_FEED_URL = "https://medium.com/feed/@laavanyanegi";

// Fallback only: shown if Medium cannot be reached.
export const blogs: Blog[] = [
  {
    title: "UPI QR-Soundbox Payment Flow: Explained",
    url: "https://medium.com/@laavanyanegi/upi-qr-soundbox-payment-flow-explained-2dd7f75a7a72",
    summary: "How a UPI payment travels from a customer's scan to the shopkeeper's soundbox announcement.",
  },
  {
    title: "“Ring Ring” Hi API!: A Non-Techie’s Guide to a REST API Call",
    url: "https://medium.com/@laavanyanegi/ring-ring-hi-api-a-non-techies-guide-to-a-rest-api-call-6e676497fd35",
    summary: "A plain-language walkthrough of what happens in a REST API call.",
  },
];
