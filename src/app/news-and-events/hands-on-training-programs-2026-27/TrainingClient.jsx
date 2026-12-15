"use client";

import Image from "next/image";
import SustainabilitySideNav from "../../components/sustainability/SustainabilitySideNav";
import SustainabilitySectionPicker from "../../components/sustainability/SustainabilitySectionPicker";
import SectionBlock from "../../components/sustainability/SectionBlock";
import useScrollSpy from "../../components/sustainability/useScrollSpy";
import {
  TRAINING_ASSETS, KNOW_MORE_URL, CONTACT, TRAINING_SECTIONS, ABOUT, BENEFITS, PROGRAMS, FEE,
} from "./trainingData";

/**
 * Hands-On Training Programs 2026-27 page. Same layout as the Research to
 * Publication Excellence (RPE) page: event hero with the key facts and
 * actions, then a sticky section rail (picker on mobile) beside the content.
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

const BUTTON = "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm md:text-base font-semibold font-plus-jakarta-sans transition-colors";
const BUTTON_STYLES = {
  red: "bg-[var(--button-red)] text-white hover:opacity-90",
  outline: "border border-white/70 text-white hover:bg-white/10",
  outlineDark: "border border-[var(--dark-blue)] text-[var(--dark-blue)] hover:bg-[var(--dark-blue)] hover:text-white",
};

function LinkButton({ href, children, external = false, variant = "red", className = "" }) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`${BUTTON} ${BUTTON_STYLES[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

const FIRST = PROGRAMS[0];
const LAST = PROGRAMS[PROGRAMS.length - 1];

function Hero({ onJump }) {
  const facts = [
    { label: "Dates", value: `${FIRST.date} – ${LAST.date} (${PROGRAMS.length} programs)` },
    { label: "Venue", value: "Kalinga University" },
    { label: "Organised by", value: "Central Instrumentation Facility (CIF)" },
    {
      label: "In collaboration with",
      value: (
        <Image
          src={TRAINING_ASSETS.campusOnLogo}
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
          src={TRAINING_ASSETS.heroBackground}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--dark-blue)] via-[var(--dark-blue)]/90 to-[var(--dark-blue)]/50" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-14">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h1 className="font-stix text-white !text-3xl sm:!text-4xl lg:!text-5xl !leading-tight">
              Hands-On Training Programs 2026&ndash;27
            </h1>
            <p className="mt-3 font-plus-jakarta-sans text-lg md:text-xl text-[var(--dark-orange-red-light)]">
              Practical exposure to advanced instruments, emerging technologies and industry-relevant tools
            </p>
            <p className="mt-4 max-w-2xl font-plus-jakarta-sans text-sm md:text-base text-white/85 leading-relaxed">
              One-day programs across science, engineering, pharmacy, management and more, each with a Certificate of Participation.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => onJump("programs")} className={`${BUTTON} ${BUTTON_STYLES.red}`}>
                View Programs &amp; Register <ArrowIcon />
              </button>
              <LinkButton href={KNOW_MORE_URL} variant="outline">
                Know More <ArrowIcon />
              </LinkButton>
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
                <p className="text-sm md:text-base"><strong>{FEE.amount}</strong> {FEE.per}</p>
              </div>
            </dl>
          </div>
        </div>

        {/* Programme dates strip */}
        <div className="relative border-t border-white/15 bg-black/20">
          <ol className="flex overflow-x-auto date-scrollbar-hide">
            {PROGRAMS.map((program) => (
              <li key={program.title} className="flex-1 min-w-[160px] border-r border-white/10 last:border-r-0">
                <button
                  type="button"
                  onClick={() => onJump("programs")}
                  className="w-full px-4 py-4 text-left hover:bg-white/10 transition-colors"
                >
                  <span className="block text-[11px] uppercase tracking-wider text-[var(--dark-orange-red-light)] font-bold">{program.date}</span>
                  <span className="block text-white text-sm font-semibold font-plus-jakarta-sans">{program.short}</span>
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
    <SectionBlock id="about" title="About the Program">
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

function ProgramCard({ program }) {
  return (
    <li className="flex flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
      <a
        href={program.poster}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[1131/1600] overflow-hidden rounded-xl bg-[var(--card-gray)]"
        aria-label={`${program.short} training poster (opens full size)`}
      >
        <Image
          src={program.poster}
          alt={`Hands-On Training Program on ${program.title} poster`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </a>
      <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--button-red)]">{program.date}</p>
        <h3 className="mt-1 font-stix !text-xl !leading-snug text-[var(--foreground)]">{program.title}</h3>
        <p className="mt-1 text-sm">
          {[program.time, program.venue, program.price].filter(Boolean).join(" · ")}
        </p>

        {(program.skills.length > 0 || program.participants) && (
          <details className="group mt-3 rounded-lg bg-[var(--card-gray)] px-3 py-2 text-sm">
            <summary className="cursor-pointer list-none font-semibold text-[var(--dark-blue)] flex items-center justify-between">
              What you&rsquo;ll learn &amp; who can attend
              <span className="transition-transform group-open:rotate-45 text-lg leading-none">+</span>
            </summary>
            {program.skills.length > 0 && (
              <ul className="mt-2 space-y-1.5">
                {program.skills.map((skill) => (
                  <li key={skill} className="flex gap-2"><CheckIcon /><span>{skill}</span></li>
                ))}
              </ul>
            )}
            {program.participants && (
              <p className="mt-3"><strong className="text-[var(--foreground)]">Who can attend:</strong> {program.participants}</p>
            )}
          </details>
        )}

        <div className="mt-auto pt-4">
          {program.registrationLink ? (
            <LinkButton href={program.registrationLink} external className="w-full !py-2.5">
              Register Now <ArrowIcon />
            </LinkButton>
          ) : (
            <LinkButton href={KNOW_MORE_URL} variant="outlineDark" className="w-full !py-2.5">
              Know More <ArrowIcon />
            </LinkButton>
          )}
        </div>
      </div>
    </li>
  );
}

function ProgramsSection() {
  return (
    <SectionBlock id="programs" title="Training Calendar" subtitle="Tap a poster to view it in full">
      <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {PROGRAMS.map((program) => (
          <ProgramCard key={program.title} program={program} />
        ))}
      </ol>
    </SectionBlock>
  );
}

function FeeSection() {
  return (
    <SectionBlock id="fee" title="Registration Fee">
      <div className="rounded-2xl bg-[var(--dark-blue)] p-6 md:p-8 text-white shadow-lg">
        <p className="text-xs uppercase tracking-wider text-white/70">{FEE.per}</p>
        <p className="mt-2 font-stix !text-4xl md:!text-5xl text-[var(--dark-orange-red-light)]">{FEE.amount}</p>
        <p className="mt-4 text-sm text-white/80">Inclusive of</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {FEE.includes.map((item) => (
            <li key={item} className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-sm font-medium">{item}</li>
          ))}
        </ul>
      </div>
      <div>
        <LinkButton href={KNOW_MORE_URL} variant="outlineDark">
          Know More <ArrowIcon />
        </LinkButton>
      </div>
    </SectionBlock>
  );
}

function ContactSection() {
  return (
    <SectionBlock id="contact" title="Contact">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a href={`tel:${CONTACT.phone.replace(/-/g, "")}`} className="rounded-2xl bg-[var(--card-gray)] p-5 hover:bg-[var(--card-sandal)] transition-colors">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--button-red)]">Phone</p>
          <p className="mt-2 font-semibold text-[var(--dark-blue)]">{CONTACT.phone}</p>
        </a>
        <a href={`mailto:${CONTACT.email}`} className="rounded-2xl bg-[var(--card-gray)] p-5 hover:bg-[var(--card-sandal)] transition-colors">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--button-red)]">Email</p>
          <p className="mt-2 font-semibold text-[var(--dark-blue)] break-all">{CONTACT.email}</p>
        </a>
      </div>
    </SectionBlock>
  );
}

export default function TrainingClient() {
  const { activeId, goToSection } = useScrollSpy(TRAINING_SECTIONS);

  return (
    <div className="min-h-screen bg-white pb-16">
      <Hero onJump={goToSection} />

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="lg:hidden sticky top-[70px] z-30 mb-6">
          <SustainabilitySectionPicker
            sections={TRAINING_SECTIONS}
            activeId={activeId}
            onSelect={goToSection}
            ariaLabel="Program sections"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <SustainabilitySideNav
              sections={TRAINING_SECTIONS}
              activeId={activeId}
              onSelect={goToSection}
              ariaLabel="Program sections"
            />
          </aside>

          <main className="lg:col-span-9 space-y-12 md:space-y-16">
            <AboutSection />
            <BenefitsSection />
            <ProgramsSection />
            <FeeSection />
            <ContactSection />
          </main>
        </div>
      </div>

      <style jsx global>{`
        .date-scrollbar-hide::-webkit-scrollbar { display: none; }
        .date-scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        details > summary::-webkit-details-marker { display: none; }
      `}</style>
    </div>
  );
}
