// Shared by the News & Events page's Event Calendar and the homepage Event Calendar.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export { MONTHS };

// The 8 faculties (CMS department ids), alphabetical
export const FACULTIES = [
  { id: 11, name: "Faculty of Arts & Humanities" },
  { id: 4, name: "Faculty of Commerce and Management" },
  { id: 9, name: "Faculty of Education" },
  { id: 1, name: "Faculty of Information Technology" },
  { id: 7, name: "Faculty of Law" },
  { id: 6, name: "Faculty of Pharmacy" },
  { id: 5, name: "Faculty of Science" },
  { id: 8, name: "Faculty of Technology" },
];

// Cells and committees listed after the faculties. An event belongs to one when
// its CMS category (e.g. "Sports", "NCC") or its `unit` field carries the name.
export const UNITS = ["Sports", "NCC", "NSS", "DSW", "IQAC", "CCRC"];
export const UNIT_PREFIX = "unit:";

/** Department dropdown options: faculties, then units. */
export const DEPARTMENT_OPTIONS = [
  ...FACULTIES.map((f) => ({ value: String(f.id), label: f.name })),
  ...UNITS.map((u) => ({ value: `${UNIT_PREFIX}${u}`, label: u })),
];

export function matchesDepartment(item, value) {
  if (value.startsWith(UNIT_PREFIX)) {
    const unit = value.slice(UNIT_PREFIX.length).toLowerCase();
    return [item.unit, item.category_name].some((v) => String(v || "").toLowerCase() === unit);
  }
  return String(item.department) === String(value);
}

// Event dates look like "20 Nov, 2025"; parse them explicitly so every browser agrees.
export function parseEventDate(str) {
  if (!str) return null;
  const m = String(str).match(/(\d{1,2})\s+([A-Za-z]{3})[A-Za-z]*,?\s+(\d{4})/);
  if (m) {
    const month = MONTHS.findIndex((x) => x.toLowerCase() === m[2].toLowerCase());
    if (month >= 0) return new Date(Number(m[3]), month, Number(m[1]));
  }
  const d = new Date(str);
  return isNaN(d) ? null : d;
}

// Undated items fall back to the year they were uploaded.
export function eventYear(item) {
  const d = parseEventDate(item.date);
  if (d) return d.getFullYear();
  const created = item.created_at ? new Date(item.created_at) : null;
  return created && !isNaN(created) ? created.getFullYear() : null;
}

/** Year tabs always offered in the Event Calendars, alongside any other year with events. */
export const CALENDAR_YEARS = [2026, 2025];

/** Year tab values, newest first, then "both" for every year. */
export function yearTabsFor(items) {
  const set = new Set([...CALENDAR_YEARS, ...items.map(eventYear).filter(Boolean)]);
  return [...[...set].sort((a, b) => b - a), "both"];
}

/** Newest first; undated items last. */
export function sortNewestFirst(items) {
  return [...items].sort(
    (a, b) => (parseEventDate(b.date)?.getTime() ?? 0) - (parseEventDate(a.date)?.getTime() ?? 0)
  );
}
