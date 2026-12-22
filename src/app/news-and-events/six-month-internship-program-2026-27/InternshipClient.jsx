"use client";

import Image from "next/image";
import SustainabilitySideNav from "../../components/sustainability/SustainabilitySideNav";
import SustainabilitySectionPicker from "../../components/sustainability/SustainabilitySectionPicker";
import SectionBlock from "../../components/sustainability/SectionBlock";
import useScrollSpy from "../../components/sustainability/useScrollSpy";
import {
  INTERNSHIP_ASSETS, REGISTRATION_URL, KNOW_MORE_URL, CONTACT, INTERNSHIP_SECTIONS,
  ABOUT, WHO_CAN_PARTICIPATE, WHY_PARTICIPATE, FIELDS, FEE,
} from "./internshipData";

/**
 * Six-Month Internship Program 2026-27 page. Same layout as the Research to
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

function PrimaryButton({ href, children, external = false, variant = "red", className = "" }) {
  const styles = {
    red: "bg-[var(--button-red)] text-white hover:opacity-90",
    outline: "border border-white/70 text-white hover:bg-white/10",
    outlineDark: "border border-[var(--dark-blue)] text-[var(--dark-blue)] hover:bg-[var(--dark-blue)] hover:text-white",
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
    { label: "Starts", value: <>11<sup>th</sup> January 2027 Onwards</> },
    { label: "Duration", value: "6 Months" },
    { label: "Venue", value: "Kalinga University" },
    { label: "Organised by", value: "Central Instrumentation Facility (CIF)" },
    {
      label: "In collaboration with",
      value: (
        <Image
          src={INTERNSHIP_ASSETS.campusOnLogo}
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
          src={INTERNSHIP_ASSETS.heroBackground}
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
              6-Month Internship Program <span className="whitespace-nowrap">2026&ndash;27</span>
            </h1>
            <p className="mt-3 font-plus-jakarta-sans text-lg md:text-xl text-[var(--dark-orange-red-light)]">
              Your Degree is incomplete without Real Work Experience!
            </p>
            <p className="mt-4 max-w-2xl font-plus-jakarta-sans text-sm md:text-base text-white/85 leading-relaxed">
              Build Industry-Ready Skills Through Hands-On Training and Real-World Projects!
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <PrimaryButton href={REGISTRATION_URL} external>
                Register Now <ArrowIcon />
              </PrimaryButton>
              <PrimaryButton href={KNOW_MORE_URL} variant="outline">
                Know More <ArrowIcon />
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
                <p className="text-xs font-bold uppercase tracking-wide">Registration fee</p>
                <p className="text-sm md:text-base"><strong>{FEE.amount}</strong> (inclusive of certificate, tea &amp; lunch and handouts)</p>
              </div>
            </dl>
          </div>
        </div>

        {/* Fields strip */}
        <div className="relative border-t border-white/15 bg-black/20">
          <ul className="flex overflow-x-auto date-scrollbar-hide">
            {FIELDS.map((field) => (
              <li key={field.title} className="flex-shrink-0 border-r border-white/10 last:border-r-0">
                <button
                  type="button"
                  onClick={() => onJump("fields")}
                  className="px-4 py-4 text-left text-white text-sm font-semibold font-plus-jakarta-sans whitespace-nowrap hover:bg-white/10 transition-colors"
                >
                  {field.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <SectionBlock id="about" title="About the Internship Program">
      <p>{ABOUT}</p>
    </SectionBlock>
  );
}

function WhoSection() {
  return (
    <SectionBlock id="who" title="Who Can Participate?">
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {WHO_CAN_PARTICIPATE.map((who) => (
          <li key={who} className="flex gap-3 rounded-xl bg-[var(--card-gray)] p-4 font-medium text-[var(--foreground)]">
            <CheckIcon />
            <span>{who}</span>
          </li>
        ))}
      </ul>
    </SectionBlock>
  );
}

function WhySection() {
  return (
    <SectionBlock id="why" title="Why Participate?">
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {WHY_PARTICIPATE.map((reason, i) => (
          <li key={reason} className="flex gap-3 rounded-xl bg-[var(--card-gray)] p-4">
            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[var(--dark-blue)] text-white text-sm font-bold">
              {i + 1}
            </span>
            <span>{reason}</span>
          </li>
        ))}
      </ol>
    </SectionBlock>
  );
}

function FieldsSection() {
  return (
    <SectionBlock id="fields" title="Explore Your Field" subtitle="Tap a poster to view it in full">
      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {FIELDS.map((field) => (
          <li key={field.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
            <a
              href={field.poster}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[1200/1697] overflow-hidden rounded-xl bg-[var(--card-gray)]"
              aria-label={`${field.title} internship poster (opens full size)`}
            >
              <Image
                src={field.poster}
                alt={`Six-Month Internship Program on ${field.title} poster`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </a>
            <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
              <h3 className="font-stix !text-xl !leading-snug text-[var(--foreground)]">{field.title}</h3>
              <p className="mt-1 text-sm">Jan 2027 &ndash; June 2027 &middot; Kalinga University</p>
              <PrimaryButton href={field.applyUrl} external className="mt-4 w-full !py-2.5">
                Apply Now <ArrowIcon />
              </PrimaryButton>
            </div>
          </li>
        ))}
      </ul>
    </SectionBlock>
  );
}

function FeeSection() {
  return (
    <SectionBlock id="fee" title="Registration Fee">
      <div className="rounded-2xl bg-[var(--dark-blue)] p-6 md:p-8 text-white shadow-lg">
        <p className="font-stix !text-4xl md:!text-5xl text-[var(--dark-orange-red-light)]">{FEE.amount}</p>
        {FEE.note && (
          <p className="mt-3 text-sm text-white/90">
            <strong className="text-[var(--dark-orange-red-light)]">Note:</strong> {FEE.note}
          </p>
        )}
        <p className="mt-4 text-sm text-white/80">Inclusive of</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {FEE.includes.map((item) => (
            <li key={item} className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-sm font-medium">{item}</li>
          ))}
        </ul>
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
            <p className="mb-2 text-xs font-semibold">Scan to Register</p>
            <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
              <Image
                src={INTERNSHIP_ASSETS.registerQr}
                alt="Scan to register - Six-Month Internship Program registration form QR code"
                width={177}
                height={176}
                className="mx-auto w-36 h-auto rounded-lg border border-gray-200 p-2 bg-white"
              />
            </a>
          </div>
          <div>
            <p>
              Scan the QR code or use the button below to register. To apply for a specific field, use the
              <strong> Apply Now</strong> button on its poster above.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <PrimaryButton href={REGISTRATION_URL} external>
                Register Now <ArrowIcon />
              </PrimaryButton>
              <PrimaryButton href={KNOW_MORE_URL} variant="outlineDark">
                Know More <ArrowIcon />
              </PrimaryButton>
            </div>
          </div>
        </div>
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

export default function InternshipClient() {
  const { activeId, goToSection } = useScrollSpy(INTERNSHIP_SECTIONS);

  return (
    <div className="min-h-screen bg-white pb-16">
      <Hero onJump={goToSection} />

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="lg:hidden sticky top-[70px] z-30 mb-6">
          <SustainabilitySectionPicker
            sections={INTERNSHIP_SECTIONS}
            activeId={activeId}
            onSelect={goToSection}
            ariaLabel="Program sections"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <SustainabilitySideNav
              sections={INTERNSHIP_SECTIONS}
              activeId={activeId}
              onSelect={goToSection}
              ariaLabel="Program sections"
            />
          </aside>

          <main className="lg:col-span-9 space-y-12 md:space-y-16">
            <AboutSection />
            <WhoSection />
            <WhySection />
            <FieldsSection />
            <FeeSection />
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
