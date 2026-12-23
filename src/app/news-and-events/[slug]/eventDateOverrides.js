/**
 * Display dates for events that run across more than one day.
 *
 * The CMS `date` field holds a single day, so a multi-day event shows only the
 * day it opens. Until the backend carries an end date, the full range lives
 * here, keyed by event slug.
 *
 * Remove an entry once the API can supply that event's range on its own.
 */
export const EVENT_DATE_OVERRIDES = {
    "research-to-publication-excellence-2027": "January 2027 - June 2027",
    "ku-hackathon-2027": "18.02.2027 - 19.02.2027",
    "six-month-internship-program-2026-27": "January 2027 - June 2027",
    "ai-workshop-2027": "01.02.2027 - 17.02.2027",
    "hands-on-training-programs-2026-27": "January 2027 - April 2027",
    "icssr-capacity-building-programme-for-young-social-science-faculty": "07.12.2026 - 19.12.2026",
    "fdp-on-innovation-ai-and-research-in-higher-education": "17.08.2026 - 24.08.2026",
    "atal-vaani-seminar-on-green-energy-and-climate-solutions": "24.09.2026 - 25.09.2026",
    "national-conference-on-bhartiya-bhasha-pariwar": "09.01.2026 - 10.01.2026",
    "fdp-on-advanced-functional-materials-for-societal-applications": "05.01.2026 - 10.01.2026",
    "ideathon-6-0": "23.11.2026 - 24.11.2026",
    "ideathon-6-0-successful-completion": "23.11.2026 - 24.11.2026",
    "global-conference-on-ai-and-legal-governance": "20.11.2026 - 21.11.2026",
    "dice-programme-2026": "September - December 2026",
    "fdp-on-nanotechnology-2026": "27.07.2026 - 01.08.2026",
    "kalingaconf-2026": "24.07.2026 - 26.07.2026",
    "fdp-on-research-reimagined-2026": "20.07.2026 - 25.07.2026",
    "surana-and-surana-judex-4-0-inaugural-ceremony": "10.07.2026 - 11.07.2026",
    "icdiacs-2026-conference": "27.10.2026 - 28.10.2026",
    "wildlife-week-2026-competitions-and-awards-ceremony": "07.10.2026 - 08.10.2026",
    "wildlife-week-2026": "03.10.2026 - 08.10.2026",
    "nature-walk-and-bioblitz-at-mohrenga-nature-safari": "02.10.2026 - 08.10.2026",
    "conference-on-frontiers-in-pharmaceutical-and-allied-sciences": "17.03.2026 - 18.03.2026",
    "icssa-2026": "12.03.2026 - 13.03.2026",
    "icsdgf-2026":"31.03.2026 - 01.04.2026",
    "workshop-on-practical-ai-tools-for-modern-educators": "23.03.2026 - 30.03.2026",
    "national-conference-on-sustainable-futures": "20.02.2026 - 21.02.2026",
    "ku-hackathon-2026": "17.02.2026 - 18.02.2026",
    "fdp-on-21st-century-education-under-nep-2020": "16.02.2026 - 23.02.2026",
    "8th-annual-sports-fest-2026": "04.02.2026 - 06.02.2026",
    "aapda-mitra-training-program": "02.02.2026 - 08.02.2026",
    "boot-camp-on-data-empowerment-for-local-innovation": "27.01.2026 - 31.01.2026",
    "viksit-bharat-young-leader-dialogue-2026": "09.01.2026 - 12.01.2026",
};

/**
 * Returns the date to show for an event: the override when one exists for the
 * slug, otherwise whatever the API supplied.
 *
 * @param {string} slug - the event's slug
 * @param {string} [apiDate] - the `date` field from the news-events API
 * @returns {string|undefined}
 */
export function getEventDisplayDate(slug, apiDate) {
    return EVENT_DATE_OVERRIDES[slug] ?? apiDate;
}

export default EVENT_DATE_OVERRIDES;
