import TrainingClient from "./TrainingClient";
import { TRAINING_ASSETS, TRAINING_SLUG, PROGRAMS } from "./trainingData";

// This fixed route takes priority over /news-and-events/[slug], so the Event
// Calendar and Latest News "Read More" links for this event land on this page.
const URL = `https://kalingauniversity.ac.in/news-and-events/${TRAINING_SLUG}`;
const DESCRIPTION =
  "Hands-On Training Programs 2026-27 by the Central Instrumentation Facility (CIF), Kalinga University: one-day practical training in 3D Printing, HPLC, SEM, XRD, Molecular Techniques, Electric Vehicles, Power BI, Drug Discovery and more, from January to April 2027.";

export const metadata = {
  title: "Hands-On Training Programs 2026-27",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: "Hands-On Training Programs 2026-27 | Kalinga University",
    description: DESCRIPTION,
    url: URL,
    images: [{ url: `https://kalingauniversity.ac.in${TRAINING_ASSETS.thumbnail}` }],
  },
};

const MONTH = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
/** "22 Jan 2027" -> "2027-01-22" */
const isoDate = (date) => {
  const [d, m, y] = date.split(" ");
  return `${y}-${MONTH[m]}-${d.padStart(2, "0")}`;
};

export default function TrainingPage() {
  const location = {
    "@type": "Place",
    name: "Kalinga University",
    address: { "@type": "PostalAddress", addressLocality: "Naya Raipur", addressRegion: "Chhattisgarh", addressCountry: "IN" },
  };
  const organizer = { "@type": "CollegeOrUniversity", name: "Kalinga University", url: "https://kalingauniversity.ac.in" };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EventSeries",
    name: "Hands-On Training Programs 2026-27",
    description: DESCRIPTION,
    url: URL,
    image: `https://kalingauniversity.ac.in${TRAINING_ASSETS.thumbnail}`,
    organizer,
    subEvent: PROGRAMS.map((program) => ({
      "@type": "EducationEvent",
      name: program.title,
      startDate: isoDate(program.date),
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location,
      organizer,
      offers: { "@type": "Offer", price: "1200", priceCurrency: "INR", url: program.registrationLink || URL },
      image: `https://kalingauniversity.ac.in${program.poster}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TrainingClient />
    </>
  );
}
