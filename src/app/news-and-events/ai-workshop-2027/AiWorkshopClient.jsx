"use client";

import Image from "next/image";
import SustainabilitySideNav from "../../components/sustainability/SustainabilitySideNav";
import SustainabilitySectionPicker from "../../components/sustainability/SustainabilitySectionPicker";
import SectionBlock from "../../components/sustainability/SectionBlock";
import useScrollSpy from "../../components/sustainability/useScrollSpy";
import {
  AI_WORKSHOP_ASSETS, REGISTRATION_URL, CONTACT_PHONES, AI_WORKSHOP_SECTIONS,
  ABOUT, BENEFITS, TOOLS, SCHEDULE, DETAILS, FEE, CERTIFICATE_NOTE,
} from "./aiWorkshopData";

/**
 * AI Workshop 2027 page. Same layout as the Research to Publication
 * Excellence (RPE) page: event hero with the key facts and actions, then a
 * sticky section rail (picker on mobile) beside the content.
 */

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="flex-shrink-0 mt-0.5">
    <circle cx="10" cy="10" r="10" fill="var(--button-red)" />
    <path d="M6 10.5L8.5 13L14 7.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Renders the ordinal suffix of dates as superscript: "01st" -> 01<sup>st</sup>. */
function withOrdinals(text) {
  return text.split(/(\d+(?:st|nd|rd|th)\b)/).map((part, i) => {
    const match = part.match(/^(\d+)(st|nd|rd|th)$/);
    return match ? <span key={i}>{match[1]}<sup>{match[2]}</sup></span> : part;
  });
}

function PrimaryButton({ href, children, external = false, variant = "red", className = "" }) {
  const styles = {
    red: "bg-[var(--button-red)] text-white hover:opacity-90",
  };
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm md:text-base font-semibold font-plus-jakarta-sans transition-colors ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

function Hero({ onJump }) {
  const facts = [
    { label: "Dates", value: <>{withOrdinals("1st – 17th February 2027")}</> },
    { label: "Time", value: "10:00 A.M. – 3:30 P.M." },
    { label: "Venue & Mode", value: "Kalinga University Campus · Offline" },
    { label: "Organised by", value: "Career and Corporate Resource Centre (CCRC)" },
    {
      label: "In collaboration with",
      value: (
        <Image
          src={AI_WORKSHOP_ASSETS.campusOnLogo}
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
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--dark-blue)] via-[var(--dark-blue)] to-[#3b1a4a]" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-14">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="font-plus-jakarta-sans text-sm uppercase tracking-wider text-white/70">One-Day Hands-On Workshop On</p>
            <h1 className="mt-2 font-stix text-white !text-3xl sm:!text-4xl lg:!text-5xl !leading-tight">
              AI Tools &ndash; AI Workshop 2027
            </h1>
            <p className="mt-4 max-w-2xl font-plus-jakarta-sans text-sm md:text-base text-white/85 leading-relaxed">
              Use AI to understand complex topics, create study notes, work on research projects, generate ideas and improve your writing.
            </p>
            <ul className="mt-5 flex flex-wrap items-center gap-3">
              {TOOLS.map((tool) => (
                <li key={tool.name} className="flex h-14 items-center rounded-lg bg-white px-3">
                  {/* Heights differ per logo: the square badges carry their name in small type, NotebookLM is a thin wordmark */}
                  <Image src={tool.logo} alt={tool.name} width={tool.width} height={tool.height} className={`${tool.heroClass} w-auto`} />
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <PrimaryButton href={REGISTRATION_URL} external>
                Register Now <ArrowIcon />
              </PrimaryButton>
              <button
                type="button"
                onClick={() => onJump("schedule")}
                className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm md:text-base font-semibold font-plus-jakarta-sans transition-colors border border-white/70 text-white hover:bg-white/10"
              >
                View Schedule
              </button>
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
                <p className="text-xs font-bold uppercase tracking-wide">Registration fee</p>
                <p className="text-sm md:text-base"><strong>{FEE.amount}</strong> ({FEE.note})</p>
              </div>
            </dl>
          </div>
        </div>

        {/* Faculty dates strip */}
        <div className="relative border-t border-white/15 bg-black/20">
          <ol className="flex overflow-x-auto date-scrollbar-hide">
            {SCHEDULE.map((day) => (
              <li key={day.faculty} className="flex-1 min-w-[150px] border-r border-white/10 last:border-r-0">
                <button
                  type="button"
                  onClick={() => onJump("schedule")}
                  className="w-full px-4 py-4 text-left hover:bg-white/10 transition-colors"
                >
                  <span className="block text-[11px] uppercase tracking-wider text-[var(--dark-orange-red-light)] font-bold">{day.short} 2027</span>
                  <span className="block text-white text-sm font-semibold font-plus-jakarta-sans">{day.faculty}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <SectionBlock id="about" title="About the Workshop">
      <p>{ABOUT}</p>
    </SectionBlock>
  );
}

function BenefitsSection() {
  return (
    <SectionBlock id="benefits" title="Benefits of Participation">
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {BENEFITS.map((benefit, i) => (
          <li key={benefit} className="flex gap-3 rounded-xl bg-[var(--card-gray)] p-4">
            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[var(--dark-blue)] text-white text-sm font-bold">
              {i + 1}
            </span>
            <span>{benefit}</span>
          </li>
        ))}
      </ol>
    </SectionBlock>
  );
}

function ToolsSection() {
  return (
    <SectionBlock id="tools" title="AI Tools You'll Master">
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {TOOLS.map((tool) => (
          <li key={tool.name} className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex h-16 items-center">
              <Image src={tool.logo} alt={`${tool.name} logo`} width={tool.width} height={tool.height} className="max-h-16 w-auto max-w-full object-contain" />
            </div>
            <p className="font-semibold text-[var(--foreground)]">{tool.name}</p>
          </li>
        ))}
      </ul>
    </SectionBlock>
  );
}

function ScheduleSection() {
  return (
    <SectionBlock id="schedule" title="Workshop Schedule" subtitle="Tap a poster to view it in full">
      <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {SCHEDULE.map((day, i) => (
          <li key={day.faculty} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
            <a
              href={day.poster}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[1200/1697] overflow-hidden rounded-xl bg-[var(--card-gray)]"
              aria-label={`AI workshop poster for ${day.faculty} (opens full size)`}
            >
              <Image
                src={day.poster}
                alt={`One-Day Hands-On Workshop on AI for ${day.faculty} poster`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </a>
            <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--button-red)]">Day {i + 1}</p>
              <h3 className="mt-1 font-stix !text-xl !leading-snug text-[var(--foreground)]">{day.faculty}</h3>
              <p className="mt-1 text-sm font-semibold text-[var(--dark-blue)]">{withOrdinals(day.date)}</p>
              <div className="mt-auto pt-4">
                <PrimaryButton href={day.applyUrl} external className="w-full !py-2.5">
                  Register Now <ArrowIcon />
                </PrimaryButton>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </SectionBlock>
  );
}

function DetailsSection() {
  return (
    <SectionBlock id="details" title="Workshop Details">
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {DETAILS.map((row) => (
          <div key={row.label} className="rounded-2xl bg-[var(--card-gray)] p-5">
            <dt className="text-xs font-bold uppercase tracking-wider text-[var(--button-red)]">{row.label}</dt>
            <dd className="mt-2 font-semibold text-[var(--foreground)]">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="rounded-2xl bg-[var(--dark-blue)] p-6 text-white shadow-lg">
        <p className="text-xs uppercase tracking-wider text-white/70">Registration Fee</p>
        <p className="mt-2 font-stix !text-4xl text-[var(--dark-orange-red-light)]">{FEE.amount}</p>
        <p className="mt-2 text-sm text-white/80">{FEE.note}</p>
      </div>
    </SectionBlock>
  );
}

function RegisterSection() {
  return (
    <SectionBlock id="register" title="Register">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-8 items-center">
          <div className="text-center">
            <p className="mb-2 text-xs font-semibold">Scan To Register</p>
            <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
              <Image
                src={AI_WORKSHOP_ASSETS.registerQr}
                alt="Scan to register - AI Workshop 2027 registration form QR code"
                width={212}
                height={211}
                className="mx-auto w-36 h-auto rounded-lg border border-gray-200 p-2 bg-white"
              />
            </a>
          </div>
          <div>
            <p>
              Scan the QR code or use the button below to register. To register for your faculty&rsquo;s day, you can also use the
              <strong> Register Now</strong> button under its poster in the schedule above.
            </p>
            <div className="mt-5">
              <PrimaryButton href={REGISTRATION_URL} external>
                Register Now <ArrowIcon />
              </PrimaryButton>
            </div>
          </div>
        </div>
        <p className="mt-5 rounded-lg bg-[var(--card-sandal)] p-3 text-sm text-[var(--dark-gray)]">
          <strong>*Note</strong> - {CERTIFICATE_NOTE}
        </p>
      </div>
    </SectionBlock>
  );
}

function ContactSection() {
  return (
    <SectionBlock id="contact" title="Contact">
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {CONTACT_PHONES.map((phone) => (
          <li key={phone}>
            <a href={`tel:${phone.replace(/-/g, "")}`} className="block rounded-2xl bg-[var(--card-gray)] p-5 hover:bg-[var(--card-sandal)] transition-colors">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--button-red)]">Phone</p>
              <p className="mt-2 font-semibold text-[var(--dark-blue)]">{phone}</p>
            </a>
          </li>
        ))}
      </ul>
    </SectionBlock>
  );
}

export default function AiWorkshopClient() {
  const { activeId, goToSection } = useScrollSpy(AI_WORKSHOP_SECTIONS);

  return (
    <div className="min-h-screen bg-white pb-16">
      <Hero onJump={goToSection} />

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="lg:hidden sticky top-[70px] z-30 mb-6">
          <SustainabilitySectionPicker
            sections={AI_WORKSHOP_SECTIONS}
            activeId={activeId}
            onSelect={goToSection}
            ariaLabel="Workshop sections"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <SustainabilitySideNav
              sections={AI_WORKSHOP_SECTIONS}
              activeId={activeId}
              onSelect={goToSection}
              ariaLabel="Workshop sections"
            />
          </aside>

          <main className="lg:col-span-9 space-y-12 md:space-y-16">
            <AboutSection />
            <BenefitsSection />
            <ToolsSection />
            <ScheduleSection />
            <DetailsSection />
            <RegisterSection />
            <ContactSection />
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
