import InternshipClient from "./InternshipClient";
import { INTERNSHIP_ASSETS, INTERNSHIP_SLUG } from "./internshipData";

// This fixed route takes priority over /news-and-events/[slug], so the Event
// Calendar and Latest News "Read More" links for this event land on this page.
const URL = `https://kalingauniversity.ac.in/news-and-events/${INTERNSHIP_SLUG}`;
const DESCRIPTION =
  "6-Month Internship Program 2026-27 at Kalinga University, from 11th January 2027: hands-on laboratory training, research and project work in Biotechnology, Physics, Chemistry, Pharmaceutical Sciences, Forensic Science, EV technologies, civil engineering and more.";

export const metadata = {
  title: "6-Month Internship Program 2026-27",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: "6-Month Internship Program 2026-27 | Kalinga University",
    description: DESCRIPTION,
    url: URL,
    images: [{ url: `https://kalingauniversity.ac.in${INTERNSHIP_ASSETS.thumbnail}` }],
  },
};

export default function InternshipPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    name: "6-Month Internship Program 2026-27",
    description: DESCRIPTION,
    startDate: "2027-01-11",
    endDate: "2027-06-30",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: "Kalinga University",
      address: { "@type": "PostalAddress", addressLocality: "Naya Raipur", addressRegion: "Chhattisgarh", addressCountry: "IN" },
    },
    organizer: { "@type": "CollegeOrUniversity", name: "Kalinga University", url: "https://kalingauniversity.ac.in" },
    offers: { "@type": "Offer", price: "22500", priceCurrency: "INR", url: URL },
    image: `https://kalingauniversity.ac.in${INTERNSHIP_ASSETS.thumbnail}`,
    url: URL,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InternshipClient />
    </>
  );
}
