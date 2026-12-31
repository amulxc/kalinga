'use client'
import React, { useState, useEffect, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import GlobalArrowButton from '../general/global-arrow_button'
import FeaturedNewsCard from '../general/featured_news_card'
import SectionHeading from '../general/SectionHeading'

import { fetchNewsEvents, parseHtmlToText } from '../../lib/api'
import { EVENT_CALENDAR_SLUGS } from '../../lib/localNewsEvents'
import { isEventBlog, pickNewsListItems } from '../../lib/blogs'
import { DEPARTMENT_OPTIONS, matchesDepartment, eventYear, sortNewestFirst, yearTabsFor } from '../../lib/eventFilters'

const FALLBACK_IMAGE = 'https://cdn.kalingauniversity.ac.in/common/student.jpg'

export default function NewsEvents({ categoryId, categoryIds, title, fallback = 'hide', hideCalendar = false, titleClassName = '' }) {
  const [newsItems, setNewsItems] = useState([])
  const [featuredNews, setFeaturedNews] = useState(null)
  const [calendarEvents, setCalendarEvents] = useState([])
  const [selectedYear, setSelectedYear] = useState(null) // null = latest year; 'both' = every year
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [loading, setLoading] = useState(true)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const loadNews = async () => {
      try {
        // Blogs ticked "News" or "Event" in the CMS show here too
        const data = await fetchNewsEvents({}, { includeTickedBlogs: true })
        if (data && data.results) {
          let results = data.results

          // --- 0. Filtering Logic Based on Props ---
          let filteredResults = results;

          if (categoryIds && categoryIds.length > 0) {
            // Filter by multiple IDs
            filteredResults = results.filter(item =>
              categoryIds.includes(String(item.category))
            );
          } else if (categoryId) {
            // Filter by single ID
            filteredResults = results.filter(item =>
              String(item.category) === String(categoryId)
            );
          }

          // --- Fallback Logic ---
          if (filteredResults.length === 0) {
            if (fallback === 'hide') {
              setIsVisible(false);
              setLoading(false);
              return; // Exit early
            } else {
              // fallback === 'all' (default)
              filteredResults = results;
            }
          }

          // Use the filtered (or fallback) results for the rest of the component
          results = filteredResults;


          // 1. Featured News Logic
          const featured = results.find(item => item.is_featured) || results[0]

          if (featured) {
            setFeaturedNews({
              id: featured.id,
              title: parseHtmlToText(featured.heading),
              image: featured.images && featured.images.length > 0 ? featured.images[0].image : 'https://cdn.kalingauniversity.ac.in/common/student.jpg',
              date: featured.display_date ?? featured.date,
              badgeText: featured.category_name,
              slug: featured.slug
            })
          }

          // 2. News List Logic (Exclude featured, top 3, no desc)
          const listItems = pickNewsListItems(results, featured?.id)
            .map(item => ({
              id: item.id,
              date: item.display_date ?? item.date,
              title: parseHtmlToText(item.heading),
              image: item.images && item.images.length > 0 ? item.images[0].image : 'https://cdn.kalingauniversity.ac.in/common/student.jpg',
              slug: item.slug
            }))

          setNewsItems(listItems)

          // 3. Event Calendar: on the homepage, the same events as the News & Events
          // page's Event Calendar; with category props (Sports, NSS, Research
          // pages), everything in `results`.
          const isCategoryMode = categoryId || (categoryIds && categoryIds.length > 0)
          setCalendarEvents(
            isCategoryMode ? results : results.filter(item => EVENT_CALENDAR_SLUGS.has(item.slug) || isEventBlog(item))
          )
        }
      } catch (error) {
        console.error("Failed to load news", error)
      } finally {
        setLoading(false)
      }
    }
    loadNews()
  }, [categoryId, categoryIds, fallback])

  // Year tabs: 2026, 2025 (plus any other year with events), then "Both"
  const yearTabs = useMemo(() => yearTabsFor(calendarEvents), [calendarEvents])
  const activeYear = selectedYear ?? yearTabs[0]

  const filteredEvents = useMemo(() => {
    let list = calendarEvents
    if (activeYear !== 'both') {
      list = list.filter(item => eventYear(item) === activeYear)
    }
    if (selectedDepartment) {
      list = list.filter(item => matchesDepartment(item, selectedDepartment))
    }
    return sortNewestFirst(list).map(item => ({
      id: item.id,
      date: item.display_date ?? item.date,
      title: parseHtmlToText(item.heading),
      image: item.images?.[0]?.image || FALLBACK_IMAGE,
      slug: item.slug,
    }))
  }, [calendarEvents, activeYear, selectedDepartment])

  if (!isVisible && !loading) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
        .news-scrollbar-show::-webkit-scrollbar {
          width: 8px;
        }
        .news-scrollbar-show::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .news-scrollbar-show::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 10px;
        }
        .news-scrollbar-show::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
        .news-scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .news-scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .events-scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .date-scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .date-scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
      <section className="relative w-full py-16" suppressHydrationWarning={true}>
        <div suppressHydrationWarning className="container mx-auto px-2">
          {/* Main Layout: News section with title + Event Calendar */}
          <div suppressHydrationWarning className={`${hideCalendar ? 'flex justify-center' : 'grid grid-cols-1 md:grid-cols-[1.8fr_2.0fr_1.15fr]'} gap-6 sm:gap-6 items-end`}>
            {/* Left section: News & Events title and two cards */}
            <div suppressHydrationWarning className={`${hideCalendar ? 'w-full md:w-[82%]' : 'md:col-span-2'} flex flex-col`}>
              {/* Section title */}
              <SectionHeading
                title={title || "News & Events"}
                titleClassName={` ${titleClassName} text-[var(--foreground)] mb-5`}
              />

              {/* Two column grid for news cards: If single item and hiding calendar, use flex center */}
              <div suppressHydrationWarning className={`${(hideCalendar && newsItems.length === 0) ? 'flex justify-center' : 'grid grid-cols-1 md:grid-cols-2'} gap-6 sm:gap-6`}>
                {/* Column 1: Featured news */}
                {featuredNews ? (
                  <Link href={`/news-and-events/${featuredNews.slug}`} className={`${(hideCalendar && newsItems.length === 0) ? 'w-full md:w-[48%]' : 'block h-full'}`}>
                    <FeaturedNewsCard
                      image={featuredNews.image}
                      alt={featuredNews.title}
                      badgeText={featuredNews.badgeText || "Featured"}
                      title={featuredNews.title}
                    />
                  </Link>
                ) : (
                  <div className="h-full bg-gray-200 animate-pulse rounded-lg min-h-[300px]"></div>
                )}

                {/* Column 2: stacked news list - Hide if empty and hiding calendar */}
                {(!hideCalendar || newsItems.length > 0) && (
                  <div suppressHydrationWarning className={`${(hideCalendar && newsItems.length === 0) ? 'hidden' : 'w-full'}`}>
                    <div suppressHydrationWarning className="bg-[var(--light-gray)] rounded-lg shadow-lg w-full h-auto md:h-[380px] p-4 sm:p-5 flex flex-col">
                      {/* Items List - Fixed 3 items, no read more toggle */}
                      <div className="flex-1 space-y-4">
                        {newsItems.length > 0 ? (
                          newsItems.map((news) => (
                            <Link href={`/news-and-events/${news.slug}`} key={news.id} className="flex items-start gap-3 group">
                              <div className="relative w-22 h-22 rounded-lg overflow-hidden flex-shrink-0" style={{ borderRadius: '10px' }}>
                                <Image
                                  src={news.image}
                                  alt={news.title}
                                  fill
                                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                              </div>
                              <div className="flex-1 pt-1">
                                {news.date && <p className="text-xs text-gray-600 font-semibold !text-[12px]">{news.date}</p>}
                                <h4 className="text-sm text-gray-800 !font-medium leading-tight mb-1 group-hover:text-[var(--dark-blue)] transition-colors">{news.title}</h4>
                              </div>
                            </Link>
                          ))
                        ) : (
                          <div className="h-full flex items-center justify-center">
                            <p className="text-gray-500 text-center">No additional news found.</p>
                          </div>
                        )}
                      </div>

                      <div className="mt-2 flex justify-center flex-shrink-0">
                        <Link href="/news-and-events">
                          <GlobalArrowButton
                            as="span"
                            variant="no-arrow"
                            className="w-fit !bg-[var(--light-gray)] !shadow-none hover:!shadow-none gap-3 !px-0"
                            textClassName="!text-[#000] !font-semibold !ml-0 !px-0"
                          >
                            Know More
                          </GlobalArrowButton>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Column 3: Event Calendar */}
            {!hideCalendar && (
              <div className="w-full max-w-[380px] md:max-w-[420px]">
                <div className="bg-[var(--dark-blue)] text-white overflow-hidden shadow-lg h-[560px] md:h-[470px] w-full rounded-[9px] p-4 sm:p-5 flex flex-col">
                  <div className="pb-3 flex justify-center flex-shrink-0">
                    <h3 className="!text-[28px] font-stix text-center font-medium leading-tight">Event Calendar</h3>
                  </div>

                  {/* Year tabs */}
                  <div className="flex bg-white/10 rounded-lg p-1 mb-3 flex-shrink-0" role="tablist" aria-label="Event year">
                    {yearTabs.map((year) => {
                      const isActive = year === activeYear
                      return (
                        <button
                          key={year}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setSelectedYear(year)}
                          className={`flex-1 px-3 py-1.5 rounded-md text-sm font-semibold transition-colors ${isActive
                            ? 'bg-[var(--dark-orange-red-light)] text-black'
                            : 'text-white hover:bg-white/10'
                            }`}
                        >
                          {year === 'both' ? 'Both' : year}
                        </button>
                      )
                    })}
                  </div>

                  {/* Department dropdown */}
                  <div className="relative mb-4 pb-4 border-b border-white/40 flex-shrink-0">
                    <select
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      aria-label="Filter events by department"
                      className="bg-[var(--light-gray)] text-black px-3 py-2 rounded-lg text-sm appearance-none pr-8 focus:outline-none cursor-pointer w-full"
                    >
                      <option value="">All Departments</option>
                      {DEPARTMENT_OPTIONS.map(dep => (
                        <option key={dep.value} value={dep.value}>{dep.label}</option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-[18px] -translate-y-1/2 pointer-events-none text-black">
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>

                  {/* Events list, newest first */}
                  <div className="overflow-y-auto events-scrollbar-hide flex-1 min-h-0 space-y-3">
                    {filteredEvents.length > 0 ? (
                      filteredEvents.map((event) => (
                        <Link href={`/news-and-events/${event.slug}`} key={event.id} className="flex items-start gap-3 group">
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0" style={{ borderRadius: '10px' }}>
                            <Image
                              src={event.image}
                              alt={event.title}
                              fill
                              sizes="64px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            {event.date && <p className="text-xs text-white/70 font-semibold !text-[12px]">{event.date}</p>}
                            <p className="text-sm text-white !font-medium leading-snug line-clamp-3 group-hover:text-orange-300 transition-colors">{event.title}</p>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <p className="text-center text-white/50 py-4">{loading ? 'Loading events...' : activeYear === 'both' ? 'No events found.' : `No ${activeYear} events found.`}</p>
                    )}
                  </div>

                  <div className="pt-3 flex justify-center flex-shrink-0">
                    <Link href="/news-and-events#events-activities">
                      <GlobalArrowButton
                        as="span"
                        className="w-fit !bg-white !text-black"
                        arrowClassName="!bg-[var(--button-red)]"
                        arrowIconClassName="!text-white"
                        textClassName="!text-black !font-semibold"
                      >
                        Know More
                      </GlobalArrowButton>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
