import Image from "next/image";
import SectionBlock from "../sustainability/SectionBlock";
import CenterOfExcellence from "../about/center_of_excellence";
import KIFCertificateSection from "./kif-certificate-section";
import { BulletList, CardGrid, Pathway, SubHeading, Tagline } from "./kif-blocks";
import * as C from "./data/kif-content";

const CDN = "https://cdn.kalingauniversity.ac.in/kif";

function Photo({ src, alt }) {
    return (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl">
            <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover" />
        </div>
    );
}

export function AboutSection() {
    return (
        <SectionBlock id="about-kif" title="Kalinga Incubation Foundation" subtitle="Building Ideas. Enabling Innovation. Creating Ventures.">
            <div className="grid items-center gap-6 md:grid-cols-5">
                <div className="space-y-4 md:col-span-3">
                    <p>Kalinga Incubation Foundation (KIF) is an entrepreneurship and innovation ecosystem established to help innovators transform ideas into validated concepts, prototypes, startups and commercially viable ventures.</p>
                    <p>Established in 2023, KIF brings together students, faculty, entrepreneurs, mentors, industry professionals, investors and ecosystem partners to create a structured pathway from problem identification and idea validation to product development, incubation, funding and market access.</p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-4 text-center md:col-span-2">
                    <Image src="/kif/kif-logo.webp" alt="Kalinga Incubation Foundation logo" width={680} height={380} className="mx-auto h-auto w-full max-w-[320px]" />
                    <Tagline>Ideate. Innovate. Impact.</Tagline>
                </div>
            </div>
            <p>KIF is a Section 8 not-for-profit company and is recognised as a Host Institute under the Ministry of MSME, Government of India. Its registered office is located at Kalinga University, Kotni, Naya Raipur, Chhattisgarh.</p>
            <KIFCertificateSection />

            <SubHeading className="pt-4">About KIF</SubHeading>
            <p>Kalinga Incubation Foundation is a dedicated platform for entrepreneurship, innovation and startup development. KIF supports innovators in moving beyond ideas by providing access to structured incubation, mentorship, technical expertise, infrastructure, institutional resources, industry connections and funding opportunities.</p>
            <p>The foundation works towards creating an environment in which innovative ideas can be identified, evaluated, developed, tested and transformed into sustainable ventures.</p>
            <p>KIF&apos;s incubation ecosystem connects entrepreneurial talent with the academic, technical and research capabilities of Kalinga University while creating opportunities for interaction with industry, investors, government institutions and the wider startup ecosystem.</p>
            <p>KIF supports technology-based startups and innovators working on new products, processes and services driven by technology or intellectual property.</p>
            <Photo src={`${CDN}/k1.jpg`} alt="Kalinga University team receiving the second runner-up award at Technovate for India" />

            <SubHeading className="pt-4">KIF and Kalinga University</SubHeading>
            <Tagline>Connecting Knowledge, Innovation and Enterprise</Tagline>
            <p>Kalinga Incubation Foundation operates within the institutional ecosystem of Kalinga University, Naya Raipur.</p>
            <p>The university provides access to faculty expertise, research scholars, technical knowledge, laboratories, academic departments and institutional resources that can contribute to the development of innovative products and ventures.</p>
            <p>KIF creates a bridge between academic knowledge and entrepreneurial opportunity by helping innovators apply technology, research and expertise to real-world problems.</p>
            <p>Through this ecosystem, an idea can progress from discovery and validation to prototype development, incubation, commercialisation and market impact.</p>
        </SectionBlock>
    );
}

export function VisionMissionSection() {
    return (
        <SectionBlock id="vision-mission" title="Vision and Mission">
            <SubHeading>Our Vision</SubHeading>
            <Tagline>Creating an Innovation-Driven Ecosystem</Tagline>
            <p>To create a vibrant innovation and entrepreneurship ecosystem that nurtures students, faculty, alumni and community innovators into successful entrepreneurs and job creators.</p>
            <SubHeading className="pt-4">Our Mission</SubHeading>
            <p>KIF is committed to promoting an entrepreneurial culture and building an ecosystem where ideas can be transformed into meaningful and sustainable outcomes.</p>
            <p>Our mission is to:</p>
            <BulletList items={C.MISSION_ITEMS} columns={1} />
        </SectionBlock>
    );
}

export function WhySection() {
    return (
        <SectionBlock id="why-kif" title="Why KIF" subtitle="From Ideas to Impact">
            <p>Innovation requires more than an idea. It requires validation, expertise, resources, persistence and access to the right ecosystem.</p>
            <p>KIF brings these elements together through a structured entrepreneurial journey.</p>
            <CardGrid items={C.WHY_KIF} />
        </SectionBlock>
    );
}

export function JourneySection() {
    return (
        <SectionBlock id="entrepreneurial-journey" title="The Entrepreneurial Journey" subtitle="Discovery to Market Impact">
            <ol>
                {C.JOURNEY.map((step, index) => (
                    <li key={step.title} className="relative flex gap-4 pb-8 last:pb-2 md:gap-6">
                        {index < C.JOURNEY.length - 1 && (
                            <span className="absolute bottom-0 left-[23px] top-12 w-0.5 bg-gray-200" aria-hidden="true" />
                        )}
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--button-red)] font-semibold text-white">
                            {`0${index + 1}`}
                        </span>
                        <div className="min-w-0 flex-1 space-y-3 pt-2">
                            <SubHeading>{step.title}</SubHeading>
                            <p>{step.text}</p>
                            <BulletList items={step.items} />
                        </div>
                    </li>
                ))}
            </ol>
            <Pathway title="The KIF Pathway" steps={C.KIF_PATHWAY} />
        </SectionBlock>
    );
}

export function ProgramsSection() {
    return (
        <SectionBlock id="programs" title="Programs">
            <SubHeading>Pre-Incubation</SubHeading>
            <Tagline>From an Idea to a Business-Ready Concept</Tagline>
            <p>The Pre-Incubation pathway is designed for innovators, students and aspiring entrepreneurs who have an idea and need structured support to validate the opportunity and develop a clear path towards implementation.</p>
            <p>The programme supports:</p>
            <BulletList items={C.PRE_INCUBATION_ITEMS} />
            <p>Participants are encouraged to understand the problem they are trying to solve, identify the people affected by it, assess the market opportunity and develop a stronger foundation for further venture development.</p>

            <SubHeading className="pt-6">Incubation</SubHeading>
            <Tagline>Building Technology-Based Ventures</Tagline>
            <p>KIF provides incubation support to ventures that are working towards the development, deployment or commercialisation of new technology-based products, processes or services.</p>
            <p>The incubation programme is designed to help startups develop their solutions, strengthen their business models, access expertise and move towards market readiness.</p>
            <p>KIF may provide:</p>
            <BulletList items={C.INCUBATION_ITEMS} />
            <p>KIF provides for an initial incubation period of 12 months, which may be extended up to 24 months based on the needs of the incubatee and the recommendations of the duly constituted Advisory Board, subject to applicable rules and obligations.</p>
            <p>Incubation may also include access to physical workspace, internet connectivity, an official KIF email identity and common facilities such as printing, conference rooms and video conferencing, subject to applicable policies and charges.</p>
            <p>KIF may facilitate access to laboratories and equipment of Kalinga University for research and development activities, subject to availability and applicable terms. KIF may also invite experts and provide access to relevant events, workshops and seminars.</p>

            <SubHeading className="pt-6">Acceleration</SubHeading>
            <Tagline>From Growth to Scale</Tagline>
            <p>Acceleration supports ventures that have moved beyond initial development and are preparing for broader market engagement, investment, industry partnerships and growth.</p>
            <p>The acceleration journey focuses on:</p>
            <BulletList items={C.ACCELERATION_ITEMS} />
            <p>The objective is to help ventures strengthen their commercial position and prepare for sustainable growth.</p>
        </SectionBlock>
    );
}

export function ClubSection() {
    return (
        <SectionBlock id="kif-club" title="Student Entrepreneurship" subtitle="From Campus Ideas to Entrepreneurial Ventures">
            <p>KIF provides a student-oriented pathway for identifying promising ideas and helping students develop them into structured innovation and startup opportunities.</p>
            <p>Students can participate in entrepreneurship awareness programmes, innovation challenges, ideation workshops, hackathons, pitch sessions, mentoring activities, bootcamps and prototype development initiatives.</p>
            <p>Promising teams may progress through pre-incubation and incubation as their ideas mature.</p>
            <p>KIF Club serves as a student innovation and entrepreneurship platform supporting this journey.</p>

            <SubHeading className="pt-4">KIF Club</SubHeading>
            <Tagline>Student Innovation &amp; Entrepreneurship Platform</Tagline>
            <p>KIF Club is a structured student platform designed to create a continuous pipeline from entrepreneurship awareness to innovation, pre-incubation, incubation and market access.</p>
            <CardGrid items={C.KIF_CLUB} className="sm:grid-cols-2 xl:grid-cols-3" />

            <SubHeading className="pt-4">Innovation &amp; Mentorship Cohort @ KIF Club</SubHeading>
            <Tagline>100 Students. 25 Mentors. One Structured Innovation Journey.</Tagline>
            <p>The Innovation &amp; Mentorship Cohort brings together students, industry leaders, startup founders, domain experts and incubation ecosystem professionals in a structured innovation journey.</p>
            <Pathway title="Every selected participant follows a four-stage pathway:" steps={C.COHORT_PATHWAY} />
            <p>The cohort is designed to provide structured exposure and mentoring at every stage, with promising teams progressing towards pre-incubation and incubation.</p>
        </SectionBlock>
    );
}

export function DevelopmentSection() {
    return (
        <SectionBlock id="entrepreneurship-development" title="Entrepreneurship Development" subtitle="Learn. Build. Lead.">
            <p>KIF promotes entrepreneurship through continuous learning and capacity-building programmes.</p>
            <p>Our entrepreneurship initiatives include:</p>
            <BulletList items={C.DEVELOPMENT_ITEMS} />
            <p>These programmes provide participants with practical exposure to entrepreneurship, innovation, problem-solving and venture development.</p>

            <SubHeading className="pt-4">Innovation Challenges</SubHeading>
            <Tagline>Solving Problems Through Innovation</Tagline>
            <p>Innovation challenges provide a platform for students, researchers and entrepreneurs to work on real-world problems and develop technology-enabled solutions.</p>
            <p>Participants are encouraged to:</p>
            <BulletList items={C.CHALLENGE_ITEMS} />
            <p>KIF also supports participation in institutional and government innovation initiatives, including hackathons and challenge-based programmes.</p>
        </SectionBlock>
    );
}

export function AdvisoryBoardSection() {
    return (
        <SectionBlock id="advisory-board" title="Advisory Board" subtitle="Strategic Guidance. Institutional Leadership. Entrepreneurial Excellence.">
            <p>The Advisory Board of Kalinga Incubation Foundation provides strategic direction, expert guidance and institutional oversight to strengthen KIF&apos;s incubation and entrepreneurship ecosystem. Comprising experienced academicians, industry professionals, entrepreneurs and domain experts, the Board advises on startup evaluation, incubation strategies, technology development, funding opportunities, industry collaborations and the overall growth of the innovation ecosystem.</p>
            <SubHeading className="pt-4">Key Responsibilities of the Advisory Board</SubHeading>
            <CardGrid items={C.BOARD_RESPONSIBILITIES} />
        </SectionBlock>
    );
}

export function MentorsSection() {
    return (
        <SectionBlock id="mentors" title="Mentors & Experts" subtitle="Experience That Moves Ideas Forward">
            <p>KIF connects innovators and startups with experienced professionals, entrepreneurs, academics, researchers and domain specialists.</p>
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {C.MENTORS.map((mentor) => (
                    <li key={mentor.name} className="overflow-hidden rounded-xl bg-gray-50">
                        <div className="relative aspect-square w-full">
                            <Image src={mentor.image} alt={mentor.name} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover object-top" />
                        </div>
                        <div className="p-4">
                            <h3 className="font-stix !text-lg !leading-snug text-[var(--foreground)]">{mentor.name}</h3>
                            <p className="mt-1 !text-sm">{mentor.role}</p>
                        </div>
                    </li>
                ))}
            </ul>
            <p className="pt-2">Mentorship can cover:</p>
            <BulletList items={C.MENTOR_AREAS} />
            <p>Technical and business mentorship may be provided through KIF&apos;s available mentor network, subject to mentor availability and mutually agreed terms.</p>
        </SectionBlock>
    );
}

export function FundingSection() {
    return (
        <SectionBlock id="funding" title="Funding & Investment Support" subtitle="Preparing Ventures for Capital and Growth">
            <p>KIF supports founders in understanding funding opportunities and preparing ventures for financial support and investment.</p>
            <p>Funding-related support may include:</p>
            <BulletList items={C.FUNDING_SUPPORT_ITEMS} />
            <p>KIF may provide seed or ignition support based on assessed funding requirements, evaluation of the business model, innovation potential, commercial viability and financial requirements, subject to recommendations of the Advisory Board, approval of the competent authority, availability of funds and applicable scheme guidelines.</p>

            <SubHeading className="pt-4">Creating Pathways to Capital</SubHeading>
            <p>KIF works towards helping promising ventures understand and access appropriate funding opportunities.</p>
            <p>Funding-related support can include:</p>
            <BulletList items={C.CAPITAL_ITEMS} />
            <p>KIF may provide seed or ignition support based on assessed requirements and the recommendations of the competent advisory and governing mechanisms, subject to availability of funds and applicable schemes.</p>
        </SectionBlock>
    );
}

export function IpSection() {
    return (
        <SectionBlock id="intellectual-property" title="Intellectual Property & Technology Commercialisation" subtitle="From Innovation to Intellectual Property">
            <p>KIF encourages the creation, protection and commercialisation of intellectual property arising from innovation and technology development.</p>
            <p>Support may include guidance related to:</p>
            <BulletList items={C.IP_ITEMS} />
            <p>KIF&apos;s institutional mandate places emphasis on intellectual property creation, protection and commercialisation as part of its innovation ecosystem.</p>
        </SectionBlock>
    );
}

export function IndustryPartnersSection() {
    return (
        <SectionBlock id="industry-partners" title="Industry Connect" subtitle="Connecting Startups with Industry">
            <p>Industry engagement can help startups understand customer needs, validate solutions, identify market opportunities and develop commercial relationships.</p>
            <p>KIF creates opportunities for:</p>
            <BulletList items={C.INDUSTRY_ITEMS} />
            <p>KIF&apos;s ecosystem development plan focuses on creating stronger alliances between innovators, mentors, industry, incubators, investors and government institutions.</p>

            <SubHeading className="pt-4">Ecosystem &amp; Strategic Partnerships</SubHeading>
            <Tagline>Stronger Alliances. Broader Networks. Greater Impact.</Tagline>
            <p>KIF believes that innovation grows through collaboration.</p>
            <ul className="divide-y divide-gray-200 border-y border-gray-200">
                {C.PARTNER_ROLES.map((partner) => (
                    <li key={partner.title} className="py-3">
                        <strong className="font-semibold text-[var(--foreground)]">{partner.title}</strong> {partner.text}
                    </li>
                ))}
            </ul>
            <p>Together, these relationships create stronger pathways from ideas to prototypes, startups and market impact.</p>
            <SubHeading className="pt-4">Areas of Collaboration</SubHeading>
            <BulletList items={C.COLLABORATION_ITEMS} />
        </SectionBlock>
    );
}

export function FacilitiesSection() {
    return (
        <SectionBlock id="facilities" title="Innovation & Incubation Infrastructure" subtitle="A Place to Build">
            <p>KIF provides an environment for entrepreneurs and innovators to work, collaborate, develop products and engage with the wider innovation ecosystem.</p>
            <Photo src={`${CDN}/k5.jpg`} alt="Guests being welcomed at the Innovation and Incubation Centre" />
            <CardGrid items={C.FACILITIES} />

            <SubHeading className="pt-4">Incubation Support</SubHeading>
            <Tagline>One Ecosystem. Multiple Forms of Support.</Tagline>
            <p>KIF brings together different forms of support required during venture development.</p>
            <CardGrid items={C.SUPPORT_TYPES} className="sm:grid-cols-2 xl:grid-cols-3" />
        </SectionBlock>
    );
}

const STARTUP_BREAKPOINTS = {
    640: { slidesPerView: 2, spaceBetween: 16 },
    1280: { slidesPerView: 3, spaceBetween: 20 },
};

export function StartupsSection() {
    return (
        <SectionBlock id="startups" title="Our Startups">
            <p>KIF supports innovators and entrepreneurial teams working across technology, engineering and interdisciplinary domains.</p>
            <p>The incubation ecosystem focuses on ventures developing new products, processes and services driven by technology or intellectual property.</p>
            <p>Our startup community includes ventures working towards solving real-world problems through innovation, technology and entrepreneurship.</p>
            <CenterOfExcellence
                centres={C.STARTUPS}
                title="Featured KIF Startups"
                subtitle="Supporting Ideas of Innovators"
                showDescription={false}
                className="bg-white !py-4"
                isContained
                breakpoints={STARTUP_BREAKPOINTS}
            />
        </SectionBlock>
    );
}

export function EligibilitySection() {
    return (
        <SectionBlock id="eligibility" title="Eligibility & Application">
            <SubHeading>What We Look For</SubHeading>
            <p>KIF evaluates innovative ventures on the strength and potential of the opportunity, the solution being developed and the capability of the founding team.</p>
            <p>Important considerations include:</p>
            <CardGrid items={C.EVALUATION_CRITERIA} />

            <SubHeading className="pt-4">Who Can Apply?</SubHeading>
            <p>Any citizen of India developing technology-enabled solutions may apply for incubation at KIF, subject to the applicable eligibility criteria and selection process.</p>
            <p>Applicants should be working towards innovation, development, deployment or commercialisation of new technology-driven products, processes or services or intellectual property.</p>
            <p>Applicants whose turnover in any financial year has not exceeded ₹100 crore may apply under the eligibility conditions specified in the KIF incubation application.</p>
            <p>The incubation application recognises organisations in forms including:</p>
            <BulletList items={C.ORGANISATION_FORMS} />

            <SubHeading className="pt-4">The KIF Application</SubHeading>
            <Tagline>Start with the Problem</Tagline>
            <p>KIF&apos;s incubation application begins with understanding the problem the venture intends to solve.</p>
            <p>Applicants are expected to clearly explain:</p>
            <BulletList items={C.APPLICATION_ITEMS} />
            <p>The application process is designed to understand both the innovation and the venture&apos;s potential for development and commercialisation.</p>

            <SubHeading className="pt-4">Stages of a Solution</SubHeading>
            <Tagline>Where Is Your Venture Today?</Tagline>
            <p>KIF recognises multiple stages of technology and venture development:</p>
            <CardGrid items={C.SOLUTION_STAGES} className="sm:grid-cols-2 xl:grid-cols-3" />
        </SectionBlock>
    );
}

export function FrameworkSection() {
    return (
        <SectionBlock id="incubation-framework" title="Incubation Framework">
            <div className="divide-y divide-gray-200 border-y border-gray-200">
                {C.FRAMEWORK.map((entry, index) => (
                    <details key={entry.title} open={index === 0} className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-[var(--foreground)] [&::-webkit-details-marker]:hidden">
                            {entry.title}
                            <span className="text-xs text-[var(--button-red)] transition-transform group-open:rotate-180" aria-hidden="true">▼</span>
                        </summary>
                        <div className="space-y-4 pb-6">
                            {entry.subtitle && <Tagline>{entry.subtitle}</Tagline>}
                            {entry.before.map((text) => <p key={text}>{text}</p>)}
                            {entry.items && <BulletList items={entry.items} columns={1} />}
                            {entry.after?.map((text) => <p key={text}>{text}</p>)}
                        </div>
                    </details>
                ))}
            </div>
        </SectionBlock>
    );
}

export function ActivitiesSection() {
    return (
        <SectionBlock id="activities" title="Innovation & Entrepreneurial Activities" subtitle="Building the Next Generation of Innovators">
            <p>Kalinga Incubation Foundation (KIF) promotes innovation and entrepreneurship at Kalinga University by encouraging students to identify real-world problems, develop innovative solutions and participate in national-level hackathons, ideathons and entrepreneurship initiatives.</p>
            <p>Through KIF Club, innovation challenges, mentoring, entrepreneurship programmes and startup development activities, KIF provides students with opportunities to strengthen their ideas, demonstrate their capabilities and progress towards building technology-driven ventures.</p>
            <p>KIF&apos;s activities span idea generation, problem identification, validation, prototype development, mentoring and startup development, creating a culture of innovation and entrepreneurial thinking across the university.</p>

            <SubHeading className="pt-4">Major Activities &amp; Achievements</SubHeading>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full min-w-[640px] border-collapse text-left">
                    <thead className="bg-[var(--dark-blue)] text-white">
                        <tr>
                            <th scope="col" className="w-1/5 p-4 font-semibold">Date(s)</th>
                            <th scope="col" className="w-[30%] p-4 font-semibold">Activity or Initiative</th>
                            <th scope="col" className="p-4 font-semibold">Participation &amp; Achievement</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {C.ACHIEVEMENTS.map((row) => (
                            <tr key={row.activity} className="align-top">
                                <td className="p-4">{row.date}</td>
                                <td className="p-4 font-semibold text-[var(--foreground)]">{row.activity}</td>
                                <td className="p-4">
                                    {row.detail}
                                    {row.team && <span className="mt-2 block"><strong>Team Members:</strong> {row.team}</span>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <SubHeading className="pt-4">Our Areas of Engagement</SubHeading>
            <BulletList items={C.ENGAGEMENT_ITEMS} />
            <p>Through these initiatives, KIF continues to strengthen the university&apos;s innovation ecosystem, encourage student-led problem-solving and create pathways for promising ideas to progress towards validation, prototyping and entrepreneurship.</p>
        </SectionBlock>
    );
}
