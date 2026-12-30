/**
 * The blogs recovered from the old Kalinga Plus site (2020-2025). They are kept
 * as files because they were never in the CMS:
 *  - data/blog-archive/index.json: what the cards need, newest first;
 *  - data/blog-archive/posts-<n>.json: article HTML by slug, 50 per file.
 * Server only: the files are far too big to send to the browser.
 */
import { fetchBlogs, parseHtmlToText } from "./api";
import { blogCategories } from "./blogs";
import { sortNewestFirst } from "./eventFilters";
import archive from "../data/blog-archive/index.json";

const bySlug = new Map(archive.map((post) => [post.slug, post]));

export const getArchivedBlog = (slug) => bySlug.get(slug) || null;

export async function getArchivedBlogHtml(post) {
  const file = await import(`../data/blog-archive/posts-${post.file}.json`);
  return (file.default || file)[post.slug] || "";
}

/** Gives up on a CMS call that hangs, so the old blogs still show. */
export function withTimeout(promise, ms = 6000) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("CMS took too long")), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function cmsCard(item) {
  const text = parseHtmlToText(item.short_para || item.content);
  const words = text.split(" ");
  return {
    id: item.id,
    slug: item.slug,
    title: parseHtmlToText(item.heading),
    summary: words.length > 28 ? `${words.slice(0, 28).join(" ")}…` : text,
    date: item.date || "",
    author: "",
    image: (item.images?.find((img) => img.is_featured) || item.images?.[0])?.image || "",
    categories: blogCategories(item),
    updatedAt: item.updated_at,
  };
}

/** CMS blogs and old blogs as cards, newest first. A CMS blog replaces an old one with the same slug. */
export async function getAllBlogCards() {
  let cms = [];
  try {
    cms = (await withTimeout(fetchBlogs())).map(cmsCard);
  } catch (error) {
    console.error("Blogs: showing only the old blogs,", error?.message || error);
  }
  const cmsSlugs = new Set(cms.map((post) => post.slug));
  return sortNewestFirst([...cms, ...archive.filter((post) => !cmsSlugs.has(post.slug))]);
}
