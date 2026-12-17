import AiWorkshopClient from "./AiWorkshopClient";
import { AI_WORKSHOP_ASSETS, AI_WORKSHOP_SLUG } from "./aiWorkshopData";

// This fixed route takes priority over /news-and-events/[slug], so the Event
// Calendar and Latest News "Read More" links for this event land on this page.
const URL = `https://kalingauniversity.ac.in/news-and-events/${AI_WORKSHOP_SLUG}`;
const DESCRIPTION =
  "AI Tools Workshop 2027: a one-day hands-on workshop on AI tools (ChatGPT, NotebookLM, Canva AI, Perplexity) by the Career and Corporate Resource Centre, Kalinga University, held for each faculty from 1st to 17th February 2027.";

export const metadata = {
  title: "AI Tools Workshop 2027 - One-Day Hands-On Workshop on AI Tools",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: "AI Tools Workshop 2027 | Kalinga University",
    description: DESCRIPTION,
    url: URL,
    images: [{ url: `https://kalingauniversity.ac.in${AI_WORKSHOP_ASSETS.thumbnail}` }],
  },
};

export default function AiWorkshopPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    name: "AI Tools Workshop 2027 - One-Day Hands-On Workshop on AI Tools",
    description: DESCRIPTION,
    startDate: "2027-02-01T10:00:00+05:30",
    endDate: "2027-02-17T15:30:00+05:30",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: "Kalinga University",
      address: { "@type": "PostalAddress", addressLocality: "Naya Raipur", addressRegion: "Chhattisgarh", addressCountry: "IN" },
    },
    organizer: { "@type": "CollegeOrUniversity", name: "Kalinga University", url: "https://kalingauniversity.ac.in" },
    offers: { "@type": "Offer", price: "1199", priceCurrency: "INR", url: URL },
    image: `https://kalingauniversity.ac.in${AI_WORKSHOP_ASSETS.thumbnail}`,
    url: URL,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AiWorkshopClient />
    </>
  );
}
