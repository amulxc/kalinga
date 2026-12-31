"use client";

import SustainabilitySideNav from "../components/sustainability/SustainabilitySideNav";
import SustainabilitySectionPicker from "../components/sustainability/SustainabilitySectionPicker";
import SectionBlock from "../components/sustainability/SectionBlock";
import useScrollSpy from "../components/sustainability/useScrollSpy";
import * as Sections from "../components/kif/kif-sections";
import {
  EVENTS,
  GALLERY_IMAGES,
  KIF_EMAIL,
  KIF_FORM_URL,
  KIF_SECTIONS,
  TESTIMONIALS,
} from "../components/kif/data/kif-content";
import Testimonials from "../components/home/Testimonials";
import OrganogramOfKalinga from "../components/about/organogram_of_kalinga";
import StudentActivities from "../components/department/student_activities";
import Gallery from "../components/campuslife/campusgallery";
import AdmissionCareer from "../components/general/admission_cta";

/**
 * Kalinga Incubation Foundation — same layout as the Sustainability page: side
 * panel on the left, sections on the right. The full-width sliders follow the
 * two-column part; KIF_SECTIONS lists every anchor in page order.
 */
export default function KIFPage() {
  const { activeId, goToSection } = useScrollSpy(KIF_SECTIONS);
  const navProps = {
    sections: KIF_SECTIONS,
    activeId,
    onSelect: goToSection,
    ariaLabel: "Kalinga Incubation Foundation sections",
  };

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="lg:hidden sticky top-[84px] z-30 mb-6">
          <SustainabilitySectionPicker {...navProps} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <SustainabilitySideNav {...navProps} />
          </aside>

          {/* min-w-0 lets the startups slider shrink to the column */}
          <main className="min-w-0 lg:col-span-9 space-y-12 md:space-y-16">
            <Sections.AboutSection />
            <Sections.VisionMissionSection />
            <Sections.WhySection />
            <Sections.JourneySection />
            <Sections.ProgramsSection />
            <Sections.ClubSection />
            <Sections.DevelopmentSection />
            <Sections.AdvisoryBoardSection />
            <Sections.MentorsSection />
            <Sections.FundingSection />
            <Sections.IpSection />
            <Sections.IndustryPartnersSection />
            <Sections.FacilitiesSection />
            <Sections.StartupsSection />
            <Sections.EligibilitySection />
            <Sections.FrameworkSection />
            <Sections.ActivitiesSection />
          </main>
        </div>
      </div>

      <div id="success-stories" className="scroll-mt-[100px]">
        <Testimonials testimonials={TESTIMONIALS} />
      </div>

      <OrganogramOfKalinga
        title="Join Us on Your Entrepreneurial Journey"
        description="Let’s work together on your ideas and turn them into a successful venture."
        buttonLabel="Download Form"
        href={KIF_FORM_URL}
        cardBackgroundColor="bg-[var(--button-red)]"
        useContainer={true}
      />

      <div id="events" className="scroll-mt-[100px]">
        <StudentActivities activities={EVENTS} subtitle="" title="KIF Events" showReadMore={false} />
        <Gallery images={GALLERY_IMAGES} title="Glimpses" />
      </div>

      <div className="container mx-auto px-4 pb-16">
        <SectionBlock id="contact-kif" title="Contact KIF">
          <p className="font-semibold text-[var(--foreground)]">Kalinga Incubation Foundation</p>
          <p>Kalinga University, Kotni, Naya Raipur, Chhattisgarh</p>
          <p>
            <a href={`mailto:${KIF_EMAIL}`} className="break-all text-[var(--button-red)] hover:underline">
              {KIF_EMAIL}
            </a>
          </p>
        </SectionBlock>
      </div>

      <AdmissionCareer />
    </div>
  );
}
