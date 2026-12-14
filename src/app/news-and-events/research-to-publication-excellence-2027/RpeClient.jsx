"use client";

import Image from "next/image";
import SustainabilitySideNav from "../../components/sustainability/SustainabilitySideNav";
import SustainabilitySectionPicker from "../../components/sustainability/SustainabilitySectionPicker";
import SectionBlock from "../../components/sustainability/SectionBlock";
import useScrollSpy from "../../components/sustainability/useScrollSpy";
import {
  RPE_ASSETS, REGISTRATION_URL, RPE_SECTIONS, OVERVIEW, RESOURCE_PERSONS, TOOLS,
  OBJECTIVES, WORKSHOPS, FEES, GUIDELINES, LOGISTICS, CERTIFICATION_INTRO, CERTIFICATES,
  BANK_DETAILS, COMMITTEE,
} from "./rpeData";

/**
 * Research to Publication Excellence (RPE) programme page. Same reading
 * pattern as the Sustainability page (sticky section rail on the left, picker
 * on mobile), with an event hero that puts dates, fee and the two actions
 * people come for (register, brochure) above the fold.
 */

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 2.5V10M8 10L5 7M8 10L11 7M3 13H13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
    <circle cx="10" cy="10" r="10" fill="var(--button-red)" />
    <path d="M6 10.5L8.5 13L14 7.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Renders the ordinal suffix of dates as superscript: "18th" -> 18<sup>th</sup>. */
function withOrdinals(text) {
  return text.split(/(\d+(?:st|nd|rd|th)\b)/).map((part, i) => {
    const match = part.match(/^(\d+)(st|nd|rd|th)$/);
    return match ? <span key={i}>{match[1]}<sup>{match[2]}</sup></span> : part;
  });
}

function PrimaryButton({ href, children, external = false, download = false, variant = "red" }) {
  const styles = {
    red: "bg-[var(--button-red)] text-white hover:opacity-90",
    light: "bg-white text-[var(--dark-blue)] hover:bg-white/90",
    outline: "border border-white/70 text-white hover:bg-white/10",
    outlineDark: "border border-[var(--dark-blue)] text-[var(--dark-blue)] hover:bg-[var(--dark-blue)] hover:text-white",
  };
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...(download && { download: true })}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm md:text-base font-semibold font-plus-jakarta-sans transition-colors ${styles[variant]}`}
    >
      {children}
    </a>
  );
}

function Hero({ onJump }) {
  const facts = [
    { label: "Duration", value: "January 2027 – June 2027" },
    { label: "Mode", value: "Hybrid" },
    { label: "Organised by", value: "Knowledge Resource Centre (KRC) & Hive Mind: The Research Club" },
    {
      label: "In collaboration with",
      value: (
        <Image
          src={RPE_ASSETS.campusOnLogo}
          alt="CampusOn"
          width={1743}
          height={485}
          className="mt-1 h-10 md:h-12 w-auto rounded-md"
        />
      ),
    },
  ];

  return (
    <section className="container mx-auto px-4 pt-4">
      <div className="relative overflow-hidden rounded-3xl bg-[var(--dark-blue)]">
        <Image
          src={RPE_ASSETS.banner}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--dark-blue)] via-[var(--dark-blue)]/90 to-[var(--dark-blue)]/50" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-14">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h1 className="font-stix text-white !text-3xl sm:!text-4xl lg:!text-5xl !leading-tight">
              Research to Publication Excellence (RPE)
            </h1>
            <p className="mt-3 font-plus-jakarta-sans text-lg md:text-xl text-[var(--dark-orange-red-light)]">
              From Research Foundations to Scholarly Impact
            </p>
            <p className="mt-4 max-w-2xl font-plus-jakarta-sans text-sm md:text-base text-white/85 leading-relaxed">
              A six-month hybrid programme of expert-led workshops that takes you from research design and data analysis to a publication-ready manuscript.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <PrimaryButton href={REGISTRATION_URL} external>
                Register Now <ArrowIcon />
              </PrimaryButton>
              <PrimaryButton href={RPE_ASSETS.brochure} variant="outline" external>
                <DownloadIcon /> Download Brochure
              </PrimaryButton>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <dl className="w-full rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-5 sm:p-6 space-y-4">
              {facts.map((fact) => (
                <div key={fact.label} className="border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                  <dt className="text-xs uppercase tracking-wider text-white/60 font-plus-jakarta-sans">{fact.label}</dt>
                  <dd className="mt-1 text-white font-semibold font-plus-jakarta-sans text-sm md:text-base">{fact.value}</dd>
                </div>
              ))}
              <div className="rounded-xl bg-[var(--dark-orange-red-light)] px-4 py-3 text-black font-plus-jakarta-sans">
                <p className="text-xs font-bold uppercase tracking-wide">Early-bird fee</p>
                <p className="text-sm md:text-base"><strong>INR 1,500</strong> for registrations on or before <strong>31<sup>st</sup> December 2026</strong></p>
              </div>
            </dl>
          </div>
        </div>

        {/* Workshop dates strip */}
        <div className="relative border-t border-white/15 bg-black/20">
          <ol className="flex overflow-x-auto date-scrollbar-hide">
            {WORKSHOPS.map((w) => (
              <li key={w.month} className="flex-1 min-w-[150px] border-r border-white/10 last:border-r-0">
                <button
                  type="button"
                  onClick={() => onJump("schedule")}
                  className="w-full px-4 py-4 text-left hover:bg-white/10 transition-colors"
                >
                  <span className="block text-[11px] uppercase tracking-wider text-[var(--dark-orange-red-light)] font-bold">{w.month} 2027</span>
                  <span className="block text-white text-sm font-semibold font-plus-jakarta-sans">{withOrdinals(w.dates.replace(/ 2027$/, ""))}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function OverviewSection() {
  return (
    <SectionBlock id="overview" title="Programme Overview">
      <p>{OVERVIEW}</p>
      <div className="pt-2">
        <p className="font-semibold text-[var(--foreground)] mb-3">Tools you will work with</p>
        <ul className="flex flex-wrap gap-2">
          {TOOLS.map((tool) => (
            <li key={tool} className="rounded-full border border-[var(--dark-blue)]/20 bg-[var(--dark-blue)]/5 px-3 py-1 text-sm text-[var(--dark-blue)] font-medium">
              {tool}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border-l-4 border-[var(--dark-blue)] bg-[var(--card-gray)] p-5">
        <p className="font-semibold text-[var(--foreground)] mb-1">Resource Persons</p>
        <p>{RESOURCE_PERSONS}</p>
      </div>
    </SectionBlock>
  );
}

function ObjectivesSection() {
  return (
    <SectionBlock id="objectives" title="Objectives of the Programme">
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {OBJECTIVES.map((objective, i) => (
          <li key={objective} className="flex gap-3 rounded-xl bg-[var(--card-gray)] p-4">
            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[var(--dark-blue)] text-white text-sm font-bold">
              {i + 1}
            </span>
            <span>{objective.replace(/^To (\w)/, (_, first) => first.toUpperCase())}</span>
          </li>
        ))}
      </ol>
    </SectionBlock>
  );
}

function ScheduleSection() {
  return (
    <SectionBlock id="schedule" title="Workshop Schedule">
      <ol className="space-y-6">
        {WORKSHOPS.map((w) => (
          <li key={w.month}>
            <div className="rounded-2xl border border-gray-200 bg-white p-4 md:p-5 shadow-sm">
              {/* The January workshop lists its dates day by day, so it carries no date chip. */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="font-stix !text-xl md:!text-2xl !leading-snug text-[var(--foreground)]">{w.title}</h3>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  {!w.days && (
                    <span className="rounded-full bg-[var(--card-sandal)] px-3 py-1 text-[var(--button-red)]">{withOrdinals(w.dates)}</span>
                  )}
                  <span className="rounded-full bg-[var(--card-gray)] px-3 py-1 text-[var(--dark-gray)]">{w.duration}</span>
                  <span className="rounded-full bg-[var(--dark-blue)]/5 px-3 py-1 text-[var(--dark-blue)]">Fee: {w.fee}</span>
                </div>
              </div>

              {w.days && (
                <div className="mt-4 grid grid-cols-1 xl:grid-cols-2 gap-3">
                  {w.days.map((day) => (
                    <div key={day.date} className="rounded-xl bg-[var(--card-gray)] p-3 md:p-4">
                      <p className="font-bold text-[var(--dark-blue)] text-sm mb-2">{withOrdinals(day.date)}</p>
                      <ul className="space-y-2">
                        {day.sessions.map((session, s) => (
                          <li key={session} className="flex flex-col sm:flex-row gap-1 sm:gap-2 text-sm">
                            <span className="mt-0.5 h-fit w-fit flex-shrink-0 rounded bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase text-[var(--button-red)]">
                              {s === 0 ? "1st half" : "2nd half"}
                            </span>
                            <span>{session}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </SectionBlock>
  );
}

function FeeSection() {
  return (
    <SectionBlock id="fee" title="Programme Fee" subtitle="Instalment-based payment">
      <p>
        The Research to Publication Excellence (RPE) Programme follows a flexible, instalment-based payment structure, enabling participants to continue their learning journey according to their research interests and requirements.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {FEES.map((fee) => (
          <div
            key={fee.category}
            className={`relative rounded-2xl p-5 ${fee.highlight
              ? "bg-[var(--dark-blue)] text-white shadow-lg"
              : "bg-[var(--card-gray)]"}`}
          >
            {fee.highlight && (
              <span className="absolute right-4 top-4 rounded-full bg-[var(--dark-orange-red-light)] px-2.5 py-0.5 text-[11px] font-bold uppercase text-black">
                Ends 31 Dec 2026
              </span>
            )}
            <p className={`text-xs uppercase tracking-wider ${fee.highlight ? "text-white/70" : "text-[var(--light-text-gray)]"}`}>{withOrdinals(fee.note)}</p>
            <p className={`mt-1 font-semibold ${fee.highlight ? "text-white" : "text-[var(--foreground)]"}`}>{fee.category}</p>
            <p className={`mt-3 font-stix !text-3xl ${fee.highlight ? "text-[var(--dark-orange-red-light)]" : "text-[var(--button-red)]"}`}>{fee.amount}</p>
            <p className={`mt-2 text-sm ${fee.highlight ? "text-white/80" : ""}`}>{withOrdinals(fee.detail)}</p>
          </div>
        ))}
      </div>
    </SectionBlock>
  );
}

function InfoList({ items }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.title} className="flex gap-3">
          <CheckIcon />
          <p><strong className="text-[var(--foreground)]">{item.title}:</strong> {item.text}</p>
        </li>
      ))}
    </ul>
  );
}

function GuidelinesSection() {
  return (
    <SectionBlock id="guidelines" title="Participation & Payment Guidelines">
      <InfoList items={GUIDELINES} />
      <h3 className="pt-4 font-stix !text-xl md:!text-[22px] text-[var(--foreground)]">Food, Accommodation &amp; Travel</h3>
      <InfoList items={LOGISTICS} />
    </SectionBlock>
  );
}

function CertificationSection() {
  return (
    <SectionBlock id="certification" title="Certification & Recognition">
      <p>{CERTIFICATION_INTRO}</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CERTIFICATES.map((cert) => (
          <div key={cert.title} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <span className="inline-block rounded-full bg-[var(--card-sandal)] px-3 py-1 text-xs font-bold text-[var(--button-red)]">{cert.tag}</span>
            <h3 className="mt-3 font-semibold text-[var(--foreground)] !text-base !leading-snug">{cert.title}</h3>
            <p className="mt-2 text-sm">{cert.text}</p>
          </div>
        ))}
      </div>
    </SectionBlock>
  );
}

/** Mirrors the brochure's "Register Yourself" block: both QR codes, the bank details and its payment note. */
function RegisterSection() {
  return (
    <SectionBlock id="register" title="Register & Pay">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-8 items-center">
          <div className="flex justify-center gap-5">
            <div className="text-center">
              <p className="mb-2 text-xs font-semibold">Scan to Register</p>
              <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
                <Image src={RPE_ASSETS.registerQr} alt="Scan to register - RPE registration form QR code" width={244} height={226} className="w-36 h-auto rounded-lg border border-gray-200 p-2 bg-white" />
              </a>
            </div>
            <div className="text-center">
              <p className="mb-2 text-xs font-semibold">Scan to Pay</p>
              <Image src={RPE_ASSETS.payQr} alt="Scan to pay - Kalinga University UPI QR code" width={231} height={171} className="w-36 h-auto rounded-lg border border-gray-200 p-2 bg-white" />
            </div>
          </div>
          <dl className="text-sm divide-y divide-gray-100">
            {BANK_DETAILS.map((row) => (
              <div key={row.label} className="grid grid-cols-[6rem_1fr] gap-3 py-2">
                <dt className="font-semibold text-[var(--foreground)]">{row.label}</dt>
                <dd className="break-words">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-5 rounded-lg bg-[var(--card-sandal)] p-3 text-sm text-[var(--dark-gray)]">
          <strong>Note</strong> - ***Payment can be made through online transfer mode (only) to the account details given above. Please pay using the QR code above and upload the screenshot, renamed as &ldquo;Your Name&rdquo;.
        </p>
        <div className="mt-5">
          <PrimaryButton href={REGISTRATION_URL} external>
            Register Now <ArrowIcon />
          </PrimaryButton>
        </div>
      </div>
    </SectionBlock>
  );
}

function CommitteeSection() {
  return (
    <SectionBlock id="committee" title="Organising Committee">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {COMMITTEE.map((person) => (
          <div key={person.name} className="rounded-2xl bg-[var(--card-gray)] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--button-red)]">{person.role}</p>
            <p className="mt-2 font-semibold text-[var(--foreground)] !text-base">{person.name}</p>
            <p className="text-sm">{person.designation}</p>
            <p className="text-sm">Knowledge Resource Centre, Kalinga University</p>
            {person.email && (
              <a href={`mailto:${person.email}`} className="mt-3 inline-block text-sm font-semibold text-[var(--dark-blue)] hover:text-[var(--button-red)] break-all">
                {person.email}
              </a>
            )}
            {person.phone && (
              <a href={`tel:${person.phone.replace(/-/g, "")}`} className="mt-3 inline-block text-sm font-semibold text-[var(--dark-blue)] hover:text-[var(--button-red)]">
                {person.phone}
              </a>
            )}
          </div>
        ))}
      </div>
    </SectionBlock>
  );
}

export default function RpeClient() {
  const { activeId, goToSection } = useScrollSpy(RPE_SECTIONS);

  return (
    <div className="min-h-screen bg-white pb-16">
      <Hero onJump={goToSection} />

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="lg:hidden sticky top-[70px] z-30 mb-6">
          <SustainabilitySectionPicker
            sections={RPE_SECTIONS}
            activeId={activeId}
            onSelect={goToSection}
            ariaLabel="Programme sections"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <SustainabilitySideNav
              sections={RPE_SECTIONS}
              activeId={activeId}
              onSelect={goToSection}
              ariaLabel="Programme sections"
            />
          </aside>

          <main className="lg:col-span-9 space-y-12 md:space-y-16">
            <OverviewSection />
            <ObjectivesSection />
            <ScheduleSection />
            <FeeSection />
            <GuidelinesSection />
            <CertificationSection />
            <RegisterSection />
            <CommitteeSection />
          </main>
        </div>
      </div>

      <style jsx global>{`
        .date-scrollbar-hide::-webkit-scrollbar { display: none; }
        .date-scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
