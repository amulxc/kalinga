"use client";
import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import GlobalArrowButton from "../general/global-arrow_button";
import { parseHtmlToText, fetchLatestNewsEvents } from "../../lib/api";
import { MONTHS, DEPARTMENT_OPTIONS, matchesDepartment, parseEventDate, eventYear, sortNewestFirst, yearTabsFor } from "../../lib/eventFilters";

// Page buttons like the blogs page: first, last, and the pages around the
// current one, with "…" for the gaps (e.g. 1 2 [3] 4 … 182).
function pageItems(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  if (current <= 3) [2, 3, 4].forEach((p) => pages.add(p));
  if (current >= total - 2) [total - 3, total - 2, total - 1].forEach((p) => pages.add(p));
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const items = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) items.push("…");
    items.push(p);
  });
  return items;
}

// Lower-case plain text for searching: drops HTML tags, turns entities such
// as &ndash; / &rsquo; into spaces and collapses punctuation.
function normalizeForSearch(value) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z]+;|&#\d+;/gi, " ")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function DoubleChevron({ direction }) {
  const d = direction === "left" ? "M10 4L6 8L10 12" : "M6 4L10 8L6 12";
  return (
    <div className="flex items-center -space-x-[10px]" aria-hidden="true">
      {[0, 1].map((i) => (
        <svg key={i} width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d={d} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ))}
    </div>
  );
}

// pinnedNews: events shown at the top of the Latest News sidebar, each with a Read More link
export default function EventCalendar({ items = [], showNews = true, categories = [], hideNewsCategory = false, defaultCategory = "", pinnedNews = [], loading = false }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedYear, setSelectedYear] = useState(null); // null = latest year with events
  const [selectedDate, setSelectedDate] = useState(null); // event date timestamp, null = whole year
  const [selectedCategory, setSelectedCategory] = useState(defaultCategory);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  // Search covers every year at once (2025, 2026, 2027): while there is a
  // query, the year tabs, date strip and category dropdown are ignored.
  const [searchQuery, setSearchQuery] = useState("");
  const searchWords = useMemo(() => normalizeForSearch(searchQuery).split(" ").filter(Boolean), [searchQuery]);
  const isSearching = searchWords.length > 0;
  const [latestNewsEvents, setLatestNewsEvents] = useState([]);

  useEffect(() => {
    const getLatestEvents = async () => {
      try {
        const data = await fetchLatestNewsEvents();
        setLatestNewsEvents(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching latest news events:", error);
      }
    };
    if (showNews) {
      getLatestEvents();
    }
  }, [showNews]);

  const eventsPerPage = 3;

  // Filter categories based on hideNewsCategory prop
  const filteredCategories = useMemo(() => (hideNewsCategory
    ? [{ id: '', name: 'All Categories' }, ...categories.filter(cat => cat.name !== 'News' && cat.id !== '1')]
    : [{ id: '', name: 'All Categories' }, ...categories]), [categories, hideNewsCategory]);

  // 1. Year tabs (2026, 2025, Both) and the date strip for the active year:
  // one entry per event date, latest first.
  const yearTabs = useMemo(() => yearTabsFor(items), [items]);
  // "2025, 2026 and 2027" for the search box and its results line
  const searchYears = useMemo(() => {
    const years = yearTabs.filter((y) => y !== "both").sort((a, b) => a - b);
    return years.length > 1 ? `${years.slice(0, -1).join(", ")} and ${years[years.length - 1]}` : String(years[0] ?? "");
  }, [yearTabs]);
  // Until a year is picked, open on the latest year that has an event in the
  // default category, so the first view isn't an empty year.
  const latestYearFor = (categoryId) => {
    const cat = categoryId && categories.find(c => String(c.id) === String(categoryId));
    const pool = cat ? items.filter(cat.match ?? (item => String(item.category) === String(cat.id))) : items;
    const years = pool.map(eventYear).filter(Boolean);
    return years.length ? Math.max(...years) : yearTabs[0];
  };
  const defaultYear = latestYearFor(defaultCategory);
  const activeYear = selectedYear ?? defaultYear;
  const showBoth = activeYear === "both";

  const dates = useMemo(() => {
    const times = new Set();
    items.forEach((item) => {
      const d = parseEventDate(item.date);
      if (d && (showBoth || d.getFullYear() === activeYear)) times.add(d.getTime());
    });
    return [...times].sort((a, b) => b - a).map((time) => {
      const d = new Date(time);
      return {
        time,
        day: d.getDate(),
        month: showBoth ? `${MONTHS[d.getMonth()]} '${String(d.getFullYear()).slice(2)}` : MONTHS[d.getMonth()],
      };
    });
  }, [items, activeYear, showBoth]);

  // 2. Filter Items (The "Left Column" Content)
  const filteredEvents = useMemo(() => {
    let filtered = items;

    // Search: every word must appear in the title, summary or date, in any year
    if (isSearching) {
      filtered = filtered.filter((item) => {
        const text = normalizeForSearch(`${item.heading} ${item.short_para} ${item.display_date ?? ""} ${item.date}`);
        return searchWords.every((word) => text.includes(word));
      });
      if (selectedDepartment) {
        filtered = filtered.filter(item => matchesDepartment(item, selectedDepartment));
      }
      return sortNewestFirst(filtered);
    }

    // Filter by Year / Month
    if (activeYear !== "both") {
      filtered = filtered.filter(item => eventYear(item) === activeYear);
    }
    if (selectedDate !== null) {
      filtered = filtered.filter(item => parseEventDate(item.date)?.getTime() === selectedDate);
    }

    // Filter by Department
    if (selectedDepartment) {
      filtered = filtered.filter(item => matchesDepartment(item, selectedDepartment));
    }

    // Filter by Category: a category with its own `match` rule (e.g. event status)
    // uses it, otherwise the item's CMS category id must match.
    if (selectedCategory && selectedCategory !== "") {
      const cat = filteredCategories.find(c => String(c.id) === String(selectedCategory));
      filtered = cat?.match
        ? filtered.filter(cat.match)
        : filtered.filter(item => String(item.category) === String(selectedCategory));
    }

    // A category can list its events soonest first (e.g. upcoming events)
    const sorted = sortNewestFirst(filtered);
    const activeCat = selectedCategory && filteredCategories.find(c => String(c.id) === String(selectedCategory));
    return activeCat?.oldestFirst ? sorted.reverse() : sorted;
  }, [items, selectedDepartment, selectedCategory, activeYear, selectedDate, filteredCategories, isSearching, searchWords]);


  // 3. Side Bar "Latest News" (Fixed logic: Top 5 items with category 'News' or just top 5 recent?)
  // User wanted "Latest News" on right.
  const latestNews = useMemo(() => {
    // Try to find items with category 'News' (id 1 or name 'News')
    const newsOnly = items.filter(item => item.category_name === 'News' || item.category === 1);
    // Fallback to just all items if no explicit 'News' found? Or show nothing?
    // Let's show top 5 items excluding the ones currently visible on left? No, usually independent.
    // const list = newsOnly.length > 0 ? newsOnly : items; // Fallback
    return newsOnly.slice(0, 5);
  }, [items]);


  // Pagination Logic
  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);
  const startIndex = (currentPage - 1) * eventsPerPage;
  const currentEvents = filteredEvents.slice(startIndex, startIndex + eventsPerPage);

  // Change page and bring the top of the list back into view
  const goToPage = (page) => {
    setCurrentPage(page);
    document.getElementById("events-activities")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // If the chosen year/date has events but none in the selected category (e.g.
  // 2027 only has upcoming events, not "Event Highlights"), fall back to
  // All Categories so the list shows the same events as the homepage calendar.
  const ensureCategoryHasEvents = (inScope) => {
    if (!selectedCategory) return;
    const cat = filteredCategories.find(c => String(c.id) === String(selectedCategory));
    const match = cat?.match ?? (item => String(item.category) === String(selectedCategory));
    const scoped = items.filter(inScope);
    if (scoped.length && !scoped.some(match)) setSelectedCategory("");
  };

  const handleYearSelect = (year) => {
    setSearchQuery("");
    setSelectedYear(year);
    setSelectedDate(null);
    setCurrentPage(1);
    ensureCategoryHasEvents(item => year === "both" || eventYear(item) === year);
  };

  // Clicking the active date again goes back to the whole year
  const handleDateSelect = (time) => {
    setSearchQuery("");
    const next = selectedDate === time ? null : time;
    setSelectedDate(next);
    setCurrentPage(1);
    ensureCategoryHasEvents(item =>
      next !== null
        ? parseEventDate(item.date)?.getTime() === next
        : activeYear === "both" || eventYear(item) === activeYear
    );
  };

  return (
    <section id="events-activities" className="py-16 pb-0 mx-auto container scroll-mt-28">
      {/* Header Section */}
      <div className="bg-[var(--dark-blue)] py-4 sm:py-5 md:py-6 rounded-xl px-3">
        <div className="container mx-auto px-2">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 flex-wrap">
            {/* Event Calendar Title */}
            <h2 className="text-white text-2xl sm:text-3xl md:text-[32px] lg:!text-[35px] w-full md:w-auto text-center md:text-left font-stix">Event Calendar</h2>

            {/* Year Tabs + Date Navigation */}
            <div className={`flex flex-col sm:flex-row items-center gap-3 flex-1 justify-center w-full md:w-auto max-w-full transition-opacity ${isSearching ? "opacity-50" : ""}`}>
              <div className="flex bg-white/10 rounded-lg p-1 flex-shrink-0" role="tablist" aria-label="Event year">
                {yearTabs.map((year) => {
                  const isActive = year === activeYear;
                  return (
                    <button
                      key={year}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleYearSelect(year)}
                      className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-md text-sm sm:text-base font-semibold transition-colors ${isActive
                        ? "bg-[var(--dark-orange-red-light)] text-black"
                        : "text-white hover:bg-white/10"
                        }`}
                    >
                      {year === "both" ? "Both" : year}
                    </button>
                  );
                })}
              </div>

            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-1 justify-center w-full sm:w-auto max-w-full overflow-hidden">
              <button className="date-nav-prev text-white hover:opacity-80 transition-opacity flex-shrink-0 p-1.5 md:p-2">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-5 sm:h-5 md:w-6 md:h-6">
                  <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div className="flex-1 max-w-[200px] sm:max-w-[300px] md:max-w-[400px]">
                <Swiper
                  key={activeYear ?? "none"}
                  modules={[Navigation]}
                  spaceBetween={6}
                  slidesPerView={3}
                  breakpoints={{
                    480: { slidesPerView: 4, spaceBetween: 8 },
                    640: { slidesPerView: 5, spaceBetween: 10 },
                    768: { slidesPerView: 5, spaceBetween: 12 },
                    1024: { slidesPerView: 5, spaceBetween: 12 },
                  }}
                  navigation={{
                    nextEl: ".date-nav-next",
                    prevEl: ".date-nav-prev",
                  }}
                  className="date-swiper"
                >
                  {dates.map((d) => {
                    const isActive = selectedDate === d.time;
                    return (
                      <SwiperSlide key={d.time}>
                        <button
                          type="button"
                          aria-pressed={isActive}
                          className={`w-full flex flex-col items-center cursor-pointer transition-all px-1.5 sm:px-2 md:px-2.5 py-1.5 sm:py-2 md:py-2.5 rounded-lg ${isActive
                            ? "bg-[var(--dark-orange-red-light)]"
                            : "text-white hover:bg-[var(--dark-orange-red-light)] hover:bg-opacity-10"
                            }`}
                          onClick={() => handleDateSelect(d.time)}
                        >
                          <span className={`text-base sm:text-lg md:text-xl font-semibold ${isActive ? "text-black" : "text-white"}`}>
                            {d.day}
                          </span>
                          <span className={`text-[10px] sm:text-xs whitespace-nowrap ${isActive ? "text-black" : "text-white opacity-80"}`}>
                            {d.month}
                          </span>
                        </button>
                      </SwiperSlide>
                    )
                  })}
                </Swiper>
              </div>

              <button className="date-nav-next text-white hover:opacity-80 transition-opacity flex-shrink-0 p-1.5 md:p-2">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-5 sm:h-5 md:w-6 md:h-6">
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            </div>

            {/* Filters Group (Department + Category, search on the right) */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 w-full">
              {/* Department Dropdown */}
              <div className="relative w-full sm:w-auto">
                <select
                  value={selectedDepartment}
                  onChange={(e) => { setSelectedDepartment(e.target.value); setCurrentPage(1); }}
                  className="bg-[var(--light-gray)] px-3 py-2 rounded-lg text-xs sm:text-sm appearance-none pr-8 focus:outline-none cursor-pointer w-full sm:w-[200px]"
                >
                  <option value="">All Departments</option>
                  {DEPARTMENT_OPTIONS.map(dep => (
                    <option key={dep.value} value={dep.value}>{dep.label}</option>
                  ))}
                </select>
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              {/* Category Dropdown */}
              <div className="relative w-full sm:w-auto">
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    const value = e.target.value;
                    setSelectedCategory(value);
                    setCurrentPage(1);
                    // Jump to a year that has events in the chosen category (e.g.
                    // upcoming events in next year) instead of showing an empty list.
                    if (value && activeYear !== "both") {
                      const cat = filteredCategories.find(c => String(c.id) === String(value));
                      const match = cat?.match ?? (item => String(item.category) === String(value));
                      if (!items.some(item => match(item) && eventYear(item) === activeYear)) {
                        setSelectedYear(latestYearFor(value));
                        setSelectedDate(null);
                      }
                    }
                  }}
                  className="bg-[var(--light-gray)] px-3 py-2 rounded-lg text-xs sm:text-sm appearance-none pr-8 focus:outline-none cursor-pointer w-full sm:w-[250px]"
                >
                  {filteredCategories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              {/* Search (all years) */}
              <div role="search" className="relative w-full sm:w-[300px] sm:ml-auto">
                <label htmlFor="event-calendar-search" className="sr-only">Search events of {searchYears}</label>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                  <path d="M20 20L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                  id="event-calendar-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  placeholder={`Search events of ${searchYears}`}
                  autoComplete="off"
                  className="bg-[var(--light-gray)] w-full pl-9 pr-9 py-2 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[var(--dark-orange-red-light)] [&::-webkit-search-cancel-button]:hidden"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => { setSearchQuery(""); setCurrentPage(1); }}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full text-gray-600 hover:bg-black/10"
                  >
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Search status: results come from all three years */}
            {isSearching && (
              <p className="w-full text-white/90 text-xs sm:text-sm font-plus-jakarta-sans" aria-live="polite">
                {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"} found for &ldquo;{searchQuery.trim()}&rdquo; across {searchYears}
                {selectedDepartment ? " in the selected department" : ""}.
              </p>
            )}

          </div>
        </div>
      </div>

      {/* Main Content Split View */}
      <div className="container mx-auto pt-8">
        <div className="flex flex-col">
          <div className={`grid grid-cols-1 ${showNews ? 'lg:grid-cols-3' : ''} gap-6 items-stretch mb-8`}>

            {/* Left Column: Filtered List */}
            <div className={`${showNews ? 'lg:col-span-2' : ''} flex flex-col h-full`}>
              {/* <h2 className="mb-6 text-3xl font-stix font-semibold">Latest Events</h2> */}

              {currentEvents.length > 0 ? (
                <div className="space-y-6 flex-grow min-h-0">
                  {currentEvents.map((item) => {
                    // Truncation logic helper for fallback content
                    const getTruncatedContent = (content) => {
                      const plainText = parseHtmlToText(content || '');
                      const words = plainText.split(/\s+/);
                      if (words.length <= 18) return plainText;
                      return words.slice(0, 18).join(" ") + " ....";
                    };

                    const shortDesc = item.short_para ? parseHtmlToText(item.short_para) : getTruncatedContent(item.content);

                    return (
                      <div key={item.id} className="bg-[var(--light-gray)] rounded-lg shadow-sm overflow-hidden flex items-center flex-wrap md:flex-nowrap">
                        <div className="relative p-3 md:p-5 w-full md:w-auto flex-shrink-0">
                          <div className="relative w-full md:w-[280px] h-[200px] md:h-[200px] rounded-lg overflow-hidden bg-[var(--dark-blue)]">
                            {/* Blurred copy fills the box so photos of any shape show in full without empty bars */}
                            <Image
                              src={item.images?.[0]?.image || "https://cdn.kalingauniversity.ac.in/common/student.jpg"}
                              alt=""
                              aria-hidden="true"
                              fill
                              sizes="(max-width: 768px) 100vw, 280px"
                              className="object-cover scale-110 blur-xl opacity-70"
                            />
                            <Image
                              src={item.images?.[0]?.image || "https://cdn.kalingauniversity.ac.in/common/student.jpg"}
                              alt={parseHtmlToText(item.heading)}
                              fill
                              sizes="(max-width: 768px) 100vw, 280px"
                              className="object-contain"
                            />
                            {(item.display_date ?? item.date) && (
                              <div className="absolute bottom-4 right-4 bg-[var(--dark-orange-red-light)] bg-opacity-90 px-3 py-1.5 rounded text-black text-xs font-bold">
                                {item.display_date ?? item.date}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="p-4 md:p-6 w-full">
                          <h3 className="text-xl md:text-2xl  mb-3 font-stix leading-tight">
                            {parseHtmlToText(item.heading)}
                          </h3>
                          <p className="text-[var(--text-gray)] mb-4 text-sm leading-relaxed">
                            {shortDesc}
                          </p>

                          <Link href={`/news-and-events/${item.slug}`}>
                            <GlobalArrowButton
                              className="w-fit !bg-[var(--light-gray)] !shadow-none hover:!shadow-none gap-3 !px-0"
                              textClassName="!text-[var(--button-red)] !text-base !ml-0 !px-0 font-bold"
                              arrowClassName="p-[3px] !px-1 mr-2 !py-1 !bg-[var(--button-red)]"
                              arrowIconClassName="!text-white"
                            >
                              Read More
                            </GlobalArrowButton>
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-16 text-center text-gray-500 bg-gray-50 rounded-lg">
                  {isSearching ? (
                    <>
                      No events found for &ldquo;{searchQuery.trim()}&rdquo;.{" "}
                      <button type="button" onClick={() => { setSearchQuery(""); setCurrentPage(1); }} className="font-semibold text-[var(--button-red)] underline">
                        Clear search
                      </button>
                    </>
                  ) : loading ? "Loading events..." : "No events found matching your filters."}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 mt-8">
                  <div className="flex justify-start">
                    {currentPage > 1 && (
                      <button
                        type="button"
                        onClick={() => goToPage(currentPage - 1)}
                        className="px-3 sm:px-5 py-2 rounded-lg bg-[var(--button-red)] text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2 sm:gap-4"
                      >
                        <DoubleChevron direction="left" />
                        <span className="font-semibold hidden sm:inline">Previous</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {pageItems(currentPage, totalPages).map((p, i) =>
                      p === "…" ? (
                        <span key={`gap-${i}`} className="px-1 text-gray-500">…</span>
                      ) : (
                        <button
                          key={p}
                          type="button"
                          onClick={() => goToPage(p)}
                          aria-current={currentPage === p ? "page" : undefined}
                          className={`min-w-8 h-8 sm:min-w-10 sm:h-10 px-2 rounded-lg transition-colors text-sm sm:text-base ${currentPage === p
                            ? "bg-[var(--button-red)] text-white font-semibold"
                            : "bg-[var(--light-gray)] text-gray-600 hover:bg-gray-300"
                            }`}
                        >
                          {p}
                        </button>
                      )
                    )}
                  </div>

                  <div className="flex justify-end">
                    {currentPage < totalPages && (
                      <button
                        type="button"
                        onClick={() => goToPage(currentPage + 1)}
                        className="px-3 sm:px-5 py-2 rounded-lg bg-[var(--button-red)] text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2 sm:gap-4"
                      >
                        <span className="font-semibold hidden sm:inline">Next</span>
                        <DoubleChevron direction="right" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Latest News Sidebar - Only show if showNews is true */}
            {showNews && (
              <div className="lg:col-span-1 flex h-full">
                <div className="bg-[var(--dark-blue)] rounded-lg p-6 w-full flex flex-col h-[600px] sticky top-24">
                  <div className="flex justify-center border-b border-white/20 pb-4 mb-4">
                    <h2 className="text-white !text-[30px] font-stix">Latest News</h2>
                  </div>

                  <div className="space-y-4 mb-6 flex-grow overflow-y-auto pr-2 custom-scrollbar">
                    {pinnedNews.map((item) => (
                      <div key={`pinned-${item.id ?? item.slug}`} className="flex flex-col gap-1 pb-4 border-b border-white/20">
                        {(item.display_date ?? item.date) && <p className="text-[var(--dark-orange-red-light)] text-xs mb-1 font-semibold">{item.display_date ?? item.date}</p>}
                        <h3 className="text-white text-xl leading-snug line-clamp-3 font-medium">
                          {parseHtmlToText(item.heading)}
                        </h3>
                        <Link
                          href={`/news-and-events/${item.slug}`}
                          className="mt-2 w-fit inline-flex items-center gap-2 text-sm font-semibold text-white bg-[var(--button-red)] hover:opacity-90 transition-opacity px-3 py-1.5 rounded-md"
                        >
                          Read More
                          <DoubleChevron direction="right" />
                        </Link>
                      </div>
                    ))}
                    {latestNewsEvents.map((news, index) => (
                      <a href={news.link} key={news.id || index} target="_blank" rel="noopener noreferrer" className="block group">
                        <div className={`flex flex-col gap-1 pb-4 ${index !== latestNewsEvents.length - 1 ? 'border-b border-white/20' : ''}`}>
                          <div className="flex-1 min-w-0">
                            <p className="text-[var(--dark-orange-red-light)] text-xs mb-1 font-semibold">{news.event_date}</p>
                            <h3 className="text-white text-xl leading-snug group-hover:text-gray-200 transition-colors line-clamp-3 font-medium">
                              {parseHtmlToText(news.event_name)}
                            </h3>
                          </div>
                        </div>
                      </a>
                    ))}
                    {latestNewsEvents.length === 0 && pinnedNews.length === 0 && (
                      <div className="text-white/60 text-sm text-center py-4 italic">
                        No recent news or events
                      </div>
                    )}
                  </div>

                  {/* <div className="mt-auto flex-shrink-0 flex justify-center pt-2">
                    <Link href="/news-and-events?category=1">
                      <GlobalArrowButton
                        className="w-fit !bg-[var(--dark-blue)] !shadow-none hover:!shadow-none gap-3 !px-0"
                        textClassName="!text-white !text-base !ml-0 !px-0 font-bold"
                        arrowClassName="p-[3px] !px-1 mr-2 !py-1 !bg-[var(--button-red)]"
                        arrowIconClassName="!text-white"
                      >
                        Explore More
                      </GlobalArrowButton>
                    </Link>
                  </div> */}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Scrollbar Styles */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </section>
  );
}
