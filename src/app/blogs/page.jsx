import BlogList from "../components/blogs/blog_list";
import AdmissionCareer from "../components/general/admission_cta";
import { getAllBlogCards } from "../lib/blogArchive";

const PER_PAGE = 9;
const one = (value) => String((Array.isArray(value) ? value[0] : value) || "").trim();

/** /blogs?category=<name>&page=<n>; the first page has no `page`. */
function blogsHref(category, page = 1) {
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (page > 1) query.set("page", String(page));
  return `/blogs${query.size ? `?${query}` : ""}`;
}

/** Only the requested page of cards is sent to the browser: there are over 1,000 blogs. */
async function getListing(searchParams) {
  const params = await searchParams;
  const posts = await getAllBlogCards();

  // Every category used by a post, ignoring differences in capitals
  const byKey = new Map();
  posts.forEach((p) => p.categories.forEach((c) => byKey.has(c.toLowerCase()) || byKey.set(c.toLowerCase(), c)));
  const categories = [...byKey.values()].sort((a, b) => a.localeCompare(b));

  const category = byKey.get(one(params.category).toLowerCase()) || "";
  const filtered = category
    ? posts.filter((p) => p.categories.some((c) => c.toLowerCase() === category.toLowerCase()))
    : posts;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const page = Math.min(Math.max(1, parseInt(one(params.page), 10) || 1), totalPages);
  return { posts: filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE), categories, category, page, totalPages };
}

export async function generateMetadata({ searchParams }) {
  const { category, page } = await getListing(searchParams);
  return {
    title: `${category ? `${category} Blogs` : "Blogs"}${page > 1 ? ` - Page ${page}` : ""} | Kalinga University`,
    description: "Read the latest blogs from Kalinga University, Raipur, on academics, careers, research, campus life and more.",
    alternates: { canonical: `https://kalingauniversity.ac.in${blogsHref(category, page)}` },
  };
}

export default async function BlogsPage({ searchParams }) {
  const { posts, categories, category, page, totalPages } = await getListing(searchParams);

  return (
    <>
      <BlogList
        posts={posts}
        categories={["", ...categories].map((c) => ({ label: c || "All Blogs", href: blogsHref(c), active: c === category }))}
        page={page}
        totalPages={totalPages}
        hrefForPage={(p) => blogsHref(category, p)}
      />
      <AdmissionCareer />
    </>
  );
}
