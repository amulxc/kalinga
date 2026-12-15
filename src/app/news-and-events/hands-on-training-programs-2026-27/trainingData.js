/**
 * Content for the Hands-On Training Programs 2026-27 page.
 * Source: the "Hands-On Training Programs 2026-27" doc and the programme
 * posters from the Central Instrumentation Facility (Drive, 15.12.2026). The
 * programme details come from the CIF page's list, shared via
 * components/cif/handsOnPrograms2627.js.
 */

import { HANDS_ON_PROGRAMS_2026_27 } from "../../components/cif/handsOnPrograms2627";

export const TRAINING_SLUG = "hands-on-training-programs-2026-27";
const ASSETS = `/news-and-events/2026-events/${TRAINING_SLUG}`;

export const TRAINING_ASSETS = {
  thumbnail: `${ASSETS}/1.webp`,
  // Shared with the RPE page; the posters carry the same "In Collaboration With CampusOn"
  campusOnLogo: "/news-and-events/2026-events/research-to-publication-excellence-2027/campuson-logo.png",
  heroBackground: "https://cdn.kalingauniversity.ac.in/cif-2.webp",
};

// The doc's "Know More" CTA: the Hands-On Training Programs 2026-27 section of the CIF page
export const KNOW_MORE_URL = "/central-instrumentation-facility#hands-on-training-programs";

export const CONTACT = { phone: "+91-9109179430", email: "cif@kalingauniversity.ac.in" };

export const TRAINING_SECTIONS = [
  { id: "about", label: "About the Program" },
  { id: "benefits", label: "Benefits of Participation" },
  { id: "programs", label: "Training Calendar" },
  { id: "fee", label: "Registration Fee" },
  { id: "contact", label: "Contact" },
];

export const ABOUT =
  "The Central Instrumentation Facility (CIF) is organising a series of Hands-On Training Programs in diverse disciplines, enabling students to gain practical exposure to advanced instruments, emerging technologies, research methodologies, and industry-relevant tools. Through these programs, participants will understand the application of tools and techniques in academic, research, and professional settings.";

export const BENEFITS = [
  "Gain hands-on experience with industry-relevant tools and advanced technologies",
  "Develop practical skills under the guidance of experts",
  "Explore techniques and workflows relevant to your discipline",
  "Bridge the gap between theoretical knowledge and real-world applications",
  "Strengthen your resume with practical training experience",
  "Receive a Certificate of Participation",
];

// The programmes with a poster in the Drive folder (from 22nd January 2027;
// the September-October 2026 programmes are over), keyed by CIF title.
const POSTERS = {
  "Startup 360° from Ideas to Enterprise": { poster: "startup-360", short: "Startup 360°" },
  "3D Printing": { poster: "3d-printing", short: "3D Printing" },
  "Molecular Techniques (PCR, Electrophoresis, UV Transilluminator)": { poster: "molecular-techniques", short: "Molecular Techniques" },
  "Electric Vehicle": { poster: "electric-vehicle", short: "Electric Vehicle" },
  "Protein Estimation & Biochemistry Analyser": { poster: "protein-estimation", short: "Protein Estimation" },
  "Advanced Instrumentation & Water Analysis": { poster: "advanced-instrumentation", short: "Advanced Instrumentation" },
  "Theodolite & Total Station in Surveying": { poster: "theodolite-total-station", short: "Theodolite & Total Station" },
  "High-Performance Liquid Chromatography": { poster: "hplc", short: "HPLC" },
  "Microsoft Power Business Intelligence": { poster: "power-bi", short: "Microsoft Power BI" },
  "From Target Identification to Molecular Interaction: A Hands-on Training in Computational Drug Discovery": { poster: "computational-drug-discovery", short: "Computational Drug Discovery" },
  "From Sequence to Evolutionary Tree: A Complete Hands-on Workflow in Molecular Phylogenetics": { poster: "molecular-phylogenetics", short: "Molecular Phylogenetics" },
  "SEM and Microscopy": { poster: "sem-microscopy", short: "SEM & Microscopy" },
  "X-Ray Diffractometer": { poster: "x-ray-diffractometer", short: "X-Ray Diffractometer" },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "22.01.2027" -> "22 Jan 2027" */
function displayDate(ddmmyyyy) {
  const [d, m, y] = ddmmyyyy.split(".");
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
}

export const PROGRAMS = HANDS_ON_PROGRAMS_2026_27
  .filter((program) => POSTERS[program.title])
  .map((program) => ({
    title: program.title,
    short: POSTERS[program.title].short,
    poster: `${ASSETS}/posters/${POSTERS[program.title].poster}.webp`,
    date: displayDate(program.startDate),
    time: program.time,
    venue: program.venue,
    price: program.price,
    skills: program.skills || [],
    participants: program.participants,
    registrationLink: program.registrationLink,
  }));

export const FEE = {
  amount: "INR 1,200/-",
  per: "per training program",
  includes: ["Participation Certificate", "Tea & Lunch", "Soft Copy of Handouts"],
};
