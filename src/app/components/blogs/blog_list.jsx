import Image from "next/image";
import Link from "next/link";

/** First, last and the pages around the current one; null marks a gap. */
function pageNumbers(page, total) {
  const shown = [...new Set([1, page - 1, page, page + 1, total])].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  return shown.flatMap((p, i) => (i && p - shown[i - 1] > 1 ? [null, p] : [p]));
}

const pageClass = "min-w-10 h-10 px-3 rounded-lg inline-flex items-center justify-center";

export default function BlogList({ posts, categories, page, totalPages, hrefForPage }) {
  return (
    <section id="blogs" className="container mx-auto px-4 py-12 md:py-16 scroll-mt-28">
      <nav aria-label="Blog categories" className="flex flex-wrap gap-2 md:gap-3 mb-8">
        {categories.map((c) => (
          <Link
            key={c.href}
            href={`${c.href}#blogs`}
            prefetch={false}
            aria-current={c.active ? "true" : undefined}
            className={`px-4 py-2 rounded-lg text-sm md:text-base font-plus-jakarta-sans transition-colors ${c.active
              ? "bg-[var(--button-red)] text-white font-semibold"
              : "bg-[var(--lite-sand)] text-[var(--foreground)] hover:opacity-90"
              }`}
          >
            {c.label}
          </Link>
        ))}
      </nav>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blogs/${encodeURIComponent(post.slug)}`}
            prefetch={false}
            className="group flex flex-col bg-[var(--light-gray)] rounded-lg shadow-sm overflow-hidden"
          >
            <div className="relative w-full h-[220px] overflow-hidden bg-[var(--dark-blue)]">
              {post.image ? (
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                // Most old blogs have no photo: show their category instead
                <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center p-6 text-center font-stix text-2xl md:text-3xl text-white">
                  {post.categories[0] || "Kalinga Blogs"}
                </span>
              )}
            </div>
            <div className="p-5 flex flex-col flex-1">
              <p className="text-xs font-semibold text-gray-600 mb-2">
                {[post.date, ...post.categories].filter(Boolean).join(" · ")}
              </p>
              <h2 className="!text-xl md:!text-2xl font-stix leading-tight mb-3 line-clamp-3 break-words">{post.title}</h2>
              {post.author && <p className="text-sm font-semibold mb-2">{post.author}</p>}
              <p className="text-sm leading-relaxed text-[var(--text-gray)] mb-4 line-clamp-4 break-words">{post.summary}</p>
              <span className="mt-auto text-base font-bold text-[var(--button-red)] group-hover:underline">Read More</span>
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Blog pages" className="flex flex-wrap justify-center gap-2 mt-10">
          {page > 1 && (
            <Link href={`${hrefForPage(page - 1)}#blogs`} prefetch={false} className={`${pageClass} bg-[var(--light-gray)] text-gray-600 hover:bg-gray-300`}>Previous</Link>
          )}
          {pageNumbers(page, totalPages).map((p, i) => (p === null ? (
            <span key={`gap-${i}`} className="h-10 inline-flex items-center text-gray-600">…</span>
          ) : (
            <Link
              key={p}
              href={`${hrefForPage(p)}#blogs`}
              prefetch={false}
              aria-label={`Page ${p}`}
              aria-current={page === p ? "page" : undefined}
              className={`${pageClass} ${page === p
                ? "bg-[var(--button-red)] text-white font-semibold"
                : "bg-[var(--light-gray)] text-gray-600 hover:bg-gray-300"
                }`}
            >
              {p}
            </Link>
          )))}
          {page < totalPages && (
            <Link href={`${hrefForPage(page + 1)}#blogs`} prefetch={false} className={`${pageClass} bg-[var(--light-gray)] text-gray-600 hover:bg-gray-300`}>Next</Link>
          )}
        </nav>
      )}
    </section>
  );
}
