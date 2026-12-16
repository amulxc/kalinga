/**
 * Content for the AI Workshop 2027 page (One-Day Hands-On Workshop on AI Tools).
 * Source: the "AI Workshop - Website" doc and the faculty posters from the
 * Career and Corporate Resource Centre (Drive, 15.12.2026).
 */

export const AI_WORKSHOP_SLUG = "ai-workshop-2027";
const ASSETS = `/news-and-events/2026-events/${AI_WORKSHOP_SLUG}`;

export const AI_WORKSHOP_ASSETS = {
  thumbnail: `${ASSETS}/1.webp`,
  registerQr: `${ASSETS}/register-qr.png`,
  // Shared with the RPE page; the posters carry the same "In Collaboration With CampusOn"
  campusOnLogo: "/news-and-events/2026-events/research-to-publication-excellence-2027/campuson-logo.png",
};

// The doc's "Scan To Register" QR code
export const REGISTRATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeOhus6Ikt2ZlTM6PlO2-X77tmID_U4vJlrPlDXwKsJMePd1Q/viewform";

export const CONTACT_PHONES = ["+91-7024213071", "+91-6261908720", "+91-9109199709"];

export const AI_WORKSHOP_SECTIONS = [
  { id: "about", label: "About the Workshop" },
  { id: "benefits", label: "Benefits of Participation" },
  { id: "tools", label: "AI Tools You'll Master" },
  { id: "schedule", label: "Workshop Schedule" },
  { id: "details", label: "Workshop Details" },
  { id: "register", label: "Register" },
  { id: "contact", label: "Contact" },
];

export const ABOUT =
  "The Career and Corporate Resource Centre (CCRC) is organising an AI tools workshop for students across all streams, helping them leverage AI tools to understand complex topics through visual content, create study notes, work on research projects, generate ideas, and improve their writing skills.";

export const BENEFITS = [
  "Prepare organised study notes from lengthy study materials in less time",
  "Create presentations, visual content, infographics, and creative projects",
  "Analyse research papers, PDFs, and academic documents to extract key information",
  "Understand complex topics through simplified explanations",
  "Generate fresh ideas for assignments, presentations, and projects",
  "Learn to write effective AI prompts to get accurate and relevant results",
  "Save time on repetitive tasks and focus more on learning",
];

export const TOOLS = [
  { name: "ChatGPT", logo: `${ASSETS}/tools/chatgpt.webp`, width: 542, height: 160, heroClass: "h-8" },
  { name: "NotebookLM", logo: `${ASSETS}/tools/notebooklm.webp`, width: 288, height: 30, heroClass: "h-4" },
  { name: "Canva AI", logo: `${ASSETS}/tools/canva-ai.webp`, width: 136, height: 160, heroClass: "h-12" },
  { name: "Perplexity", logo: `${ASSETS}/tools/perplexity.webp`, width: 140, height: 160, heroClass: "h-12" },
];

const form = (id) => `https://docs.google.com/forms/d/e/${id}/viewform`;

/**
 * One workshop day per faculty, in the doc's order. `applyUrl` is the Google
 * Form behind that faculty poster's "Scan Here for Registration" QR code.
 */
export const SCHEDULE = [
  { faculty: "Science", date: "01st February, 2027", short: "1 Feb", poster: "science", applyUrl: form("1FAIpQLSeo3Hz-ZXJ855GDjM5MrZpH2YpE7xv3i3UyoSKRqYCLRg0PLQ") },
  { faculty: "Computer Science & Information Technology", date: "03rd February, 2027", short: "3 Feb", poster: "computer-science-and-it", applyUrl: form("1FAIpQLSf1SBO2V4tgXPkKuWNDF1EIFeK0g6Wa0O69D61R2AvfTGQIlQ") },
  { faculty: "Pharmacy", date: "05th February, 2027", short: "5 Feb", poster: "pharmacy", applyUrl: form("1FAIpQLSfAO9prT83soqmcqpyshDIPuvMQ79GK26cJEYOyrIaWaiLgUw") },
  { faculty: "Law", date: "08th February, 2027", short: "8 Feb", poster: "law", applyUrl: form("1FAIpQLSfyAq95MN6nNkbcYk79zQA_jgWu9l3UpNAgJkl2sPU_znztrA") },
  { faculty: "Commerce and Management", date: "10th February, 2027", short: "10 Feb", poster: "commerce-and-management", applyUrl: form("1FAIpQLSdOdFqpVgWRsBxl01kN8z6U5v-wE5DOJ_zoJoxbPn79TpgzEQ") },
  { faculty: "Arts and Humanities", date: "12th February, 2027", short: "12 Feb", poster: "arts-and-humanities", applyUrl: form("1FAIpQLSevdYyTyROnms001RyEgGXYGCWov2asp_i3dgb_11fSZKGVSA") },
  { faculty: "Technology", date: "15th February, 2027", short: "15 Feb", poster: "technology", applyUrl: form("1FAIpQLSff9PDf_yjH4VrJcVk8SgKRAcuz2pZZIi8iWqu5GzJKX6CmNg") },
  { faculty: "Education", date: "17th February, 2027", short: "17 Feb", poster: "education", applyUrl: form("1FAIpQLScWe10ecv7AVCgqKKcjBDzSyFQiqGJbpCM1ze1JnkoPfdtUrQ") },
].map((day) => ({ ...day, poster: `${ASSETS}/posters/${day.poster}.webp` }));

export const DETAILS = [
  { label: "Who Can Participate?", value: "Students from Respective Faculties" },
  { label: "Venue", value: "Kalinga University, Campus" },
  { label: "Mode", value: "Offline" },
  { label: "Time", value: "10:00 A.M. – 3:30 P.M." },
];

export const FEE = { amount: "₹1,199/-", note: "Inclusive of Lunch & Tea" };

export const CERTIFICATE_NOTE =
  "All participants will receive a Certificate of Participation upon completion of the workshop.";
