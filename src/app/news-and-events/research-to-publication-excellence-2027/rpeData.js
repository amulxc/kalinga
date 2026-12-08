/**
 * Content for the Research to Publication Excellence (RPE) programme page.
 * Source: "RESEARCH TO PUBLICATION EXCELLENCE (RPE).docx" and the programme
 * brochure from the Knowledge Resource Centre (Drive, 08.12.2026).
 */

export const RPE_SLUG = "research-to-publication-excellence-2027";
const ASSETS = `/news-and-events/2026-events/${RPE_SLUG}`;

export const RPE_ASSETS = {
  banner: `${ASSETS}/1.webp`,
  brochure: `${ASSETS}/rpe-brochure.pdf`,
  payQr: `${ASSETS}/pay-qr.png`,
  registerQr: `${ASSETS}/register-qr.png`,
};

// The Google Form behind the brochure's "Scan to Register" QR code
// (q.me-qr.com/ivfgd6qh redirects here); linked directly so the button does
// not depend on the QR shortener.
export const REGISTRATION_URL = "https://docs.google.com/forms/d/1x4d_ZMOEPrbm8f8glVaVCnQtYkO3DrUIaasYAtCz4lM/viewform";

export const RPE_SECTIONS = [
  { id: "overview", label: "Programme Overview" },
  { id: "objectives", label: "Objectives" },
  { id: "schedule", label: "Workshop Schedule" },
  { id: "fee", label: "Programme Fee" },
  { id: "guidelines", label: "Participation Guidelines" },
  { id: "certification", label: "Certification & Recognition" },
  { id: "register", label: "Register & Pay" },
  { id: "committee", label: "Organising Committee" },
];

export const OVERVIEW =
  "The Research to Publication Excellence (RPE) is a six-month hybrid programme (January 2027 – June 2027) designed to strengthen research methodology, digital research skills, data analytics and scholarly publishing competencies. Through expert-led workshops, hands-on training and live demonstrations, participants will gain practical experience with Python, SPSS, AI research tools, OpenRefine, PRISMA, VOSviewer, Biblioshiny and Zotero. The programme aims to transform research ideas into quality, publication-ready scholarly outputs while promoting research ethics, collaboration and academic excellence.";

export const RESOURCE_PERSONS =
  "The intensive workshop will feature eminent subject experts, distinguished academicians, experienced researchers, and renowned professionals from leading institutions across India. Each session will be delivered by carefully selected resource persons with proven expertise in their respective domains, ensuring high-quality, practical, and research-oriented learning experiences.";

export const HIGHLIGHTS = [
  { value: "6", label: "Months", detail: "January – June 2027" },
  { value: "6", label: "Workshops", detail: "One opening week + 5 follow-ups" },
  { value: "17", label: "Expert Sessions", detail: "Hands-on & live demos" },
  { value: "7", label: "Certificates", detail: "Per workshop + series completion" },
];

export const TOOLS = ["Python", "SPSS", "AI Research Tools", "OpenRefine", "PRISMA", "VOSviewer", "Biblioshiny", "Zotero"];

export const OBJECTIVES = [
  "To strengthen participants' knowledge of advanced research methodologies, research design and hypothesis formulation.",
  "To develop effective scholarly literature search, retrieval and evaluation skills using academic databases and digital platforms.",
  "To provide practical knowledge of systematic literature reviews, meta-analysis and PRISMA-based evidence synthesis.",
  "To develop hands-on skills in Python and SPSS for research data management, statistical analysis and interpretation.",
  "To promote the responsible integration of Artificial Intelligence (AI) tools in scholarly discovery, literature analysis and academic research.",
  "To enhance research data cleaning, organisation, and validation skills using OpenRefine.",
  "To strengthen competencies in qualitative, quantitative and mixed-methods research approaches.",
  "To develop bibliometric and scientometric analysis skills using VOSviewer and Biblioshiny for research mapping and scholarly impact assessment.",
  "To improve academic referencing, citation and reference management practices using Zotero.",
  "To enhance scholarly writing, manuscript preparation, journal selection and publication skills.",
  "To promote research ethics, academic integrity, plagiarism awareness and responsible scholarly communication.",
  "To encourage interdisciplinary research collaboration, peer learning and joint scholarly publications.",
  "To bridge the gap between research conceptualisation, data analysis and quality research publication.",
  "To promote research excellence, publication readiness and greater scholarly visibility and impact.",
];

/**
 * The six workshops, in order. The January week has two 3-hour sessions a day
 * (1st and 2nd half); the later workshops are a single topic each.
 */
export const WORKSHOPS = [
  {
    month: "Jan",
    dates: "18th – 23rd January 2027",
    title: "Opening Six-Day Workshop",
    duration: "12 sessions · 3 hours each",
    fee: "INR 1,500 early-bird / INR 2,000 regular",
    days: [
      { date: "18th Jan 2027", sessions: [
        "Scopus-Based Scholarly Information Retrieval, Advanced Search Strategies and Bibliographic Data Mining",
        "Systematic Literature Review and Meta-Analysis: Protocol Development, Evidence Synthesis and PRISMA-Based Reporting",
      ] },
      { date: "19th Jan 2027", sessions: [
        "Qualitative and Mixed-Methods Research Designs: Philosophical Foundations, Methodological Integration and Research Applications",
        "Qualitative Data Collection, Interview Techniques and Thematic Analysis for Academic Research",
      ] },
      { date: "20th Jan 2027", sessions: [
        "Quantitative Research Design, Sampling Techniques, Measurement and Instrument Development",
        "Quantitative Data Collection, Survey Administration and Research Data Management",
      ] },
      { date: "21st Jan 2027", sessions: [
        "Evidence-Based Research, Critical Appraisal and Research Quality Assessment",
        "Research Ethics, Academic Integrity, Plagiarism and Responsible Research Conduct",
      ] },
      { date: "22nd Jan 2027", sessions: [
        "Scientific Writing and Research Manuscript Development: From Research Findings to Journal Articles",
        "Scholarly Communication, Research Presentation and Academic Dissemination",
      ] },
      { date: "23rd Jan 2027", sessions: [
        "Journal Selection, Research Impact Indicators and Scholarly Publishing Strategies",
        "Manuscript Submission, Peer Review and Research Publication Readiness",
      ] },
    ],
  },
  {
    month: "Feb",
    dates: "5th & 6th February 2027",
    title: "Python for Statistical Computing and Research Data Analytics",
    duration: "12 hours (6 hours per day)",
    fee: "INR 1,000",
  },
  {
    month: "Mar",
    dates: "13th March 2027",
    title: "AI-Powered Scholarly Discovery and Responsible AI in Research",
    duration: "6 hours",
    fee: "INR 500",
  },
  {
    month: "Apr",
    dates: "10th April 2027",
    title: "Statistical Analysis and Interpretation for Academic Research Using SPSS",
    duration: "6 hours",
    fee: "INR 500",
  },
  {
    month: "May",
    dates: "8th May 2027",
    title: "Research Data Cleaning with OpenRefine",
    duration: "6 hours",
    fee: "INR 500",
  },
  {
    month: "Jun",
    dates: "10th June 2027",
    title: "Advanced Bibliometric Analysis, Science Mapping & Reference Management: Hands-on Training Using VOSviewer, Biblioshiny and Zotero",
    duration: "6 hours",
    fee: "INR 500",
  },
];

export const FEES = [
  { category: "Early-Bird Registration", note: "January 6-Day Workshop", amount: "INR 1,500", detail: "For registrations completed on or before 31st December 2026", highlight: true },
  { category: "Regular Registration", note: "January 6-Day Workshop", amount: "INR 2,000", detail: "For registrations received after 31st December 2026" },
  { category: "February Workshop", note: "Python, 5th & 6th Feb 2027", amount: "INR 1,000", detail: "For participation in the February 2027 workshop" },
  { category: "Monthly Workshops", note: "March – June 2027", amount: "INR 500", detail: "Per selected workshop from March 2027 to June 2027" },
];

export const GUIDELINES = [
  { title: "Flexible Participation", text: "Participation in workshops scheduled after January 2027 is entirely optional. Participants may select individual workshops according to their research interests and learning requirements." },
  { title: "Workshop-Based Payment", text: "Fees for February and subsequent monthly workshops are payable only by participants opting to attend the respective workshops. No compulsory monthly payment is required for workshops they choose not to attend." },
  { title: "Registration Fee", text: "The initial registration fee covers enrolment in the January 2027 programme and secures participation in the opening workshop." },
];

export const LOGISTICS = [
  { title: "Food & Accommodation", text: "The organisers will facilitate arrangements for food and accommodation, subject to availability. All associated expenses shall be borne by the participants." },
  { title: "Travel Expenses", text: "Participants shall be responsible for their own travel arrangements and related expenses." },
];

export const CERTIFICATION_INTRO =
  "The RPE Programme recognises both individual learning achievements and sustained engagement throughout the six-month research excellence series.";

export const CERTIFICATES = [
  { title: "Individual Workshop Certificates", tag: "6 Certificates", text: "A separate certificate of participation will be awarded upon successful completion of each workshop attended during the January 2027 – June 2027 programme series." },
  { title: "RPE Programme Series Completion Certificate", tag: "7th Certificate", text: "Participants who register for and successfully participate in all six workshops in the series will receive an additional Certificate of Successful Completion of the Research to Publication Excellence (RPE) Six-Month Programme Series." },
  { title: "Recognition of Continuous Engagement", tag: "Series Award", text: "The seventh certificate will recognise participants' consistent participation, commitment to research capacity building and successful completion of the entire programme series." },
];

export const BANK_DETAILS = [
  { label: "Merchant", value: "Kalinga University" },
  { label: "A/C Name", value: "Kalinga University Faculty of Science" },
  { label: "A/C No.", value: "1744100100003476" },
  { label: "IFSC Code", value: "PUNB0174410" },
  { label: "UPI ID", value: "7024125549m2@pnb" },
  { label: "Branch", value: "Rakhi, Naya Raipur, Raipur, Chhattisgarh, India" },
];

export const COMMITTEE = [
  { role: "Convenor", name: "Dr. Mohammad Nasir", designation: "Professor cum University Librarian", email: "lis.con@kalingauniversity.ac.in" },
  { role: "Workshop Coordinator", name: "Mr. Md. Kaiyum Shaikh", designation: "Assistant Librarian", phone: "+91-8755245791" },
  { role: "Workshop Coordinator", name: "Mr. Suraj Mondal", designation: "Assistant Librarian", phone: "+91-7908543990" },
];
