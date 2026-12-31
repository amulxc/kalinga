/**
 * Blogs are written in the CMS as News & Events entries with the category
 * "Blog". Their CMS tags do two jobs:
 *  - "News" / "Event" (or "News & Events") are the tick boxes that also show
 *    the blog in the News & Events sections;
 *  - every other tag is a blog category, offered in the Blogs page's filter.
 */
import { sortNewestFirst } from "./eventFilters";

const tagNames = (item) => (item?.tags || []).map((t) => String(t?.tag_name || "").trim()).filter(Boolean);
const NEWS_TICK = /^news( (&|and) events?)?$/i;
const EVENT_TICK = /^(news (&|and) )?events?$/i;

export const isBlog = (item) => /^blogs?$/i.test(String(item?.category_name || "").trim());
export const isNewsBlog = (item) => isBlog(item) && tagNames(item).some((t) => NEWS_TICK.test(t));
export const isEventBlog = (item) => isBlog(item) && tagNames(item).some((t) => EVENT_TICK.test(t));
export const isTickedBlog = (item) => isNewsBlog(item) || isEventBlog(item);

/** Blog categories of a post: its tags, minus the News / Event tick boxes. */
export const blogCategories = (item) => tagNames(item).filter((t) => !NEWS_TICK.test(t) && !EVENT_TICK.test(t));

/** The homepage's three-item News & Events list: the two latest ticked blogs
 *  first (upcoming events are dated later and would always push them out). */
export function pickNewsListItems(results, featuredId) {
  const rest = results.filter((item) => item.id !== featuredId);
  const blogs = sortNewestFirst(rest.filter(isBlog)).slice(0, 2);
  return [...blogs, ...rest.filter((item) => !isBlog(item))].slice(0, 3);
}
