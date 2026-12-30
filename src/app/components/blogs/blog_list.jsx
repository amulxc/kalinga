"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const PER_PAGE = 9;

export default function BlogList({ posts = [], failed = false }) {
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  // Every category used by a post, ignoring differences in capitals
  const categories = useMemo(() => {
    const byKey = new Map();
    posts.forEach((p) => p.categories.forEach((c) => byKey.has(c.toLowerCase()) || byKey.set(c.toLowerCase(), c)));
    return [...byKey.values()].sort((a, b) => a.localeCompare(b));
  }, [posts]);

  const filtered = category
    ? posts.filter((p) => p.categories.some((c) => c.toLowerCase() === category.toLowerCase()))
    : posts;
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const goToPage = (p) => {
    setPage(p);
    document.getElementById("blogs")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!posts.length) {
    return (
      <section id="blogs" className="container mx-auto px-4 py-16">
        <p className="py-16 text-center text-gray-600 bg-gray-50 rounded-lg">
          {failed ? "Blogs could not be loaded right now. Please try again in a few minutes." : "New blogs are coming soon."}
        </p>
      </section>
    );
  }

  return (
    <section id="blogs" className="container mx-auto px-4 py-12 md:py-16 scroll-mt-28">
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2 md:gap-3 mb-8" role="group" aria-label="Filter blogs by category">
          {["", ...categories].map((c) => (
            <button
              key={c || "all"}
              type="button"
              aria-pressed={category === c}
              onClick={() => { setCategory(c); setPage(1); }}
              className={`px-4 py-2 rounded-lg text-sm md:text-base font-plus-jakarta-sans transition-colors ${category === c
                ? "bg-[var(--button-red)] text-white font-semibold"
                : "bg-[var(--lite-sand)] text-[var(--foreground)] hover:opacity-90"
                }`}
            >
              {c || "All Blogs"}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((post) => (
          <Link
            key={post.id}
            href={`/blogs/${post.slug}`}
            className="group flex flex-col bg-[var(--light-gray)] rounded-lg shadow-sm overflow-hidden"
          >
            <div className="relative w-full h-[220px] overflow-hidden bg-[var(--dark-blue)]">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <p className="text-xs font-semibold text-gray-600 mb-2">
                {[post.date, ...post.categories].filter(Boolean).join(" · ")}
              </p>
              <h2 className="!text-xl md:!text-2xl font-stix leading-tight mb-3">{post.title}</h2>
              <p className="text-sm leading-relaxed text-[var(--text-gray)] mb-4">{post.summary}</p>
              <span className="mt-auto text-base font-bold text-[var(--button-red)] group-hover:underline">Read More</span>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Blog pages" className="flex flex-wrap justify-center gap-2 mt-10">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => goToPage(p)}
              aria-current={page === p ? "page" : undefined}
              className={`min-w-10 h-10 px-2 rounded-lg ${page === p
                ? "bg-[var(--button-red)] text-white font-semibold"
                : "bg-[var(--light-gray)] text-gray-600 hover:bg-gray-300"
                }`}
            >
              {p}
            </button>
          ))}
        </nav>
      )}
    </section>
  );
}
