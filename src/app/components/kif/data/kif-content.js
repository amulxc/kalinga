/**
 * Content of the Kalinga Incubation Foundation page, from the client's
 * "KALINGA INCUBATION FOUNDATION WEBSITE CONTENT" document (31.12.2026).
 */

const CDN = "https://cdn.kalingauniversity.ac.in/kif";

export const KIF_FORM_URL = `${CDN}/stratup_reg_form.pdf`;
export const KIF_EMAIL = "contact@kalingaincubationfoundation.org";

// Page order. Drives the side panel and the mobile section picker.
export const KIF_SECTIONS = [
    { id: "about-kif", label: "About KIF" },
    { id: "vision-mission", label: "Vision and Mission" },
    { id: "why-kif", label: "Why KIF" },
    { id: "entrepreneurial-journey", label: "The Entrepreneurial Journey" },
    { id: "programs", label: "Programs" },
    { id: "kif-club", label: "Student Entrepreneurship & KIF Club" },
    { id: "entrepreneurship-development", label: "Entrepreneurship Development" },
    { id: "advisory-board", label: "Advisory Board" },
    { id: "mentors", label: "Mentors" },
    { id: "funding", label: "Funding & Investment" },
    { id: "intellectual-property", label: "Intellectual Property" },
    { id: "industry-partners", label: "Industry Connect & Partners" },
    { id: "facilities", label: "Facilities & Incubation Support" },
    { id: "startups", label: "Startups" },
    { id: "eligibility", label: "Eligibility & Application" },
    { id: "incubation-framework", label: "Incubation Framework" },
    { id: "activities", label: "Activities & Achievements" },
    { id: "success-stories", label: "Success Stories" },
    { id: "events", label: "KIF Events & Glimpses" },
    { id: "contact-kif", label: "Contact KIF" },
];

export const MISSION_ITEMS = [
    "Support the validation, development and growth of innovative ideas.",
    "Promote technology-based entrepreneurship and startup creation.",
    "Facilitate connections with industry, investors, mentors and ecosystem institutions.",
    "Enable technology commercialisation and social innovation.",
    "Promote intellectual property creation, protection and commercialisation.",
    "Encourage students, faculty and innovators to pursue entrepreneurship.",
    "Create opportunities for market-oriented product and service development.",
];

export const WHY_KIF = [
    { title: "Entrepreneurial Thinking", text: "Develop the ability to identify real problems, understand opportunities and approach challenges with an entrepreneurial mindset." },
    { title: "Idea Validation", text: "Move beyond assumptions by examining the problem, customer, market and practical relevance of an idea." },
    { title: "Product Development", text: "Develop, test and refine prototypes and technology-based solutions with appropriate technical support." },
    { title: "Business Development", text: "Build business models, understand customers, evaluate competition and develop pathways towards sustainable operations." },
    { title: "Mentorship", text: "Learn from entrepreneurs, industry professionals, academics and domain experts with relevant experience." },
    { title: "Industry and Investor Connect", text: "Build relationships with organisations, industry professionals, investors and ecosystem institutions." },
    { title: "Intellectual Property Support", text: "Understand opportunities related to intellectual property creation, protection and commercialisation." },
    { title: "Funding Readiness", text: "Develop the business case, pitch, financial understanding and supporting material required to pursue grants, seed support and investment opportunities." },
];

export const JOURNEY = [
    { title: "Discover", text: "The journey begins with exposure to entrepreneurship and the identification of real-world opportunities.", items: ["Entrepreneurship awareness", "Innovation talks", "Ideation workshops", "Hackathons", "Innovation challenges"] },
    { title: "Validate", text: "Ideas are examined against real problems, customers and market requirements.", items: ["Idea pitching", "Problem validation", "Market research", "Customer discovery"] },
    { title: "Pre-Incubate", text: "Promising ideas are developed through structured entrepreneurship support.", items: ["Business model development", "Design thinking", "Mentoring", "Prototype roadmapping"] },
    { title: "Incubate", text: "Startups receive structured support for product development, business development and commercialisation.", items: ["Prototype development", "Technical support", "IPR and legal assistance", "Business and financial support"] },
    { title: "Scale", text: "Promising ventures move towards funding, industry partnerships and market opportunities.", items: ["Investor connect", "Government schemes", "Industry partnerships", "Market access"] },
];

export const KIF_PATHWAY = ["Ideas", "Validated Concepts", "Prototypes", "Startups", "Market Impact"];

export const PRE_INCUBATION_ITEMS = ["Problem identification", "Customer discovery", "Idea validation", "Market research", "Business model development", "Design thinking", "Prototype planning", "Mentoring", "Pitch development"];

export const INCUBATION_ITEMS = [
    "Incubation space",
    "Technical and business mentorship",
    "Access to relevant university resources",
    "Product and prototype development support",
    "Business and financial guidance",
    "Intellectual property and legal guidance",
    "Interaction with experts",
    "Participation in workshops, seminars and events",
    "Access to networking opportunities",
    "Assistance in identifying interns from the wider institutional ecosystem",
    "Support in exploring funding and investment opportunities",
];

export const ACCELERATION_ITEMS = ["Growth strategy", "Market expansion", "Industry and corporate connections", "Investment readiness", "Strategic partnerships", "Leadership development", "Funding opportunities", "Market access"];

export const KIF_CLUB = [
    { title: "Awareness", items: ["Entrepreneurship awareness programmes", "Startup foundation sessions", "Innovation and impact talks"] },
    { title: "Ideation", items: ["Ideation workshops", "Innovation challenges", "Hackathons and ideathons", "Idea pitch competitions"] },
    { title: "Pre-Incubation", items: ["Business Model Canvas", "Design thinking", "Startup bootcamps", "Mentor allocation"] },
    { title: "Incubation", items: ["Prototype development", "Technical support", "IPR and legal assistance", "Business and financial support"] },
    { title: "Scale & Market", items: ["Investor connect", "Startup demonstrations", "Government scheme facilitation", "Industry partnership programmes"] },
];

export const COHORT_PATHWAY = ["Idea", "Validation", "Development", "Scale"];

export const DEVELOPMENT_ITEMS = ["Entrepreneurship awareness programmes", "Innovation talks", "Ideation workshops", "Design thinking workshops", "Business model development", "Founder sessions", "Entrepreneurship bootcamps", "Pitch development", "Capacity-building programmes", "Innovation challenges", "Hackathons and Ideathons"];

export const CHALLENGE_ITEMS = ["Identify pressing problems", "Understand users and customers", "Validate assumptions", "Develop innovative solutions", "Build prototypes", "Work with multidisciplinary teams", "Present ideas to experts", "Explore incubation opportunities"];

export const BOARD_RESPONSIBILITIES = [
    { title: "Strategic Direction", text: "Guide KIF's long-term incubation and entrepreneurship objectives." },
    { title: "Startup Evaluation", text: "Provide expert recommendations on startup selection, progression and incubation." },
    { title: "Mentorship & Expertise", text: "Facilitate access to industry professionals, entrepreneurs and domain experts." },
    { title: "Funding & Investment", text: "Advise on funding readiness, seed support and investment opportunities." },
    { title: "Industry Collaboration", text: "Strengthen partnerships with industry, research institutions and the startup ecosystem." },
    { title: "Performance Review", text: "Recommend improvements in incubation programmes, infrastructure and institutional initiatives." },
];

export const MENTOR_AREAS = ["Entrepreneurship", "Technology", "Product Development", "Business Development", "Finance", "Marketing and Sales", "Legal and Compliance", "Intellectual Property", "Manufacturing", "Healthcare", "Education", "Sustainability", "Investment and Fundraising", "FinTech"];

export const MENTORS = [
    { name: "Devina Kothari", role: "Director & Design Scientist, Zuan Design Labs LLP", image: "/kif/mentors/devina-kothari.webp" },
    { name: "Divya Rathod", role: "Founder of Silverynanos Innovation LLP", image: "/kif/mentors/divya-rathod.webp" },
    { name: "Chirag Doshi", role: "Co-founder and COO of Ved Sanjeevani", image: "/kif/mentors/chirag-doshi.webp" },
    { name: "Kapil Khurana", role: "Founder, CEO of Technoviz Automation", image: "/kif/mentors/kapil-khurana.webp" },
    { name: "Swastik Anupam", role: "Chairman of Swastikk AI Tech", image: "/kif/mentors/swastik-anupam.webp" },
];

export const FUNDING_SUPPORT_ITEMS = ["Government grant opportunities", "Seed support", "Ignition grants", "Investor connect", "Pitch preparation", "Business planning", "Financial planning", "Fundraising readiness"];

export const CAPITAL_ITEMS = ["Grant awareness", "Scheme identification", "Application readiness", "Pitch preparation", "Financial planning", "Investor preparation", "Investor connect", "Seed-support opportunities"];

export const IP_ITEMS = ["Intellectual property identification", "Technology evaluation", "IP protection", "Commercialisation opportunities", "Technology-driven entrepreneurship", "Research translation"];

export const INDUSTRY_ITEMS = ["Industry mentorship", "Corporate interactions", "Innovation challenges", "Problem statements", "Startup referrals", "Pilot opportunities", "Industry partnerships", "Market access", "Technology collaboration"];

export const PARTNER_ROLES = [
    { title: "Students and faculty", text: "contribute ideas, knowledge and research." },
    { title: "Mentors", text: "contribute experience." },
    { title: "Industry", text: "contributes real-world problems, expertise and market opportunities." },
    { title: "Incubators", text: "contribute ecosystem access and venture-building experience." },
    { title: "Investors", text: "contribute capital." },
    { title: "Government institutions", text: "contribute schemes and institutional support." },
];

export const COLLABORATION_ITEMS = ["Joint programmes", "Mentor exchange", "Startup referrals", "Knowledge exchange", "Investor networking", "Industry networking", "Innovation challenges", "Research collaboration", "Technology collaboration", "Market access", "Entrepreneurship programmes"];

export const FACILITIES = [
    { title: "Incubation Workspace", text: "Dedicated physical space for incubated ventures, subject to applicable terms and availability." },
    { title: "Connectivity", text: "Wi-Fi and internet connectivity are provided according to the applicable rules of Kalinga University." },
    { title: "Common Facilities", text: "Shared facilities may include printing, conference rooms, video conferencing and other common services, subject to the applicable fee structure and policies." },
    { title: "University Laboratories", text: "KIF may facilitate access to laboratories and equipment available within Kalinga University for research and development activities, subject to availability and applicable charges." },
    { title: "Events & Interaction", text: "Incubated companies may participate in workshops, seminars, expert interactions and other programmes organised through the KIF ecosystem." },
];

export const SUPPORT_TYPES = [
    { title: "Physical Support", items: ["Incubation space", "Workspace furniture", "Internet connectivity", "Common facilities"] },
    { title: "Knowledge Support", items: ["Technical expertise", "Business mentoring", "Faculty and research expertise", "Industry interactions"] },
    { title: "Development Support", items: ["Prototype development", "Product refinement", "Market validation", "Business model development"] },
    { title: "Business Support", items: ["Financial guidance", "Business development", "Investor readiness", "Funding opportunities"] },
    { title: "Ecosystem Support", items: ["Mentors", "Industry partners", "Investors", "Government institutions", "Academic resources", "Startup networks"] },
];

export const STARTUPS = [
    { id: 1, name: "Siyaa Organics", title: "", image: `${CDN}/Siyaa+Organics.webp` },
    { id: 2, name: "Shree Sudarshan Drones", title: "", image: `${CDN}/Shree+Sudarshan+Drone.webp` },
    { id: 3, name: "SQ7 Communications Pvt. Ltd.", title: "", image: `${CDN}/SQ7+Communications+Pvt.+Ltd.webp` },
    { id: 4, name: "Insight Catalyst India Pvt. Ltd.", title: "", image: `${CDN}/Insight+Catalyst+India+Pvt+Ltd.webp` },
    { id: 5, name: "Nyson AI Solutions", title: "", image: `${CDN}/Nyson+AI+Solutions.webp` },
    { id: 6, name: "Master G Academy NIIRA Educom", title: "", image: "/kif/master-g-academy-niira-educom.webp" },
    { id: 7, name: "Graeon.ai", title: "", image: `${CDN}/Graeon.ai.webp` },
    { id: 8, name: "XAIRSN Pvt. Ltd.", title: "", image: "/kif/xairsn-pvt-ltd.webp" },
];

export const EVALUATION_CRITERIA = [
    { title: "Problem Validation", text: "Is the problem genuine, significant and supported by evidence?" },
    { title: "Solution / Product", text: "Does the proposed solution address the identified problem effectively?" },
    { title: "Market Validation", text: "Has the team interacted with customers or potential users and tested the relevance of the proposed offering?" },
    { title: "Scalability", text: "Does the solution have the potential to grow beyond an initial market?" },
    { title: "Team", text: "Does the founding team possess the required knowledge, skills and commitment?" },
];

export const ORGANISATION_FORMS = ["Private Limited Company", "Limited Liability Partnership", "Sole Proprietorship", "Not Registered"];

export const APPLICATION_ITEMS = ["The problem or need being addressed", "The proposed product or service", "The benefit to the customer", "The current stage of the solution", "Potential and existing customers", "Market validation", "Regulatory requirements", "Competitive advantage", "Competitors", "Revenue model", "Existing debt or equity investment", "Business plan", "Pitch", "Founding team and co-founders"];

export const SOLUTION_STAGES = [
    { title: "Idea Stage", text: "An initial concept or identified opportunity." },
    { title: "Proof of Concept", text: "Early evidence demonstrating the feasibility of the solution." },
    { title: "Prototype", text: "A working or demonstrable version of the proposed solution." },
    { title: "Product Development", text: "The solution is being refined into a usable product or service." },
    { title: "Early Adopters", text: "Initial customers or users have begun adopting the solution." },
    { title: "Paid Clients", text: "The venture has achieved commercial customer engagement." },
];

// Each entry is one expandable row: paragraphs, an optional list, closing paragraphs.
export const FRAMEWORK = [
    {
        title: "Incubation Terms",
        before: [
            "KIF provides an initial incubation period of twelve months, which may be extended up to twenty-four months based on the needs of the incubatee and the recommendation of the Advisory Board, subject to applicable KIF rules and the terms of the incubation agreement.",
            "Incubation may include physical workspace, common facilities, technical and business mentoring, access to university laboratories and equipment, expert interactions, workshops, seminars and assistance in identifying interns.",
            "Specific services and facilities are subject to availability, applicable policies and mutually agreed terms.",
        ],
    },
    {
        title: "KIF Incubation Equity",
        before: [
            "Under the incubation agreement, KIF receives a dilutable equity stake equivalent to 2%–3% of the promoter's equity as consideration for incubation, handholding, mentoring and associated support.",
            "Any subsequent financial assistance, including seed funding or other monetary support, is subject to separate terms and conditions and applicable policies and laws.",
            "Where promoters subsequently increase their equity, the agreement provides for maintenance of the applicable ratio and issuance of additional equity in accordance with the agreed terms.",
        ],
    },
    {
        title: "Incubatee Responsibilities",
        subtitle: "Building with Accountability",
        before: ["Incubation is a collaborative process. Incubated companies are expected to:"],
        items: [
            "Follow the applicable rules and regulations of KIF and Kalinga University.",
            "Work in good faith towards the targets established in the incubation plan.",
            "Provide information required by statutory or regulatory authorities.",
            "Keep KIF informed about business development activities on a quarterly basis.",
            "Maintain appropriate business and financial records.",
            "Comply with the obligations contained in the incubation agreement.",
        ],
    },
    {
        title: "Confidentiality",
        subtitle: "Protecting Confidential Information",
        before: [
            "KIF and incubated companies are expected to maintain confidentiality regarding the terms of their incubation relationship and other confidential information, subject to disclosures required by applicable law or specifically permitted in writing.",
            "Confidential information is handled in accordance with the applicable terms of the incubation agreement.",
        ],
    },
    {
        title: "Important Note for Incubatees",
        subtitle: "Entrepreneurship Involves Risk",
        before: [
            "KIF provides incubation support and services in good faith. However, participation in the incubation programme does not constitute a guarantee of business success, product success, process or service success, marketability or funding.",
            "The quality and outcome of services provided by external consultants, mentors or other third parties remain subject to their respective terms and professional responsibilities.",
            "Incubated companies remain responsible for their business decisions, operations, products, services, legal obligations and commercial outcomes.",
        ],
    },
    {
        title: "Exit & Graduation",
        subtitle: "Progressing Beyond Incubation",
        before: [
            "The objective of incubation is to help ventures develop sufficient capability, market readiness and organisational strength to progress to their next stage.",
            "The next stage may include:",
        ],
        items: ["Commercialisation", "Further funding", "Industry partnerships", "Market expansion", "Independent operations", "Acceleration", "Graduation from incubation"],
        after: ["Where applicable, exit arrangements relating to KIF's incubation equity are governed by the terms of the incubation agreement and applicable law."],
    },
];

export const ACHIEVEMENTS = [
    { date: "24 July 2026", activity: "Canara Bank SuRaksha 2.0 Cyber Hackathon 2026", detail: "Out of 1,560 teams across India, a team from Kalinga University emerged among the Top 9 finalists and presented its solution at the Indian Institute of Science (IISc), Bengaluru.", team: "Piyush Srivastava, Simpi Kumari, Vishesh Satapathy, Md Aiman Shafi and Bharati Agrawal." },
    { date: "July–August 2026", activity: "MSME Idea Hackathon 6.0", detail: "Students of Kalinga University submitted 79 ideas, of which 39 were forwarded to the next stage of the initiative." },
    { date: "August–September 2026", activity: "Smart India Hackathon (SIH) 2026", detail: "35 teams from Kalinga University who participated in the Internal Round were nominated for the next round of Smart India Hackathon 2026." },
    { date: "29 September 2026", activity: "KIF Club Inaugural Session", detail: "Inauguration of KIF Club as a student innovation and entrepreneurship platform to encourage ideation, problem-solving, mentorship and startup development." },
    { date: "2 October 2026", activity: "GENESIS 2026 — Alliance University", detail: "Eight teams from Kalinga University participated in the local round of GENESIS 2026 held in Raipur." },
    { date: "12–13 October 2026", activity: "Sentinel Gujarat Police Innovation Hackathon 2026", detail: "Vishesh Satapathy and Vishal Raj represented Kalinga University at the hackathon held at iHub, Ahmedabad." },
];

export const ENGAGEMENT_ITEMS = [
    "Entrepreneurship awareness programmes and innovation talks",
    "Ideation workshops and problem identification",
    "National-level hackathons and innovation challenges",
    "Student entrepreneurship through KIF Club",
    "Mentoring and idea pitching",
    "Prototype development and review",
    "Startup development and incubation",
    "Funding awareness and government scheme engagement",
    "Industry interactions and networking",
    "Capacity-building initiatives",
];

// ---- Kept from the previous version of the page ----

export const TESTIMONIALS = [{
    id: 1,
    name: "Nitish Jha",
    role: "Master G Academy NIIRA Educom",
    quote: "Kalinga Incubation Centre gave me a perfect platform where I turned my business idea into a successful startup, apart from my course curriculum. I have received an outstanding mentorship from them until I execute my plan. I am extremely grateful for their guidance and support. ",
    image: "https://cdn.kalingauniversity.ac.in/kif/testimonial-1.webp",
    theme: "red"
  },
  {
    id: 2,
    name: "Shubham Bhartiya",
    role: "Graeon.ai",
    quote: "I am running a successful startup business just because of the guidance of experts at Kalinga University. From idea generation to its execution, I have received great support from them. They also conducted workshops, seminars, and guest lectures from time to time, which gave me a broader perspective and detailed knowledge about my business. Their personalised mentorship was truly a game-changer for me.",
    image: "https://cdn.kalingauniversity.ac.in/kif/testimonial-2.webp",
    theme: "red"
  },
  {
    id: 3,
    name: "Shrey Singh",
    role: "Graeon.ai",
    quote: "I sincerely thank KIF team members, as they have helped me in establishing my startup business by working with me in planning and providing me with valuable industry insights. Their resources were extremely helpful for me in refining my business strategies.",
    image: "https://cdn.kalingauniversity.ac.in/kif/testimonial-3.webp",
    theme: "red"
  }
];

export const EVENTS = [
    {
      id: 1,
      imageSrc: "https://cdn.kalingauniversity.ac.in/kif/image-1.png",
      imageAlt: " Events and Activities",
      title: "Startup Day Celebration 16th January 2025",
      buttonText: "Read More",
      date: "August 25 - 2025",
    },
    {
      id: 2,
      imageSrc: "https://cdn.kalingauniversity.ac.in/kif/image-2.png",
      imageAlt: " Events and Activities",
      title: "Visit by Dr. Laxmikant Dwivedi, President, Sanskar Bharti Chhattisgarh",
      buttonText: "Read More",
      date: "August 25 - 2025",
    },
    {
      id: 3,
      imageSrc: "https://cdn.kalingauniversity.ac.in/kif/image-3.png",
      imageAlt: " Events and Activities",
      title: "FDP Organised by AICTE & the Ministry of Education’s Innovation Cell",
      buttonText: "Read More",
      date: "August 25 - 2025",
    },
    {
      id: 4,
      imageSrc: "https://cdn.kalingauniversity.ac.in/kif/chart+(18).webp",
      imageAlt: " Events and Activities",
      title: "Evaluation of the Screening Session of CSVTU for MSME Ideathon",
      buttonText: "Read More",
      date: "August 25 - 2025",
    },
    {
      id: 5,
      imageSrc: "https://cdn.kalingauniversity.ac.in/kif/chart+(21).webp",
      imageAlt: " Events and Activities",
      title: "Kalinga Incubation Stall at SEML Establishment Day",
      buttonText: "Read More",
      date: "August 25 - 2025",
    },
    {
      id: 6,
      imageSrc: "https://cdn.kalingauniversity.ac.in/kif/chart+(19).webp",
      imageAlt: " Events and Activities",
      title: "Field visit to Incubation Centre Under IIC Activity @ NIT Raipur",
      buttonText: "Read More",
      date: "August 25 - 2025",
    },
    {
      id: 7,
      imageSrc: "https://cdn.kalingauniversity.ac.in/kif/chart+(20).webp",
      imageAlt: " Events and Activities",
      title: "TOT Program on Entrepreneur Development organised with CSIDC & EDII, Gandhi Nagar & CSIDC C.G",
      buttonText: "Read More",
      date: "August 25 - 2025",
    },
];

export const GALLERY_IMAGES = [
    {
      id: 1,
      src: "https://cdn.kalingauniversity.ac.in/kif/k1.jpg",
      alt: "KIF Gallery Image 1"
    },
    {
      id: 2,
      src: "https://cdn.kalingauniversity.ac.in/kif/k2.jpg",
      alt: "KIF Gallery Image 2"
    },
    {
      id: 3,
      src: "https://cdn.kalingauniversity.ac.in/kif/k3.jpg",
      alt: "KIF Gallery Image 3"
    },
    {
      id: 4,
      src: "https://cdn.kalingauniversity.ac.in/kif/k4.jpg",
      alt: "KIF Gallery Image 4"
    },
    {
      id: 5,
      src: "https://cdn.kalingauniversity.ac.in/kif/k5.jpg",
      alt: "KIF Gallery Image 5"
    },
    {
      id: 6,
      src: "https://cdn.kalingauniversity.ac.in/kif/k6.jpg",
      alt: "KIF Gallery Image 6"
    },
    {
      id: 7,
      src: "https://cdn.kalingauniversity.ac.in/kif/k7.jpg",
      alt: "KIF Gallery Image 7"
    }
];
