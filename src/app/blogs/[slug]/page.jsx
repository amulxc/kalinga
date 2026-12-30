import Image from "next/image";
import { notFound } from "next/navigation";
import EventDetailContent from "@/app/components/news_and_events/event_detail_content";
import AdmissionCareer from "@/app/components/general/admission_cta";
import Breadcrumb from "@/app/components/layout/Breadcrumb";
import { fetchNewsEventDetails, parseHtmlToParagraphs, parseHtmlToText } from "@/app/lib/api";
import { blogCategories, isBlog } from "@/app/lib/blogs";

async function getBlog(params) {
  const { slug } = await params;
  const item = await fetchNewsEventDetails(decodeURIComponent(slug));
  return item && isBlog(item) && item.is_published !== false ? item : null;
}

const bannerOf = (item) => item.images?.find((img) => img.is_featured) || item.images?.[0];

export async function generateMetadata({ params }) {
  const item = await getBlog(params).catch(() => null);
  if (!item) return { title: "Blogs | Kalinga University" };

  const title = item.meta_title || `${parseHtmlToText(item.heading)} | Kalinga University`;
  const description = item.meta_description || parseHtmlToText(item.short_para || item.content).slice(0, 160);
  const image = item.og_image || bannerOf(item)?.image;
  return {
    title,
    description,
    alternates: { canonical: `https://kalingauniversity.ac.in/blogs/${item.slug}` },
    openGraph: { type: "article", title: item.og_title || title, description: item.og_description || description, images: image ? [image] : [] },
  };
}

export default async function BlogPage({ params }) {
  const item = await getBlog(params);
  if (!item) notFound();

  const title = parseHtmlToText(item.heading);
  const banner = bannerOf(item);
  const tags = [
    ...(item.date ? [{ label: item.date, color: "orange" }] : []),
    ...blogCategories(item).map((label) => ({ label, color: "blue" })),
  ];
  const gallery = (item.images || [])
    .filter((img) => img !== banner)
    .map((img) => ({ id: img.id, src: img.image, alt: img.alt || title }));

  return (
    <>
      <Breadcrumb title={title} fromEventPage />
      {banner && (
        <div className="container mx-auto px-4 pt-12">
          <div className="relative w-full h-[240px] md:h-[440px] rounded-xl overflow-hidden">
            <Image src={banner.image} alt={banner.alt || title} fill sizes="100vw" className="object-contain" priority />
          </div>
        </div>
      )}
      <EventDetailContent
        tags={tags}
        title={title}
        description={parseHtmlToParagraphs(item.content)}
        htmlContent={item.content}
        galleryImages={gallery}
        link={item.link}
        showMainImage={false}
        enableLightbox
      />
      <AdmissionCareer />
    </>
  );
}
