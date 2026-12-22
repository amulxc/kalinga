/**
 * Content for the Six-Month Internship Program 2026-27 page.
 * Source: the "Six-Month Internship 2027" doc and the field posters from the
 * Central Instrumentation Facility (Drive, 15.12.2026).
 */

export const INTERNSHIP_SLUG = "six-month-internship-program-2026-27";
const ASSETS = `/news-and-events/2026-events/${INTERNSHIP_SLUG}`;

export const INTERNSHIP_ASSETS = {
  thumbnail: `${ASSETS}/1.webp`,
  registerQr: `${ASSETS}/register-qr.png`,
  // Shared with the RPE page, also run with CampusOn
  campusOnLogo: "/news-and-events/2026-events/research-to-publication-excellence-2027/campuson-logo.png",
  heroBackground: "https://cdn.kalingauniversity.ac.in/cif-2.webp",
};

// The doc's "Scan to Register" QR code
export const REGISTRATION_URL = "https://forms.gle/HYFno82fBKQk2hyc7";

// The doc's "Know More" CTA: the 6-month tab of the CIF page's Internship Programs
export const KNOW_MORE_URL = "/central-instrumentation-facility#six-month-internship";

export const CONTACT = {
  phone: "+91-9109179430",
  email: "cif@kalingauniversity.ac.in",
};

export const INTERNSHIP_SECTIONS = [
  { id: "about", label: "About the Program" },
  { id: "who", label: "Who Can Participate?" },
  { id: "why", label: "Why Participate?" },
  { id: "fields", label: "Explore Your Field" },
  { id: "fee", label: "Registration Fee" },
  { id: "register", label: "Register" },
  { id: "contact", label: "Contact" },
];

export const ABOUT =
  "The internship programs are designed to bridge your classroom knowledge with practical experience through hands-on training, research activities, project work, and exposure to real-world applications.";

export const WHO_CAN_PARTICIPATE = [
  "UG, PG Students",
  "Research Scholars",
  "Interested Students from Relevant Disciplines",
];

export const WHY_PARTICIPATE = [
  "Gain hands-on laboratory experience in your chosen field",
  "Learn to use industry-relevant tools, technologies, and advanced instruments",
  "Develop practical, technical, and research skills",
  "Work on projects, experiments, and practical assignments",
  "Strengthen your resume with relevant internship experience",
  "Receive a Certificate of Completion",
];

const form = (id) => `https://docs.google.com/forms/d/e/${id}/viewform`;

/**
 * One entry per field poster, in the doc's order. `applyUrl` is the Google
 * Form behind that poster's "Scan to Register" QR code (the same forms as the
 * CIF page's 6 Months Internship Program cards).
 */
export const FIELDS = [
  { title: "Biotechnology", poster: "biotechnology", applyUrl: form("1FAIpQLSehIVtfSHwGzms02XvtDIivyoHTDB5chiATWaBUVDHWV8g9Aw") },
  { title: "Physics", poster: "physics", applyUrl: form("1FAIpQLSds-QNA6FWnSf9vVS4MUBu0zLKjOYjTkZaVjmjVut8GDlrvDQ") },
  { title: "Botany", poster: "botany", applyUrl: form("1FAIpQLSfzK5mpIfvn1pniZUXg-QSBJvWNutsP_QlCR9h3eo8JDYSUog") },
  { title: "Microbiology", poster: "microbiology", applyUrl: form("1FAIpQLSfJTPbfLIF6sZen_50XNgggEsUA0ABqM2ZBFk-iSsPN5JX_qA") },
  { title: "Ecozoology", poster: "ecozoology", applyUrl: form("1FAIpQLSdtKv8NxaXUZpbhLWs2dSoTjq2gUHwq2um0t8GT3s3BxTQkuw") },
  { title: "Chemistry", poster: "chemistry", applyUrl: form("1FAIpQLSdMpZIx6-7ZqEyu4d_mT0IJthrI6ziUSm7sjscqUB97SXLtDg") },
  { title: "Pharmaceutical Sciences", poster: "pharmaceutical-sciences", applyUrl: form("1FAIpQLSchk1BXjbmPX1mj-HhG_hHiuskY68zxRYMY-JO51Jka91rXjA") },
  { title: "EV & Smart Energy Technologies", poster: "ev-smart-energy", applyUrl: form("1FAIpQLSe9TdfGwVWHUqcckYPm2N8HVxSLJtwU85XpaYzDtV4Egi8qwQ") },
  { title: "Forensic Science", poster: "forensic-science", applyUrl: form("1FAIpQLSe1UKrZy_Ka3iLK5HVdNzw6puI_D7v4gm9Ry9SiuUP3_GidOA") },
  { title: "Strength and Durability of Concrete", poster: "concrete", applyUrl: form("1FAIpQLScIRC7AHy10JHiB9UJh5XPqtqqRJ5EQy4dFODZxpZ9ZKcORWQ") },
  { title: "Electric Vehicle", poster: "electric-vehicle", applyUrl: form("1FAIpQLSc_KmqNOOf0etWk53PiFg3vZnm7UpDZshUiAfboQ2k1cGj6Mg") },
  { title: "Geotechnical Engineering: Soil & Fly Ash Stabilisation", poster: "soil-flyash", applyUrl: form("1FAIpQLSe9pIuD6rVadlLquHYMbHt_A9lZq7FQuBu_ngilQZ4q5De7fg") },
  // Added 22.12.2026 (Drive poster dated 17.12.2026); its fee differs, see FEE.note
  { title: "Full Stack Web Development with MERN", poster: "full-stack-mern", applyUrl: form("1FAIpQLSe_FJo2wu9pDTln-NIAEax-GXHz2LwMjwx7pt5yT2aPdcjLBw") },
].map((field) => ({ ...field, poster: `${ASSETS}/posters/${field.poster}.webp` }));

export const FEE = {
  amount: "INR 22,500/-",
  includes: ["Participation Certificate", "Tea & Lunch", "Soft Copy of Handouts"],
  note: "The registration fee for Full Stack Web Development with MERN is INR 25,000/-.",
};
