import BlogList from "../components/blogs/blog_list";
import AdmissionCareer from "../components/general/admission_cta";
import { fetchBlogs, parseHtmlToText } from "../lib/api";
import { blogCategories } from "../lib/blogs";

export const revalidate = 300;

export const metadata = {
  title: "Blogs | Kalinga University",
  description: "Read the latest blogs from Kalinga University, Raipur, on academics, careers, research, campus life and more.",
  alternates: { canonical: "https://kalingauniversity.ac.in/blogs" },
};

const FALLBACK_IMAGE = "https://cdn.kalingauniversity.ac.in/common/student.jpg";

function summary(item) {
  const text = parseHtmlToText(item.short_para || item.content);
  const words = text.split(" ");
  return words.length > 28 ? `${words.slice(0, 28).join(" ")}…` : text;
}

export default async function BlogsPage() {
  let posts = [];
  let failed = false;
  try {
    // Only what the cards need, so full articles aren't sent to the browser
    posts = (await fetchBlogs()).map((item) => ({
      id: item.id,
      slug: item.slug,
      title: parseHtmlToText(item.heading),
      summary: summary(item),
      date: item.date || "",
      image: (item.images?.find((img) => img.is_featured) || item.images?.[0])?.image || FALLBACK_IMAGE,
      categories: blogCategories(item),
    }));
  } catch {
    failed = true; // already logged by fetchBlogs
  }

  return (
    <>
      <BlogList posts={posts} failed={failed} />
      <AdmissionCareer />
    </>
  );
}
