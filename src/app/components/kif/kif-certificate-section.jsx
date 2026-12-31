import Image from "next/image";
import Link from "next/link";

const CDN = "https://cdn.kalingauniversity.ac.in/kif";

const LOGOS = [
    { src: `${CDN}/startup+india.png`, alt: "Startup India" },
    { src: `${CDN}/mca.png`, alt: "Ministry of Corporate Affairs" },
    { src: `${CDN}/msme.png`, alt: "Ministry of MSME" },
];

/** Recognition logos and the MCA certificate link. */
export default function KIFCertificateSection() {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
                {LOGOS.map((logo) => (
                    <div key={logo.src} className="relative h-20 w-36">
                        <Image src={logo.src} alt={logo.alt} fill sizes="144px" className="object-contain" />
                    </div>
                ))}
            </div>
            <Link
                href={`${CDN}/KIF%2BMCA_compressed_removed.pdf`}
                target="_blank"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-[var(--button-red)] hover:underline"
            >
                <svg className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Ministry of Corporate Affairs Certificate
            </Link>
        </div>
    );
}
