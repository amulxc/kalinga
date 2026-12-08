import RpeClient from "./RpeClient";
import { RPE_ASSETS, RPE_SLUG } from "./rpeData";

// This fixed route takes priority over /news-and-events/[slug], so the Event
// Calendar, Latest News and Upcoming Events "Read More" links for this event
// (all /news-and-events/<slug>) land on this page.
const URL = `https://kalingauniversity.ac.in/news-and-events/${RPE_SLUG}`;
const DESCRIPTION =
  "Research to Publication Excellence (RPE): a six-month hybrid programme (January - June 2027) by the Knowledge Resource Centre, Kalinga University, covering research methodology, Python, SPSS, AI research tools, bibliometrics and scholarly publishing.";

export const metadata = {
  title: "Research to Publication Excellence (RPE) 2027",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: "Research to Publication Excellence (RPE) 2027 | Kalinga University",
    description: DESCRIPTION,
    url: URL,
    images: [{ url: `https://kalingauniversity.ac.in${RPE_ASSETS.banner}` }],
  },
};

export default function RpePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    name: "Research to Publication Excellence (RPE)",
    description: DESCRIPTION,
    startDate: "2027-01-18",
    endDate: "2027-06-10",
    eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: "Kalinga University",
      address: { "@type": "PostalAddress", addressLocality: "Naya Raipur", addressRegion: "Chhattisgarh", addressCountry: "IN" },
    },
    organizer: { "@type": "CollegeOrUniversity", name: "Kalinga University", url: "https://kalingauniversity.ac.in" },
    image: `https://kalingauniversity.ac.in${RPE_ASSETS.banner}`,
    url: URL,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RpeClient />
    </>
  );
}
