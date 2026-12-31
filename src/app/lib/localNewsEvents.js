/**
 * News & events that are not (yet) in the CMS.
 *
 * Each record mirrors the shape of a `/news-events/` API result, so every
 * consumer of `fetchNewsEvents` / `fetchNewsEventDetails` (the events page,
 * event detail pages, department/course "Events and Activities" sliders, the
 * IQAC page, etc.) picks them up without any changes of its own.
 *
 * Source: "Events Sheet - Website" (sheets 20.11.2026 onwards) and the
 * "Events - Website - 2026" doc; photos from the matching Drive folders, stored under
 * /public/news-and-events/2026-events/<slug>/. The 2025 events come from the
 * 2025 events sheet and doc, photos under /public/news-and-events/2025-events/<slug>/.
 *
 * Remove an entry once the same event is published in the CMS.
 */

const IMG = "/news-and-events/2026-events";
const IMG_2025 = "/news-and-events/2025-events";

// CMS department ids (see /api/departments/)
const DEPT = {
  informationTechnology: { id: 1, name: "Faculty of Information Technology" },
  commerceManagement: { id: 4, name: "Faculty of Commerce and Management" },
  science: { id: 5, name: "Faculty of Science" },
  pharmacy: { id: 6, name: "Faculty of Pharmacy" },
  law: { id: 7, name: "Faculty of Law" },
  technology: { id: 8, name: "Faculty of Technology" },
  education: { id: 9, name: "Faculty of Education" },
  artsHumanities: { id: 11, name: "Faculty of Arts & Humanities" },
};

const EVENTS_CATEGORY = { id: 2, name: "Events" };

// Alt text is plain text, not HTML: turn the entities used in headings into
// real characters so screen readers don't read out "&ldquo;" etc.
const ENTITIES = { ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", amp: "&", nbsp: " " };
const decodeEntities = (text) =>
  typeof text === "string" ? text.replace(/&(\w+);/g, (m, name) => ENTITIES[name] ?? m) : text;

function images(slug, count, alt, dir = IMG) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${slug}-${i + 1}`,
    image: `${dir}/${slug}/${i + 1}.webp`,
    alt: decodeEntities(alt),
    caption: null,
    is_featured: i === 0,
  }));
}

// `unit` tags an event to a cell/committee in the Event Calendar's department
// filter: "Sports", "NCC", "NSS", "DSW", "IQAC" or "CCRC".
// `displayDate` replaces `date` on the cards only; `date` still drives sorting
// and the date filter, so it must stay a parseable single day. Pass `false` to
// show no date on the cards at all.
// `courses` lists course slugs whose "Events and Activities" section shows the
// event even though it is not tagged to the course's whole faculty.
// `createdAt` gives an undated event its year in the Event Calendar.
function record({ id, slug, date, displayDate = null, heading, shortPara, content, dept = null, unit = null, courses = [], createdAt = null, photoCount, imgDir = IMG, imgs: givenImgs = null }) {
  const imgs = givenImgs || images(slug, photoCount, heading, imgDir);
  return {
    id,
    slug,
    date,
    created_at: createdAt,
    courses,
    display_date: displayDate,
    heading: `<p>${heading}</p>`,
    short_para: `<p>${shortPara}</p>`,
    content,
    images: imgs,
    photos: [],
    primary_image: imgs[0],
    images_count: imgs.length,
    tags: [],
    tags_count: 0,
    link: null,
    featured: false,
    is_published: true,
    is_featured: false,
    reading_time: 2,
    category: EVENTS_CATEGORY.id,
    category_name: EVENTS_CATEGORY.name,
    category_data: { id: EVENTS_CATEGORY.id, name: EVENTS_CATEGORY.name, slug: "events" },
    department: dept ? dept.id : null,
    department_name: dept ? dept.name : undefined,
    unit,
    form_category: null,
    form_category_data: null,
    isLocal: true,
  };
}

const lawSeminarClosing =
  "Senior judicial officers, including Family Court Judges, Special Judges, Additional Sessions Judges, and Civil Judges, graced the seminar.";

export const LOCAL_NEWS_EVENTS = [
  // ---- Upcoming (registrations open) ----
  // Has its own page at /news-and-events/research-to-publication-excellence-2027,
  // which takes over this slug's detail route. Dated to its opening workshop.
  record({
    id: 900082,
    slug: "research-to-publication-excellence-2027",
    date: "18 Jan, 2027",
    heading: "Research to Publication Excellence (RPE): From Research Foundations to Scholarly Impact",
    shortPara: "A six-month hybrid programme of expert-led workshops that takes you from research design and data analysis to a publication-ready manuscript.",
    photoCount: 1,
    content: `<p>The Research to Publication Excellence (RPE) is a six-month hybrid programme (January 2027 &ndash; June 2027) designed to strengthen research methodology, digital research skills, data analytics and scholarly publishing competencies. Through expert-led workshops, hands-on training and live demonstrations, participants will gain practical experience with Python, SPSS, AI research tools, OpenRefine, PRISMA, VOSviewer, Biblioshiny and Zotero.</p>`,
  }),
  // Has its own page at /news-and-events/six-month-internship-program-2026-27,
  // which takes over this slug's detail route.
  record({
    id: 900164,
    slug: "six-month-internship-program-2026-27",
    date: "11 Jan, 2027",
    displayDate: "11 January 2027 Onwards",
    heading: "6-Month Internship Program 2026\u2060–\u206027",
    shortPara: "Your degree is incomplete without real work experience! Hands-on training, research activities and project work in 12 fields, from 11th January 2027 at Kalinga University.",
    photoCount: 1,
    content: `<p>The internship programs are designed to bridge your classroom knowledge with practical experience through hands-on training, research activities, project work, and exposure to real-world applications.</p>`,
  }),
  // Has its own page at /news-and-events/hands-on-training-programs-2026-27,
  // which takes over this slug's detail route. Dated to the first programme.
  record({
    id: 900166,
    slug: "hands-on-training-programs-2026-27",
    date: "22 Jan, 2027",
    displayDate: false,
    heading: "Hands-On Training Programs 2026\u2060–\u206027",
    shortPara: "The Central Instrumentation Facility (CIF) is organising a series of one-day Hands-On Training Programs in diverse disciplines, from January to April 2027.",
    photoCount: 1,
    content: `<p>The Central Instrumentation Facility (CIF) is organising a series of Hands-On Training Programs in diverse disciplines, enabling students to gain practical exposure to advanced instruments, emerging technologies, research methodologies, and industry-relevant tools. Through these programs, participants will understand the application of tools and techniques in academic, research, and professional settings.</p>`,
  }),
  // Has its own page at /news-and-events/ai-workshop-2027, which takes over
  // this slug's detail route. Dated to the first faculty's day.
  record({
    id: 900165,
    slug: "ai-workshop-2027",
    date: "01 Feb, 2027",
    displayDate: "01 February 2027 Onwards",
    heading: "AI Tools Workshop 2027: One-Day Hands-On Workshop",
    shortPara: "The Career and Corporate Resource Centre (CCRC) is organising a hands-on AI tools workshop for students of every faculty, from 1st to 17th February 2027.",
    unit: "CCRC",
    photoCount: 1,
    content: `<p>The Career and Corporate Resource Centre (CCRC) is organising an AI tools workshop for students across all streams, helping them leverage AI tools to understand complex topics through visual content, create study notes, work on research projects, generate ideas, and improve their writing skills.</p>`,
  }),
  // Has its own page at /ku-hackathon-2027; /news-and-events/ku-hackathon-2027
  // redirects there (redirects.json).
  record({
    id: 900162,
    slug: "ku-hackathon-2027",
    date: "18 Feb, 2027",
    heading: "KU Hackathon 2027",
    shortPara: "A 24-hour non-stop innovation challenge where school students from across India build software prototypes that solve real-world problems.",
    dept: DEPT.informationTechnology,
    photoCount: 1,
    content: `<p>The Department of Computer Science and the Faculty of Information Technology are organizing Hackathon-2027, a 24-hour non-stop innovation challenge at Kalinga University. Students from schools across India work individually or in teams to solve real-world problems using technology and build software prototypes.</p>`,
  }),
  // ---- Sheet 29.12.2026 ----
  record({
    id: 900171,
    slug: "christmas-and-new-year-celebration-2027",
    date: "23 Dec, 2026",
    heading: "Christmas and New Year Celebration",
    shortPara: "The Dean of Students&rsquo; Welfare (DSW) organised the Christmas and New Year Celebration 2027 with great enthusiasm.",
    unit: "DSW",
    photoCount: 10,
    content: `<p>The Dean of Students&rsquo; Welfare (DSW) organised the Christmas and New Year Celebration 2027 for students, faculty members, and university staff. The programme began with a warm welcome to the Guest of Honour, Father George C. Mary Claret, Director, Seva Niketan, who led a special prayer with the students and staff members.</p>
<p>The celebration featured a welcome dance and a special appearance by Santa Claus, a cake-cutting ceremony, and distribution of sweets among the hostel students. An Open Mic session was also organised, inviting students to showcase their talents through singing, dancing, and other creative performances, followed by a bonfire, DJ night, and a special dinner arrangement for everyone.</p>`,
  }),
  record({
    id: 900170,
    slug: "mou-with-dr-harisingh-gour-vishwavidyalaya-sagar",
    date: "22 Dec, 2026",
    heading: "Kalinga University and Dr. Harisingh Gour Vishwavidyalaya Join Hands to Strengthen Research and Academic Excellence",
    shortPara: "The MoU aims to strengthen interdisciplinary research and innovation, scientific publications, faculty and student exchange programmes, and more.",
    photoCount: 3,
    content: `<p>Kalinga University, Naya Raipur, and Dr. Harisingh Gour Vishwavidyalaya (DHSGSU), Sagar, Madhya Pradesh, signed an MoU to strengthen interdisciplinary research and innovation, scientific publications, faculty and student exchange programmes, and specialised training and academic workshops.</p>
<p>The welcome address was given by Dr. Sandeep Gandhi, Registrar, Kalinga University, and Prof. Umesh K. Patil, Coordinator of the MoU Cell at DHSGSU. The MoU was signed by Dr. S. P. Upadhyay, Registrar, DHSGSU, and Dr. Sandeep Gandhi in the presence of faculty members from both universities.</p>
<p>Prof. Nagesh Dubey, Vice-Chancellor, Dr. Harisingh Gour Vishwavidyalaya, and Dr. R. Shridhar, Vice-Chancellor, Kalinga University, emphasised the importance of inter-university partnerships in addressing scientific and societal challenges. Prof. Naveen Kango, Head, Department of Environmental Sciences, DHSGSU, highlighted the potential for research and collaboration in environmental sciences, biological sciences and allied disciplines. The collaboration was jointly initiated by Dr. Manoj Singh, Head, Department of Zoology, Kalinga University, and Dr. Amit Kumar, Assistant Professor, Department of Environmental Sciences, Dr. Harisingh Gour Vishwavidyalaya, Sagar.</p>`,
  }),
  record({
    id: 900172,
    slug: "cii-national-higher-education-awards-2026-special-mention",
    date: "16 Dec, 2026",
    heading: "Kalinga University Received Special Mention at CII National Higher Education Awards 2026 for Excellence in Doctoral Research",
    shortPara: "Kalinga University has been honoured with the CII National Higher Education Awards for Institutional Excellence in Doctoral Research 2026.",
    photoCount: 4,
    content: `<p>Kalinga University has been honoured with the CII National Higher Education Awards for Institutional Excellence in Doctoral Research 2026, organised by the Confederation of Indian Industry (CII). The award was received by Dr. Vijayalaxmi Biradar on behalf of Kalinga University. The University received this recognition in the STEM &ndash; Impactful Ph.D. Doctoral Research &amp; Innovation category.</p>
<p>The award was presented at the 16th CII Global Higher Education Summit &amp; Awards, held at Hyatt Regency, New Delhi. The summit, themed &ldquo;Education to Impact: Reimagining India&rsquo;s Higher Education Ecosystem&rdquo;, brought together distinguished academicians, industry leaders, policymakers and representatives of leading higher education institutions to deliberate on the future of India&rsquo;s higher education and research ecosystem.</p>
<p>Kalinga University congratulates the In-Charge of the Research Department Dr. Harsha Patil, and its entire academic and research community on this achievement.</p>`,
  }),
  // ---- Sheet 22.12.2026 ----
  record({
    id: 900168,
    slug: "icssr-capacity-building-programme-for-young-social-science-faculty",
    date: "07 Dec, 2026",
    displayDate: "07–19 Dec, 2026",
    heading: "ICSSR-Sponsored Two-Week Capacity Building Programme for Young Social Science Faculty",
    shortPara: "The Two-Week Capacity Building Programme aimed at strengthening the professional capabilities of early-career Social Science faculty.",
    unit: "IQAC",
    photoCount: 4,
    content: `<p>The Internal Quality Assurance Cell (IQAC) organised an ICSSR-sponsored Two-Week Capacity Building Programme for Young Social Science Faculty at the University campus. The inaugural session was attended by Dr. R. Shridhar, Vice-Chancellor, Dr. Monika Sethi Sharma, Pro-Vice-Chancellor, and Dr. Sandeep Gandhi, Registrar, Kalinga University.</p>
<p>Through expert lectures, interactive discussions, workshops, research exercises and participant presentations, it aimed to strengthen the professional capabilities of early-career Social Science faculty.</p>
<p>The programme brought together resource persons from various academic institutions, government organisations, and industries. The sessions covered entrepreneurship development, traditional ecological knowledge, biodiversity conservation, government welfare schemes, financial literacy, digital banking, tribal livelihoods, environmental sustainability, and more.</p>
<p>The concluding day of the programme featured group presentations, participatory rural appraisal (PRA) exercises, assessments, feedback sessions, and certificate distribution.</p>`,
  }),
  // ---- Sheet 17.12.2026 ----
  record({
    id: 900167,
    slug: "mou-with-shaheed-nandkumar-patel-government-college-birgaon",
    date: "14 Dec, 2026",
    heading: "MoU Signed with Shaheed Nandkumar Patel Government College, Birgaon, Raipur",
    shortPara: "We signed a Memorandum of Understanding (MoU) with Shaheed Nandkumar Patel Government College, Birgaon, Raipur, Chhattisgarh.",
    photoCount: 1,
    content: `<p>We signed a Memorandum of Understanding (MoU) with Shaheed Nandkumar Patel Government College, Birgaon, Raipur, Chhattisgarh, to promote research and innovation and professional development among faculty members, research scholars and students of both institutions.</p>
<p>Under this five-year agreement, both institutions will jointly organise seminars, conferences, workshops, symposia, faculty development programmes, mentoring programmes and community outreach activities. The collaboration will also facilitate the mutual sharing of laboratory facilities, research infrastructure, scientific equipment, libraries and specialised research facilities on agreed terms.</p>
<p>The MoU was signed between Dr. Sandeep Gandhi, Registrar, Kalinga University, and Dr. Preeti Sharma, Principal, Shaheed Nandkumar Patel Government College, Birgaon, Raipur, in the presence of Dr. Manoj Singh, Associate Professor, Department of Zoology, Kalinga University; Ms. Anuradha Sahu, Assistant Professor, Department of Zoology, Shaheed Nandkumar Patel Government College; and Dr. Manoj Kumar Sharma, Assistant Professor, Department of Mathematics.</p>`,
  }),
  // ---- Sheet 14.12.2026 ----
  record({
    id: 900163,
    slug: "mou-with-jd-college-of-engineering-and-management-nagpur",
    date: "12 Dec, 2026",
    heading: "MoU Signed with J D College of Engineering &amp; Management, Nagpur",
    shortPara: "We signed a Memorandum of Understanding (MoU) with Jaidev Education Society&rsquo;s J D College of Engineering &amp; Management, Nagpur, Maharashtra.",
    photoCount: 2,
    content: `<p>We signed a Memorandum of Understanding (MoU) with Jaidev Education Society&rsquo;s J D College of Engineering &amp; Management, Nagpur, Maharashtra, to strengthen academic collaboration, research and innovation, and student development. It aims to promote joint conferences, seminars, workshops, Faculty Development Programs (FDPs), research activities, joint publications, internships, technical events, and faculty-student exchange programs.</p>
<p>The MoU was signed by Dr. Sandeep Gandhi, Registrar, Kalinga University, and Dr. Pravin Kshirsagar, Professor and Head, J D College of Engineering &amp; Management. Dr. Manoj Kumar Nigam, Professor and Head, Department of Electrical Engineering, Kalinga University, and Prof. Avinash Ikhar, Assistant Professor, J D College of Engineering &amp; Management, were also associated with the collaboration.</p>`,
  }),
  // ---- Sheet 12.12.2026 ----
  record({
    id: 900161,
    slug: "cleanliness-drive-swachhta-hi-seva-2026",
    date: "08 Dec, 2026",
    heading: "Cleanliness Drive &ndash; &lsquo;Swachhta Hi Seva&rsquo;",
    shortPara: "In association with Bisleri International, we organised a cleanliness awareness program titled &lsquo;Swachhta Hi Seva&rsquo; at Sendh Lake, Naya Raipur.",
    unit: "NSS",
    photoCount: 4,
    content: `<p>In association with Bisleri International, we organised a cleanliness awareness program titled &lsquo;Swachhta Hi Seva&rsquo; at Sendh Lake, Naya Raipur. Students from Kalinga University and National Service Scheme (NSS) volunteers actively participated in the drive. It aimed to promote the importance of collective efforts in maintaining clean and healthy public spaces and becoming a responsible citizen.</p>
<p>The program was attended by Mr. Subramanyam Bala, Representative of Bisleri; Mr. Ajay Kashyap, Dean In-Charge of Students&rsquo; Welfare, Kalinga University; Mr. Kuldeep Singh, Staff Nurse; Mr. Omkar Sahu, Data Operator of Students&rsquo; Welfare; Ms. Aarti Gwala, Staff Nurse; Mr. Jitendra Sahu, Sarpanch; and Mr. Khelal Banjare, Deputy Sarpanch of Sendh Village.</p>
<p>Students interacted with food stall operators and discussed proper waste segregation of dry and liquid waste and not discarding them in and around the lake. The &lsquo;Swachhta Hi Seva&rsquo; initiative developed a sense of civic responsibility among the participants.</p>`,
  }),
  // ---- Sheet 10.12.2026 ----
  record({
    id: 900087,
    slug: "letter-of-association-with-bisleri-bottles-for-change",
    date: "08 Dec, 2026",
    heading: "Kalinga University Signs Letter of Association with Bisleri International for &lsquo;Bottles for Change&rsquo; Initiative",
    shortPara: "The initiative aims to promote sustainable plastic waste management across the university campus.",
    photoCount: 1,
    content: `<p>We signed a Letter of Association with Bisleri International Pvt. Ltd. under its Corporate Social Responsibility (CSR) initiative, &lsquo;Bottles for Change&rsquo;. The initiative aims to promote sustainable plastic waste management across the university campus through proper collection and segregation.</p>
<p>Bisleri International Pvt. Ltd. will provide training and awareness support to the students, teaching and non-teaching staff, and housekeeping department with the assistance of student volunteers. The company will facilitate the collection of used plastic through its approved recycling partner, provide certificates, and share consolidated data on the quantity of plastic collected during the programme.</p>
<p>Kalinga University will ensure the effective implementation of the programme throughout the year.</p>`,
  }),
  record({
    id: 900088,
    slug: "international-leos-day-celebration-and-movie-night",
    date: "05 Dec, 2026",
    heading: "International Leo&rsquo;s Day Celebration and Movie Night",
    shortPara: "Lions Club International District 3233-C celebrated International Leo&rsquo;s Day with a special programme and movie night.",
    photoCount: 4,
    content: `<p>Lions Club International District 3233-C celebrated International Leo&rsquo;s Day with a special programme and movie night at the Auditorium of Kalinga University.</p>
<p>The event was graced by Chief Guest District Governor PMJF Lion Ripudaman Singh Pusri and First Lady of the District PMJF Lion Papinder Kaur Pusri, Guest of Honour Cabinet Treasurer PMJF Lion Dilshreen Kaur, Additional Cabinet Secretary MJF Lion Sujata Agrawal, Leo Club Raipur Prerna advisor MJF Lion Dr. Sandeep Gandhi (Registrar, Kalinga University), Lion Sunil Shrivastava, Micro Chairperson Creative and Innovative &amp; advisor of Leo Club Raipur Greater and Lion Aaron Dogba-Yassah, club co-ordinator of Leo Club Raipur Prerna.</p>
<p>Leo Oprah Roberts, Club Vice-President, highlighted the role of young people in promoting leadership and community service. The event also featured speeches on youth empowerment and social responsibility.</p>
<p>Attendees enjoyed musical performances, a cake-cutting ceremony, a special dance, an interactive riddle session, and watched an inspirational film - The Pursuit of Happyness.</p>`,
  }),
  record({
    id: 900089,
    slug: "distinguished-jurists-lecture-series-2026",
    date: "17 Sep, 2026",
    heading: "Distinguished Jurists&rsquo; Lecture Series",
    shortPara: "The Faculty of Law organised the Distinguished Jurists&rsquo; Lecture Series to provide Law students with exposure to the legal and judicial system.",
    dept: DEPT.law,
    photoCount: 3,
    content: `<p>The Faculty of Law organised the Distinguished Jurists&rsquo; Lecture Series to provide Law students with exposure to the practical dimensions of the legal and judicial system. The distinguished lecture was delivered by Hon&rsquo;ble Justice T. P. Sharma, Former Judge, High Court of Chhattisgarh and Former Chief Lokayukta, Chhattisgarh Lok Ayog, Raipur (C.G.). Faculty members and students of Kalinga University and Hidayatullah National Law University (HNLU), Raipur, actively participated in the event.</p>
<p>He elaborated on the functioning of the justice delivery system, judicial processes, legal reasoning, professional responsibilities, legal challenges, ethical considerations, and the importance of understanding law from a practical and experiential perspective. The session also highlighted the importance of judicial discipline, integrity, responsible conduct, and commitment to justice.</p>
<p>The programme was graced by the presence of the senior leadership of Kalinga University, including Vice-Chancellor Dr. R. Shridhar, Pro-Vice-Chancellor Dr. Monika Sethi Sharma, and Dean and Professor, Faculty of Law, Dr. Azimkhan B. Pathan.</p>`,
  }),
  record({
    id: 900090,
    slug: "hindi-diwas-2026",
    date: "15 Sep, 2026",
    heading: "Hindi Diwas 2026",
    shortPara: "We organised an inter-university writing and creative competition to mark &lsquo;Hindi Diwas&rsquo;.",
    dept: DEPT.artsHumanities,
    photoCount: 4,
    content: `<p>We organised an inter-university writing and creative competition to mark &lsquo;Hindi Diwas&rsquo;. The event was conducted by Shaheed Veer Narayan Singh Research Chair under the Faculty of Arts and Humanities, in collaboration with the Government D.S.V. Postgraduate Sanskrit College, Raipur. The event saw students actively participating in research paper writing, debate, and Hindi poster-making competitions.</p>
<p>The programme commenced with the lamp-lighting ceremony and an opening address by Dr. Ajay Kumar Shukla, Head of the Hindi Department and In-charge of the Shaheed Veer Narayan Singh Research Chair. He emphasised promoting the Hindi language to enhance students&rsquo; literary, creative, and research capabilities.</p>
<p>The competitions included a debate on &ldquo;Artificial Intelligence (AI): A Boon for Education or a Challenge to Human Creativity?&rdquo; and a Hindi poster-making competition based on the themes of Hindi&rsquo;s relevance in India and its role in the digital age. Five research papers were also selected for the Best Research Paper category. All the top-performing participants were awarded trophies and certificates.</p>
<h3>The winners were:</h3>
<p><strong>Debate Competition - Proposition</strong></p>
<ul>
  <li>First prize - Ms. Asna Jabi, LLM, First Semester</li>
  <li>Second prize - Mr. Krishna Pratap, B.A., First Year</li>
  <li>Third prize - Ms. Sakshi Sinha, BTCS, Seventh Semester</li>
</ul>
<p><strong>Debate Competition - Opposition</strong></p>
<ul>
  <li>First prize - Mr. Masood Ahmed, Research Scholar, Department of Law</li>
  <li>Second prize - Mr. Anees Gupta, M.Sc. Zoology, First Semester</li>
  <li>Third prize - Mr. Devesh Kumar Minj, M.Sc. Zoology, First Semester</li>
</ul>
<p><strong>Hindi Poster-Making Competition</strong></p>
<ul>
  <li>First prize - Ms. Rishita Vasnikar, BA LLB, Seventh Semester</li>
  <li>Second prize - Ms. Premlata Sahu, B.A., First Semester</li>
  <li>Third prize - Mr. Devesh Kumar Minj, M.Sc. Zoology, First Semester</li>
</ul>
<p>Dr. A. Rajashekhar, Senior Professor, Faculty of Arts and Humanities, highlighted the Research Chair&rsquo;s contribution to promoting Hindi and developing students&rsquo; creative and research skills. Dr. Yogesh Vaishnav, Head, Department of Journalism and Mass Communication, and Dr. Abhishek Agarwal, Professor, Department of History, also addressed the participants.</p>
<p>The programme concluded with a musical performance by Aditya Deepen and their colleagues from the university&rsquo;s &lsquo;Off-Campus Band&rsquo;.</p>`,
  }),
  record({
    id: 900091,
    slug: "teachers-day-celebration-2026",
    date: "05 Sep, 2026",
    heading: "Teachers&rsquo; Day Celebration",
    shortPara: "We celebrated Teachers&rsquo; Day with enthusiasm and gratitude, recognising the contributions of our faculty members.",
    photoCount: 5,
    content: `<p>We celebrated Teachers&rsquo; Day with enthusiasm and gratitude, recognising the dedication and contributions of our faculty members. The celebration was jointly conducted by the HR Department and the Dean of Students&rsquo; Welfare, with sponsorship from Malabar Gold and Diamonds.</p>
<p>Ms. Noby Varghese, Manager, Malabar Gold and Diamonds, felicitated the guests for their presence and support. The programme commenced with a ceremonial lamp-lighting, followed by a welcome gesture featuring potted plants. Students presented musical and dance performances as a tribute to their teachers.</p>
<p>Vice-Chancellor Dr. R. Shridhar addressed the gathering and highlighted the role of educators in shaping students&rsquo; academic and personal growth.</p>
<p>A special interactive session was also organised by Malabar Gold and Diamonds for faculty members, allowing them to spend time beyond their regular academic responsibilities. The celebrations continued with a special lucky draw, which made the event more enjoyable.</p>`,
  }),
  // ---- Sheet 08.12.2026 ----
  record({
    id: 900083,
    slug: "bioinnovate-2026-start-ups-in-biotechnology",
    date: "25 Aug, 2026",
    heading: "Bioinnovate 2026: Start-ups in Biotechnology",
    shortPara: "The event aimed to highlight the emerging opportunities in the Biotechnology sector.",
    dept: DEPT.science,
    photoCount: 4,
    content: `<p>The Department of Biotechnology conducted an Institution&rsquo;s Innovation Council (IIC) activity titled &ldquo;BioInnovate 2026: Start-Ups in Biotechnology&rdquo;, aimed to highlight the emerging opportunities in the Biotechnology sector.</p>
<h3>Key Dignitaries &amp; Participants</h3>
<ul>
  <li><strong>Dr. Amit Dubey</strong> - Scientist D, Chhattisgarh Council of Science and Technology (CGCOST), Distinguished Resource Person</li>
  <li><strong>Dr. Sandeep Gandhi</strong> - Registrar, Kalinga University</li>
  <li><strong>Dr. Bendi Anjaneyulu</strong> - Deputy DAA &amp; In-charge Dean, Faculty of Science, Kalinga University</li>
  <li><strong>Dr. Sushma Dubey</strong> - Head, Department of Biotechnology, Kalinga University</li>
  <li><strong>Faculty Members</strong> - Department of Biotechnology (Kalinga University) and Mata Karma College (Mahasamund)</li>
  <li><strong>Students</strong> - 190+ students from Kalinga University and Mata Karma College, Mahasamund, Chhattisgarh</li>
</ul>
<p>Students actively participated in the interactive session by Dr. Amit Dubey, which helped students understand the journey from idea generation and research innovation to start-up development and commercialisation.</p>
<p>Dr. Arpita Shrivastava, Assistant Professor, Department of Biotechnology, served as the event coordinator, supported by the dedicated Organising Committee.</p>`,
  }),
  record({
    id: 900084,
    slug: "mega-tree-plantation-drive-2026",
    date: "22 Aug, 2026",
    heading: "Mega Tree Plantation Drive",
    shortPara: "We organised a Mega Tree Plantation Drive at the University&rsquo;s Campus to promote environmental conservation and sustainability.",
    unit: "DSW",
    photoCount: 11,
    content: `<p>We organised a Mega Tree Plantation Drive at the University&rsquo;s Campus to promote environmental conservation and sustainability. The initiative was led by Dr. Lincy Roy, Deputy Registrar, Kalinga University, in association with the Dean of Students&rsquo; Welfare (DSW) Admin Department and Team.</p>
<p>The drive saw enthusiastic participation from the University&rsquo;s non-teaching faculty members, and more than 300 saplings were planted across the campus. The Mega Tree Plantation Drive reflects our commitment towards developing a greener, cleaner, healthier, and sustainable campus.</p>`,
  }),
  record({
    id: 900085,
    slug: "fdp-on-innovation-ai-and-research-in-higher-education",
    date: "17 Aug, 2026",
    displayDate: "17–24 Aug, 2026",
    heading: "FDP on &ldquo;Innovation, AI, and Research in Higher Education&rdquo;",
    shortPara: "It aimed to strengthen the knowledge of faculty members in innovation, artificial intelligence, research, and emerging trends in higher education.",
    dept: DEPT.education,
    photoCount: 3,
    content: `<p>The Faculty of Education organised a 7-Day Faculty Development Programme (FDP) on &ldquo;Innovation, AI, and Research in Higher Education&rdquo; in online mode. It aimed to strengthen the knowledge of faculty members in innovation, artificial intelligence, research, and emerging trends in higher education. It was organised in academic collaboration with Mahatma Gandhi Balika Vidyalaya (P.G.) College, Firozabad; St. Thomas College, Bhilai Nagar; and ASMA Institute of Management, Pune.</p>
<p>The programme featured sessions by Dr. Emmanuel Hans, Dr. Sandhya Dwivedi, Dr. Dipti Santosh, Prof. Prashant Shrivastava, Dr. Ganesh Tannu, Dr. Bijender Singh, Dr. Vikash Bhardwaj, and Dr. Vishal Goswami. They covered topics such as Artificial Intelligence and Research; Social Media, Mental Health and Anger Management; Innovative Teaching Approaches; Innovation in Higher Education; Hypothesis Development and Testing Tools; AI-enabled innovation in higher education; emerging trends; and academic excellence.</p>
<p>Their sessions offered practical insights into research practices, innovative pedagogy, responsible use of AI, technology-enabled teaching and learning, and contemporary challenges in higher education.</p>`,
  }),
  record({
    id: 900086,
    slug: "10-crore-drug-free-pledges-mega-campaign-2026",
    date: "13 Aug, 2026",
    heading: "10 Crore Drug-Free Pledges Mega Campaign 2026",
    shortPara: "It aimed to spread awareness among students about the importance of a healthy, positive, and substance-free lifestyle.",
    unit: "NSS",
    photoCount: 5,
    content: `<p>Aligned with Prime Minister Shri Narendra Modi&rsquo;s vision of a Nasha Mukt Bharat, we organised the &ldquo;10 Crore Drug-Free Pledges Mega Campaign&rdquo; under the aegis of the Nasha Mukt Bharat Abhiyaan and Mission SPANDAN. It aimed to spread awareness among students about the importance of a healthy, positive, and substance-free lifestyle.</p>
<p>The programme was graced by the presence of Vice-Chancellor Dr. R. Shridhar, Pro-Vice-Chancellor Dr. Monika Sethi Sharma, and esteemed Brahma Kumari Ruchika Didi and Brahma Kumari Monika Didi from Shanti Niketan.</p>
<p>Brahma Kumaris delivered an inspiring session on Nasha Mukti (freedom from addiction) and guided them to overcome negative thoughts and emotional challenges and have a positive outlook towards life. Brahma Kumari Monika Didi led the students and participants in taking the Nasha Mukt Bharat Pledge.</p>
<p>NCC cadets and Youth India (YI) students actively participated, and the programme was seamlessly coordinated by Dr. Harsha Sharma, NSS Programme Officer, with the active support of the Dean of Students Welfare (DSW) Team, faculty members, and university staff.</p>`,
  }),
  // ---- Sheet 07.12.2026 ----
  record({
    id: 900072,
    slug: "dice-programme-field-visit-and-idea-creation",
    date: "28 Sep, 2026",
    heading: "DICE Programme 2nd Activity - Field Visit &amp; Idea Creation",
    shortPara: "It aimed to provide practical exposure in academics, research, innovation, and the technological ecosystem.",
    photoCount: 5,
    content: `<p>We organised the 2nd Activity &ndash; &ldquo;Field Visit and Idea Creation (Invitation of Ideas from Students)&rdquo; under the Developing Innovation Culture and Entrepreneurship (DICE) Programme for the allotted school, PM SHRI Kendriya Vidyalaya, Naya Raipur, at the University campus. It aimed to provide practical exposure in academics, research, innovation, and the technological ecosystem, encouraging them to explore advanced technologies. Mr. Rupesh Kumar Mahobe, TGT (Work Experience), PM SHRI Kendriya Vidyalaya, encouraged students to identify real-world problems and develop innovative solutions. A dedicated session on Innovation was conducted by Dr. Vijayalaxmi, Director, IQAC. The students visited our Centres of Excellence (CoEs), where they learned about different technologies and their industrial applications.</p>
<ul>
  <li>At the CoE BDS lab, they explored Artificial Intelligence (AI), Robotics, and Drone Technology.</li>
  <li>In the Electric Vehicle training centre, they learned about the components, working principles, and practical applications of EVs.</li>
  <li>At the CoE of IIOT and C.I.F. (Central Instrumentation Facility), students were introduced to advanced laboratory instruments and research-related technological applications.</li>
  <li>At the CoE of Ultratech, students understood different raw materials, cement properties, and the various components involved in the manufacturing process.</li>
</ul>
<p>The initiative enabled students to explore new technologies and develop innovative thinking and an entrepreneurial mindset.</p>`,
  }),
  // No photos in the Drive folder yet: the cards fall back to the default image.
  record({
    id: 900073,
    slug: "education-sculptor-award-2026",
    date: "26 Sep, 2026",
    heading: "State-Level Seminar-cum-Felicitation Ceremony - &ldquo;Education Sculptor Award 2026&rdquo;",
    shortPara: "MD Education Society, Saraipali, organised the State-Level Seminar-cum-Felicitation Ceremony &ldquo;Education Sculptor Award - 2026&rdquo;.",
    photoCount: 0,
    content: `<p>MD Education Society, Saraipali, as part of the Chhattisgarh Silver Jubilee Celebrations, organised the State-Level Seminar-cum-Felicitation Ceremony &ldquo;Education Sculptor Award - 2026&rdquo; at the University auditorium.</p>
<p>The event brought together distinguished personalities from 33 districts of Chhattisgarh. Chief Guest Hon&rsquo;ble Shri Sudhir Gautam, Chairman of the Chhattisgarh State Education Commission, addressed the outstanding teachers and added that identifying and encouraging the exceptional work of teachers is a truly inspiring endeavour. Shri Pramod Dehari, key representative of Bhumi Buildcon &amp; Developers, was also present as a Special Guest.</p>
<p>A total of 125 popular teachers from across the state were honoured on stage. A major highlight of the conference was the release of a souvenir highlighting new dimensions of teachers&rsquo; innovations and the importance of traditional wisdom.</p>`,
  }),
  record({
    id: 900074,
    slug: "atal-vaani-seminar-on-green-energy-and-climate-solutions",
    date: "24 Sep, 2026",
    displayDate: "24–25 Sep, 2026",
    heading: "ATAL VAANI National Seminar on Green Energy and Climate Solutions",
    shortPara: "The bilingual seminar (English and Bengali) centred on the theme &ldquo;Green Energy and Climate Solutions: Strategies for a Sustainable Nation.&rdquo;",
    dept: DEPT.science,
    photoCount: 4,
    content: `<p>The Department of Botany &amp; Microbiology, Faculty of Science &amp; Faculty of Technology, successfully concluded the two-day AICTE-sponsored ATAL Vibrant Advocacy for Advancement and Nurturing of Indian Languages (VAANI) Seminar. The bilingual seminar (English and Bengali) centred on the theme &ldquo;Green Energy and Climate Solutions: Strategies for a Sustainable Nation.&rdquo; It aimed to promote multilingual academic communication and scientific research through Indian languages.</p>
<p>The chief guest of the seminar was Mr B. Ananda Babu, Retired Principal Chief Forest Conservator of Forests (2024-25), and Director, Chhattisgarh Forest Development Corporation &amp; Chhattisgarh State Forest Research Institute. It brought together more than 70 participants from 13 institutions nationwide, including scientists, researchers, environmental experts, academicians, faculty members, research scholars, and students.</p>
<p>The seminar was organised under the guidance of Dr. Bendi Anjaneyulu, Dean (In-charge), Faculty of Science, &amp; Deputy Dean of Academic Affairs, in the presence of Dr. R. Shridhar, Vice-Chancellor, Dr. Vijayalaxmi Biradar, Director, IQAC, and Deans and Heads of the Departments from the Faculty of Science. It was coordinated by Dr. Deepa Biswas, Head, Department of Botany &amp; Dr. Priyambada Singh, Head, Department of Microbiology.</p>
<p>The dignitaries highlighted the evolving role of Green technology, climate change, and nanotechnology in addressing societal challenges through research, innovation, and sustainable technological advancements. All technical sessions were delivered in both English and Bengali languages for effective dissemination of scientific concepts among participants.</p>
<p>Distinguished experts delivered lectures on a wide range of topics, including agroforestry and minor forest products, sustainable natural fibre technologies, climate-resilient crop development, circular waste management, green technologies for bioenergy and biofertilizer production, climate mitigation strategies, AI and IoT applications in disaster management, advanced wastewater nanotechnology, wildlife conservation, and circular economy and resource conservation.</p>
<p>The seminar concluded with a collective commitment to promote sustainable research, innovation, and environmental awareness while strengthening the role of Indian languages, particularly English and Bengali.</p>`,
  }),
  record({
    id: 900075,
    slug: "workshop-on-home-remedy-preparations-for-common-ailments",
    date: "23 Sep, 2026",
    heading: "Workshop on Home Remedy Preparations For Common Ailments",
    shortPara: "The event brought together more than 200 students and faculty members from Kalinga University and Mata Karma College, Mahasamund.",
    dept: DEPT.science,
    photoCount: 4,
    content: `<p>The Faculty of Science, through its Department of Biotechnology and Department of Yoga, organised a workshop titled &ldquo;Home Remedy Preparations for Common Ailments,&rdquo; which aimed to educate participants about traditional wellness practices. Organised in collaboration with BioVision and Campus On, the event brought together more than 200 students and faculty members from Kalinga University and Mata Karma College, Mahasamund.</p>
<p>Dr. Rajesh Kumar Manik, Head of the Department of Yoga, demonstrated the preparation and application of natural ingredients, hygiene, and the scientific limitations of home-based solutions.</p>
<p>The event concluded with a Q&amp;A session followed by a valedictory address by Dr. Monika Sethi Sharma, Pro-Vice-Chancellor, Kalinga University, and Dr. Bendi Anjaneyulu, Deputy DAA &amp; In-charge Dean, Faculty of Science.</p>`,
  }),
  record({
    id: 900076,
    slug: "national-pharmacovigilance-awareness-week-2026",
    date: "18 Sep, 2026",
    heading: "6<sup>th</sup> &ldquo;National Pharmacovigilance Awareness Week Celebration&rdquo;",
    shortPara: "It aimed to create awareness among students about pharmacovigilance, ADR reporting, and the importance of safe and rational use of medicines.",
    dept: DEPT.pharmacy,
    photoCount: 5,
    content: `<p>The Faculty of Pharmacy in association with AIIMS Raipur, Chhattisgarh, celebrated the 6th National Pharmacovigilance Awareness Week, organised on the theme &ldquo;Promoting Rational Use of Medicines through Pharmacovigilance: A Step towards Safer Healthcare.&rdquo; It aimed to create awareness among students about pharmacovigilance, adverse drug reaction (ADR) reporting, and the importance of safe and rational use of medicines. More than 100 students from M. Pharm, B. Pharm, D. Pharm, and Pharm. D attended the event.</p>
<p>A guest lecture was organised under the guidance of Dr. Sandip Prasad Tiwari, Principal, Faculty of Pharmacy, Kalinga University, and Dr. L. Shrikanth, Principal, Institute of Pharmacy. Students were familiarised with the Pharmacovigilance Programme of India (PvPI), the Materiovigilance Programme of India (MvPI), and the rational use of medicines. They also received information about World Patient Safety Day, observed on 17th September each year to create awareness about patient safety and develop action plans. The different types of ADRs and methods of ADR reporting were also introduced.</p>
<p>A poster-making and presentation competition was organised in which 20 students participated and presented creative and informative posters.</p>
<h3>The winners were:</h3>
<ul>
  <li><strong>First prize</strong> - Ms. Shreya Soni, D. Pharm, Second Year</li>
  <li><strong>Second prize</strong> - Ms. Samiksha Gupta, B. Pharm, Seventh Semester</li>
  <li><strong>Third prize</strong> - Mr. Prakash Kumar, B. Pharm, Seventh Semester</li>
</ul>`,
  }),
  record({
    id: 900077,
    slug: "tlm-competition-2026",
    date: "12 Jan, 2026",
    heading: "Teaching Learning Material (TLM) Competition",
    shortPara: "We organised a Teaching Learning Material (TLM) Competition and Exhibition, in which B.Ed. students actively participated.",
    dept: DEPT.education,
    photoCount: 4,
    content: `<p>The Faculty of Education organised a Teaching Learning Material (TLM) Competition and Exhibition, in which B.Ed. students actively participated and showcased innovative and effective classroom-oriented teaching aids. Participants explained the objectives, methodology, and practical application of their TLMs to the jury. Dr. Shilpi Shrivastava, Head, Department of Chemistry, appreciated the originality and relevance of students&rsquo; materials. Dr. Shraddha Verma, Dean &amp; Professor, Faculty of Education, highlighted the importance of innovative teaching aids in enhancing student engagement. Ms. Aruna Singh (B.Ed. Semester I) secured the First Prize, while Ms. Vaibhavi Sahu (B.Ed. Semester I) secured the Second Prize. Certificates of participation were distributed to all participants.</p>`,
  }),
  record({
    id: 900078,
    slug: "best-school-teachers-awards-2025",
    date: "10 Jan, 2026",
    heading: "Best School Teachers&rsquo; Awards 2025",
    shortPara: "To honour the guiding lights of our society and to recognise their dedication to shaping young minds, we proudly hosted the Best School Teachers&rsquo; Awards 2025.",
    unit: "DSW",
    photoCount: 6,
    content: `<p>To honour the guiding lights of our society and to recognise their dedication to shaping young minds, we proudly hosted the Best School Teachers&rsquo; Awards 2025. Organised under the guidance of Dr. R. Shridhar, Vice-Chancellor, educators, institutional leaders, and policymakers were present from different institutions. The guest of honour was Mr. A. N. Banjara, Deputy Director &ndash; School Education, Government of Chhattisgarh. Jury members were Dr. Rahul Mishra, Dean &ndash; Academic Affairs, and Dr. Shraddha Verma, Dean &ndash; Education. Registrar, Dr. Sandeep Gandhi, highlighted the vision of the University and the objective of the program.</p>
<p>The <strong>Role Model Award</strong>, carrying prize money of <strong>INR 15,000/-</strong>, was conferred upon Mr. Sushil Kumar Patel of Government Higher Secondary School, Mitthu Nawagaon. The <strong>Academic Leader Award</strong>, carrying prize money of <strong>INR 12,000/-</strong>, was presented to Mr. Yogesh Popat, Principal, Delhi World Public School, Bhatapara. The <strong>Emerging Teacher Award</strong>, carrying prize money of <strong>INR 10,000/-</strong>, was awarded to Mr. Aman Mandhre (26) of Shivam Educational Academy, Raipura. The <strong>Subject-specific Excellence Award</strong> and the <strong>Rising Star Award</strong> were also presented with <strong>INR 5,000/-</strong> each.</p>`,
  }),
  record({
    id: 900079,
    slug: "national-conference-on-bhartiya-bhasha-pariwar",
    date: "09 Jan, 2026",
    displayDate: "09–10 Jan, 2026",
    heading: "Two-Day National Conference on Bhartiya Bhasha Pariwar: New Horizons, New Visions, and the Future of Linguistic Unity",
    shortPara: "A two-day National Conference was organised in collaboration with Bharatiya Bhasha Samiti (Ministry of Education, Government of India).",
    photoCount: 4,
    content: `<p>A two-day National Conference on the theme &ldquo;Indian Language Family: New Horizons, New Perspectives and the Future of Linguistic Unity&rdquo; was organised in collaboration with Bharatiya Bhasha Samiti (Ministry of Education, Government of India). Over 21 Speakers and 179 participants emphasised the need to respect all Indian languages and promote Hindi as the connecting language of the nation. The Bharatiya Bhasha Parivar booklet was released during the conference.</p>
<p>The chief guest of the event was Shri Alok Dev, Additional Director, Department of Public Relations, who highlighted that languages are not means of communication but the backbone of our civilisation. Dr. Anuradha Dubey, Public Relations Officer of the Tourism Department, mentioned linguistic awareness, Professor Varaprasad of Amity University highlighted the importance of Hindi as a mother tongue, Ms. Ruchi Sharma, Joint Collector, stated that Indian languages have rich scientific and philosophical significance, and Dr. Subhash Mishra, a senior journalist, highlighted the equal representation of all languages. The program concluded with a vote of thanks by the Convenor, Dr. A. Rajshekhar.</p>`,
  }),
  record({
    id: 900080,
    slug: "mou-with-young-indians-cii-2026",
    date: "06 Jan, 2026",
    heading: "Kalinga University Joins Hands with Young Indians (CII)",
    shortPara: "We have signed an MoU with Young Indians (Yi), an integral initiative of the Confederation of Indian Industry (CII), for a further period of three years.",
    photoCount: 2,
    content: `<p>We have signed an MoU with Young Indians (Yi), an integral initiative of the Confederation of Indian Industry (CII), for a further period of three years. It aims to strengthen student engagement, leadership development, and nation-building activities in the university. The MoU was signed by Dr. Sandeep Gandhi, Registrar and Ms. Priyanka Gwalani, Chair, Young Indians. Dr. Sandeep Gandhi stated that the MoU reflects the university&rsquo;s commitment to holistic education beyond classrooms, and Ms. Priyanka Gwalani emphasised that Yi aims to empower young minds to become change-makers and responsible citizens. Through this partnership, students will participate in Yi chapter-level and national-level initiatives, summits, and cross-functional activities.</p>`,
  }),
  record({
    id: 900081,
    slug: "fdp-on-advanced-functional-materials-for-societal-applications",
    date: "05 Jan, 2026",
    displayDate: "05–10 Jan, 2026",
    heading: "AICTE-ATAL Sponsored Six Days Faculty Development Program on - &ldquo;Advanced Functional Materials for Societal Applications&rdquo;",
    shortPara: "Sponsored by AICTE Training and Learning (ATAL) Academy, we successfully organised a Six-Day Faculty Development Programme.",
    unit: "IQAC",
    photoCount: 4,
    content: `<p>We successfully organised a Six-Day Faculty Development Programme (FDP) on Advanced Functional Materials for Societal Applications. The programme was sponsored by AICTE Training and Learning (ATAL) Academy and conducted in association with the IEEE Education Society, Madhya Pradesh Chapter. The Chief Guest of the program was Dr. Celia Shahnaz, IEEE Fellow and 2023&ndash;2024 Chair of the IEEE Women in Engineering (WIE) Committee, and Professor, Department of Electrical and Electronics Engineering, Bangladesh University of Engineering and Technology. Prof. (Dr.) G. S. Tomar, Chairperson, IEEE Madhya Pradesh Section, joined as the Guest of Honour. Dr. R. Shridhar, Vice-Chancellor, Kalinga University, highlighted that faculty members, researchers, and industry professionals should continuously upgrade their knowledge and research competencies.</p>
<p>A total of 164 participants registered for the programme, including faculty members and researchers from various disciplines. Dr. Sandeep Gandhi, Registrar, highlighted that advanced functional materials integrate science, engineering, and technology to drive innovation, and Dr. Vijayalaxmi Biradar, Director, IQAC, emphasised the importance of training programs. The FDP expert sessions were delivered by academicians, scientists, and researchers from both India and abroad.</p>
<p>The FDP covered topics like fundamentals of advanced functional materials, modern synthesis and characterisation techniques, polymer-based functional materials, smart and responsive materials, nanomaterials, biomaterials for healthcare, sensors and actuators, and more. On the final day of the programme, following three online technical sessions, participants successfully submitted their online assessments and feedback through the AICTE ATAL portal.</p>`,
  }),
  // The sheet gives no date, write-up or photos: shown undated, filed under
  // 2026 by the sheet tab's date, with the partner's logo as its image.
  record({
    id: 900169,
    slug: "partnership-with-hi-tech-animation",
    date: "",
    displayDate: false,
    createdAt: "2026-12-07T00:00:00+05:30",
    heading: "Kalinga University Enters into Partnership with Hi Tech Animation Pvt. Ltd.",
    shortPara: "Kalinga University has entered into a partnership with Hi Tech Animation Pvt. Ltd. for its BCA in Game Development with AI programme.",
    courses: ["bca-in-game-development-with-ai"],
    imgs: [{
      id: "partnership-with-hi-tech-animation-1",
      image: "https://cdn.kalingauniversity.ac.in/Academic-and-Industry-Collaborations/Hi+Tech+Animation+Pvt.+Ltd.webp",
      alt: "Hi Tech Animation Pvt. Ltd.",
      caption: null,
      is_featured: true,
    }],
    content: `<p>Kalinga University has entered into a partnership with Hi Tech Animation Pvt. Ltd. for its BCA in Game Development with AI programme.</p>
<p>Hi-Tech Animation is an India-based animation production studio with a state-of-the-art production facility with offices located in Kolkata and Mumbai. Known for its work with reputed national and international clients such as Sony Yay, Nick, Byju&rsquo;s, Cartoon Network, and Zee News, the studio brings extensive industry expertise in animation, VFX, and filmmaking.</p>`,
  }),
  // ---- Sheet 04.12.2026 ----
  record({
    id: 900060,
    slug: "world-pharmacists-day-2026",
    date: "25 Sep, 2026",
    heading: "World Pharmacists Day 2026 Celebration",
    shortPara: "We celebrated World Pharmacists Day 2026 through various academic, creative, and awareness-based activities.",
    dept: DEPT.pharmacy,
    photoCount: 8,
    content: `<p>We celebrated World Pharmacists Day 2026 through various academic, creative, and awareness-based activities. This year&rsquo;s theme was &ldquo;For a Healthier Tomorrow &ndash; Safe &amp; Effective Medicines for All,&rdquo; with the campaign message &ldquo;Be Creative | Spread Awareness | Fight AMR (Anti-Microbial Resistance).&rdquo; The celebration featured six major events, namely Scitoons Competition, Poster Presentation, Pharma-Quiz Competition, Leaflet Preparation, Drama (Nukkad Natak), and Reel Making Competition. Students across Diploma, B.Pharm, M.Pharm, and Pharm.D programs participated in the event.</p>
<h3>The winners were:</h3>
<ul>
  <li><strong>Scitoons Competition:</strong> Ms. Shreya Soni took First Prize, followed by Mr. Rudransh Chandrakar (Second Prize) and Ms. Nikita Kumar and Ms. Sonali Sahu (Third Prize).</li>
  <li><strong>Pharma-Quiz Competition:</strong> The First Prize was awarded to the team of Mr. Sunil Sahu, Mr. Saket Agrawal, and Mr. Sameer Biswas. Second Prize went to Mr. Anil Kumar, Mr. Aayush Kumar, and Mr. Sandeep Kumar Maurya, while Prakash Kumar, Nikita Sahu, and Nayan Arya captured Third Prize.</li>
  <li><strong>Leaflet Preparation:</strong> Anjana (Pharm.D 4th Year) was declared the overall winner.</li>
  <li><strong>Drama (Nukkad Natak):</strong> The winning group comprised Prakash Kumar, Sabita Gupta, Nayan Kumar, Md. Sharique, Nikita Kumari, Kajal Baidya, and Riya.</li>
  <li><strong>Reel Making Competition:</strong> The winning video, Reel 1: &ldquo;International Patient Safety Goals&rdquo;, was created by Prakash Kumar and Nayan Kumar.</li>
</ul>
<p>The program was successfully conducted under the guidance of Dr. Sandip Prasad Tiwari, Principal, Faculty of Pharmacy &amp; Dr. L Srikanth, Principal, Institute of Pharmacy, Kalinga University.</p>`,
  }),
  record({
    id: 900061,
    slug: "suryakant-tripathi-nirala-remembered",
    date: "21 Feb, 2026",
    heading: "Great Hindi Poet Suryakant Tripathi Nirala Remembered with Devotion and Reverence",
    shortPara: "The Department of Hindi organised a memorial seminar to commemorate the birth anniversary of the great poet Suryakant Tripathi Nirala and highlighted his contribution to Hindi literature.",
    dept: DEPT.artsHumanities,
    unit: "DSW",
    photoCount: 3,
    content: `<p>The Department of Hindi organised a memorial seminar to commemorate the birth anniversary of the great poet Suryakant Tripathi Nirala. Dr. Shilpi Bhattacharya, Dean of the Faculty of Arts and Humanities, began the ceremony by lighting the lamp in front of the portraits of Goddess Saraswati and poet Suryakant Tripathi Nirala.</p>
<p>Dr. Mohammad Shakeel, Head of the Department of Social Work, highlighted that despite the hardships, his writings stood out, reflecting strength, sensitivity, and humanity. His poems teach us to find meaning in pain and stand against injustice. Dr. Ajay Shukla, Head of the Hindi Department, said that he played an important role in Hindi literature by giving a new direction to poetry. His writings reflect the beauty of nature and the importance of social values. The event ended with a recitation of his famous poem &ldquo;Var De Veena Vadini Var De&hellip;&rdquo;.</p>`,
  }),
  record({
    id: 900062,
    slug: "hindi-feature-film-aranya-production-completed",
    date: "10 Feb, 2026",
    heading: "Successful Completion of Hindi Feature Film &ldquo;Aranya&rdquo;",
    shortPara: "The Filmmaking Department of Kalinga University completed the production work of the Hindi feature film &ldquo;Aranya&rdquo;.",
    dept: DEPT.artsHumanities,
    photoCount: 3,
    content: `<p>The Filmmaking Department of Kalinga University completed the production work of the Hindi feature film &ldquo;Aranya&rdquo;. The Filmmaking Department not only supported students with the technical resources but also provided complete guidance and support. Aranya is produced under the banner of N Mahi Films Production and NIIRA Educom, and will be released on the N Mahi Films OTT App. The film showcases some serious issues like encroachment of forests in the name of development, misuse of administrative permissions, and displacement of tribal society with sensitivity and realism.</p>
<p>Director Nitesh Jha said, &ldquo;The film brings out the struggle of the forest and the tribal society, which is often ignored in the glare of development. The basic idea of the film is how some contractors take away the water, forest, and land of the tribals by misusing the permissions given by the administration, and it has a deep negative impact on their lives.&rdquo; Students and instructors were provided with the camera equipment, location support, and post-production facility.</p>
<p>The Cinematography Director of the film is Sahil Kumar. The story of the film is written by Nitesh Jha, the screenplay by Garv Sharma, and the dialogues by Anisha Mohanty.</p>
<p><strong>Artists and technical team:</strong> The film stars Anisha Mohanty, Yuvraj Singh, Alok Mishra, Abhishek Sharma, Anmol Pandey, Ghar Sharma, Sudhanshu Singh, Nitesh Jha, Shushant Sharma, Geeta Sharma, Dr. Sandeep Gandhi, Yashpal Besra, Yashu Devangan, Eric Malik, and Abdul Munaf. The music director is Babla Bagchi, the art director is Yuvraj Sahu, the editing is done by Nitesh Jha, the co-editing is done by Ish Mishra, the production manager is Sudhanshu Singh, the line producer is Alok Mishra, and the costumes and make-up are done by Muskan Vishwakarma. The audio dubbing and colour grading are done by Archid Motion Picture, while the VFX work is done by Omkar Sahu, Yashu Devangan, and Abdul Munaf.</p>`,
  }),
  record({
    id: 900063,
    slug: "webinar-on-tips-to-excel-in-boards",
    date: "04 Feb, 2026",
    heading: "A Webinar on - Tips to Excel in Boards (For Class 12th Appearing Students)",
    shortPara: "We organised an informative webinar for Class 12th students who will appear for board examinations in 2026.",
    unit: "CCRC",
    photoCount: 1,
    content: `<p>We organised a webinar on the topic - &ldquo;Tips to Excel in Boards&rdquo; for Class 12th students who will appear for board examinations in 2026. Around 500 students from across India participated, during which they were informed about the tips and tricks to improve their academic performance. The session covered topics such as smart study planning, revision techniques, answer-writing strategies, time management during exams, stress management, and last-minute preparation tips, helping them perform well in their board examinations in a structured manner.</p>
<p>The session was conducted by Mr. Sameer Ratnaparkhi, Manager of Career &amp; Corporate Resource Centre, Kalinga University, who shared valuable insights into past academic and professional experiences. He also emphasised the importance of consistency, concept clarity, and mental well-being. The webinar concluded with an interactive Q&amp;A session where students actively engaged and asked exam-related questions.</p>`,
  }),
  record({
    id: 900064,
    slug: "aapda-mitra-training-program",
    date: "02 Feb, 2026",
    displayDate: "02–08 Feb, 2026",
    heading: "Aapda Mitra Training Program",
    shortPara: "A total of 27 students from Kalinga University completed the 7-Day Aapda Mitra Training Program.",
    unit: "NSS",
    photoCount: 3,
    content: `<p>A total of 27 students from Kalinga University completed the 7-Day Aapda Mitra Training Program, which was organised by the Disaster Management Department. The training was conducted at the Central Training Institute, Nagar Sena, Raipur, under the guidance of Assistant Professor and NSS Program Officer Dr. Harsha Sharma. Students were provided with practical training in disaster management, search and rescue operations, first aid, fire safety, and mock drills.</p>
<p>Mr. Upendra Kindo, Deputy Collector (Sub-Divisional Magistrate), Raipur, awarded certificates to the students. Mr. Ajit Kumar Todekar, Assistant, Disaster Management Department, was also present, while the officials appreciated the students for their participation and discipline. Dr. Harsha Sharma stated that such training programs develop a sense of service, leadership, and social responsibility among students during times of disaster.</p>`,
  }),
  record({
    id: 900065,
    slug: "world-wetlands-day-2026",
    date: "02 Feb, 2026",
    heading: "World Wetlands Day Celebration",
    shortPara: "A World Wetlands Day on the theme - &ldquo;Wetlands and Traditional Knowledge: Celebrating Cultural Heritage&rdquo; was organised by the Leaf &amp; Life Club of the Department of Botany.",
    dept: DEPT.science,
    photoCount: 5,
    content: `<p>The Leaf &amp; Life Club of the Department of Botany at Kalinga University, in association with the Chhattisgarh State Wetlands Authority, celebrated World Wetlands Day on the theme - &ldquo;Wetlands and Traditional Knowledge: Celebrating Cultural Heritage&rdquo;. The gathering brought together University students, students from Government Higher Secondary School, Parsada, naturalists and bird enthusiasts.</p>
<p>The Chief Guest for the event was Shri AMK Bharos, who stressed the need for prioritising tangible, on-ground conservation efforts, efficient allocation and utilisation of funds, and strict accountability mechanisms that extend far beyond mere conferral of Ramsar site status. The Guest of Honour, Dr. Neetu Harmukh, Scientist at the Chhattisgarh State Wetlands Authority, emphasised how local participation ensures long-term success. Dr. R. Shridhar, Vice-Chancellor of Kalinga University, discussed the traditional conservation practices.</p>
<p>A birdwatching expedition was organised for participants at Sendh Lake, where they observed various species and learned their behaviour, habitats, and nesting patterns from experienced ornithologists. The Wetland Mitra oath was administered by the Deputy Dean, Academic Affairs &amp; In-Charge Dean, Faculty of Science, Dr. Bendi Anjaneyulu, in which 200 participants pledged to devote themselves to wetland protection. The initiative aligned with the Sustainable Development Goals (SDGs) 4, 13, and 14, promoting environmental awareness, climate action, and biodiversity conservation.</p>`,
  }),
  record({
    id: 900066,
    slug: "sarathi-diwas-2026",
    date: "30 Jan, 2026",
    heading: "Celebration of &ldquo;Sarathi Diwas&rdquo;",
    shortPara: "A grand celebration of &ldquo;Sarathi Diwas&rdquo; was organised at the University to honour the invaluable contribution of our drivers.",
    photoCount: 4,
    content: `<p>A grand celebration of &ldquo;Sarathi Diwas&rdquo; was organised at the University to honour the invaluable contribution of our drivers for performing their duty and maintaining the discipline, safety, and smooth operation of the transport services. On this occasion, all the drivers and bus helpers were felicitated for their dedication, loyalty, and honesty. Dr. R. Shridhar, Vice-Chancellor of Kalinga University, addressed that drivers play an important role in the University and encouraged them to continue working with the same dedication and efforts.</p>
<p>This program was initiated by Dr. A. Vijayanand, Chief Proctor, Mr. Manish Singh, Admin Manager, Dr. D. M. Sahu, Transport In-Charge, and Mr. Shubham Pramod, Deputy Dean of Student Welfare (DSW). The event not only boosts the morale of drivers but also respectfully acknowledges and appreciates their services.</p>`,
  }),
  record({
    id: 900067,
    slug: "boot-camp-on-data-empowerment-for-local-innovation",
    date: "27 Jan, 2026",
    displayDate: "27–31 Jan, 2026",
    heading: "Five-Day Boot Camp on &ldquo;Data Empowerment for Local Innovation and Entrepreneurship&rdquo;",
    shortPara: "A five-day boot camp aimed to strengthen innovation culture and develop an entrepreneurial mindset and practical problem-solving skills.",
    unit: "IQAC",
    photoCount: 5,
    content: `<p>The Internal Quality Assurance Cell (IQAC) successfully organised a Five-Day Boot Camp on &ldquo;Data Empowerment for Local Innovation and Entrepreneurship.&rdquo; The Boot Camp was sponsored by Unnat Bharat Abhiyan (UBA) and IIIT Hyderabad and organised in association with the Institution&rsquo;s Innovation Council (IIC). Dr. R. Shridhar, Vice-Chancellor of Kalinga University, performed the inauguration and highlighted the importance of data-driven innovation and entrepreneurship towards sustainable development and nation-building. Dr. Vijayalaxmi, Director of IQAC, stated that the Boot Camp aims to strengthen innovation culture and develop an entrepreneurial mindset and practical problem-solving skills.</p>
<p>The Boot Camp featured expert sessions delivered by experienced academicians and professionals of the University. It covered topics like data literacy, data collection and analysis, digital payments, government e-services, digital identity verification, financial inclusion, business model canvas, innovation frameworks, sustainable entrepreneurship, assessment, feedback mechanisms, and issuance of participation and assessment certificates. A total of 80 participants registered for the program, and they were actively engaged in interactive sessions, hands-on activities, assessments, and feedback processes.</p>`,
  }),
  record({
    id: 900068,
    slug: "77th-republic-day-celebration",
    date: "26 Jan, 2026",
    heading: "77th Republic Day Celebration",
    shortPara: "Kalinga University celebrated the 77th Republic Day of India with great enthusiasm and pride.",
    unit: "DSW",
    photoCount: 4,
    content: `<p>Kalinga University celebrated the 77th Republic Day of India with great pride. The ceremony began with the unfurling of the National Flag, followed by the National Anthem in the presence of faculty members, staff, and students. The celebration reflected the importance of constitutional values followed by the spirit of unity, discipline, democracy, and justice.</p>
<p>Dr. R. Shridhar, Vice-Chancellor of Kalinga University, addressed the gathering about taking responsibility towards uplifting the nation. The celebration included cultural performances by students, which showcased India&rsquo;s rich cultural heritage and diversity.</p>`,
  }),
  record({
    id: 900069,
    slug: "saraswati-puja-on-vasant-panchami-2026",
    date: "23 Jan, 2026",
    heading: "Saraswati Puja Held on the Occasion of Vasant Panchami",
    shortPara: "On the auspicious occasion of Vasant Panchami, faculty members, staff, and students gathered to worship Goddess Saraswati, the deity of knowledge, wisdom, and learning.",
    unit: "DSW",
    photoCount: 5,
    content: `<p>On the special occasion of Vasant Panchami, faculty members, staff, and students gathered to worship Goddess Saraswati. It started at 07:15 AM and continued till 09:00 AM. The idol was decorated with flowers, banana leaves, and traditional items, symbolising purity and the arrival of spring. The ceremony began with the Shankhnaad, and the Puja and Hawan were performed, followed by the distribution of sweets.</p>
<p>Participants were dressed in traditional yellow attire, and a Tilak was applied on their forehead along with the holy threads, which were tied on their wrists. Dr. R. Shridhar, Vice-Chancellor, Kalinga University, highlighted the significance of knowledge, discipline, and cultural values in students&rsquo; lives. The event was well-coordinated by Mr. Shubham Pramod, Deputy DSW, and his team.</p>`,
  }),
  record({
    id: 900070,
    slug: "media-startup-workshop",
    date: "22 Jan, 2026",
    heading: "Media Startup Workshop",
    shortPara: "A Media Startup Workshop was organised to provide students with knowledge about digital media startups, content creation, and online income generation.",
    dept: DEPT.artsHumanities,
    photoCount: 5,
    content: `<p>The Department of Journalism and Mass Communication organised a Media Startup Workshop under the Media Fest, aimed to provide students with knowledge about digital media startups, content creation, and online income generation. Mr. Devesh Tiwari, founder of CG Box, and Mr. Yashwant Sahu, founder of Bhilai Times, who are popular YouTubers, delivered practical training sessions for students and shared key insights.</p>
<p>Mr. Devesh Tiwari described that competition on digital platforms is a major challenge and creators should bring unique ideas that stand out. He said that earnings may initially be low, but by posting content regularly and monitoring it through analytical tools, they can achieve good results. Mr. Yashwant Sahu advised students to focus on content quality and building trust instead of just focusing on views and earnings. During the event, students actively asked questions related to various digital platforms, and tools and techniques.</p>
<p>Dr. Yogesh Vaishnaw, Head of the Department of Journalism, honoured them with a memento, a diary, and a sapling. Podcasts of both experts were also recorded in the University&rsquo;s Podcast Studio, and the recording was used as a live demonstration.</p>`,
  }),
  record({
    id: 900071,
    slug: "viksit-bharat-young-leader-dialogue-2026",
    date: "09 Jan, 2026",
    displayDate: "09–12 Jan, 2026",
    heading: "Kalinga University Students Represented Chhattisgarh at Viksit Bharat Young Leader Dialogue 2026",
    shortPara: "Ms. Alisha Yadav, an MBA student, and Ms. Asna Jabi, a BBA LLB student, of our University represented Chhattisgarh at the Viksit Bharat Young Leader Dialogue (VBYLD) 2026.",
    dept: DEPT.commerceManagement,
    photoCount: 3,
    content: `<p>Ms. Alisha Yadav, an MBA student and Ms. Asna Jabi, a BBA LLB student, of our University represented Chhattisgarh at the Viksit Bharat Young Leader Dialogue (VBYLD) 2026. They appeared for the quiz round, essay evaluation, PPT presentation, and a final leadership assessment interview, securing a seat in the finale, held at the iconic Bharat Mandapam, New Delhi. Key themes of the dialogue were innovation, culture, and sustainability.</p>
<p>Ms. Alisha Yadav presented her ideas on &ldquo;Building a Future-Ready Workforce for Viksit Bharat,&rdquo; focusing on skill development, employability, and preparing youth for global challenges. Ms. Asna Jabi shared her perspective on &ldquo;Women-Led Development: The Key to Viksit Bharat,&rdquo; highlighting the importance of women&rsquo;s empowerment, inclusive governance, and equal opportunities for all genders.</p>`,
  }),
  // ---- Sheet 03.12.2026 ----
  record({
    id: 900045,
    slug: "ai-masterclass-for-business-professionals",
    date: "28 Nov, 2026",
    heading: "AI Masterclass for Business Professionals",
    shortPara: "The Career and Corporate Resource Centre organised a one-day AI Masterclass for business professionals.",
    unit: "CCRC",
    photoCount: 4,
    content: `<p>The Career and Corporate Resource Centre (CCRC) of Kalinga University organised a one-day AI Masterclass titled &ldquo;From AI Tools to AI-Powered Work&rdquo; in which more than 150 participants from 20+ organisations participated. The technical sessions were conducted by Mr. Nandkumar S. Pandhe, AI &amp; Automation Specialist and Promoter, Step Up Consultancy Services, Pune.</p>
<p>The masterclass offered a hands-on learning experience to business professionals as they learnt AI-powered workspaces and productivity features, prompt writing, prompt looping, ChatGPT, Claude Projects, Skills and Artefacts, as well as the application of Microsoft Copilot in Excel for formulas, data transformation, analysis, dashboard creation and automation. Participants were also introduced to Copilot in PowerPoint and the use of AI in Microsoft Outlook and Teams, Copilot Agents, problem-solving approaches, AI-assisted webpage and code creation, and responsible use of AI.</p>
<p>The masterclass covered technical learning sessions, practical demonstrations, participant interaction, and a concluding valedictory ceremony featuring certificate distribution and a vote of thanks.</p>`,
  }),
  record({
    id: 900046,
    slug: "constitution-day-2026",
    date: "26 Nov, 2026",
    heading: "Constitution Day 2026 Celebration Under the Theme &ldquo;Samvidhan Hamara Swabhiman&rdquo;",
    shortPara: "The Faculty of Law celebrated Constitution Day 2026 with great enthusiasm and patriotic spirit.",
    dept: DEPT.law,
    photoCount: 3,
    content: `<p>The Faculty of Law celebrated Constitution Day 2026 with great enthusiasm and patriotic spirit under the theme &ldquo;Samvidhan Hamara Swabhiman&rdquo; (Our Constitution, Our Pride). The program was organised in association with the Legal Aid Cell and NSS, in collaboration with CampusOn, and aimed to promote constitutional awareness among students and faculty members. The chief guest was Hon&rsquo;ble Justice Shri Deepak Kumar Tiwari, Former Judge, High Court of Chhattisgarh, and the welcome address was delivered by Mr. Sourabh Shendre, Assistant Professor, Faculty of Law.</p>
<p>A significant highlight of the celebration was the collective reading of the Preamble to the Constitution of India by the Chief Guest, university dignitaries, Deans, Heads of Departments, faculty members, staff and students. Hon&rsquo;ble Justice Shri Deepak Kumar Tiwari highlighted the significance of constitutional morality, the rule of law, democratic governance and responsible citizenship. Our student Mr. Harsh Rai from LLB 3rd semester highlighted the role of youth in protecting constitutional rights and duties. The program concluded with a vote of thanks delivered by Ms. Ekta Chandrakar, HOD (In-Charge), Faculty of Law.</p>`,
  }),
  record({
    id: 900047,
    slug: "mou-with-new-gurukul-education-society",
    date: "27 Feb, 2026",
    heading: "Kalinga University Signed an MoU with New Gurukul Education Society",
    shortPara: "We signed a Memorandum of Understanding (MoU) with New Gurukul Education Society (NGES) to offer skill development training programs.",
    photoCount: 2,
    content: `<p>We signed a Memorandum of Understanding (MoU) with New Gurukul Education Society (NGES) to offer skill development training programs under the PM Surya Ghar: Muft Bijli Yojana and other government schemes. The MoU aims to enhance employability skills among youth by providing structured training aligned with national renewable energy and livelihood initiatives.</p>
<p>The MoU was formally signed by Dr. Sandeep Gandhi, Registrar, Kalinga University, and Er. Ujjwal Kumar, Project Head, New Gurukul Education Society, in the presence of the University and organisational representatives. The initiative is led by Dr. Vijayalaxmi, Director of IQAC, along with other IQAC team members. From New Gurukul Education Society, dignitaries present included Mr. Dinesh Khatana, Director, Mr. Vikas Raj Ray, Training Treasurer, and other team members.</p>`,
  }),
  record({
    id: 900048,
    slug: "blood-donation-camp-2026",
    date: "26 Feb, 2026",
    heading: "Blood Donation Camp",
    shortPara: "We organised a Blood Donation Camp at the university campus in collaboration with Shivnath Blood Centre, Raipur.",
    unit: "DSW",
    photoCount: 4,
    content: `<p>We organised a Blood Donation Camp at the university campus in collaboration with Shivnath Blood Centre, Raipur. The camp was organised by the Office of the Chief Proctor and the Department of Sports. During the camp, a total of 180 donors voluntarily donated blood, contributing to a life-saving cause. Shivnath Blood Centre encouraged the donors by providing certificates and ear pods as a token of appreciation.</p>
<p>The camp was inaugurated in the gracious presence of Dr. R. Shridhar, Vice-Chancellor, Dr. Lincy Roy (Head HR &amp; Deputy Registrar), and Dr. Rahul Mishra (Dean Academic Affairs &amp; Controller of Examination). The event was successfully conducted under the supervision of Dr. A. Vijayanand (Chief Proctor), D. Kalidoss (Director Sports), and Dr. Sanjeev Yadav (Sports Officer).</p>`,
  }),
  record({
    id: 900049,
    slug: "guest-lecture-on-body-beyond-body",
    date: "25 Feb, 2026",
    heading: "A Guest Lecture on &ldquo;Body Beyond Body&rdquo;",
    shortPara: "The Department of Yoga and Young Indians, in association with &lsquo;Shri Ganesh Vinayak Eye Hospital&rsquo;, organised a guest lecture.",
    dept: DEPT.science,
    photoCount: 10,
    content: `<p>The Department of Yoga under the Faculty of Science and Young Indians, in association with Shri Ganesh Vinayak Eye Hospital, successfully organised a guest lecture on &ldquo;Body Beyond Body&rdquo;. The session was led by Dr. Anil K. Gupta, Director of Shri Ganesh Vinayak Eye Hospital, along with Dr. Smriti Singh and Mr. Ankit Goyal, the Health Chair of Young Indians. They were warmly welcomed by Dr. Anjanelu Bendi, Dean, Faculty of Science, Kalinga University.</p>
<p>Dr. Gupta explained that mental health is a part of Vedic Science and is essential for progress in life, emphasising its importance in personal growth. He also said how individuals overlook their unique qualities while trying to imitate others. The expert conducted a power check session with the students and demonstrated how external elements influence the body&rsquo;s bio-electromagnetic field and physical strength. The event was successfully organised with active participation from students and faculty members.</p>`,
  }),
  record({
    id: 900050,
    slug: "seminar-on-digital-evidence-ambagarh-chowki",
    date: "23 Feb, 2026",
    heading: "Seminar on Digital Evidence &amp; its Admissibility at Session Court, Ambagarh Chowki",
    shortPara: "We organised a Seminar on &ldquo;Digital Evidence &amp; its Admissibility&rdquo; at the Session Court, Ambagarh Chowki.",
    dept: DEPT.law,
    photoCount: 1,
    content: `<p>We organised a Seminar on &ldquo;Digital Evidence &amp; its Admissibility&rdquo; at the Session Court, Ambagarh Chowki. The seminar witnessed active participation from a large number of advocates and was graced by Adv. M. B. Milind (President), Adv. Manoj Yadav (Vice President), Adv. Nikhil Kumar Jha (Secretary), Adv. Dhananjay Pandey, and Adv. Rafique Khan.</p>
<p>The session was addressed by Ms. Kritika Sahu, Assistant Professor, Faculty of Law, who discussed digital offences, regulatory mechanisms, and the evidentiary significance of electronic records. A detailed discussion was held on the legal framework governing cybercrimes and the admissibility of digital evidence. ${lawSeminarClosing}</p>`,
  }),
  record({
    id: 900051,
    slug: "national-conference-on-sustainable-futures",
    date: "20 Feb, 2026",
    displayDate: "20–21 Feb, 2026",
    heading: "A National Conference on Sustainable Futures: Culture, Society and Governance in Transition",
    shortPara: "A two-day National Conference was organised on &ldquo;Sustainable Futures&rdquo;, in which participants from across India and abroad discussed sustainability, governance, and cultural balance.",
    dept: DEPT.artsHumanities,
    photoCount: 6,
    content: `<p>The Faculty of Arts and Humanities organised a two-day National Conference on &ldquo;Sustainable Futures: Culture, Society and Governance in Transition&rdquo; in a hybrid mode in alignment with SDG 1, 2, 3, 4, 5, 6, 8, 10, 11, 12, 13, 15, 16, and 17.</p>
<p>The Chief Guest of the event was Dr. Santosh Kumar Devangan, Commissioner of the Higher Education Department, Government of Chhattisgarh. He addressed the importance of protecting nature and explained it through an example about Chhattisgarh&rsquo;s tribal traditions, where communities live in harmony with nature. He also highlighted the role of state initiatives in providing education and scholarships in remote areas and measures that improved women&rsquo;s health. Further, he appreciated how e-office systems, online services, and digital platforms are increasing transparency in governance. He stressed that the curriculum must focus on environmental protection, renewable energy, water conservation, and social justice. Dr. Alok Dev emphasised that a nation&rsquo;s strength lies in its inclusivity and stated that a sustainable future offers opportunities for value-based leadership and cultural balance while encouraging environmental conservation.</p>
<p>A total of 498 research papers were registered for presentation, and the Best Research Paper Awards were presented to Pinky Pradhan, Abhijit Sarkar, Dhiti Sharma, Neelu Farat, and Shamita Singh. Papers were also presented from Dubai and Germany. Scholars and faculty members from 24 other universities also participated in the conference. In the Valedictory Session, Chief Guest Dr. Shirish Chandra Mishra remarked that society, culture, and administration must prevent the exploitation of resources.</p>`,
  }),
  record({
    id: 900052,
    slug: "seminar-on-digital-evidence-balod",
    date: "20 Feb, 2026",
    heading: "&ldquo;From Cyber Trails to Courtroom Truths&rdquo; - A Seminar on Digital Evidence &amp; its Admissibility at District Court, Balod",
    shortPara: "We organised a Seminar on Digital Evidence &amp; its Admissibility at the District Court, Balod, in collaboration with the Advocates Association, Balod, Chhattisgarh.",
    dept: DEPT.law,
    photoCount: 3,
    content: `<p>We organised a Seminar on &ldquo;From Cyber Trails to Courtroom Truths: Digital Evidence &amp; its Admissibility&rdquo; at the District Court, Balod, in collaboration with the Advocates Association, Balod, Chhattisgarh. The seminar witnessed active participation from a large number of practising advocates and was graced by Adv. Shyam Lal Navratan (Principal District Judge), Adv. Sanjay Kumar Soni (Chief Judicial Magistrate), and Adv. Kiran Kumar Jangale.</p>
<p>The session was delivered by Ms. Chitika Malhotra, Assistant Professor, Faculty of Law, who focused on digital offences, cyber regulations, and the evidentiary value of electronic records. A detailed discussion was held on the legal framework governing cybercrimes and the admissibility of digital evidence. ${lawSeminarClosing}</p>`,
  }),
  record({
    id: 900053,
    slug: "seminar-on-cyber-law-and-digital-evidence-bhilai",
    date: "19 Feb, 2026",
    heading: "A Seminar on &ldquo;Cyber Law and Digital Evidence: Admissibility in Courts&rdquo; in collaboration with the Advocates Association, Bhilai-3, Family Court, Chhattisgarh",
    shortPara: "We conducted a seminar on &lsquo;Cyber Law and Digital Evidence: Admissibility in Courts&rsquo; in collaboration with the Advocates Association, Bhilai-3, Chhattisgarh.",
    dept: DEPT.law,
    photoCount: 2,
    content: `<p>We conducted a seminar on &ldquo;Cyber Law and Digital Evidence: Admissibility in Courts&rdquo; in collaboration with the Advocates Association, Bhilai-3, Chhattisgarh. The seminar saw active participation from a large number of practising advocates and was graced by Adv. Sheikh Arsaf, 1st Additional District Judge, with Adv. Bhupesh Kumar Basant, Chief Judicial Magistrate and Adv. Abhinav Dahariya, 1st Class Magistrate.</p>
<p>The session was delivered by Ms. Harleen Kaur, Assistant Professor, Faculty of Law, who discussed Cyber Law, with strong emphasis on digital offences, cyber regulations, and the evidentiary value of electronic records. She also highlighted statutory compliance, procedural safeguards, and judicial standards applicable to electronic evidence. Senior judicial officers, including Family Court Judges, Special Judges, Additional Sessions Judges, and Civil Judges, graced the event.</p>`,
  }),
  record({
    id: 900054,
    slug: "ku-hackathon-2026",
    date: "17 Feb, 2026",
    displayDate: "17–18 Feb, 2026",
    heading: "KU Hackathon 2026",
    shortPara: "A 24-hour non-stop Hackathon competition was organised by the Department of Computer Science and the Faculty of Information Technology.",
    dept: DEPT.informationTechnology,
    photoCount: 8,
    content: `<p>The Department of Computer Science and the Faculty of Information Technology successfully organised Hackathon-2026, a 24-hour non-stop innovation challenge. Aiming to promote creativity, teamwork, and real-world problem-solving skills among students, it was based on four major domains - FinTech, Gaming &amp; Gamification, Cybersecurity, and Waste Management. The competition was conducted in three rounds, where different teams presented their ideas, prototypes, and final implementations to the judges.</p>
<p>The convenor of the event was Dr. Omprakash Dewangan, Head of the Department, Faculty of CS &amp; IT, and the event was coordinated by Dr. Kamlesh Kumar Yadav, Assistant Professor, Faculty of CS &amp; IT. The Chief Guest for the inaugural day was Mr. Suman Kumar Gupta, Director and Head of Bureau of Indian Standards, and on the Valedictory day, the Chief Guest was Dr. M. R. Khan, Principal of Government Engineering College.</p>
<h3>The winners of the KU Hackathon 2026 were:</h3>
<ul>
  <li><strong>1st Prize:</strong> INR 25,000/- awarded to Team IAM from Gita Autonomous Colleges, Bhubaneswar</li>
  <li><strong>2nd Prize:</strong> INR 15,000/- awarded to Team Revenue Minds from Woolf University</li>
  <li><strong>3rd Prize:</strong> INR 10,000/- awarded to Team Creative Works from LNCT University, Bhopal</li>
  <li><strong>4th Prize:</strong> INR 7,500/- awarded to Team Peryton from Kalinga University</li>
</ul>
<h3>Four consolation prizes of INR 5,000/- each were awarded to:</h3>
<ul>
  <li>Team UNFAZED from Shri Shankaracharya Institute of Professional Management &amp; Technology (SSIPMT), Raipur</li>
  <li>Team Q2Devs from Gandhi Engineering College (GEC), Bhubaneswar</li>
  <li>Team MD and Team Syntax Error from Kalinga University</li>
</ul>`,
  }),
  record({
    id: 900055,
    slug: "seminar-on-ipr-arbitration-and-mediation-raipur",
    date: "17 Feb, 2026",
    heading: "A Seminar on IPR, Arbitration, and Mediation at District Court, Raipur",
    shortPara: "We organised a seminar on IPR, Arbitration, and Mediation at the District Court, Raipur, in coordination with the Advocates Association.",
    dept: DEPT.law,
    photoCount: 3,
    content: `<p>We organised a seminar on IPR, Arbitration, and Mediation at the District Court, Raipur, in coordination with the Advocates Association. Practising advocates actively participated, and it was graced by the presence of Adv. Hitendra Tiwari, President. A total of 16 members of the Bar Council/Advocates Association were present during the program.</p>
<p>The session focused on strengthening legal understanding of Intellectual Property Rights (IPR), arbitration procedures, and mediation mechanisms under the framework of Alternative Dispute Resolution (ADR). Considering the increasing commercial disputes and intellectual property conflicts, emphasis was laid on structured dispute resolution mechanisms. The expert session was delivered by Dr. Azim Khan, Dean, Faculty of Law, along with Ms. Saloni Tyagi, In-charge HoD, Faculty of Law, who discussed statutory provisions governing intellectual property laws, arbitration frameworks, mediation processes, drafting of arbitration clauses, enforceability of arbitral awards, and recent judicial developments. Senior judicial officers, including the Principal District &amp; Sessions Judge, Family Court Judges, Special Judges, Additional Sessions Judges, and Civil Judges of the district, graced the occasion.</p>`,
  }),
  record({
    id: 900056,
    slug: "fdp-on-21st-century-education-under-nep-2020",
    date: "16 Feb, 2026",
    displayDate: "16–23 Feb, 2026",
    heading: "7-Day Online FDP on 21st Century Education under NEP 2020",
    shortPara: "The Faculty of Education, Kalinga University, in collaboration with Columbia College, Raipur, successfully conducted a 7-Day Online Faculty Development Program.",
    dept: DEPT.education,
    photoCount: 3,
    content: `<p>The Faculty of Education, Kalinga University, in collaboration with Columbia College, Raipur, successfully conducted a 7-Day Online Faculty Development Program (FDP) on &ldquo;21st Century Education under NEP 2020: Innovation, Inclusivity and Digital Futures.&rdquo;</p>
<p>Under the guidance of Prof. Dr. Shraddha Verma, Professor &amp; Dean, Faculty of Education, Kalinga University, and Dr. Arun Kumar Dubey, Principal, Columbia College, the FDP program offered lectures on NEP 2020, digital learning, assessment, AI, and holistic education. The program was smoothly coordinated by Prof. Dr. Lubhawani Tripathi and Dr. Abha Dubey.</p>`,
  }),
  record({
    id: 900057,
    slug: "seminar-on-cyber-law-rajnandgaon",
    date: "12 Feb, 2026",
    heading: "High-Impact Seminar on Cyber Law at District Court, Rajnandgaon",
    shortPara: "We organised a High-Impact Seminar on Cyber Law at the District Court, Rajnandgaon, in which more than 160 advocates, along with the 16 Hon&rsquo;ble Judges, participated.",
    dept: DEPT.law,
    photoCount: 2,
    content: `<p>We organised a High-Impact Seminar on Cyber Law at the District Court, Rajnandgaon, in which more than 160 advocates, along with the 16 Hon&rsquo;ble Judges, participated. The seminar focused on strengthening legal understanding of digital evidence, cybercrime laws, and the evolving jurisprudence surrounding electronic records in the justice delivery system. The program was graced by Hon&rsquo;ble Shri Vijay Kumar Hota, Principal District &amp; Sessions Judge, Rajnandgaon, along with senior judicial officers, including Family Court Judges, Special Judges, Additional Sessions Judges, and Civil Judges of the district.</p>
<p>The session was delivered by Dr. Azim Khan, Dean, Faculty of Law, and Dr. Palak Sharma, Assistant Professor, Faculty of Law, Kalinga University, who discussed statutory provisions, landmark judicial precedents, admissibility standards under electronic evidence law, and practical challenges faced in trial courts. Participants gained clarity on procedural safeguards, evidentiary requirements, and contemporary cyber legal issues. The event was well-coordinated by the university&rsquo;s Faculty of Law team.</p>`,
  }),
  record({
    id: 900058,
    slug: "hindi-feature-film-aranya-released",
    date: "10 Feb, 2026",
    heading: "Hindi Feature Film &lsquo;Aranya&rsquo; Released",
    shortPara: "Hindi Feature Film &lsquo;Aranya&rsquo;, produced in association with Kalinga University, is officially released on February 10.",
    dept: DEPT.artsHumanities,
    photoCount: 1,
    content: `<p>Hindi Feature Film &lsquo;Aranya&rsquo;, produced in association with Kalinga University, was officially released on February 10 on the N Mahi Films OTT App. Directed by Mr. Nitesh Jha, the film is already drawing attention for its strong social message on serious issues, such as forest encroachment in the name of development, the misuse of administrative permissions, and the displacement of tribal communities from their traditional lands.</p>
<p>Mr. Sahil Kumar&rsquo;s cinematography beautifully captured the natural essence of the forests. The film features a talented ensemble cast, including Ms. Anisha Mohanty, Mr. Yuvraj Singh, Mr. Alok Mishra, Mr. Abhishek Sharma, Mr. Anmol Pandey, Mr. Sudhanshu Singh, Mr. Nitesh Jha, and others. Music is composed by Mr. Babla Bagchi, with art direction by Mr. Yuvraj Sahu.</p>`,
  }),
  record({
    id: 900059,
    slug: "8th-annual-sports-fest-2026",
    date: "04 Feb, 2026",
    displayDate: "04–06 Feb, 2026",
    heading: "8th Annual Sports Fest 2026",
    shortPara: "The Department of Sports, in association with the Dean of Students Welfare, successfully organised the 8th Annual Sports Fest 2026.",
    unit: "Sports",
    photoCount: 7,
    content: `<p>The Department of Sports, in association with the Dean of Students Welfare, successfully organised the 8th Annual Sports Fest 2026, in which students, faculty, and staff actively participated. During the inaugural program, students from different departments, along with their sports coordinator, performed a March-Past followed by an inspiring speech by the Guest of Honour, Dr. Rajeev Kumar, Chairman of Kalinga University.</p>
<ul>
  <li><strong>Day One (04-02-2026):</strong> Athletics (track and field), featuring six track events - 100 m, 200 m, 400 m, 800 m, 1500 m, and 4&times;100 m relay, along with five field events for both boys and girls.</li>
  <li><strong>Day Two (05-02-2026):</strong> Outdoor team games, including Cricket (Boys &amp; Girls), Football (Boys), Kho-Kho (Boys &amp; Girls), and Tug of War (Men &amp; Women).</li>
  <li><strong>Day Three (06-02-2026):</strong> Basketball (Men &amp; Women), Volleyball (Men &amp; Women), and Kabaddi (Men &amp; Women).</li>
</ul>
<p>The closing ceremony commenced at 4:00 p.m., where the Chief Guest, Mr. Rajesh Chouhan, a former Indian cricketer, congratulated all the winners and participants with his inspiring words. Winners were awarded medals and certificates by the dignitaries. The event concluded with the National Anthem and a vote of thanks from Dr. Sandeep Gandhi, Registrar of Kalinga University.</p>`,
  }),
  // ---- Sheet 01.12.2026 ----
  record({
    id: 900015,
    slug: "ideathon-6-0-successful-completion",
    date: "23 Nov, 2026",
    displayDate: "23–24 Nov, 2026",
    heading: "Successful Completion of Ideathon 6.0 - Business Plan Competition",
    shortPara: "Round 2 of Ideathon 6.0 - Business Plan Competition successfully concluded.",
    dept: DEPT.commerceManagement,
    photoCount: 3,
    content: `<p>Round 2 of Ideathon 6.0 - Business Plan Competition, organised by the Faculty of Commerce &amp; Management, successfully concluded by bringing together innovators from schools and colleges nationwide. The event was inaugurated and graced by prominent industry leaders: Chief Guest: Ms. Manjusha Parial, Director, ANM Strategic and Management Consultant; Guest of Honour: Mr. Amandeep Singh Bhatia, Founder, GKD and Konsole Group; and Special Guest: Mr. Umesh Bansi, Founder, Orgalife.</p>
<p>Young innovators presented their business ideas and solutions to contemporary challenges, which were evaluated based on originality, feasibility, market potential, scalability, and practical impact. The competition was conducted in two categories: School Category and College Category.</p>
<h3>The Winners of the School Category include:</h3>
<ul>
  <li><strong>Winner:</strong> Team AutoGST &mdash; Adarsh International School</li>
  <li><strong>First Runner-Up:</strong> Team Gen-Vibe &mdash; Krishna Public School International, Naya Raipur, Chhattisgarh</li>
  <li><strong>Second Runner-Up:</strong> Team VoltGuard &mdash; Krishna Public School International, Naya Raipur, Chhattisgarh</li>
  <li><strong>Business Plan with Potential:</strong>
    <ul>
      <li><strong>Team MaaCare:</strong> Krishna Public School International, Naya Raipur, Chhattisgarh</li>
      <li><strong>Team PHYTOPULSE (Leaf Lingo):</strong> Kaanger Valley Academy, Raipur, Chhattisgarh</li>
    </ul>
  </li>
</ul>
<h3>The Winners of the College Category include:</h3>
<ul>
  <li><strong>Winner:</strong> Team Weavora &mdash; MKSSS&rsquo;s Smt. Hiraben Nanavati Institute of Management and Research for Women, Pune, Maharashtra</li>
  <li><strong>First Runner-Up:</strong> Team Gyaan Tribe Global &mdash; Symbiosis Institute of Health Sciences, Pune, Maharashtra</li>
  <li><strong>Second Runner-Up:</strong> Team SaathiVedaIQ &mdash; Symbiosis International University, Pune, Maharashtra</li>
  <li><strong>Business Plan with Potential:</strong>
    <ul>
      <li><strong>Team Shine:</strong> Maharaja Agrasen International College, Raipur, Chhattisgarh</li>
      <li><strong>Team YUGMA:</strong> MKSSS&rsquo;s Smt. Hiraben Nanavati Institute of Management and Research for Women, Pune, Maharashtra</li>
    </ul>
  </li>
</ul>`,
  }),
  record({
    id: 900016,
    slug: "global-conference-on-ai-and-legal-governance",
    date: "20 Nov, 2026",
    displayDate: "20–21 Nov, 2026",
    heading: "Two-Day Global Conference on Emerging Trends in Artificial Intelligence: Comparative Approaches of Legal Governance",
    shortPara: "The Faculty of Law organised a two-day global conference in which participants from India and abroad participated.",
    dept: DEPT.law,
    photoCount: 31,
    content: `<p>The Faculty of Law organised a two-day global conference on Emerging Trends in Artificial Intelligence: Comparative Approaches of Legal Governance, in hybrid mode. Judges, legal professionals, policymakers, industry experts, researchers, academicians, and students from India and abroad, including Italy, Ukraine, Bangladesh, England and Mauritius, actively participated. The conference witnessed 528 registrations and 220 research paper presentations across 11 technical sessions.</p>
<p>On day one, the chief guest of the conference was Hon&rsquo;ble Justice Indira Banerjee, Former Judge of the Supreme Court of India. She emphasised that technological advancement must remain guided by fairness, transparency, accountability, and human dignity, while AI should be used responsibly in the justice system.</p>
<p>The keynote addresses were delivered by Dr. Pavan Duggal, Senior Advocate, Supreme Court of India, and Prof. Andrii Paziuk, Professor, International and European Law. International speakers included Prof. Alfredo M. Ronchi (Italy), Prof. Dr. Farhana Helal Mehtab (Bangladesh), and Dr. Sara Jane Fox (United Kingdom). Eminent Indian academicians included Prof. Dr. Shashikala Gurpur and Prof. Dr. Tabrez Ahmad. Legal and industry perspectives were also shared by Adv. Raunak Rane, Adv. Rodney D. Ryder, Adv. Sameet Gambhir, Mr. Sanjay Kumar Mishra, I.B.S., Adv. Hamida Siddiqui, and Adv. Rupal Vijay Pandey.</p>
<p>A major highlight was the panel discussion on &ldquo;Artificial Intelligence, Law and the Future of Governance: Can Regulation Keep Pace with Technological Transformation?&rdquo; The conference also recognised distinguished contributions by presenting 10 Professional Excellence Awards and 2 Young Professional Excellence Awards. The Professional Excellence Awards were presented to Adv. Dr. K. Riju Raj S. Jamwal, Mr. Zoheb Amin, Adv. Hamida Siddiqui, Dr. Chandrashekhar Sahu, Mr. Nitin Namdeo, Mr. Sameet Gambhir, Ms. Priyal Shrivastava, Adv. Aashutosh Shrivastava and Miss Lucy (Aiverilex Technologies Private Limited). The Young Professional Excellence Awards were presented to Adv. Prashant Jain and Adv. Shivani Bose.</p>
<p>The technical sessions covered a wide range of themes, including Artificial Intelligence in Commercial Law and Financial Regulation, Artificial Intelligence in Criminal Law, Intellectual Property Law and Innovation in Artificial Intelligence, Access to Justice through Artificial Intelligence, Digital Sovereignty and Ethical Challenges, Artificial Intelligence, Healthcare, and Legal Governance, Data Protection, Privacy, and Cybersecurity, and more.</p>
<p>The dignitaries also released the conference abstract proceedings during the inaugural ceremony, featuring scholarly contributions on the emerging legal, ethical and regulatory dimensions of artificial intelligence. The abstracts were published as Conference Proceedings with an ISBN.</p>
<p>The valedictory ceremony was graced virtually by Hon&rsquo;ble Prof. Dr. (Mrs.) Viney Kapoor Mehra, Former Vice Chancellor, NLU Sonipat and Former Commissioner, State Information Commission, Punjab, as the Chief Guest. The Guests of Honour were Prof. Dr. Om Prakash Vyas, Director, IIIT Naya Raipur; Prof. Dr. Deepak Kumar Srivastava, Dean and Registrar (In-charge), HNLU; and Dr. Satyanarayana Vollala, Associate Professor, IIIT Naya Raipur.</p>
<p>The conference was organised under the academic leadership of Prof. Dr. Azimkhan B. Pathan, Professor and Dean, Faculty of Law. Ms. Ekta Chandrakar, Head of Department (In-Charge) and Assistant Professor of Law, served as the Convenor, supported by Dr. Payal Bohria and Dr. Savyasanchi Pandey, Assistant Professors, as Co-Convenors. Ms. Vishakha Sakharkar, Assistant Professor of Law, served as the Master of Ceremonies for the inaugural and valedictory ceremonies.</p>
<p>The conference received support from several academic and industry partners, including Zycus, JRD &amp; Partners, Miss Lucy, Law Teachers of India, Cyberlaw University, Knowledge Steez, IIIT Naya Raipur, Chhattisgarh Institute of Arbitration and Mediation (CGIAM), Amritsar Law College, Aditya College of Law (ACL), SLX Consultants, Shree Vashudev Dental and Implant Clinic, and The Chanakyaa Law Academy.</p>`,
  }),
  record({
    id: 900017,
    slug: "training-programme-on-good-laboratory-practices",
    date: "20 Nov, 2026",
    heading: "Training Programme on Good Laboratory Practices (GLP)",
    shortPara: "We organised a one-day training programme for laboratory staff working across academic and research laboratories.",
    dept: DEPT.pharmacy,
    photoCount: 1,
    content: `<p>We organised a one-day training programme on Good Laboratory Practices (GLP), aimed at strengthening the technical knowledge of laboratory staff working across academic and research laboratories.</p>
<h3>The training featured three different technical sessions:</h3>
<ul>
  <li><strong>Session I (Fundamentals &amp; Safety):</strong> Conducted by Dr. Shilpi Shrivastava, Professor, Department of Chemistry, this session covered the core principles of GLP, personnel responsibilities, safety protocols, hazard identification, risk mitigation, and the proper use of Personal Protective Equipment (PPE).</li>
  <li><strong>Session II (Equipment &amp; Waste Management):</strong> Delivered by Dr. Manoj Kumar Nigam, Professor, Department of Electrical Engineering, this session focused on equipment handling, calibration awareness, preventive maintenance, workplace organisation using the 5S methodology, inventory control, and scientific waste management.</li>
  <li><strong>Session III (Documentation &amp; Emergency Preparedness):</strong> Led by Ms. Rajni Yadav, Assistant Professor, Department of Pharmacy, the final session addressed laboratory documentation, register maintenance, Standard Operating Procedures (SOPs), inventory recordkeeping, emergency response, incident reporting, and assessment practices.</li>
</ul>
<p>The initiative also aligned with the United Nations Sustainable Development Goals (SDGs), specifically SDG 3 (Good Health and Well-being), SDG 4 (Quality Education), SDG 9 (Industry, Innovation, and Infrastructure), and SDG 12 (Responsible Consumption and Production). The event concluded with a vote of thanks delivered by Ms. Rajni Yadav, Assistant Professor, Department of Pharmacy.</p>`,
  }),
  record({
    id: 900018,
    slug: "induction-program-for-bed-students-2026",
    date: "19 Nov, 2026",
    heading: "Induction Program for B.Ed. Students",
    shortPara: "The Faculty of Education organised the &lsquo;First Step &ndash; Induction Programme 2026&rsquo; for first-year B.Ed. students.",
    dept: DEPT.education,
    photoCount: 4,
    content: `<p>The Faculty of Education organised the &lsquo;First Step &ndash; Induction Programme 2026&rsquo; at the University auditorium to welcome the newly admitted first-year B.Ed. students of the 2026&ndash;28 batch. The inaugural ceremony began with a welcome address and a Saraswati Vandana. Institutional leaders conducted the orientation sessions and gave powerful keynote speeches.</p>
<p>Vice-Chancellor Prof. (Dr.) R. Shridhar motivated students to develop a mindset of lifelong learning; Dr. Monika Sethi, Pro-Vice-Chancellor, encouraged the aspiring teachers to build professional competency and self-confidence; Dr. Sandeep Gandhi, Registrar, walked students through the University&rsquo;s academic structure and campus facilities; and Dr. Rahul Mishra, Controller of Examinations, took a detailed session on academic regulations and institutional guidelines.</p>
<p>In a special session, Dr. Shraddha Verma emphasised the role of teacher education, professional ethics, and innovative pedagogy in achieving the goals of NEP 2020. Dr. Harsha Sharma, Assistant Professor, Faculty of Education, delivered a formal vote of thanks.</p>`,
  }),
  record({
    id: 900019,
    slug: "diwali-milan-2026",
    date: "04 Nov, 2026",
    heading: "Diwali Milan 2026",
    shortPara: "We celebrated Diwali Milan 2026 with great enthusiasm and a spirit of togetherness.",
    unit: "DSW",
    photoCount: 7,
    content: `<p>We celebrated Diwali Milan 2026 with great enthusiasm and a spirit of togetherness. The event brought together University leaders, faculty members, and staff for a memorable celebration featuring Saraswati Vandana, singing, dance performance, and poetry recitation.</p>
<p>A fashion show competition was organised in which Mr. Shubham P. received the title of Mr. Kalinga, and Ms. Vartika Sachan received the title of Miss Kalinga. It also featured a gift distribution ceremony for everyone, recognising their dedication and support for the growth of the institution. The celebration concluded on a joyful note, leaving behind cherished memories among the members of the Kalinga University family.</p>`,
  }),
  // Runs September - December 2026 (see eventDateOverrides.js); dated to keep its
  // place in the sheet's order, between Diwali Milan and the Tobacco-Free campaign.
  record({
    id: 900020,
    slug: "dice-programme-2026",
    date: "01 Nov, 2026",
    displayDate: "Sep – Dec, 2026",
    heading: "Developing Innovation Culture and Entrepreneurship (DICE) Programme",
    shortPara: "We conducted interactive mentorship sessions for students of PM SHRI Kendriya Vidyalaya, Naya Raipur.",
    photoCount: 3,
    content: `<p>We conducted interactive mentorship sessions for students of PM SHRI Kendriya Vidyalaya, Naya Raipur, under the Developing Innovation Culture and Entrepreneurship (DICE) programme - a flagship national initiative by the Ministry of Education (MoE), Department of School Education &amp; Literacy (DoSEL), MoE&rsquo;s Innovation Cell, and the All India Council for Technical Education (AICTE).</p>
<p>The program covered entrepreneurial skills, field visits &amp; idea creation, Proof of Concepts (PoCs), prototypes and business models, along with the start-up ecosystem and Intellectual Property Rights (IPR) awareness, and an innovation contest. The initiative strengthened the collaboration between Kalinga University and PM SHRI Kendriya Vidyalaya and empowered next-gen innovators and entrepreneurs.</p>`,
  }),
  record({
    id: 900021,
    slug: "tobacco-free-youth-campaign-4-0",
    date: "28 Oct, 2026",
    heading: "Tobacco-Free Youth Campaign 4.0",
    shortPara: "The campaign aimed at raising awareness about the harmful effects of tobacco consumption among youth.",
    unit: "DSW",
    photoCount: 3,
    content: `<p>We actively supported the Tobacco-Free Youth Campaign (TFYC) 4.0, a nationwide initiative by the Ministry of Health and Family Welfare, Government of India. The campaign aimed at raising awareness about the harmful effects of tobacco consumption among youth.</p>
<p>The campaign featured street play (Nukkad Natak), which illustrated the social and physical harms of tobacco use. NCC cadets and Young India (YI) volunteers actively participated in the awareness drive, and students and staff took the &ldquo;No Tobacco Online Pledge&rdquo; hosted on the Government of India&rsquo;s MyGov platform.</p>
<p>The initiative was coordinated by NSS Program Officer Dr. Harsha Sharma, supported by the Dean of Student Welfare (DSW) department, and Chief Proctor Dr. Rupesh Thakur attended as the Chief Guest. The campaign highlighted the University&rsquo;s commitment towards youth empowerment, public health awareness, community engagement and social responsibility.</p>`,
  }),
  record({
    id: 900022,
    slug: "induction-program-2026",
    date: "05 Aug, 2026",
    heading: "Induction Program 2026",
    shortPara: "We successfully organised the Induction Program 2026 to welcome newly enrolled students.",
    unit: "DSW",
    photoCount: 5,
    content: `<p>We successfully organised the Induction Program 2026 to welcome newly enrolled students. The program began with the lamp lighting ceremony, followed by diverse cultural performances by our students that filled the auditorium with enthusiasm. The program introduced students to the University&rsquo;s faculties, departments, and academic ecosystem. They were also introduced to the important dignitaries and faculty members of different departments, while also allowing them to interact with them.</p>
<p>Dr. A. Rajshekhar, Professor, Faculty of Arts, and Ms. Abhismita Roy, Assistant Professor, Faculty of Science, hosted the session. Prof. Dr. R. Shridhar, Vice Chancellor, advised students to pursue their education in research and innovation, while Prof. Dr. Monika Sethi Sharma, Pro Vice Chancellor, inspired students with real-world examples through an engaging presentation and gave best wishes for their future academic endeavours. Dr. Sandeep Gandhi, Registrar, highlighted the University&rsquo;s growth over the past 12 years and shared its future academic vision.</p>
<p>Kalinga University wishes its students the best of luck for the new chapter of their lives.</p>`,
  }),
  record({
    id: 900023,
    slug: "robotics-bootcamp-for-government-girl-students",
    date: "03 Aug, 2026",
    heading: "Robotics Bootcamp for Government Girl Students",
    shortPara: "We successfully inaugurated a 30-day &ldquo;Robotics Bootcamp for Government Girl Students&rdquo;.",
    unit: "IQAC",
    photoCount: 3,
    content: `<p>We successfully inaugurated a 30-day &ldquo;Robotics Bootcamp for Government Girl Students &ndash; Encourage Them Towards STEM Education&rdquo; at our Centre of Excellence on AI, Robotics &amp; Drones. The bootcamp is being organised with the support of the National Council for Science and Technology Communication (NCSTC), Department of Science &amp; Technology (DST), Government of India, to encourage government school girls to explore the fields of Science, Technology, Engineering and Mathematics through practical exposure to robotics, Arduino programming, electronics, sensors, automation, coding, and emerging technologies.</p>
<p>Dr. Monika Sethi Sharma, Pro-Vice Chancellor, emphasised that continuous learning, dedication, and self-belief are the keys to success, while Dr. Sandeep Gandhi, Registrar, encouraged the students to learn futuristic skills. The technical sessions of the Robotics Bootcamp were led by Dr. Vijayalaxmi Biradar, Director, IQAC and coordinated by student volunteers Mr. Ashutosh Kumar and Mr. Piyush Srivastava. The program was well coordinated by the IQAC staff members, who assisted with various activities and ensured the smooth commencement of the Robotics Bootcamp.</p>`,
  }),
  record({
    id: 900024,
    slug: "fdp-on-nanotechnology-2026",
    date: "27 Jul, 2026",
    displayDate: "27 Jul – 01 Aug, 2026",
    heading: "Faculty Development Programme (FDP) on &ldquo;Nanotechnology - Driving Breakthrough Innovations for Societal Advancement&rdquo;",
    shortPara: "Over the six days, the FDP featured 10 technical sessions delivered by 8 experts from leading institutions.",
    dept: DEPT.science,
    photoCount: 3,
    content: `<p>The Department of Physics and the Department of Chemistry, Faculty of Science, organised a six-day Faculty Development Programme (FDP) on &ldquo;Nanotechnology - Driving Breakthrough Innovations for Societal Advancement&rdquo; under the AICTE Training and Learning (ATAL) Academy, Government of India. Conducted under the focus area &ldquo;Advanced Materials, Rare Earths and Critical Minerals,&rdquo; a total of 45 faculty members and researchers from 19 institutions across the country actively participated.</p>
<p>Over the six days, the FDP featured 10 technical sessions delivered by 8 experts from leading institutions. The sessions covered various developments in nanotechnology and their applications in healthcare, energy, electronics, and environmental sustainability. Participants were given practical exposure through training in labs and industry visits, helping them understand real-world industrial applications of nanotechnology. The FDP concluded with a valedictory session, congratulating all the participants on the successful completion of the program.</p>`,
  }),
  record({
    id: 900025,
    slug: "kalingaconf-2026",
    date: "24 Jul, 2026",
    displayDate: "24–26 Jul, 2026",
    heading: "KalingaConf 2026",
    shortPara: "The IEEE Student Branch of Kalinga University successfully organised the Kalinga Conference on Communication &amp; Computing (KalingaConf 2026).",
    unit: "IQAC",
    photoCount: 4,
    content: `<p>The IEEE Student Branch of Kalinga University successfully organised the Kalinga Conference on Communication &amp; Computing (KalingaConf 2026). The three-day international conference was technically sponsored by the IEEE Madhya Pradesh Section and brought together researchers, academicians, industry experts, and students from across the world. The conference focused on emerging areas including Communication, Computing, Artificial Intelligence, Computational Intelligence, Blockchain, Internet of Things (IoT), and more. It aimed to provide an international platform for presenting research, exchanging ideas, and promoting interdisciplinary collaboration.</p>
<p>The delegates were welcomed by Dr. Vijayalaxmi Biradar, Director, IQAC, IEEE Student Branch Counsellor, and General Chair of KalingaConf 2026, who presented an overview of the conference. She acknowledged the contributions of 32+ Session Chairs and 28+ Session Coordinators, who ensured smooth conduct of all technical sessions. Over 2,165 research papers were submitted by researchers across 28+ technical tracks, of which 170 high-quality papers were selected for presentation. The inaugural session concluded with a Vote of Thanks speech delivered by Dr. Anita Verma, Assistant Professor &amp; IQAC Coordinator.</p>`,
  }),
  record({
    id: 900026,
    slug: "inauguration-of-ultratech-centre-of-excellence",
    date: "23 Jul, 2026",
    heading: "Inauguration of UltraTech Centre of Excellence",
    shortPara: "We inaugurated our 8th Centre of Excellence for Training and Research in collaboration with UltraTech Cement.",
    dept: DEPT.technology,
    photoCount: 6,
    content: `<p>We inaugurated our 8th Centre of Excellence for Training and Research in collaboration with UltraTech Cement. The centre empowers civil engineers with industry-ready skills through industry-relevant technical knowledge, hands-on training, experiential learning, industry interaction, and applied research.</p>
<p>The inaugural ceremony began with the lamp-lighting ceremony by Chief Guest Shri Yashwant Kumar, Principal Accountant General (AG Office), who emphasised supporting the vision of Atmanirbhar Bharat and Viksit Bharat, and Guest of Honour Shri Sheetanshu Shekhar, General Manager, NABARD, stated that the centre will play an important role in preparing the youth for future industrial challenges. Dr. Sandeep Gandhi, Registrar, Kalinga University, highlighted that the centre will prepare students with technical expertise and futuristic skills.</p>
<p>The Centre will organise industry-oriented training programs, guest lectures by industry experts, internship and placement support, live industrial projects and case studies, certification programmes, Faculty Development Programmes (FDPs), collaborative research work, industrial visits, conferences, workshops, and seminars.</p>`,
  }),
  record({
    id: 900027,
    slug: "fdp-on-research-reimagined-2026",
    date: "20 Jul, 2026",
    displayDate: "20–25 Jul, 2026",
    heading: "One-Week Faculty Development Programme on &ldquo;Research Reimagined 2026&rdquo;",
    shortPara: "It aimed to prepare academicians, research scholars, and postgraduate students with advanced research methodologies.",
    dept: DEPT.commerceManagement,
    photoCount: 2,
    content: `<p>The Faculty of Commerce &amp; Management successfully organised a One-Week Faculty Development Programme (FDP) on &ldquo;Research Reimagined 2026&rdquo;, in association with Ojha Publication and Research House. It aimed to prepare academicians, research scholars, and postgraduate students with advanced research methodologies, AI-enabled research tools, publication strategies, and data analytics.</p>
<p>The program began with a keynote address by Dr. Georgios Mamanis, International Hellenic University, Greece, who highlighted emerging trends in the evolving dynamics of global research. Eminent experts from leading institutions, including Medicaps University, NMIMS Hyderabad, Sandip University, University of Allahabad, Jaipuria Institute of Management, MIT-WPU Pune, SIIB-Symbiosis, Dayalbagh Educational Institute, SR University, and Symbiosis International University, delivered impactful sessions.</p>`,
  }),
  record({
    id: 900028,
    slug: "surana-and-surana-judex-4-0-inaugural-ceremony",
    date: "10 Jul, 2026",
    displayDate: "10–11 Jul, 2026",
    heading: "Inaugural Ceremony And Online Preliminary Rounds Of Surana &amp; Surana Judex 4.0 Human Rights Law Moot Court Competition 2026-27",
    shortPara: "The Faculty of Law successfully inaugurated the Surana &amp; Surana JUDEX 4.0 Human Rights Law Moot Court Competition 2026-27.",
    dept: DEPT.law,
    photoCount: 4,
    content: `<p>The Faculty of Law, in collaboration with Surana &amp; Surana International Attorneys (SSIA), successfully inaugurated the Surana &amp; Surana JUDEX 4.0 Human Rights Law Moot Court Competition 2026-27. Around 26 teams from leading law schools and universities across India participated in the competition.</p>
<p>Hon&rsquo;ble Justice U.C. Dhyani, Former Judge of the Uttarakhand High Court and Chairman, Uttarakhand Public Service Tribunal, Dehradun, served as the Chief Guest in the inaugural ceremony and emphasised the importance of constitutional values, judicial ethics, and the rule of law in protecting human rights. Mr. Pritam Surana, Partner &ndash; Dispute Resolution and Head, Academic Initiatives, Surana &amp; Surana International Attorneys, encouraged participants to view the competition as an opportunity for learning, collaboration, and professional growth.</p>
<p>Dr. R. Shridhar, Vice-Chancellor, Dr. Monika Sethi Sharma, Pro Vice-Chancellor, and Prof. (Dr.) Azim Khan B. Pathan, Dean, Faculty of Law, Kalinga University, inspired participants to strengthen their legal knowledge and advocacy skills. The Online Preliminary Rounds I &amp; II were successfully conducted, and 16 teams qualified for the upcoming offline rounds.</p>`,
  }),
  record({
    id: 900029,
    slug: "international-yoga-day-celebration-2026",
    date: "21 Jun, 2026",
    heading: "International Yoga Day Celebration",
    shortPara: "The Department of Yoga and the Dean of Students&rsquo; Welfare organised the Yoga Day celebration on the campus.",
    unit: "DSW",
    photoCount: 5,
    content: `<p>The Department of Yoga and the Dean of Students&rsquo; Welfare organised the Yoga Day celebration on the campus, in which faculty members and staff actively participated. This year&rsquo;s theme was Yoga for Healthy Ageing. The inaugural session began with speeches by Dr. Sandeep Gandhi, Registrar &amp; Dr. Anjaneyulu Bendi, Dean, Faculty of Science.</p>
<p>The International Yoga Day began with the chanting of Om and Yogasana performed by Dr. Rajesh Manik, Assistant Professor and Head of the Yoga Department. He explained the benefits of each Yogasana. Meditation was practised by the participants, conducted by Dr. Dhananjay Jain, Assistant Professor of the Yoga Department. In the Yoga Hall, a 30-minute yoga session was conducted. The session inspired everyone to adopt yoga for a healthy and balanced life.</p>`,
  }),
  // ---- Sheet 02.12.2026 ----
  record({
    id: 900030,
    slug: "icdiacs-2026-conference",
    date: "27 Oct, 2026",
    displayDate: "27–28 Oct, 2026",
    heading: "3rd International Conference on Digital Intelligence, AI, and Cybersecurity",
    shortPara: "The conference provided a platform for knowledge exchange and research paper presentations.",
    dept: DEPT.informationTechnology,
    photoCount: 3,
    content: `<p>The Department of Computer Science and the Faculty of Information Technology organised the 3rd International Conference on &ldquo;Digital Intelligence: AI, Cybersecurity and Computing for a Sustainable Future (ICDIACS-2026)&rdquo;. The conference provided a platform for academicians, researchers, industry professionals, and students to exchange knowledge, present their research, and explore emerging technologies. Key themes of the conference were Artificial Intelligence (AI), Machine Learning, Cybersecurity, Digital Intelligence, Data Science, Cloud Computing, the Internet of Things (IoT), and Sustainable Computing.</p>
<p>The chief guest of the conference was Dr. Vikash Swarnakar, Assistant Professor, Department of Management, College of Business and Economics, UAE. The technical sessions featured insightful talks by Dr. Vikash Swarnakar and Mr. Mohammad Adil, Solution Architect at Mphasis, Atlanta, USA. They emphasised the importance of research-driven development, responsible technology adoption, and collaboration between academia and industry.</p>
<p>The conference witnessed a total of 791 registrations, with 36 research paper presentations across different technical tracks. Dr. Anurag Sharma, Convenor and Dean, Department of Computer Science and Information Technology, delivered the vote of thanks and expressed gratitude to the dignitaries.</p>`,
  }),
  record({
    id: 900031,
    slug: "distinguished-jurist-lecture-and-moot-court-hall-naming-ceremony",
    date: "24 Oct, 2026",
    heading: "Distinguished Jurist Lecture &amp; Moot Court Hall Naming Ceremony",
    shortPara: "The Faculty of Law organised the Distinguished Jurists&rsquo; Lecture Series featuring Adv. (Dr.) Lalit Bhasin.",
    dept: DEPT.law,
    photoCount: 8,
    content: `<p>The Faculty of Law organised the Distinguished Jurists&rsquo; Lecture Series featuring Adv. (Dr.) Lalit Bhasin, Senior Advocate, Supreme Court of India, President of the Society of Indian Law Firms (SILF), New Delhi. He emphasised the importance of ethical standards, professional integrity, and constitutional values in the legal field. A major highlight of the event was naming the Moot Court of the Kalinga University after Adv. (Dr.) Lalit Bhasin, recognising his contributions in the legal profession.</p>
<p>The moot court hall is equipped with modern infrastructure along with audio-visual technology to provide real courtroom environments to students. It facilitates national and international moot court competitions, legal advocacy workshops, and trial practice sessions.</p>
<p>The programme was conducted under the guidance of Prof. (Dr.) Azim Khan B. Pathan, Dean and Professor, Faculty of Law, and Ms. Ekta Chandrakar, HOD In-charge, Faculty of Law. The event was coordinated by faculty members Ms. Vanshika Kapoor, Ms. Navanshu Shrivastava, and Ms. Ainam Fatima, Assistant Professor, Faculty of Law, Kalinga University.</p>`,
  }),
  record({
    id: 900032,
    slug: "garba-night-celebration-2026",
    date: "15 Oct, 2026",
    heading: "Garba Night Celebration",
    shortPara: "Our students, faculty, and staff celebrated Navratri with great devotion and enthusiasm.",
    unit: "DSW",
    photoCount: 11,
    content: `<p>Organised by the Dean of Students&rsquo; Welfare (DSW) and sponsored by RC Blood Centre, our students, faculty, and staff celebrated Navratri with great devotion and enthusiasm. The program began with a lamp lighting ceremony, followed by the Aarti of Maa Ambe, seeking blessings for prosperity and well-being. The special guest of the event was Ms. Deepika Sinha from RC Blood Centre.</p>
<p>Hostlers of the University enthusiastically participated in colourful traditional attire. A major highlight of the evening was the Garba dance to traditional songs, which filled the campus environment with cheer and joy. Adding to the excitement, a prize distribution ceremony was also organised under various titles and categories. The programme concluded with the felicitation of the Guest of Honour, with a memento as a token of appreciation, followed by a special dinner for the participants.</p>`,
  }),
  record({
    id: 900033,
    slug: "wildlife-week-2026-competitions-and-awards-ceremony",
    date: "07 Oct, 2026",
    displayDate: "07–08 Oct, 2026",
    heading: "Wildlife Week 2026 - Competitions and Awards Ceremony",
    shortPara: "Schools and college students actively participated in the celebrations and awards distribution ceremony.",
    dept: DEPT.science,
    photoCount: 7,
    content: `<p>Organised by the Raipur Forest Division, Forest and Climate Change Department, Government of Chhattisgarh, in collaboration with the Green Club and Department of Zoology, Kalinga University, schools and college students actively participated in the celebrations and awards distribution ceremony of Wildlife Week 2026 which was held at the Dandakaryanya Auditorium of Aaranya Bhawan, Naya Raipur. The special guest of the event was Shri Arun Pandey, IFS, Principal Chief Conservator of Forests and Head of Forest Force.</p>
<p>On day one, a total of 124 participants from schools and colleges across Raipur participated in the &ldquo;Wildlife Through Art and Images&rdquo; program. The program featured a wildlife quiz, painting, rangoli, essay writing, reel-making, photography, nature walks, Bioblitz, origami, nest model-making, and seed ball workshops. It included six teams in the wildlife awareness quiz, 52 participants in painting, 19 teams in rangoli, and 16 participants in essay writing. The program concluded with a motivating speech by Shri Arun Pandey and the distribution of complimentary prizes.</p>
<p>On day two, outstanding performances and winners were recognised with prizes. In the reel-making competition, Devesh Minj of Kalinga University secured first place, followed by Siddhant Nagpure and Varsha Sahu in second and third places. Shreya Sahu of Kendriya Vidyalaya won the essay competition. Team Lion, comprising Bhavishya and Kavya of Krishna Public School, won the wildlife quiz competition.</p>
<p>In the college rangoli competition, Bhumika Dewangan and her team from Chhattisgarh College, Raipur, won first place, while Saanika and her team from BZBC, first semester, Kalinga University, secured second place, followed by Jyoti Sahu and her team from GNC, Nawagaon. Consolation prizes went to Greldy and her team from BZBC (fifth semester) and Simran Borkar and her team from BZBC (third semester), Kalinga University. In the school rangoli competition, Toman and the Christel House India School team secured first place. In the school painting competition, Sunidhi Sahu of Christel House India School won first place. The college painting competition was won by Naisa Kundu of Kalinga University.</p>`,
  }),
  record({
    id: 900034,
    slug: "organ-donation-pledge-and-awareness-seminar",
    date: "06 Oct, 2026",
    heading: "Organ Donation Pledge and Awareness Seminar under AICTE&rsquo;s &lsquo;Jug Jug Jiyo Abhiyaan&rsquo;",
    shortPara: "It aimed to educate students about how organ donation can save lives and encourage them to take part in the life-saving cause.",
    dept: DEPT.technology,
    unit: "DSW",
    photoCount: 5,
    content: `<p>In alignment with the Government of India&rsquo;s initiative to promote awareness around organ donation and transplantation, we organised a Pledge and Awareness Seminar under AICTE&rsquo;s &ldquo;Jug Jug Jiyo Abhiyaan&rdquo;. It aimed to educate students about how organ donation can save lives and encourage them to take part in the life-saving cause. The seminar was jointly organised by the Dean of Students&rsquo; Welfare and the Department of Technology, Kalinga University, in collaboration with the State Organ and Tissue Transplant Organisation (SOTTO), Chhattisgarh.</p>
<p>Dr. Khemraj Sonwani, Nodal Officer, Transplantation of Human Organs Act (HOTA), Directorate of Health Services, Chhattisgarh and Additional Project Director, Chhattisgarh State AIDS Control Society (CGSACS), shared insights on organ and tissue donation and addressed common misconceptions. University leaders, faculty members, and students took a pledge promoting organ donation. Participants also engaged in an HIV/AIDS awareness pledge, and the program concluded with a vote of thanks delivered by Mr. Ajay Kashyap, In-charge, Dean of Students&rsquo; Welfare.</p>`,
  }),
  record({
    id: 900035,
    slug: "wildlife-week-2026",
    date: "03 Oct, 2026",
    displayDate: "03–08 Oct, 2026",
    heading: "Wildlife Week 2026",
    shortPara: "Wildlife Week 2026 was organised on the theme &ldquo;Connecting Habitats, Thriving Wildlife&rdquo;.",
    dept: DEPT.science,
    photoCount: 4,
    content: `<p>The programme was organised by the Raipur Forest Division, Chhattisgarh Forest &amp; Climate Change Department, in collaboration with Kalinga University&rsquo;s Green Club and Department of Zoology on the theme - <strong>&ldquo;Connecting Habitats, Thriving Wildlife&rdquo;</strong>. A total of 160 students from five government schools and three colleges participated along with forest officials and educators for conservation awareness and interactive learning.</p>
<p>Chief Guest Shri Tarun Tiwari, SDO, Chhattisgarh Forest &amp; Climate Change Department, inaugurated the event by lighting the ceremonial lamp. He emphasised the importance of conserving endangered species and shared incidents of human&ndash;wildlife coexistence from different parts of Chhattisgarh. The Forest Department Officials also highlighted &ldquo;Ek Ped Maa Ke Naam,&rdquo; encouraging participants to plant and nurture a tree to contribute towards environmental conservation.</p>
<p>Following the inaugural session, workshops on origami, bird nest building and seed ball preparation gave students opportunities to engage creatively with the conservation message. The activities helped students connect wildlife conservation with the protection and restoration of green spaces.</p>`,
  }),
  record({
    id: 900036,
    slug: "nature-walk-and-bioblitz-at-mohrenga-nature-safari",
    date: "02 Oct, 2026",
    displayDate: "02–08 Oct, 2026",
    heading: "Nature Walk and BIOBLITZ Promote Wildlife Conservation at Mohrenga Nature Safari",
    shortPara: "In collaboration with the Chhattisgarh Forest and Climate Change Department, the event brought together 129 participants.",
    photoCount: 5,
    content: `<p>In collaboration with the Chhattisgarh Forest and Climate Change Department, we organised a nature walk and wildlife awareness programme at Mohrenga Nature Safari, Kharora, Raipur, as part of Wildlife Week 2026. The event brought together 129 participants, including 75 college students and 54 school students from Government Higher Secondary School, Kharora; Helping Hands School, Kharora; and Holy Hearts School.</p>
<p>A key highlight was the BIOBLITZ activity, which encouraged students to observe and document wildlife species. Participants took photographs and received guidance on species identification. They also interacted with Forest Department officials and learnt about the local wildlife and habitat protection. The program included a seed ball dispersal activity, and participants received kits containing a cloth bag, cap, water bottle, notepad, pen, and T-shirt.</p>
<p>The programme concluded with a wildlife conservation awareness rally from Mohrenga Nature Safari to a nearby village, certificate distribution, and group photographs.</p>`,
  }),
  record({
    id: 900037,
    slug: "conference-on-frontiers-in-pharmaceutical-and-allied-sciences",
    date: "17 Mar, 2026",
    displayDate: "17–18 Mar, 2026",
    heading: "Two-Day International Conference on &ldquo;Frontiers in Pharmaceutical and Allied Sciences&rdquo;",
    shortPara: "Our Faculty of Pharmacy organised an International Conference to discuss the advancements and challenges in pharmaceutical sciences.",
    dept: DEPT.pharmacy,
    photoCount: 6,
    content: `<p>Our Faculty of Pharmacy successfully organised a Two-Day International Conference on &ldquo;Frontiers in Pharmaceutical and Allied Sciences: Translating Innovation into Impact for Sustainable and Equitable Healthcare&rdquo;. In collaboration with the Natural Products Research and Development Centre (NPRDC), Faculty of Medicine, University of Ruhuna, the conference was conducted under the guidance of Dr. Sandip Prasad Tiwari and Dr. Ashok Kumar.</p>
<p>The Chief Guest of the conference was Mr. B. R. Sahu, Additional Drug Controller &amp; Regulatory Officer, State Food &amp; Drug Administration, Naya Raipur. He emphasised the importance of research, innovation, and regulatory excellence. The Special Guest, Prof. (Dr.) Manju Singh, Institute of Pharmacy, Pt. Ravishankar Shukla University, Raipur, spoke about the emerging trends in healthcare, such as AI-driven precision medicine, gene therapy, lab-on-chip technology, and smart drug delivery systems, emphasising their role in improving patient care.</p>
<p>The conference featured scientific sessions by eminent speakers. It brought together academicians, researchers, industry experts, healthcare professionals, and students from across the globe to discuss the advancements and challenges in pharmaceutical and allied sciences. Participants actively presented their research through oral presentations, posters, and e-posters.</p>
<h3>The winners were:</h3>
<ul>
  <li><strong>Poster Presentation (Offline):</strong> Rachna Sahu, M. Pharm 4th Sem, Faculty of Pharmacy, Kalinga University</li>
  <li><strong>Oral Presentation (Offline):</strong> Shubhojeet Nandi, B. Pharm 4th Sem, Faculty of Pharmacy, Kalinga University</li>
  <li><strong>E-Poster:</strong> Suvarna Shelke, Assistant Professor, SMBT College of Pharmacy, Nashik.</li>
</ul>
<p>The Valedictory Ceremony of the International Conference was conducted with great enthusiasm.</p>`,
  }),
  record({
    id: 900038,
    slug: "mou-with-siddhachalam-laboratory",
    date: "16 Mar, 2026",
    heading: "MoU signed between Kalinga University and Siddhachalam Laboratory",
    shortPara: "We signed an MoU with Siddhachalam Laboratory, Birgaon, to contribute to the advancement of education and society.",
    photoCount: 1,
    content: `<p>We signed an MoU with Siddhachalam Laboratory, Birgaon, which aims to promote joint research activities, academic exchange programs, skill development initiatives, training programs, collaborative projects, student internships, faculty exchange, workshops, seminars, and joint publications. This partnership will create opportunities for students, faculty members, and researchers to enhance their academic and research competencies.</p>
<p>The MoU was signed by Dr. Bhawana Jain, Director, Siddhachalam Laboratory and Dr. Sandeep Gandhi, Registrar, Kalinga University, in the presence of Dr. Sanyogita Shahi, Professor, Department of Chemistry and Dr. Shilpi Shrivastava, Professor &amp; Head, Department of Chemistry, Kalinga University. This collaboration will contribute to the advancement of education and society.</p>`,
  }),
  record({
    id: 900039,
    slug: "masterclass-on-labour-codes-2025",
    date: "14 Mar, 2026",
    heading: "The Employer&rsquo;s One-Day Masterclass on Labour Codes 2025",
    shortPara: "We successfully organised a one-day Masterclass on &ldquo;New Labour Codes 2025&rdquo;.",
    unit: "CCRC",
    photoCount: 2,
    content: `<p>The Career and Corporate Resource Centre (CCRC) of Kalinga University successfully organised a one-day Masterclass on &ldquo;New Labour Codes 2025 &ndash; From Compliance Burden to Strategic Advantage&rdquo;. The objective of the program was to provide participants with a comprehensive understanding of the upcoming labour law reforms and to help organisations transform regulatory compliance into a strategic advantage for sustainable business growth. Mr. Pankaj Tiwari, Director &ndash; CCRC, emphasised the importance of understanding labour law reforms from a strategic business perspective. The technical sessions of the masterclass were led by Adv. Aabha Dogra, a renowned legal expert in labour and corporate law.</p>
<h3>The major topics covered during the masterclass included:</h3>
<ul>
  <li>Labour Codes 360&deg; &ndash; Understanding the reforms from a Business Owner&rsquo;s Perspective</li>
  <li>Raipur/Chhattisgarh Industry Impact Map</li>
  <li>Code on Wages &ndash; Core Concepts and Payroll Structuring Workshop</li>
  <li>Code on Social Security &ndash; Key Responsibilities for Employers</li>
  <li>Industrial Relations Code &ndash; Disputes, Discipline, and Exit Frameworks</li>
  <li>Occupational Safety, Health and Working Conditions (OSH Code)</li>
  <li>Case Law Clinic and Frequently Asked Questions based on Business Scenarios</li>
</ul>
<p>The event also featured a presentation by the university&rsquo;s incubated startup Graeon AI, showcasing innovative technological solutions and entrepreneurial initiatives. Participants from diverse sectors such as manufacturing, steel, engineering, consulting, education, and service industries actively engaged in the sessions. The program concluded with a Valedictory Ceremony, during which certificates were distributed to the participants. The Vote of Thanks was delivered by Ms. Bangaru Jyotsna, Soft Skills Trainer &ndash; CCRC.</p>`,
  }),
  record({
    id: 900040,
    slug: "seminar-on-artificial-intelligence-in-law-chandrapur",
    date: "13 Mar, 2026",
    heading: "A Seminar on &ldquo;Artificial Intelligence in Law&rdquo;",
    shortPara: "We organised a seminar on &ldquo;Artificial Intelligence in Law&rdquo; at the District Court, Chandrapur, Maharashtra.",
    dept: DEPT.law,
    photoCount: 3,
    content: `<p>We organised a seminar on &ldquo;Artificial Intelligence in Law&rdquo; at the District Court, Chandrapur, Maharashtra. It was conducted within the court premises with the support of the local Bar Association. The seminar was graced by Adv. Vikram Tandon (President, Bar Association), Adv. Aman Mayekar (Vice-President), Adv. Abhijit Kinhikar (Secretary), and Adv. Munidhar Bawankar (Treasurer) and other participating advocates. The program aimed to highlight the growing role of Artificial Intelligence (AI) in the legal profession.</p>
<p>Dr. Paluck Sharma and Ms. Vishakha Sakharkar, Assistant Professor, Faculty of Law at Kalinga University, delivered the expert session. They discussed the application of artificial intelligence in legal research, the use of predictive analytics in litigation, automation in legal drafting, and the ethical and regulatory challenges linked to the use of AI in the justice delivery system. Advocates were encouraged to use AI tools to increase their working efficiency. The session also addressed the topic Artificial Intelligence and Its Misuse: Legal Challenges and the Role of the Information Technology Act, 2000 (India), focusing on the legal concerns arising from the misuse of AI technologies.</p>`,
  }),
  record({
    id: 900041,
    slug: "icssa-2026",
    date: "12 Mar, 2026",
    displayDate: "12–13 Mar, 2026",
    heading: "2nd International Conference on Climate Change, Sustainable Development, and Smart Agriculture (ICSSA - 2026)",
    shortPara: "Our Department of Zoology successfully organised the two-day International Conference to discuss environmental challenges and sustainable solutions.",
    dept: DEPT.science,
    photoCount: 5,
    content: `<p>Our Department of Zoology successfully organised the two-day International Conference on Climate Change, Sustainable Development, and Smart Agriculture (ICSSA-2026). Scientists, academicians, researchers, and students from across India and abroad actively participated in the conference.</p>
<p>Chief Guest Shri Sunil Mishra, IFS, Nodal Officer, Chhattisgarh State Centre for Climate Change, addressed that climate change requires changes in personal lifestyle and consumption patterns, and misuse of national resources should be avoided to maintain ecological balance. Shri Mishra also highlighted the impact of global conflicts on natural resources and schemes implemented by the Government of Chhattisgarh to mitigate climate change. Guest of Honour Mrs. Samanti Sarkar, Scientist &lsquo;F&rsquo; and Head, Meteorological Centre, Raipur, spoke about the role of the India Meteorological Department (IMD) in supporting agriculture through weather forecasting, climate services, and early warning systems that help farmers make informed decisions.</p>
<p>A total of 166 research papers, through oral and poster forms, were presented on various themes. The conference received financial support from the Ministry of Earth Sciences (MoES), the Anusandhan National Research Foundation (ANRF), and the Chhattisgarh State Centre for Climate Change. Academic collaboration was provided by knowledge partners Shaheed Mahendra Karma Vishwavidyalaya Bastar, Wilson College Mumbai, and Microbiologists Society India, while Sunrek and Wildlife Acoustics supported the event as corporate partners.</p>
<p>The valedictory ceremony was graced by the Chief Guest, Shri Gurunathan N., IFS, Conservator of Forests (Climate Change), Chhattisgarh State Centre for Climate Change, and Dr. Sanjay Arora, Registrar, Gurugram University, as the Guest of Honour. It concluded with the announcement of the Best Oral and Poster Presentation Awards, followed by the vote of thanks.</p>`,
  }),
  record({
    id: 900042,
    slug: "expert-session-on-how-to-pitch-for-your-start-up",
    date: "12 Mar, 2026",
    heading: "An Expert Session on &ldquo;How to Pitch for Your Start-Up&rdquo;",
    shortPara: "We organised an informative session on &ldquo;How to Pitch for Your Start-Up&rdquo; delivered by public speaking coach Mr. Manav Gupta.",
    dept: DEPT.commerceManagement,
    photoCount: 3,
    content: `<p>We organised an informative session on &ldquo;How to Pitch for Your Start-Up&rdquo; delivered by public speaking coach Mr. Manav Gupta. It was organised by the Young Indians in collaboration with the Faculty of Commerce and Management. The session was conducted as part of Bharat Entrepreneurship Week, an initiative supported by the Confederation of Indian Industry to promote entrepreneurship among young students.</p>
<p>Mr. Manav Gupta shared essential tips for explaining a business concept, identifying problems and their solutions, and confidently presenting ideas to investors. He also highlighted the importance of having good communication skills and maintaining appropriate body language. More than 60 students from the Management, Journalism, and Pharmacy departments attended the session. It helped them understand the basic elements of a start-up pitch and encouraged them to develop new business ideas.</p>`,
  }),
  record({
    id: 900043,
    slug: "launch-of-we-smriti-3-0",
    date: "08 Mar, 2026",
    heading: "Launch of WE स्मृति 3.0 on International Women&rsquo;s Day",
    shortPara: "We organised the online launch of the magazine &ldquo;WE स्मृति 3.0&rdquo; on International Women&rsquo;s Day.",
    photoCount: 2,
    content: `<p>The IEEE Women in Engineering (WIE) Madhya Pradesh Section, in collaboration with the IEEE Kalinga University Student Branch, organised the online launch of the magazine &ldquo;WE स्मृति 3.0&rdquo; on International Women&rsquo;s Day. The event began with a welcome address by Mr. Piyush Srivastava, Chairperson of the IEEE Kalinga University Student Branch, who highlighted the significance of International Women&rsquo;s Day and the role of IEEE Women in Engineering (WIE) in promoting diversity, inclusion, and opportunities for women in engineering and technology. Ms. Simpi Kumari, Chairperson of the IEEE Kalinga University Student Branch Women in Engineering Affinity Group, highlighted the importance of uplifting women&rsquo;s leadership, confidence, and participation in engineering, innovation, and professional growth.</p>
<p>This edition received 213 articles from contributors across India and abroad, including students, educators, professionals, and homemakers on themes such as Healthy Life, Stress Management, Positivity, Creative Thinking, and &ldquo;Me Hours.&rdquo; The publication was led by Chief Editor Dr. Vijayalaxmi, with Dr. Anita Verma and Mr. Abhishek Kumar Gupta as Editors, supported by the Student Editorial Team.</p>`,
  }),
  record({
    id: 900044,
    slug: "seminar-on-cyber-law-and-digital-evidence-sambalpur",
    date: "28 Feb, 2026",
    heading: "Seminar on Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence at District Court, Sambalpur",
    shortPara: "We organised a Seminar on &ldquo;Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence&rdquo; at the District Court, Sambalpur.",
    dept: DEPT.law,
    photoCount: 4,
    content: `<p>We organised a Seminar on &ldquo;Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence&rdquo; at the District Court, Sambalpur. The seminar was conducted within the court premises with the support of the Advocates Association and witnessed active participation from a large number of advocates, and was honoured by Pradeep Kumar Bohidar (President), Adv. Pradyot Kumar Sharma (Secretary) and Adv. Mahendra Badhei (Joint Secretary).</p>
<p>The session was addressed by Mrs. Ekta Chandrakar, Assistant Professor, Faculty of Law, who discussed digital offences, regulatory mechanisms, and the evidentiary significance of electronic records. A detailed discussion was held on the legal framework governing cybercrimes and the admissibility of digital evidence. ${lawSeminarClosing}</p>`,
  }),
  // ---- Sheet 20.11.2026 ----
  record({
    id: 900002,
    slug: "nba-accreditation-for-mba-program",
    date: "16 May, 2026",
    heading: "Kalinga University Achieves NBA Accreditation for MBA Program",
    shortPara: "We achieved a major academic milestone as our MBA Program has received NBA accreditation.",
    dept: DEPT.commerceManagement,
    photoCount: 2,
    content: `<p>We achieved a major academic milestone as our Master of Business Administration (MBA) Program has received NBA accreditation. Through a rigorous evaluation process carried out by different teams, various academic and institutional parameters were assessed, including curriculum design, teaching-learning process, faculty experience and their achievements, research and innovation, student performance, placement track record, infrastructure, governance, and implementation of Outcome-Based Education (OBE).</p>
<p>The leaders of the University congratulated the Internal Quality Assurance Cell (IQAC), Department of Management, faculty members, students, alumni, industry collaborators, and administrative staff for their dedication towards achieving the NBA accreditation.</p>
<p>The MBA program at Kalinga University is designed to provide students with experiential learning opportunities through internships, case studies, live projects, industrial visits, workshops, and seminars. Students develop ethical values, analytical abilities, and leadership skills required in the competitive business environment.</p>`,
  }),
  record({
    id: 900003,
    slug: "training-session-on-group-discussion-and-personal-interview",
    date: "25 Apr, 2026",
    heading: "Training Session on Group Discussion &amp; Personal Interview",
    shortPara: "We organised a Training Session on Group Discussion &amp; Personal Interview.",
    photoCount: 3,
    content: `<p>We organised a Training Session on Group Discussion &amp; Personal Interview in which more than 120 students participated, including final-year students, recent graduates, and aspirants preparing for competitive exams such as CAT and MAT. The session was conducted by Mr. Saurabh Banwar, Manager, Career and Corporate Resource Centre (CCRC) and Sr. Corporate Trainer, Kalinga University.</p>
<p>The insightful session aimed to address a critical gap among students, i.e. the ability to express their ideas and knowledge with clarity, confidence, and structured interviews. A live Group Discussion and Personal Interview round was conducted to enable students to understand how to think and respond confidently in real-time, maintain proper body language and posture, listen actively, manage nervousness, and communicate effectively.</p>
<p>The session was further carried out by Mr. Narendra Dewangan, Director, Best Computer Institute; Ms. Indu Sahu, Computer Trainer, Best Computer Institute; Ms. Disha Thakur, Asst. Professor, Shri Chandulal Medical College, Bhilai; and Mr. Javed Hussain, Director, Sayna Commerce Coaching.</p>`,
  }),
  record({
    id: 900004,
    slug: "mou-with-conceive-research-and-centre",
    date: "25 Apr, 2026",
    heading: "MoU Signed with Conceive Research and Centre (OPC) Private Limited",
    shortPara: "We signed an MoU with Conceive Research and Centre (OPC) Private Limited.",
    photoCount: 1,
    content: `<p>We signed an MoU with Conceive Research and Centre (OPC) Private Limited. The MoU was signed by Dr. Sandeep Gandhi, Registrar, Kalinga University and Mr. Pritam Chatterjee, Director of Conceive Research and Centre (OPC) Private Limited and Chief Embryologist.</p>
<p>Key areas of collaboration include hands-on exposure to IVF laboratory protocols, ART bank operations, embryo culture techniques and cryostorage procedures, technical training sessions on ICSI, vitrification, embryo biopsy, and quality control in reproductive laboratories, joint projects exploring reproductive biotechnology, gamete/embryo cryopreservation, and fertility preservation technologies, and knowledge sharing between university faculty and industry embryologists.</p>
<p>Our students will gain invaluable practical experience in one of the most advanced fertility research facilities in Chhattisgarh. It will help them build technical competence, professional confidence, and industry awareness.</p>`,
  }),
  record({
    id: 900005,
    slug: "earth-day-celebration-2026",
    date: "22 Apr, 2026",
    heading: "Earth Day Celebration 2026",
    shortPara: "An Earth Day celebration was organised on the theme &ldquo;Our Power, Our Planet&rdquo;.",
    dept: DEPT.science,
    photoCount: 5,
    content: `<p>The Internal Quality Assurance Cell (IQAC), in collaboration with the Department of Zoology, organised an Earth Day celebration on the theme &ldquo;Our Power, Our Planet&rdquo; in association with the Ministry of Earth Sciences, Government of India. The program was inaugurated by Dr. Vijayalaxmi, Director, IQAC, in the presence of Deans, Heads of Departments, faculty members, and student volunteers.</p>
<p>The event featured a series of activities, including a Painting Competition, a Slogan Writing Competition, a Pledge-Taking Ceremony and Certificate Distribution, and a Tree Plantation Drive. On this occasion, Dr. R. Shridhar, Vice Chancellor of Kalinga University, highlighted the importance of environmental awareness and encouraged participants to adopt sustainable practices in their daily lives. Dr. Manoj Singh, Head of the Department of Zoology, Faculty of Science, also addressed the participants and encouraged everyone to take collective responsibility towards protecting the environment.</p>
<p>More than 40 participants took part in the Painting and Slogan Writing Competitions, which were evaluated by the jury members, Dr. Shraddha Verma, Dean, Faculty of Education, and Dr. Shilpi Bhattacharya, Dean, Faculty of Arts and Humanities. The celebration concluded with an interactive feedback session, followed by the certificate distribution ceremony.</p>`,
  }),
  record({
    id: 900006,
    slug: "seminar-on-cyber-law-and-digital-evidence-bilaspur",
    date: "17 Apr, 2026",
    heading: "Seminar on Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence at District Court, Bilaspur",
    shortPara: "We organised a Seminar on &ldquo;Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence&rdquo; at the District Court, Bilaspur.",
    dept: DEPT.law,
    photoCount: 3,
    content: `<p>We organised a Seminar on &ldquo;Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence&rdquo; at the District Court, Bilaspur. The seminar witnessed active participation from a large number of practising advocates and was graced by the Honourable District Judge, Adv. Dauram Chandravanshi &ndash; President, Adv. Ravi Pandey &ndash; Secretary, Adv. P. R. Shrivas &ndash; Treasurer, Adv. Rakesh Chaubey &ndash; Library Secretary, Adv. Shailesh Kumar Ketarap &ndash; I District &amp; Additional Sessions Judge, Adv. Lavkesh Pratap &ndash; Special Judge, Adv. Venseslas Toppo &ndash; District and Add Sessions Judge, II F.T.S.C (POCSO), Adv. Vijendra Sonwani &ndash; XI District &amp; Additional Sessions Judge, Bilaspur, and more.</p>
<p>The expert session was delivered by Ms. Ekta Chandrakar, Assistant Professor, Faculty of Law, who discussed important legal provisions, recent judicial developments, and the practical aspects of digital evidence in the justice delivery system. ${lawSeminarClosing}</p>`,
  }),
  record({
    id: 900007,
    slug: "mou-with-zee-institute-of-creative-art-bhubaneswar",
    date: "08 Apr, 2026",
    heading: "MoU Signed with Zee Institute of Creative Art, Bhubaneswar",
    shortPara: "Kalinga University signed an MoU with Zee Institute of Creative Art (ZICA), Bhubaneswar.",
    photoCount: 1,
    content: `<p>Kalinga University, Naya Raipur, Chhattisgarh, India, has signed a Memorandum of Understanding (MoU) with Zee Institute of Creative Art (ZICA), Bhubaneswar, to expand creative career opportunities for students. The agreement aims to facilitate two specialisations, i.e., Bachelor of Vocation (B.Voc) programs in Animation and VFX in Fashion Technology.</p>
<p>The agreement was formally signed by Mr. Pramod Kumar Panda, Director, ZICA Bhubaneswar, and Dr. Sandeep Gandhi, Registrar, Kalinga University, in the presence of Mr. Kalicharan Sahu, Centre Head, ZICA Bhubaneswar, and Mr. Abhishek Sharma, Director Admissions, Kalinga University.</p>
<p>Under this collaboration, ZICA Bhubaneswar will provide expert mentorship, real-world exposure, and access to the latest tools and technologies used in animation, VFX, and fashion industries. It will enable students to gain practical insights, build strong portfolios, and enhance their employability in a highly demanding sector.</p>`,
  }),
  record({
    id: 900008,
    slug: "mou-with-hebei-international-studies-university-china",
    date: "02 Apr, 2026",
    heading: "MoU Signed with Hebei International Studies University, China",
    shortPara: "Kalinga University signed an MoU with Hebei International Studies University, China.",
    photoCount: 3,
    content: `<p>Kalinga University, Naya Raipur, Chhattisgarh, India, has signed a Memorandum of Understanding (MoU) with Hebei International Studies University, China, to promote academic and research collaboration between the two institutions.</p>
<p>The MoU was signed by Academician Sun Jianzhong, President and Rector, Hebei International Studies University, China and Dr. Sandeep Gandhi, Registrar, Kalinga University, in the presence of other representatives. Through this collaboration, both institutions will benefit from student exchange programs and collaborative activities, including conferences, seminars, workshops, and curriculum development.</p>`,
  }),
  record({
    id: 900009,
    slug: "icsdgf-2026",
    date: "31 Mar, 2026",
    displayDate: "31 Mar – 01 Apr, 2026",
    heading: "International Conference on &ldquo;Sustainable Development towards a Greener Future (ICSDGF-2026)&rdquo;",
    shortPara: "The two-day International Conference encouraged participants to contribute towards a sustainable future.",
    dept: DEPT.technology,
    photoCount: 4,
    content: `<p>The Faculty of Technology organised a two-day International Conference on &ldquo;Sustainable Development towards a Greener Future (ICSDGF-2026)&rdquo;. Chief Guest Prof. Rajeev Prakash, Director of the Indian Institute of Technology Bhilai, inaugurated the conference. The keynote speaker, Dr. Ajay Tripathi, Professor and Head of Mechanical Engineering at Government Engineering College Raipur, discussed the use of thermal drones and solar monitoring software to capture images for maintenance needs for efficient operation.</p>
<p>The technical sessions, held in a hybrid format, featured academicians, professors, technology experts, industry professionals, and research scholars from India and abroad. A total of 600 research papers were received for the conference, out of which 260 were selected and presented during technical sessions. Selected research papers will be published in the Taylor and Francis journal and other Scopus-indexed journals.</p>
<p>The conference was organised with the support and collaboration of various academic institutions, industries, organisations, and government bodies, including NABARD; Anusandhan National Research Foundation; Chhattisgarh Council of Science and Technology; UltraTech Cement; Government Engineering College, Raipur; KIPM Technical Campus, Gorakhpur, and other partners. Dr. M. L. Agarwal &ndash; Additional Director, Technical Education Department, Chhattisgarh, delivered the valedictory address.</p>`,
  }),
  record({
    id: 900010,
    slug: "seminar-on-cyber-law-and-digital-evidence-kurud",
    date: "27 Mar, 2026",
    heading: "Seminar on Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence at Civil Court, Kurud",
    shortPara: "We organised a Seminar on &ldquo;Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence&rdquo; at the Civil Court, Kurud.",
    dept: DEPT.law,
    photoCount: 2,
    content: `<p>We organised a Seminar on &ldquo;Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence&rdquo; at the Civil Court, Kurud. The seminar witnessed active participation from a large number of practising advocates and was graced by the Honourable Adv. Radheshyam, Additional District &amp; Sessions Judge, Adv. Rajat Kumar Nisla, Civil Judge (Senior Division), Adv. Nilesh Baghel, Civil Judge (Junior Division), Adv. Ramesh Pandey, President, Bar Association; Adv. L. P. Goswami, Patron, Bar Association; Adv. Naresh Digre, Vice President, Bar Association; Adv. Yashwant Sahu, Secretary, Bar Association.</p>
<p>The session was addressed by Ms. Saloni Tyagi, HoD, Faculty of Law, who discussed statutory provisions governing cyber law, the legal framework surrounding digital evidence, procedures for collection and preservation of electronic records, admissibility of digital evidence in courts, and recent judicial developments in this domain. ${lawSeminarClosing}</p>`,
  }),
  record({
    id: 900011,
    slug: "seminar-on-cyber-law-and-digital-evidence-korba",
    date: "24 Mar, 2026",
    heading: "Seminar on Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence at District Court, Korba",
    shortPara: "We organised a Seminar on &ldquo;Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence&rdquo; at the District Court, Korba.",
    dept: DEPT.law,
    photoCount: 3,
    content: `<p>We organised a Seminar on &ldquo;Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence&rdquo; at the District Court, Korba. The seminar witnessed active participation from a large number of practising advocates and was graced by Honourable Mr. Gopi Kaushiq, Election Officer; Adv. Ravindra Kumar Parashar, Member of State Bar Council; Adv. Ganesh Kuldeep, President, Bar Council; Adv. Nutan Singh Thakur, Secretary, Bar Council and Sabhapati, Nagar Nigam Korba; Adv. Anish Saxena, Vice President, Bar Council; Adv. Ashwaq Ahmed, Senior Advocate; and Mr. Ashok Kumar Tiwari, Member of State Bar Council.</p>
<p>The session was addressed by Mrs. Ekta Chandrakar, Assistant Professor, Faculty of Law, who discussed statutory provisions governing intellectual property laws, arbitration frameworks, mediation processes, drafting of arbitration clauses, enforceability of arbitral awards, and recent judicial developments. ${lawSeminarClosing}</p>`,
  }),
  record({
    id: 900012,
    slug: "seminar-on-bharatiya-nyaya-sanhita-manendragarh",
    date: "24 Mar, 2026",
    heading: "Seminar on &ldquo;Bharatiya Nyaya Sanhita (BNS) and its Practical Implications in the Criminal Justice System&rdquo;",
    shortPara: "We organised a seminar on &ldquo;Bharatiya Nyaya Sanhita (BNS)&rdquo; at the Session Court, Manendragarh.",
    dept: DEPT.law,
    photoCount: 1,
    content: `<p>We organised a seminar on &ldquo;Bharatiya Nyaya Sanhita (BNS) and its Practical Implications in the Criminal Justice System&rdquo; at the Session Court, Manendragarh. The seminar witnessed active participation from a large number of practising advocates and was graced by the Honourable President, Mr. Surya Prakash Singh; Vice President, Mr. Uttam Kumar Singh; Vice President, Ms. Meena Singh; and Joint Secretary, Ms. Netra Bindu Jha.</p>
<p>The session was addressed by Ms. Chitika Malhotra, Assistant Professor, Faculty of Law, who discussed key provisions of the Bharatiya Nyaya Sanhita (BNS), its structural changes from the Indian Penal Code (IPC), newly introduced offences, revised definitions, and its impact on criminal law practice. The session also covered practical aspects such as interpretation of provisions, procedural coordination with allied laws, and challenges faced by advocates during the transition from IPC to BNS. ${lawSeminarClosing}</p>`,
  }),
  record({
    id: 900013,
    slug: "seminar-on-cyber-law-and-digital-evidence-bemetara",
    date: "24 Mar, 2026",
    heading: "Seminar on Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence at District Court, Bemetara",
    shortPara: "We organised a Seminar on &ldquo;Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence&rdquo; at the District Court, Bemetara.",
    dept: DEPT.law,
    photoCount: 3,
    content: `<p>We organised a Seminar on &ldquo;Cyber Law &amp; Digital Evidence and Admissibility of Digital Evidence&rdquo; at the District Court, Bemetara. The seminar witnessed active participation from a large number of practising advocates and was graced by the Honourable District Judge, Adv. Saroj Nandan Das, Additional District &amp; Sessions Judge (First), Adv. Devendra Kumar, Additional District &amp; Sessions Judge, Adv. Sakshi Dixit, and Chief Judicial Magistrate Adv. Mohit Singh.</p>
<p>The session was addressed by Ms. Vishakha Sakharkar, Assistant Professor, Faculty of Law, who discussed statutory provisions governing cyber law, the legal framework surrounding digital evidence, procedures for collection and preservation of electronic records, admissibility of digital evidence in courts, and recent judicial developments in this domain. ${lawSeminarClosing}</p>`,
  }),
  record({
    id: 900014,
    slug: "workshop-on-practical-ai-tools-for-modern-educators",
    date: "23 Mar, 2026",
    displayDate: "23–30 Mar, 2026",
    heading: "7-Day Online Workshop on &ldquo;Practical AI Tools for Modern Educators&rdquo;",
    shortPara: "The Faculty of Education at Kalinga University successfully organised a 7-Day Online Workshop.",
    dept: DEPT.education,
    photoCount: 2,
    content: `<p>The Faculty of Education at Kalinga University successfully organised a 7-Day Online Workshop on &ldquo;Practical AI Tools for Modern Educators&rdquo;. A total of 135 registrations were received from educators, research scholars, and students. The program featured Ms. Sweedal D Costa (Educator, Content Strategist, and Founder of &lsquo;Hack the Classroom&rsquo;) as the primary Resource Person.</p>
<p>Teachers from prestigious institutions such as Rajkumar College, Prestige Public School Pune, Bharatmāta School, Delhi Public School (DPS), and Krishna Public School (KPS) actively participated. The workshop was successfully coordinated by Dr. Harsha Sharma under the guidance of Dr. Shraddha Verma, Dean, Faculty of Education.</p>
<h3>Over the seven days, sessions covered:</h3>
<ul>
  <li><strong>AI Foundations &amp; Research:</strong> Including tools like <strong>NotebookLM</strong> and AI-based research assistance.</li>
  <li><strong>Creative Content:</strong> Utilising <strong>Canva</strong> for Education, <strong>Suno</strong> for music, and digital resources for children.</li>
  <li><strong>Gamification &amp; Engagement:</strong> Using platforms like <strong>Flippity</strong> and <strong>Classroom Screen</strong>.</li>
  <li><strong>Productivity &amp; Automation:</strong> Mastering slide automation with <strong>Gamma</strong> and <strong>Napkin</strong>, and overall workflow automation.</li>
</ul>`,
  }),
  // ---- 2025 events ("Events - Website - 2025" sheet), newest first ----
  record({
    id: 902001,
    slug: "international-e-content-competition-2025",
    date: "23 Dec, 2025",
    heading: "International E-Content Competition 2025",
    shortPara: "In collaboration with CIET-NCERT, New Delhi, we successfully organised the International E-Content Competition 2025 titled &ldquo;From Chalkboard to Screen: Inspiring Digital Education&rdquo;.",
    dept: DEPT.education,
    photoCount: 4,
    imgDir: IMG_2025,
    content: `<p>In collaboration with CIET-NCERT, New Delhi, the Faculty of Education successfully organised the International E-Content Competition 2025 titled From Chalkboard to Screen: Inspiring Digital Education. In alignment with NEP 2020 and United Nations Sustainable Development Goals (SDGs), the objective of the competition was to encourage the integration of information and communication technologies in education. Over 55 participants were present from various educational institutions. A wide range of e-content was submitted, including video lessons, digital presentations, interactive modules, and innovative instructional materials. These were evaluated by Dr. Harsha Patil, Professor, Faculty of Education, based on predefined criteria. First Prize was awarded to Dr. Reema Dewangan, Assistant Professor, St. Thomas College, Bhilai, for her e-content titled &ldquo;Legends and Personalities&rdquo;, along with a cash prize of INR 3,000/-. Second Prize was secured by Mr. Suraj Kumar, Research Scholar, Pt. Ravishankar Shukla University, Raipur, who received a cash prize of INR 2,000/-. The programme was coordinated by Dr. Saroj Nayyar, Assistant Professor, Faculty of Education, and the result declaration ceremony was conducted by Prof. Shraddha Verma, Dean, Faculty of Education.</p>`,
  }),
  record({
    id: 902002,
    slug: "one-day-masterclass-on-operational-excellence-with-six-sigma-2025",
    date: "28 Nov, 2025",
    heading: "One-day Masterclass on &ldquo;Operational Excellence with Six Sigma&rdquo;",
    shortPara: "The CCRC of Kalinga University successfully organised a one-day Masterclass with an aim to provide practical knowledge on quality improvement and cost-efficiency.",
    unit: "CCRC",
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>The Career and Corporate Resource Centre (CCRC) of Kalinga University successfully organised a one-day Masterclass on &ldquo;Operational Excellence with Six Sigma&rdquo; with an aim to provide participants with practical knowledge on quality improvement and cost-efficiency. The session began with a lamp lighting ceremony followed by the introductory speech by Dr. R. Sridhar, who highlighted the University&rsquo;s strong focus on industry-aligned education. Mr. Pankaj Tiwari, Director, CCRC, outlined the agenda of the masterclass, and the technical session was led by by Mr. Subodh Jain, a Lean Six Sigma Master Black Belt with 30 years of industry experience. He covered major topics such as Six Sigma Belts and Certification Process, Motorola Case Study, Lean Principles, 3M Model, 7 Q/C Tools, Certification Evaluation Test, and more. The day concluded with a Valedictory Ceremony, and all participants were awarded the Six Sigma Yellow Belt Certification.</p>`,
  }),
  record({
    id: 902003,
    slug: "science-working-model-competition-4-0-2025",
    date: "22 Nov, 2025",
    heading: "Science Working Model Competition 4.0",
    shortPara: "To encourage young scientific minds and innovators, we organised the Science Working Model Competition 4.0 at Kalinga University, in which students from different schools participated.",
    photoCount: 7,
    imgDir: IMG_2025,
    content: `<p>To encourage young scientific minds and innovators, we organised the Science Working Model Competition 4.0 at Kalinga University, in which students from different schools participated. The event saw an enthusiastic participation from over 40 schools, in which 400 students participated in groups and presented 80 working scientific models. The event was inaugurated by Dr. Sandeep Gandhi, Registrar, Kalinga University, who praised the original and future-ready ideas of students. Expert faculty members from the University evaluated their models, after which the winning models were awarded with cash prizes and certificates. &ldquo;Smart and Secure Multimedia ATM&rdquo; by Davara International School, won the Science Genius Award with INR 15,000; &ldquo;Solar Sanitation Kit for Women &amp; Child Hygiene&rdquo; by Holy Cross Convent Senior Secondary School won the Young Inventor Award with INR 12,000; and &ldquo;ReHume Gen&rdquo; by Nuvoco Public School won the Best Idea in Action Award with INR 10,000. Students expressed that their overall experience was inspiring and motivating.</p>`,
  }),
  record({
    id: 902004,
    slug: "5th-convocation-ceremony-2025",
    date: "12 Nov, 2025",
    heading: "5th Convocation Ceremony 2025",
    shortPara: "We celebrated another milestone in our journey as the Honourable Governor of Chhattisgarh, Shri Ramen Deka, graced our 5th Convocation Ceremony.",
    unit: "DSW",
    photoCount: 6,
    imgDir: IMG_2025,
    content: `<p>We celebrated another milestone in our journey as the Honourable Governor of Chhattisgarh, Shri Ramen Deka, graced our 5th Convocation Ceremony, making it a proud moment for Kalinga University. In the ceremony, the degrees were provided to diploma, graduate, postgraduate, and PhD students of the University. The convocation was also attended by Shri Tank Ram Verma, Minister of Revenue and Disaster Management, Rehabilitation and Higher Education, Government of Chhattisgarh and Professor Vijay Kumar Goyal, Chairman, Chhattisgarh Private University Regulatory Commission. Students, professors, and the University&rsquo;s leaders marked their presence on this special occasion. Ministers addressed the hard work of all students and emphasised the importance of innovation, skill development, and research-based learning in the modern education system. Degrees were awarded to all the eligible participants by the guests, followed by the vote of thanks by Dr. Sandeep Gandhi, Registrar of the University.</p>`,
  }),
  record({
    id: 902005,
    slug: "ideathon-5-0-2025",
    date: "04 Nov, 2025",
    displayDate: "04–05 Nov, 2025",
    heading: "Ideathon 5.0",
    shortPara: "We successfully organised Ideathon 5.0, where students under Category A - Schools and Category B - Colleges and Universities pitched their impactful business ideas.",
    dept: DEPT.commerceManagement,
    photoCount: 10,
    imgDir: IMG_2025,
    content: `<p>The Faculty of Commerce &amp; Management of Kalinga University successfully organised Ideathon 5.0, where students under Category A - Schools and Category B - Colleges and Universities pitched their impactful business ideas across various sectors. The inauguration and valedictory events were graced by dignitaries of Kalinga University and popular businesses. The jury members evaluated students&rsquo; business plans based on originality, feasibility, and potential impact. In Category A, the winner was Farm2Future from Sairam Vidyalaya Senior Secondary School, who received a cash prize of Rs 25,000. In Category B, the winner was The Visioners from Maharaja Agrasen International College, who received Rs 25,000. In both categories, students also received second, third, fourth, and Business with Potential prizes. The event was well-coordinated by the faculty members.</p>`,
  }),
  record({
    id: 902006,
    slug: "a-guest-lecture-on-how-to-start-a-business-start-up-and-bootstrapped-2025",
    date: "07 Oct, 2025",
    heading: "A Guest Lecture on &ldquo;How to Start a Business (Start-up and Bootstrapped)?&rdquo;",
    shortPara: "The Marketing Club - Marcadeo organised an inspiring Guest Lecture aimed at encouraging students to establish their own ventures.",
    dept: DEPT.commerceManagement,
    photoCount: 6,
    imgDir: IMG_2025,
    content: `<p>The Marketing Club - Marcadeo of our Faculty of Commerce and Management organised an inspiring Guest Lecture on &ldquo;How to Start a Business (Start-up and Bootstrapped)?&rdquo; The session aimed to encourage students to establish their own ventures. The session was delivered by Ms. Srishti Tanwani, Co-Founder and CEO of Indo Era, a global fashion brand. She shared her entrepreneurial journey and guided students on how they can begin their own startup business through innovative ideas and strategic planning. Her powerful session motivated students to take calculated risks and steps to transform their ideas into profitable businesses.</p>`,
  }),
  record({
    id: 902007,
    slug: "maharishi-valmiki-jayanti-celebration-2025",
    date: "07 Oct, 2025",
    heading: "Maharishi Valmiki Jayanti Celebration",
    shortPara: "&ldquo;From Sage to Script: The Legacy of Maharishi Valmiki&rdquo; - the event was organised by the Internal Quality Assurance Cell (IQAC) of the University.",
    unit: "IQAC",
    photoCount: 6,
    imgDir: IMG_2025,
    content: `<p>&ldquo;From Sage to Script: The Legacy of Maharishi Valmiki&rdquo;, the event was organised by the Internal Quality Assurance Cell (IQAC) of the University in collaboration with the Department for the Welfare of SC/ST/OBC, Government of NCT of Delhi. It aimed to honour the life and teachings of Sage Valmiki, in which students and faculty members actively participated through recitations, speeches, and cultural performances. Dr. Sandeep Gandhi, Registrar, Kalinga University, addressed the transformative journey of Maharishi Valmiki in his speech and encouraged students to adopt Valmiki&rsquo;s teachings and values, such as truth, compassion, and self-discipline, in their lives. The program was coordinated by Dr. Vijaya Laxmi Biradar, Director, IQAC and other faculty members.</p>`,
  }),
  record({
    id: 902008,
    slug: "cleanliness-campaign-by-our-nss-unit-2025",
    date: "30 Sep, 2025",
    heading: "Cleanliness Campaign by our NSS Unit",
    shortPara: "A cleanliness campaign was organised by NSS volunteers on the occasion of Swachh Bharat Day and the birth anniversary of the Father of the Nation, Mahatma Gandhi.",
    unit: "NSS",
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>A cleanliness campaign was organised by the National Service Scheme (NSS) unit of Kalinga University on the occasion of Swachh Bharat Day and the birth anniversary of the Father of the Nation, Mahatma Gandhi. The program was conducted under the supervision of Dr. Harsha Sharma, NSS Program Officer. The objective of this campaign was to make the environment clean, green, and healthy across the University campus and to spread awareness about the importance of cleanliness for a better future among students. Our NSS volunteer students successfully organised this drive by performing activities like cleaning the campus and collecting garbage, and  Dr. Harsha mentioned that &lsquo;Cleanliness is not just a personal necessity, but a social responsibility&rsquo;.</p>`,
  }),
  record({
    id: 902009,
    slug: "cyber-security-extravaganza-2025",
    date: "26 Sep, 2025",
    displayDate: "26–27 Sep, 2025",
    heading: "Cyber Security Extravaganza 2025",
    shortPara: "In collaboration with the IEEE Education Society MP Section, the event was successfully organised for students of Classes 8 to 12 to educate them about potential cybercrimes.",
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>The IEEE Kalinga University Student Branch, in collaboration with the IEEE Education Society MP Section, successfully organised &ldquo;Cybersecurity Extravaganza 2025&rdquo;. This event was specifically designed for students in Classes 8 to 12, and over 200 students from various schools participated. Dr. Vijayalaxmi Biradar, Chair of the EA IEEE MP Section, raised the awareness of cyber threats in today&rsquo;s digital age in her speech. The Chief Guest, Mr. Nishith Agrawal, DSP, Cyber Cell Raipur, shared the importance of cybersecurity and shared real-life cyber fraud cases that occurred in nearby areas, which made students understand the type of cybercrimes that can happen to them. He also guided them on how to identify early threats and take immediate action in case they are trapped. Students were also informed about the official cybercrime websites and important helpline numbers. The event concluded with a certificate distribution ceremony.</p>`,
  }),
  record({
    id: 902010,
    slug: "film-screening-2025",
    date: "25 Sep, 2025",
    heading: "Film Screening",
    shortPara: "We successfully organised the screening of the National Award-winning film &ldquo;चलो जीते हैं&rdquo;, which was focused on value-based learning in teaching.",
    photoCount: 2,
    imgDir: IMG_2025,
    content: `<p>Under the guidance of the National Council for Teacher Education (NCTE) and the Department of School Education &amp; Literacy, Ministry of Education, Government of India, our Faculty of Education successfully organised the screening of the National Award-winning film &ldquo;चलो जीते हैं&rdquo;. Inspired by the true events, it motivated the B.Ed. students with value-based learning as they learnt the importance of ethics, empathy, and social responsibility in teaching.</p>`,
  }),
  record({
    id: 902011,
    slug: "state-level-nss-foundation-day-celebrations-2025",
    date: "24 Sep, 2025",
    heading: "State-Level NSS Foundation Day Celebrations",
    shortPara: "The State Level National Service Scheme (NSS) Foundation Day and Felicitation Ceremony was organised at Pandit Deendayal Upadhyay Auditorium, Raipur.",
    unit: "NSS",
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>The State-Level National Service Scheme (NSS) Foundation Day and Felicitation Ceremony was organised at the Pandit Deendayal Upadhyay Auditorium, Raipur. Honourable Chief Minister of Chhattisgarh, Shri Vishnudev Sai, addressed the volunteers, saying that every work done beyond personal interest is national service and also motivated them to actively contribute towards education, environmental protection, health, and social development. NSS volunteers from our University participated with great enthusiasm, and they even attracted everyone's attention with their energy and spirit of service. They also grab the audience&rsquo;s attention through a Chhattisgarhi dance performance. On this occasion, Chhattisgarh&rsquo;s Chief Minister Shri Vishnu Deo Sai released the NSS magazine 'Samarpan' and honoured the volunteers and officers who did excellent work. Kalinga University not only excels in academics, but we also lead in social and community services.</p>`,
  }),
  record({
    id: 902012,
    slug: "international-conference-on-chhattisgarh-2047-transforming-education-through-2025",
    date: "19 Sep, 2025",
    displayDate: "19–20 Sep, 2025",
    heading: "International Conference on &ldquo;Chhattisgarh@2047: Transforming Education through Sustainability, Inclusion, Innovation &amp; Indian Knowledge Systems&rdquo;",
    shortPara: "The Faculty of Education organised a two-day international conference on Chhattisgarh@2047 in which keynote speakers from various National and International institutes shared valuable insights.",
    dept: DEPT.education,
    photoCount: 7,
    imgDir: IMG_2025,
    content: `<p>The Faculty of Education organised a two-day international conference on &ldquo;Chhattisgarh@2047: Transforming Education through Sustainability, Inclusion, Innovation &amp; Indian Knowledge Systems&rdquo;. Scholars, policymakers, educators, and speakers from Morocco, Kenya, Germany, and several Indian states, including Karnataka, Uttar Pradesh, Bihar, West Bengal, Gujarat, Andhra Pradesh, Chhattisgarh and many more, participated. The conference was inaugurated in the presence of Chief Guest Prof. Pradeep Mishra, Director - Centre for Policy Research in Higher Education (CPRHE), National Institute of Educational Planning and Administration (NIEPA), Ministry of Education, New Delhi and the Vice-Chancellor, Director General, Registrar, Dean Academic Affairs, and Director IQAC of Kalinga University. Keynote speakers from various National and International institutes shared valuable insights. Among 200 participants, 150 gave paper presentations, and the select papers will appear in UGC CARE/Scopus-indexed journals and an edited international volume. The conference was successful with the guidance of Dr. Shraddha Verma and the support of other faculty members.</p>`,
  }),
  record({
    id: 902013,
    slug: "hindi-diwas-celebration-2025",
    date: "12 Sep, 2025",
    heading: "Hindi Diwas Celebration 2025",
    shortPara: "The Department of Hindi at Kalinga University celebrated Hindi Diwas with a special address by Professor Siyaram Sharma on our National language.",
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>The Department of Hindi at Kalinga University celebrated Hindi Diwas with a special address by Professor Siyaram Sharma, who is a renowned critic and esteemed member of the Sahitya Akademi. He emphasised that Hindi is the National language since our independence, and despite being spoken by 75% of Indians, it has not received the recognition due to the continued preference for foreign languages. He also pointed out that developed countries like China, Japan, and France have progressed through the strength of their own languages. He even encouraged other students to promote Hindi globally alongside other Indian languages. Following the guest lecture and interactive session, students presented musical performances and active participation and enthusiasm were seen in the audience.</p>`,
  }),
  record({
    id: 902014,
    slug: "an-mou-signed-with-shri-davara-university-to-foster-academic-and-research-2025",
    date: "05 Sep, 2025",
    heading: "An MoU Signed with Shri Davara University to Foster Academic and Research Collaboration in Forensic Science",
    shortPara: "This partnership with Shri Davara University will encourage joint research work, faculty and students exchange programs, and skill-based training programs in the field of Forensic Science.",
    photoCount: 2,
    imgDir: IMG_2025,
    content: `<p>Kalinga University signed an MoU with Shri Davara University to promote academic and research collaboration in the field of Forensic Science. The MoU was signed by Mr. Kumar Shwetabh, Registrar, Davara University and Dr. Sandeep Gandhi, Registrar, Kalinga University, in the presence of deans and faculty members from both universities. This partnership will encourage joint research work, faculty members and students exchange programs, and skill-based training programs. Both universities will jointly organise SCISUSTAIN 2025 International Conference, a platform for global researchers to discuss forensic advancements, sustainable science, and interdisciplinary innovation.</p>`,
  }),
  record({
    id: 902015,
    slug: "for-the-fourth-time-in-a-row-kalinga-university-excels-in-nirf-rankings-2025",
    date: "04 Sep, 2025",
    displayDate: false,
    heading: "For the Fourth Time in a Row, Kalinga University Excels in NIRF Rankings",
    shortPara: "Kalinga University once again proved its commitment to academic excellence by securing a place in the 101-150 rank band in the National Institutional Ranking Framework (NIRF) for the fourth consecutive year.",
    photoCount: 1,
    imgDir: IMG_2025,
    content: `<p>Kalinga University once again proved its commitment to academic excellence by securing a place in the 101-150 rank band in the National Institutional Ranking Framework (NIRF) for the fourth consecutive year. We are also the only university in Chhattisgarh to feature among the top 150 universities in the country. Dr. Sandeep Gandhi, Registrar of Kalinga University, expressed his heartfelt appreciation and congratulated all staff members for their contributions and hard work. It reflects our strong focus on holistic learning, research and development, and student-focused initiatives. We have achieved another milestone in our journey towards becoming a leading educational institution in the country.</p>`,
  }),
  record({
    id: 902016,
    slug: "one-day-national-seminar-on-from-vachana-to-vision-mahatma-basavesarayas-ideas-2025",
    date: "25 Aug, 2025",
    heading: "One-Day National Seminar on &ldquo;From Vachana to Vision: Mahatma Basavesaraya&rsquo;s Ideas in Contemporary Society&rdquo;",
    shortPara: "The conference highlighted the role of Mahatma Basavesaraya in spreading social awareness, women&rsquo;s empowerment, rejection of caste discrimination, and national integration through the Lingayat tradition.",
    dept: DEPT.artsHumanities,
    photoCount: 4,
    imgDir: IMG_2025,
    content: `<p>Our Faculty of Arts and Humanities, the Shaheed Veer Narayan Singh Research Chair, and the Faculty of Law successfully organised a One-Day National Seminar on &ldquo;From Vachana to Vision: Mahatma Basavesaraya&rsquo;s Ideas in Contemporary Society&rdquo;. It was conducted in both online and offline modes, and professors, research scholars, and university students attended the conference. The guest speakers, Dr. Girja Shankar Gautam from Pt. Ravishankar Shukla University and Dr. Diwakar Tiwari from ISBM University highlighted the role of Mahatma Basavesaraya in spreading social awareness, women&rsquo;s empowerment, rejection of caste discrimination, primacy of action (karma), and national integration through the Lingayat tradition. His contributions are invaluable and will always be remembered. It featured online paper presentations in the first session, with 24 research papers presented, while the second session was held online.</p>`,
  }),
  record({
    id: 902017,
    slug: "a-two-day-seminar-and-workshop-on-the-save-wetlands-campaign-2025",
    date: "22 Aug, 2025",
    displayDate: "22–23 Aug, 2025",
    heading: "A Two-Day Seminar and Workshop on the &ldquo;Save Wetlands Campaign&rdquo;",
    shortPara: "On day one, students were informed about the Save Water Movement, safe water usage practices, and on day two, our students and special guests actively participated in the cleanliness drive at Sendh Lake and also took a pledge.",
    photoCount: 8,
    imgDir: IMG_2025,
    content: `<p>A two-day seminar and workshop were organised on the Save Wetlands Campaign under the aegis of Kalinga University and the Centre for Environment and Energy Development (CEED). The chief guests were social worker, farmer and water movement activist Padma Shri Uma Shankar Pandey, and the special guests were Mr. Arun Kumar Pandey (IFS), social worker Mr. Prabhat Mishra, and Seed Director Mr. Tushar Sharma. On day one, students were informed about the Save Water Movement, safe water usage practices, rainwater harvesting, protecting ponds and biodiversity, and planting more trees. On day two, our students and special guests actively participated in the cleanliness drive at Sendh Lake and also pledged not to throw plastic and polythene anywhere. The garbage collected was dumped into the Municipal Corporation&rsquo;s garbage collection vehicle in the presence of officials of the Naya Raipur Development Authority.</p>`,
  }),
  record({
    id: 902018,
    slug: "teacher-felicitation-program-2025-and-mou-signed-with-golf-federation-of-india",
    date: "22 Aug, 2025",
    heading: "Teacher Felicitation Program 2025 and MOU Signed with Golf Federation of India",
    shortPara: "We organised &lsquo;Shikshak Samman Samaroh 2025&rsquo; to honour teachers of Chhattisgarh who were recognised by the Hon&rsquo;ble Governor of Chhattisgarh in 2024 for their outstanding contribution to education, and an MoU was signed with GFI.",
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>We organised &lsquo;Shikshak Samman Samaroh 2025&rsquo; to honour teachers of Chhattisgarh who were recognised by the Hon&rsquo;ble Governor of Chhattisgarh in 2024 for their outstanding contribution to education. The Chief Guest of the event was Shri Aryaveer Arya, Founder &amp; General Secretary of the Golf Federation of India. During the Award Ceremony, 38 distinguished teachers from government and private schools of Chhattisgarh were felicitated and awarded by the Chief Guest and Registrar Dr. Gandhi. Teachers also shared their experiences, which made the event truly inspiring. On this occasion, we also signed an MoU with the Golf Federation of India (GFI) to collaborate in hosting the Bharat Golf Mahotsav 2025-26.</p>`,
  }),
  record({
    id: 902019,
    slug: "block-coding-bootcamp-hands-on-training-workshop-for-young-coders-2025",
    date: "18 Aug, 2025",
    displayDate: "18–22 Aug, 2025",
    heading: "Block Coding Bootcamp: Hands-on Training Workshop for Young Coders",
    shortPara: "The bootcamp gave the young students an excellent opportunity to learn coding in an engaging and enjoyable manner through an activity-based and interactive learning approach.",
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>To promote STEM Education and Digital Literacy, the IEEE Student Branch of our University, under the guidance of Dr. Vijayalaxmi Biradar, Director of IQAC, conducted a Five-Day Block Coding Bootcamp at Bharat Mata Senior Secondary School, Naya Raipur, Chhattisgarh. Students were introduced to robotics, coding, and problem-solving skills. The initiative was supported by the TryEngineering STEM Grant (funded by the IEEE Computer Society), Bharat Drone System (BDS) Education, and Unnat Bharat Abhiyan (UBA). This bootcamp gave the young students an excellent opportunity to learn coding in an engaging and enjoyable manner. It emphasised activity-based learning through block-based programming tools, algorithm building, robotics integration, and coding applications. On the final day, students showcased their projects and received certificates.</p>`,
  }),
  record({
    id: 902020,
    slug: "a-debate-competition-on-technology-enhances-education-more-than-it-distracts-2025",
    date: "14 Aug, 2025",
    heading: "A Debate Competition on &ldquo;Technology Enhances Education more than it Distracts Students&rdquo;",
    shortPara: "Organised by the Faculty of Education, the debate competition enabled students to develop logical thinking skills, communication skills, and express their unique ideas.",
    dept: DEPT.education,
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>Our Faculty of Education organised a debate competition on &ldquo;Technology Enhances Education more than it Distracts Students&rdquo;. The competition was organised under the guidance of Dr. Harsha Sharma, Assistant Professor, Faculty of Education. The competition was evaluated by honourable judges - Prof. Dr. Azim Khan, Dean, Faculty of Law and Prof. Dr. A. Rajasekhar, Faculty of Arts &amp; Humanities. Our students from different departments and other institutions, including Amity University, actively participated and presented their viewpoints on the topic. The competition enabled students to develop logical thinking skills, communication skills, and express their unique ideas. Ms. Pratha Patel, a student of Bachelor of Arts, bagged the first prize, and Ms. Anushka Barnwal, a student of B.Sc. Forensic Science secured the second spot.</p>`,
  }),
  record({
    id: 902021,
    slug: "first-step-2025-induction-program",
    date: "28 Jul, 2025",
    displayDate: "28 Jul – 02 Sep, 2025",
    heading: "&lsquo;First Step 2025&rsquo; Induction Program",
    shortPara: "We enthusiastically welcomed all freshers with the &lsquo;First Step 2025&rsquo; Induction Programs 2025. The events were organised for different programs by the Dean of Student Welfare (DSW) Department.",
    unit: "DSW",
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>We enthusiastically welcomed all freshers with the &lsquo;First Step 2025&rsquo; Induction Program. The events were organised for different programs, which began on 28th July, 2025, with Commerce &amp; Management and Lateral Entry Credit Transfer students and continue with dedicated induction programs of different departments. All these programs were organised by the Dean of Student Welfare (DSW) Department. The campus came alive with energy and excitement as our new students were welcomed with the traditional Punjabi Dhol, followed by the Tilak ceremony. The event began with a video presentation of our University&rsquo;s achievements and a welcome dance by our students. Distinguished dignitaries motivated students with their powerful speeches and welcomed them on their new journey. The event became more entertaining with quiz rounds, live band performances, and cultural performances by our Indian and International students.</p>`,
  }),
  record({
    id: 902022,
    slug: "mou-signed-between-kalinga-university-and-shri-vinayaka-eye-hospital-to-promote-2025",
    date: "29 Jul, 2025",
    heading: "MoU Signed Between Kalinga University and Shri Vinayaka Eye Hospital to Promote Eye Health and Well-being",
    shortPara: "We signed an MoU with Shri Vinayaka Eye Hospital, Raipur, to provide affordable, accessible, and high-quality eye care services to the students, faculty, staff members, and their family members associated with Kalinga University.",
    photoCount: 1,
    imgDir: IMG_2025,
    content: `<p>We signed an MoU with Shri Vinayaka Eye Hospital, Raipur, to provide affordable, accessible, and high-quality eye care services to the students, faculty, staff members, and their family members associated with Kalinga University. It was signed by Dr. Sandeep Gandhi, Registrar of Kalinga University, and Mr. Ranvijay Singh, Public Relations Officer of Shri Vinayaka Eye Hospital. A 50% discount was provided on consultation fees, 25% on investigations and diagnostic tests, and 10% on in-patient care and surgical procedures. Apart from providing discounts, the hospital also agreed to organise free regular eye check-up camps at the campus, awareness programs, and priority appointments.</p>`,
  }),
  record({
    id: 902023,
    slug: "one-day-sales-master-class-on-master-your-market-sales-marketing-negotiating-2025",
    date: "26 Jul, 2025",
    heading: "One-Day Sales Master Class On: Master Your market: Sales, Marketing &amp; Negotiating Strategies",
    shortPara: "The masterclass was organised by the Career and Corporate Resource Centre (CCRC) with an aim to introduce participants to modern techniques in professional sales strategies.",
    unit: "CCRC",
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>A one-day masterclass on &ldquo;Master Master Your Market: Sales, Marketing &amp; Negotiating Strategies&rdquo; was organised by the Career and Corporate Resource Centre (CCRC) with an aim to introduce participants to modern techniques in professional sales strategies. The session began with an inaugural speech by Dr. Sandeep Gandhi, followed by Mr. Pankaj Tiwari, Director of CCRC, highlighting the importance of strategic thinking in modern sales processes. The masterclass was conducted by Ms. Meenakshi Ravi Shankar, Business Coach at River Bank Learning Resources, New Delhi. She trained the participants on topics like Sales Psychology, SPIN &amp; FAB Models, Objection Handling, Trust-Building, and Solution-Based Selling. Representatives from companies like Bigmint, Avinash Developers, BALCO Hospital, Ganesh Vinayak Hospitals, Icon Solar, NECO (JNIL), Keshari Metal, Nandi Foundation, Sarda Energy &amp; Minerals Ltd., Vachan, VGR, and P.V. Associates actively participated and described the session as inspiring and insightful.</p>`,
  }),
  record({
    id: 902024,
    slug: "3rd-world-conference-on-communication-and-computing-ieee-wconf-2025",
    date: "25 Jul, 2025",
    displayDate: "25–27 Jul, 2025",
    heading: "3rd World Conference on Communication and Computing (IEEE WCONF 2025)",
    shortPara: "The conference brought together researchers, academicians, industry professionals, and students, enabling them to share their opinions on Artificial Intelligence, Internet of Things, Blockchain, Cloud Computing, and Computational Intelligence.",
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>Our IEEE Student Branch, in collaboration with Geethanjali College of Engineering and Technology (GCET), Hyderabad &amp; New Delhi Institute of Management (NDIM), New Delhi, successfully organised the 3rd International World Conference 2025 on Communication and Computing. The event was sponsored by the Anusandhan National Research Foundation (ANRF), Government of India, and technically co-sponsored by the IEEE Madhya Pradesh Section. Researchers, academicians, industry professionals, and students shared their opinions and insights on Artificial Intelligence, Internet of Things, Blockchain, Cloud Computing, and Computational Intelligence. From 2300+ submissions, the best 218 papers were chosen for presentation and publication. The conference featured 30 tracks with 8+ interactive sessions on emerging technologies. Kalinga University proudly is at the forefront of innovation, research, and global excellence.</p>`,
  }),
  record({
    id: 902025,
    slug: "memorandum-of-understanding-mou-signed-between-kalinga-university-ku-and-2025",
    date: "23 Jul, 2025",
    heading: "Memorandum of Understanding (MoU) signed between Kalinga University (KU) and Central Ground Water Board, Ministry of Jal Shakti, Government of India",
    shortPara: "Kalinga University and Central Ground Water Board, Ministry of Jal Shakti, North Central Chhattisgarh Region, Raipur, Chhattisgarh entered into an MoU on &ldquo;Sustainable Development and Management of Ground Water resources&rdquo;.",
    photoCount: 4,
    imgDir: IMG_2025,
    content: `<p>Kalinga University and Central Ground Water Board, Ministry of Jal Shakti, North Central Chhattisgarh Region, Raipur, Chhattisgarh entered into an MoU on &ldquo;Sustainable Development and Management of Ground Water resources&rdquo;. The MoU was signed by Dr. Prabir Kumar Naik, Regional Director, North Central Chhattisgarh Region, Central Ground Water Board and Dr. Sandeep Gandhi, Registrar, Kalinga University, in the presence of Dr. R. Shridhar, Vice-Chancellor and Dr. Devsharan Verma, Scientist D, Central Ground Water Board, along with Deans and HoDs of the University. The partnership aims to organise capacity-building activities for staff members and awareness programs and internships for students, focusing on water conservation and effective groundwater management by experts.</p>`,
  }),
  record({
    id: 902026,
    slug: "tree-plantation-drive-with-lions-club-raipur-prerna-2025",
    date: "20 Jul, 2025",
    heading: "कलिंगा विश्वविद्यालय एवं लायंस क्लब रायपुर प्रेरणा द्वारा वृक्षारोपण कार्यक्रम का सफल आयोजन",
    shortPara: "कलिंगा विश्वविद्यालय एवं लायंस क्लब रायपुर प्रेरणा के संयुक्त तत्वावधान में विश्वविद्यालय परिसर में एक प्रेरणादायक वृक्षारोपण अभियान (Tree Plantation Drive) का आयोजन किया गया।",
    photoCount: 9,
    imgDir: IMG_2025,
    content: `<p>कलिंगा विश्वविद्यालय एवं लायंस क्लब रायपुर प्रेरणा के संयुक्त तत्वावधान में विश्वविद्यालय परिसर में एक प्रेरणादायक वृक्षारोपण अभियान (Tree Plantation Drive) का आयोजन किया गया। इस कार्यक्रम का उद्देश्य पर्यावरण संरक्षण, हरित आवरण को बढ़ावा देना तथा विद्यार्थियों एवं कर्मचारियों में पर्यावरणीय चेतना का प्रसार करना था। इस अभियान के अंतर्गत कुल 280 पौधों का रोपण किया गया, जिनमें स्थानीय पर्यावरण के अनुकूल देशी प्रजातियों के पौधे विशेष रूप से शामिल थे। इस अवसर पर कलिंगा विश्वविद्यालय के कुलसचिव डॉ. संदीप गांधी एवं राष्ट्रीय सेवा योजना (रा.से.यो.) की कार्यक्रम अधिकारी डॉ. हर्षा शर्मा ने वृक्षारोपण को पर्यावरणीय स्थिरता की दिशा में एक महत्वपूर्ण कदम बताते हुए इस प्रकार की पहलों को नियमित रूप से आयोजित करने की आवश्यकता पर बल दिया। इस पहल का उद्देश्य छात्रों में पर्यावरण जागरूकता बढ़ाना और विश्वविद्यालय परिसर के हरित आवरण को बढ़ाने में योगदान देना था।</p>`,
  }),
  record({
    id: 902027,
    slug: "a-5-day-faculty-development-program-fdp-on-next-gen-stem-teaching-with-python-2025",
    date: "30 Jun, 2025",
    displayDate: "30 Jun – 04 Jul, 2025",
    heading: "A 5-Day Faculty Development Program (FDP) on &ldquo;Next-Gen STEM Teaching with Python and Intelligent Machines&rdquo;",
    shortPara: "Our IEEE Student Branch, in collaboration with Bharat Drone Systems (BDS) Education, hosted a 5-Day Faculty Development Program (FDP) on &ldquo;Next-Gen STEM Teaching with Python and Intelligent Machines&rdquo;.",
    photoCount: 9,
    imgDir: IMG_2025,
    content: `<p>Our IEEE Student Branch in collaboration with Bharat Drone Systems (BDS) Education hosted a 5-Day Faculty Development Program (FDP) on &ldquo;Next-Gen STEM Teaching with Python and Intelligent Machines&rdquo; by providing hands-on training in futuristic skills like AI, Robotics, IoT, Python Programming, and Drone Technologies to educators of Geethanjali College of Engineering and Technology (GCET), Hyderabad. A total of 35 faculty members from different departments actively participated in this program. Educators were guided to apply these technologies in real-world teaching scenarios. A major highlight was the inauguration of the Centre of Excellence for AI, Robotics &amp; Drone Technologies at GCET, Hyderabad. Aligned with NEP 2020, the program was led by Dr. Vijayalaxmi Biradar, Director, IQAC, Kalinga University, and Secretary, IEEE MP Section. The FDP concluded with a valedictory and feedback ceremony.</p>`,
  }),
  record({
    id: 902028,
    slug: "toppers-of-cbse-and-cgbse-board-exam-2025-honoured-by-kalinga-university",
    date: "13 Jun, 2025",
    heading: "Toppers of CBSE and CGBSE Board Exam 2025 Honoured by Kalinga University",
    shortPara: "We organised a Toppers Felicitation Ceremony to honour meritorious students of CBSE and CGBSE Boards, and the toppers were rewarded with certificates and cash prizes.",
    photoCount: 7,
    imgDir: IMG_2025,
    content: `<p>We organised a Toppers Felicitation Ceremony to honour meritorious students of CBSE and CGBSE Boards. A total of 130 students were present, among whom 30 students received cash prizes. The event began with a lamp lighting ceremony followed by the speech of Dr Sandeep Gandhi, Registrar, Kalinga University. The Chief Guest, Dr. Nruparaj Sahu, Registrar, Sambalpur University, praised students for their academic accomplishments, while the Guest of Honour Dr. Santosh Rai, gave a powerful speech on how to stay positive and motivated. Mr. Sourabh Banwar, Manager, Career and Corporate Resources Centre (CCRC), conducted an interactive session with students. The top 10 CGBSE &amp; CBSE Rank holders received cash prizes along with a full (100%) scholarship for choosing any undergraduate program at Kalinga University, while students who scored 80% or above received certificates and scholarships under the Kalinga University Scholarship Policy 2025. The first rank holders from both the boards received a certificate of appreciation and a cash prize of INR 12,000/- each, the second rank holders received a certificate of appreciation and a cash prize of INR 10,000/- each, and the third rank holders received a certificate of appreciation and a cash prize of INR 8,000/- each. The fourth to tenth rank holders were felicitated with a certificate of appreciation and a cash prize of INR 4,000 each.</p>`,
  }),
  record({
    id: 902029,
    slug: "1-day-mba-program-2025",
    date: "04 Jun, 2025",
    heading: "1-day MBA program",
    shortPara: "We organised a one-day Master of Business Administration (MBA) program in which 160 students participated from different colleges and universities.",
    unit: "CCRC",
    photoCount: 4,
    imgDir: IMG_2025,
    content: `<p>We organised a one-day Master of Business Administration (MBA) program in which 160 students participated from different colleges and universities. The speakers were Mr. Srinu K, Regional Head of NASSCOM for Central India, Ms. Yogita Rawat, Assistant General Manager (CSR) at HIRA Group and Mr. Gaurav Khare, Founder of Bank Assist India. A welcome speech was given by Dr. R. Shridhar, Vice-Chancellor, Kalinga University, who highlighted the importance of MBA for job opportunities. Mr. Pankaj Tiwari, Director of the Career and Corporate Resource Centre (CCRC), conducted an interactive session with the participants on leadership and personal branding. Mr. Sourabh Banwar, Manager CCRC, took a short activity-based session to emphasise the unique capabilities of each student. Mr. Srinu K took a session on future skills, Ms. Yogita Rawat guided students on resume preparation, overcoming workplace fears, and quick decision-making skills. Mr. Gaurav Khare&rsquo;s speech focused on combining skills with vision.</p>`,
  }),
  record({
    id: 902030,
    slug: "an-educational-visit-to-tribal-museum-naya-raipur-2025",
    date: "30 May, 2025",
    heading: "An Educational Visit to Tribal Museum, Naya Raipur",
    shortPara: "The Faculty of Education organised an educational visit to a Tribal Museum, situated in New Raipur, aimed at providing practical exposure and multidisciplinary learning to students.",
    dept: DEPT.education,
    photoCount: 2,
    imgDir: IMG_2025,
    content: `<p>The Faculty of Education organised an educational visit to a Tribal Museum, situated in New Raipur, to provide practical exposure to students. It highlighted the life, art, history, culture, and traditions of the tribal communities of Chhattisgarh. The visit was organised by Dr. Shraddha Verma, Dean, Faculty of Education, and coordinated by Dr. Saroj Nayyar, Assistant Professor, along with the support of other faculty members. Students were actively involved in observations, discussions, and documentation activities. The educational visit promoted cultural awareness among our students.</p>`,
  }),
  record({
    id: 902031,
    slug: "workshop-on-uploading-students-credit-data-on-abc-nad-portal-2025",
    date: "21 May, 2025",
    heading: "Workshop on Uploading Students&rsquo; Credit Data on ABC/NAD Portal",
    shortPara: "The Department of Higher Education, Government of Chhattisgarh, in collaboration with Kalinga University, successfully organised a workshop on uploading data on the Academic Bank of Credit (ABC).",
    photoCount: 4,
    imgDir: IMG_2025,
    content: `<p>The Department of Higher Education, Government of Chhattisgarh, in collaboration with Kalinga University, successfully organised a workshop on uploading data on the Academic Bank of Credit (ABC) for all government and private universities and autonomous colleges of Chhattisgarh at Kalinga University. Educationalists from all over the state participated in the event. Dr. R Shridhar, Vice-Chancellor, Kalinga University, gave the welcome speech. Dr G. A. Ghanshyam, Joint Director of the Department of Higher Education, presented the workshop&rsquo;s overview. Mr. Rohit Singh, State Coordinator of Chhattisgarh, and Ms. Poonam Singh, Assistant Manager, technical support specialist, took the technical sessions. The sessions aimed at providing information to the Higher Education Institutions on how to fill in the details of the Academic Bank of Credit (ABC) on the DigiLocker &ndash; NAD Portal. All the participants were provided with a certificate of participation.</p>`,
  }),
  record({
    id: 902032,
    slug: "mou-signed-between-centre-for-environment-and-energy-development-ceed-2025",
    date: "16 Apr, 2025",
    heading: "MoU Signed Between Centre for Environment and Energy Development (CEED)",
    shortPara: "We signed an MoU with the Centre for Environment and Energy Development (CEED), focusing on the areas of climate change and energy transition, Research and Innovation, Capacity Building, and more.",
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>We signed an MoU with the Centre for Environment and Energy Development (CEED), focusing on the areas of climate change and energy transition, Research and Innovation, Capacity Building, Resource Sharing, and collaboration between academia and industry. The MoU was signed by Mr. Ramapati Kumar, CEO &amp; Founder &ndash; CEED and Dr. Sandeep Gandhi, Registrar, Kalinga University, in the presence of Dr. R. Shridhar, Vice-Chancellor, Dr. Byju John, Director General, along with all Deans and HoDs from Kalinga University. Representatives from the CEED team were Dr. Manish Verma - Director, Climate and Energy, Mr. Ashwani Ashok - Director, Just Transition, Mr. Tushar Sharma - State Head, Chhattisgarh, Miss. Nutan Verma - Program Officer, Outreach and Mr. Keshav Sharma - Associate, Outreach. Through holistic growth and development, this partnership will prepare students to face modern challenges. CEED works towards climate change by focusing on air quality, energy transition, circular economy, and clean water for all.</p>`,
  }),
  record({
    id: 902033,
    slug: "an-international-trip-to-dubai-2025",
    date: "15 Apr, 2025",
    heading: "An International Trip to Dubai",
    shortPara: "To take learning beyond textbooks, we organised an international educational trip to Dubai. It was a 5-night and 6-day trip that generated curiosity and unforgettable memories.",
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>To take learning beyond textbooks, we organised an international educational trip to Dubai. It was a 5-night and 6-day trip in which a team of students and faculty members explored one of the world&rsquo;s most advanced cities. The trip included a stay at a luxury 4-star hotel, Indian meals, and private transportation. They explored Burj Khalifa, Miracle Garden, Dubai Mall, Dubai Frame, Knowledge Village, Marina Dhow Cruise, and Desert Safari. The trip generated curiosity among students and unforgettable memories as we prepared students for a global future.</p>`,
  }),
  record({
    id: 902034,
    slug: "trainer-training-program-by-chhattisgarh-entrepreneurship-development-centre-2025",
    date: "28 Mar, 2025",
    heading: "Trainer Training Program by Chhattisgarh Entrepreneurship Development Centre",
    shortPara: "With the aim of promoting entrepreneurship, Chhattisgarh Entrepreneurship Development Centre launched a 05-day Trainer Training Program in collaboration with Kalinga University.",
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>With the aim of promoting entrepreneurship, Chhattisgarh Entrepreneurship Development Centre launched a 05-day Trainer Training Program in collaboration with Kalinga University. Two batches were conducted - the first batch started on 28th March 2025, and the second batch started on 29th March 2025 at Kalinga University, and a total of 30 trainees participated in each batch. The Chief Guest of the program Dr. R. Shridhar, Vice-Chancellor, Kalinga University, highlighted the importance of entrepreneurship, self-employment, and startup culture. Mr. Mukul Vedi from Entrepreneurship Development Institute of India (EDII), Ahmedabad, presented the detailed outline of the training program, and the program coordinator, Mr. Sachin Patel, EDII Ahmedabad, mentioned the structure and objectives of the program. The session covered various important topics and empowered youth to become self-reliant entrepreneurs.</p>`,
  }),
  record({
    id: 902035,
    slug: "a-two-day-national-conference-on-viksit-bharat-2047-progress-and-development-2025",
    date: "21 Mar, 2025",
    displayDate: "21–22 Mar, 2025",
    heading: "A Two-Day National Conference on \"Viksit Bharat @2047: Progress and Development&rdquo;",
    shortPara: "The conference Viksit Bharat @2047 was a part of India&rsquo;s vision to become a developed country by 2047, and more than 100+ research papers were presented.",
    dept: DEPT.artsHumanities,
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>The Faculty of Arts and Humanities organised a Two-Day National Conference on "Viksit Bharat @2047: Progress and Development&rdquo;. In collaboration with the Directorate of Public Relations, the Government of Chhattisgarh, the Indian Economic Association, and various academic institutions, the conference was a part of India&rsquo;s vision to become a developed country by 2047. Students, researchers, academicians, and professionals exchanged ideas on infrastructure, healthcare, education, culture, technology, and sustainable development and more than 100+ research papers were presented in various technical sessions. The conference was honoured by the presence of Dr. P. R. Swarup, Dr. G.A. Ghanshyam Iyenger, Dr. Arvind Anil Boaz, and Dr. Alok Dev. The conference was a step forward towards making India a developed country.</p>`,
  }),
  record({
    id: 902036,
    slug: "15-day-summer-camp-2025-on-python-coding-robotics",
    date: "20 Mar, 2025",
    displayDate: "20 Mar – 05 Apr, 2025",
    heading: "15-Day Summer Camp 2025 on Python, Coding &amp; Robotics",
    shortPara: "Our IEEE Kalinga University Student Branch, in association with Bharat Drones System, organised a 15-Day Summer Camp on Python, Coding &amp; Robotics for school students from Classes 4 to 8 at MM School, Raipur.",
    photoCount: 6,
    imgDir: IMG_2025,
    content: `<p>Our IEEE Kalinga University Student Branch, in association with Bharat Drones System, organised a 15-Day Summer Camp on Python, Coding &amp; Robotics for school students from Classes 4 to 8 at MM School, Raipur. The summer camp was led by Dr. Vijayalaxmi Biradar, Director of IQAC, Kalinga University, Secretary of IEEE MP Section, Chairperson of IEEE WIE AG MP Section 2025, and Chairperson of the Education Society, IEEE MP Section 2025. Additionally, a team of our IEEE student volunteers actively helped in guiding students throughout the program. Aligned with the National Education Policy (NEP) 2020, the main objective of this program was to introduce students to programming languages, robotics, automation tools, and drone technology. With interactive sessions and an activity-based learning approach, this initiative enhanced their creative skills and developed a problem-solving mindset, enabling them to pursue careers in STEM fields.</p>`,
  }),
  record({
    id: 902037,
    slug: "holi-milan-2025",
    date: "13 Mar, 2025",
    heading: "Holi Milan 2025",
    shortPara: "Students and faculty members of the University came alive with a joyous celebration of Holi Milan.",
    unit: "DSW",
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>Students and faculty members of the University came alive with a joyous celebration of Holi Milan, organised by Lt. Vibha Chandrakar, In-charge Dean of Students&rsquo; Welfare. The celebration was focused on unity and togetherness. Everyone played Holi with herbal gulal of different colours and danced to traditional and Bollywood songs. Punjabi Dhols were played to welcome the dignitaries and participants. Traditional Holi delicacies like gujiya and thandai were served to all participants. A tug-of-war game was also organised and played between teaching v/s non-teaching staff. The event was filled with fun, laughter, and festive spirit.</p>`,
  }),
  record({
    id: 902038,
    slug: "we-smriti-2-0-magazine-release-2025",
    date: "08 Mar, 2025",
    heading: "We Smriti 2.0 Magazine Release",
    shortPara: "The IEEE KU Student Branch and Dean of Students&rsquo; Welfare (DSW) celebrated International Women&rsquo;s Day with the inauguration of the magazine &lsquo;We Smriti 2.0&rsquo;.",
    unit: "DSW",
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>The IEEE Kalinga University Student Branch and Dean of Students&rsquo; Welfare (DSW) celebrated International Women&rsquo;s Day with the inauguration of the magazine &lsquo;We Smriti 2.0&rsquo;. Dr Vijayalaxmi Biradar, Secretary and Chairperson, Women in Engineering AG, IEEE MP Section and Director of Internal Quality Assurance Cell (IQAC), Lt. Vibha Chandrakar, Incharge Dean of Students&rsquo; Welfare, welcomed the guests from ICICI Banks. Chief Guests of the program, Professor (Dr.) GS Tomar, Chairperson of the IEEE MP Section and Ms. Pratibha Bharathi, Founder of Nature&rsquo;s Bio Plastic Environmentalist, Hyderabad, were present virtually. Dr. Vijayalaxmi informed that the articles of the magazine were written by women from all age groups from 3 countries and 17 different states. Topics like Healthy Life, Stress Management, Positivity, Creative Thinking and Me Time were covered.</p>`,
  }),
  record({
    id: 902039,
    slug: "training-session-on-official-procedures-and-report-writing-2025",
    date: "01 Mar, 2025",
    heading: "Training Session on Official Procedures and Report Writing",
    shortPara: "We organised a training session on official procedures and report writing, which included letter drafting and file management, attended by key University officials.",
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>We organised a training session on official procedures and report writing, which included letter drafting and file management, attended by key University officials. The session was held as per the Chhattisgarh Private University Regulatory Commission (CGPURC) recommendations to improve administrative efficiency and streamline official documentation. Keynote speaker, Mr. Chandrahas Behar, delivered an insightful session on office management, decision-making, and documentation protocols. He explained the importance of effective communication in administrative processes and provided guidance on maintaining registers, recording oral orders, file noting, numbering, and handling different office sections, including finance, education, research, human resources, and compliance.</p>`,
  }),
  record({
    id: 902040,
    slug: "a-seminar-on-the-vision-of-agastya-muni-on-ek-bharat-shrestha-bharat-2025",
    date: "22 Feb, 2025",
    heading: "A Seminar on the Vision of Agastya Muni on Ek Bharat Shrestha Bharat",
    shortPara: "Focusing on Ek Bharat Shrestha Bharat within the framework of Viksit Bharat 2047, we organised a one-day seminar sponsored by the Indian Language Committee, Ministry of Education, Government of India.",
    photoCount: 3,
    imgDir: IMG_2025,
    content: `<p>Focusing on Ek Bharat Shrestha Bharat within the framework of Viksit Bharat 2047, we organised a one-day seminar on the Vision of Agastya Muni on Ek Bharat Shrestha Bharat sponsored by the Indian Language Committee, Ministry of Education, Government of India. The chief guests of the program were Dr. Parshuram, a senior scientist from Tamil Nadu and Dr. Brij Bhushan Dwivedi, Director of Jagrani Devi Group of Colleges. Dr. A. Rajashekhar, Professor of the Faculty of Arts and Humanities and convener of the program, shared his views on the philosophies and contributions of Agastya Muni, who is recognised as a prominent sage of South India. Mrs. J Vasantha Lakshmi gave a soulful performance on Veena, a captivating ancient poetry series of South India, which was presented by Mr. B Sharad on the tabla. The Indian classical dance form Bharatnatyam was presented by student Ms. Anant Kumari. Subject expert and senior scientist Dr. Parashuram enlightened the role of the Tamil state in the development of the nation before and after independence. More than 250 scholars, professors and students of the University attended the program. The program concluded with a vote of thanks by Mrs. L. Jyothi Reddy, Assistant Professor, Psychology, who expressed gratitude to all participants and contributors for their valuable contributions.</p>`,
  }),
  record({
    id: 902041,
    slug: "trainers-training-certification-course-on-the-prevention-of-sexual-harassment-2025",
    date: "01 Feb, 2025",
    displayDate: "Jan – Feb, 2025",
    heading: "&ldquo;Trainers&rsquo; Training Certification Course&rdquo; on the Prevention of Sexual Harassment (POSH) Act, 2013",
    shortPara: "The Faculty of Law, in collaboration with the Indian National Bar Association (INBA), organized &ldquo;Trainers&rsquo; Training Certification Course&rdquo; to educate and train participants on the legal and practical aspects of sexual harassment in the workplace.",
    dept: DEPT.law,
    photoCount: 2,
    imgDir: IMG_2025,
    content: `<p>The Faculty of Law, in collaboration with the Indian National Bar Association (INBA), organized &ldquo;Trainers&rsquo; Training Certification Course&rdquo; on the Prevention of Sexual Harassment (POSH) Act, 2013,  aimed at educating and training participants on the legal and practical aspects of sexual harassment in the workplace. Held on every Saturday and Sunday via the Microsoft Teams platform, the training program saw an active participation of over 200 people from various sectors, including industry professionals, HR experts, and academicians. Participants were informed about employer accountability, the functioning of Internal Complaint Committees (ICC), and implementing communication strategies to address and prevent harassment. Mrs. Vinakshi Kadan Singh, Advocate at the Supreme Court, put emphasis on workplace equality, Ms. Neetika Bajaj, Advocate at the Delhi High Court, focused on the various forms of sexual harassment, Dr. Badrinath Srinivasan from Bharat Petroleum explained the role of the Internal Complaint Committee (ICC) and the legal framework surrounding POSH, and many other legal experts presented impactful sessions. This training program was an important step toward creating a safer and more inclusive work environment.</p>`,
  }),
  record({
    id: 902042,
    slug: "a-guest-lecture-on-role-of-industrial-sector-in-viksit-bharat-2025",
    date: "31 Jan, 2025",
    heading: "A Guest Lecture on &ldquo;Role of Industrial Sector in Viksit Bharat&rdquo;",
    shortPara: "The Faculty of Commerce and Management successfully organised a Guest Lecture under the Amartya Sen Chair to highlight the role of the industrial sector towards economic growth.",
    dept: DEPT.commerceManagement,
    photoCount: 4,
    imgDir: IMG_2025,
    content: `<p>The Faculty of Commerce and Management successfully organised a Guest Lecture under the Amartya Sen Chair on &ldquo;Role of Industrial Sector in Viksit Bharat&rdquo;. It was focused on the United Nations&rsquo; Sustainable Development Goal 9: Industry, Innovation, and Infrastructure. The guest lecture was delivered by Dr. Ravindra K. Brahme, General Secretary of the Indian Economic Association and Professor &amp; Head, School of Studies in Economics, Pt. Ravishankar Shukla University, Raipur, Chhattisgarh. He highlighted the contribution of industries towards economic growth and emphasised the need to adopt advanced industrial policies, develop infrastructure, and embrace technology to achieve the vision of Viksit Bharat. Participants actively interacted and exchanged ideas about the challenges and opportunities of the industrial sector. The lecture was coordinated by Dr. Chandra Bhooshan Singh, Chairperson of Amartya Sen, Faculty of Commerce &amp; Management and was seamlessly anchored by Dr. Satvik Jain, Assistant Professor, Faculty of Commerce and Management.</p>`,
  }),
  record({
    id: 902043,
    slug: "one-day-hands-on-training-on-python-coding-robotics-2025",
    date: "25 Jan, 2025",
    heading: "One-Day Hands-on Training on 'Python, Coding &amp; Robotics&rsquo;",
    shortPara: "The IEEE Kalinga University Student Branch, in collaboration with BDS Education, successfully organised a One-Day Hands-on Training Program on Python, Coding &amp; Robotics.",
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>The IEEE Kalinga University Student Branch, in collaboration with BDS Education, successfully organised a One-Day Hands-on Training Program on Python, Coding &amp; Robotics. It offered an innovative platform to students to explore foundational programming skills and robotics knowledge. The sessions were led by Col. N. C. Gupta, Director of BDS Education; Mr. Pankaj Kabir Panthi, IT/Technical Head at BDS Education; and Dr. Vijayalaxmi, Director IQAC, Kalinga University. Their expertise helped participants understand the core concepts of coding and robotics effectively. They covered topics like: Introduction to Block- based Coding, MIT App Inventor, Robotics with Codey Rocky &amp; mBot, Transitioning from Scratch to Python, Fundamentals of Python, Exploration of Basic Python Projects, Migration from Scratch to Arduino, Tinkering with Arduino, and Demonstration of Scratch-based Projects. A total of 49 students enthusiastically participated, and they were divided into 9 different groups to encourage teamwork and collaboration. Various faculty members and our IEEE student volunteers made the training program successful.</p>`,
  }),
  record({
    id: 902044,
    slug: "kalinga-university-drivers-felicitated-in-road-safety-awareness-program-2025",
    date: "24 Jan, 2025",
    heading: "Kalinga University Drivers Felicitated in Road Safety Awareness Program",
    shortPara: "The Transport Department, Government of Chhattisgarh, felicitated three Kalinga University drivers for their exemplary attentiveness and commitment to road safety.",
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>The Transport Department, Government of Chhattisgarh, in collaboration with the Institute of Driving &amp; Traffic Research, Chhattisgarh, organised the Road Safety Awareness program as part of the National Road Safety Month initiative. Various activities were conducted under this program to promote safe and responsible driving among citizens. As part of this campaign, the Transport Department felicitated three Kalinga University drivers for their exemplary attentiveness and commitment to road safety. The felicitated drivers are: Mr. Sanjay Sahu, Mr. Deepak Yadav, and Mr. Gulshan Pal. Kalinga University extends heartfelt congratulations to the felicitated drivers and expresses gratitude to the Transport Department for this initiative.</p>`,
  }),
  record({
    id: 902045,
    slug: "international-conference-on-innovative-educational-strategies-nep-2020-2025",
    date: "21 Jan, 2025",
    displayDate: "21–22 Jan, 2025",
    heading: "International Conference on Innovative Educational Strategies: NEP 2020 &ndash; Chhattisgarh and Beyond",
    shortPara: "The Faculty of Education successfully hosted an ICSSR-sponsored International Conference, featuring global academicians and policy leaders. ________________",
    dept: DEPT.education,
    photoCount: 5,
    imgDir: IMG_2025,
    content: `<p>The Faculty of Education successfully organised an International Conference on Innovative Educational Strategies: NEP 2020 &ndash; Chhattisgarh and Beyond. Dr. Aruna Palta, Former Vice-Chancellor of Hemchand Yadav University, Durg, served as the Chief Guest. Academicians, industry experts, and leaders from across the globe attended the conference and participated in the insightful discussions. The conference began with an inspiring address by Mr. R. Prasanna, I.A.S Secretary, Higher Education Department, Government of Chhattisgarh. Prof. Anurag Shrivastava from Indore discussed various aspects of NEP 2020; Prof. Rajeev Choudhary from Pt. Ravishankar Shukla University, Raipur, shared his expertise on Sustainable Development Goals; Prof. Nitin Mangavde from Symbiosis Nagpur, provided an in-depth analysis of NEP 2020 with a focus on Chhattisgarh; and Prof. Anuj Kumar, Dr. Nishu Ayedee from New Delhi, and Prof. Haipeng Liu from China, shared their perspectives online. The ICSSR-sponsored International Conference marks a significant step towards the implementation of NEP 2020.</p>`,
  }),
];

/**
 * Post-event write-ups and photos for events that already exist in the CMS
 * but still carry their pre-event teaser. Fields here replace the CMS ones;
 * `extraImages` are appended to the CMS gallery.
 */
export const CMS_EVENT_PATCHES = {
  "science-working-model-competition-5-0": {
    heading: "<p>Science Working Model Competition 5.0 and Anand Mela</p>",
    short_para: "<p>We organised the Science Working Model Competition 5.0 and Anand Mela for school students.</p>",
    unit: "DSW",
    content: `<p>To encourage young scientific minds and innovators, we organised the Science Working Model Competition 5.0 at Kalinga University for school students. A total of 400 participants from more than 40 schools presented over 70 working models. The program began with a ribbon-cutting ceremony by the Vice Chancellor, Dr. R. Shridhar, who emphasised that learning should involve exploration and experimentation. The Chief Guest, Mr. Jagdish Barman, Regional Officer, CBSE Regional Office, Raipur, addressed the participants to develop scientific thinking and curiosity, while the Registrar, Dr. Sandeep Gandhi, motivated students to explore new ideas and pursue innovation.</p>
<p>The models were evaluated by a distinguished jury headed by Dr. Bendi Anjaneyulu, Deputy Dean, Academic Affairs and Dean, Faculty of Science, along with Dr. Deepa Biswas, Associate Professor and HoD of Botany; Dr. Manoj Singh, Associate Professor and HoD of Zoology; and Dr. Gopeshwar Dwivedi, Associate Professor, Dept. of Physics. The models were assessed based on scientific understanding, innovation, practical application, and the effectiveness of their demonstrations.</p>
<p>The competition recognised outstanding ideas across eight award categories. <strong>Brighton International School</strong> got the Best Model Award and INR 15,000/- for its model MORPHISM. Next-Gen Inventor Award and INR 12,000/- went to <strong>PM SHRI SAGES, Abhanpur</strong>, for R4 for Water Conservation. <strong>Krishna Public School, Nehru Nagar, Bhilai,</strong> received the Best Idea in Action Award, along with INR 10,000/-, for WEED ROVER.</p>
<p>The Science Meets Reality Award, carrying INR 5,000/-, was secured by Adarsh International School, Naya Raipur, for Foot Power Footstep &ndash; Electricity. The Best Use of Scientific Principles Award, with a prize of INR 5,000/-, was presented to Krishna Public School International, New Raipur, for ARESGUARD &ndash; Autonomous Emergency Detection System Rover. Maitri Vidya Niketan, Risali, Bhilai, got the Curious Mind Award of INR 5,000/-, for Leaf Cycle Pro. The Aesthetic Vision Award, carrying INR 5,000/-, went to Bharat Mata E.M.H.S. School, Bilaspur, for AI for Society: Challengers. The Spark of Discovery Award was jointly secured by Ahilya International School, Balodabazar, for JAL &ndash; RAKSHAK 360&deg; (Smart Irrigation &amp; Elevating Flood Protection), and Kaanger Valley Academy, Raipur, for FarmFam &ndash; FarmX &amp; AgroVault. Both teams received INR 5,000/- each.</p>
<p>The university also announced that the best working model would be considered for incubation support through the Kalinga Incubation Foundation (KIF).</p>
<p>Adding colour and excitement to the occasion, <strong>Anand Mela 2026</strong> was also organised, featuring The Fomo Shop, Rosebloom Bouquet, Aarya Cafe, Mathuravasi Chaat, Ekta Boutique, Shake N Shakers, Chill-Dozer, Zeenoraa.Co, Velvet Cafe, Cheers Hub, B.S. Mehandi Art, Style Story, Foodies Hub, and Kerala Ayurdhara.</p>
<p>Admission Director Abhishek Sharma highlighted the contribution of the university&rsquo;s marketing team in the planning and execution of the competition.</p>`,
    extraImages: images(
      "science-working-model-competition-5-0",
      8,
      "Science Working Model Competition 5.0 and Anand Mela"
    ).map((img) => ({ ...img, is_featured: false })),
  },
  "toppers-felicitation-ceremony": {
    heading: "<p>&ldquo;Topper&rsquo;s Felicitation Ceremony 5.0&rdquo; to Honour CGBSE 2026 Meritorious Students</p>",
    short_para:
      "<p>We conducted &ldquo;Topper&rsquo;s Felicitation Ceremony 5.0&rdquo; to honour CGBSE 2026 Meritorious Students for their achievement.</p>",
    content: `<p>We conducted &ldquo;Topper&rsquo;s Felicitation Ceremony 5.0&rdquo; to honour CGBSE 2026 Meritorious Students for their dedication and outstanding achievement across the state. Around 200 students from different schools, along with their parents, participated in the ceremony. Academic leaders of the University were present, along with the Renowned influencer and creator of the &ldquo;HiRaipur&rdquo; platform, Mr. Pijush K Roy, who attended the event as the Special Guest.</p>
<p>Students who secured above 80% marks in the CGBSE Class 12 Board Examination were honoured, and those who secured above 95% marks were specially felicitated and offered 100% scholarship opportunities for admission at Kalinga University. Cash prizes and certificates were distributed to the top-performing students based on their ranks, with INR 10,000/- for Rank 1, INR 8,000/- for Rank 2, INR 6,000/- for Rank 3, INR 4,000/- for Rank 4, INR 3,000/- for Rank 5, and INR 2,000/- each for students securing Rank 6 to Rank 10.</p>
<p>Mr. Sameer Ratnaparkhi took a special session for parents on the topic &ldquo;How Parents Can Support Growth Without Pressure&rdquo;. Mr. Saurabh Banwar encouraged students to stay focused and confident in their careers. The ceremony concluded with smiles, proud moments, and heartfelt memories.</p>`,
    extraImages: images("toppers-felicitation-ceremony", 4, "Topper's Felicitation Ceremony 5.0").map((img) => ({
      ...img,
      is_featured: false,
    })),
  },
  // ---- 2025 events already in the CMS: the 2025 sheet's titles, dates and write-ups ----
  // Sheet 2025 #2
  "aarambh-2025-induction-program-for-bed-students": {
    heading: "<p>\"Aarambh-2025\" &ndash; Induction Program for B.Ed Students</p>",
    short_para: "<p>Our Faculty of Education welcomed newly enrolled students of the Bachelor of Education at Aarambh-2025 &ndash; Induction Program.</p>",
    date: "08 Dec, 2025",
    content: `<p>Our Faculty of Education welcomed newly enrolled students of the Bachelor of Education at Aarambh-2025 &ndash; Induction Program. The event began with a traditional welcome of the students, which showcased the University's achievements and the success of our students. The welcome note was given by Dr. Saroj Nayyar, Assistant Professor, Faculty of Education. Dr. R. Shridhar, Vice-Chancellor, addressed the gathering with an inspiring welcome speech and highlighted the University&rsquo;s vision, values, and commitment towards quality education. Dr. Sandeep Gandhi, Registrar of Kalinga University, shared valuable insights through a presentation. Dr. Rahul Mishra, Dean of Academic Affairs and Controller of Examinations, highlighted the university&rsquo;s Code of Conduct and academic curriculum. Dr. Shraddha Verma, the dean of the education department, gave the students an update on clubs and activities, academic structure, and teaching-learning approaches of the department aligned with NEP 2020.</p>`,
    extraImages: images("aarambh-2025-induction-program-for-bed-students", 4, "\"Aarambh-2025\" &ndash; Induction Program for B.Ed Students", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #4
  "one-day-workshop": {
    heading: "<p>One-Day Workshop On - From Trends to Transformation: Harnessing Scopus &amp; Publishing Insights For Research Impact</p>",
    short_para: "<p>The Central Library and Research Department of Kalinga University, in collaboration with Elsevier, organised a one-day workshop held in two different sessions.</p>",
    date: "28 Nov, 2025",
    content: `<p>The Central Library and Research Department of Kalinga University, in collaboration with Elsevier, organised a one-day workshop - &ldquo;From Trends to Transformation: Harnessing Scopus &amp; Publishing Insights for Research Impact&rdquo; in a hybrid mode. The workshop saw an active participation of 30 research scholars, faculty members, and professionals in person, and more than 70 participants joined online from all across India. The event was inaugurated by Dr. R. Shridhar, Vice-Chancellor of Kalinga University, who highlighted the University&rsquo;s commitment towards research quality and publication visibility. The event was held in two sessions. In the 1st session, Dr. Nitin Ghosal, Ph.D., Customer Success Manager, South Asia, Elsevier, gave an in-depth overview of the Scopus database, navigation techniques, advanced search strategies, bibliometric data extraction, and effective research planning and collaboration.  In the 2nd session, Dr. Abdul Azeez E. P., Assistant Professor, Vellore Institute of Technology, focused on publishing insights, academic writing, common causes of manuscript rejection, and the emerging role of AI in research.</p>`,
    extraImages: images("one-day-workshop", 1, "One-Day Workshop On - From Trends to Transformation: Harnessing Scopus &amp; Publishing Insights For Research Impact", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #5
  "legal-aid-cell-commemorates-the-76th-year-of-the-indian-constitution": {
    heading: "<p>Legal Aid Cell Commemorates the 76th Year of the Indian Constitution</p>",
    short_para: "<p>To honour the spirit and values of the Indian Constitution, we celebrated the  76th Year of the Indian Constitution, which highlighted, i.e., justice, equality, liberty, and dignity.</p>",
    date: "26 Nov, 2025",
    content: `<p>To honour the spirit and values of the Indian Constitution, our Legal Aid Cell of the Faculty of Law, the Faculty of Education, and NSS jointly organised and celebrated the  76th Year of the Indian Constitution. Themed "Dignity Beyond Text: POSH as an Instrument to Enforce Article 14 &amp; 15 of the Constitution of India&rdquo;, the event highlighted the principles of the Indian Constitution, i.e., justice, equality, liberty, and dignity. The commemoration began with a Welcome Address by Dr. R. Shridhar, Vice-Chancellor, followed by the Oath-Taking Ceremony. A major highlight of the day was the Inauguration of the Wall of Fame of Chief Justices of India, paying tribute to the Chief Justices for protecting our Constitutional values. Dr. Deepak Kumar Srivastava, Associate Professor, Dean &amp; Registrar at Hidayatullah National Law University, Naya Raipur, delivered a speech on how the Constitution shapes social justice. The event also featured cultural performances that showcased India&rsquo;s unity and diversity.</p>`,
    extraImages: images("legal-aid-cell-commemorates-the-76th-year-of-the-indian-constitution", 4, "Legal Aid Cell Commemorates the 76th Year of the Indian Constitution", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #7
  "global-conference": {
    heading: "<p>Global Conference on &ldquo;Cyber Violence and Digital Deception: Understanding, Preventing, and Responding to Technology-Facilitated Crimes&rdquo;</p>",
    short_para: "<p>The Global Conference featured four technical sessions with eminent speakers and over 20 participants in each session.</p>",
    date: "20 Nov, 2025",
    display_date: "20–21 Nov, 2025",
    content: `<p>Our Faculty of Law organised a Global Conference 2025 on &ldquo;Cyber Violence and Digital Deception&rdquo; with an inspiring session led by the Chief Guest, Adv. Riju Raj Jamwal, Advocate, Supreme Court of India and Managing Partner, JRD &amp; Partners, New Delhi, along with Guests of Honour, Adv. Amishan Hussain and Adv. Divyansh Mishra. Their remarkable journey encouraged students to think beyond textbooks and prepare for the evolving demands of the legal world. Guest of Honour Adv. Rodney D. Ryder, Founding Partner, Scriboard, New Delhi, highlighted the need to understand the emerging domains such as cyber law, digital privacy, artificial intelligence, and intellectual property rights for legal professionals. This two-day event featured four technical sessions with eminent speakers and over 20 participants in each session. The conference stands as a testament to academic excellence and producing future-ready legal professionals.</p>`,
    extraImages: images("global-conference", 3, "Global Conference on &ldquo;Cyber Violence and Digital Deception: Understanding, Preventing, and Responding to Technology-Facilitated Crimes&rdquo;", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #8
  "kalinga-university-unveils-the-dr-yashwant-singh-parmar-legacy-special-collection": {
    heading: "<p>Kalinga University&rsquo;s Central Library Unveils the &lsquo;Dr. Yashwant Singh Parmar Legacy&rsquo; Special Collection</p>",
    short_para: "<p>With an aim to strengthen legal education, the Central Library of Kalinga University conducted the inauguration of the &ldquo;Dr. Yashwant Singh Parmar Legacy&rdquo;.</p>",
    date: "20 Nov, 2025",
    content: `<p>With an aim to strengthen legal education, the Central Library of Kalinga University conducted the inauguration of the &ldquo;Dr. Yashwant Singh Parmar Legacy&rdquo; - a distinguished Special Collection comprising 567 landmark Supreme Court cases spanning the years 1969 to 2025. This collection supports students, faculty members, researchers, and legal professionals, helping them understand legal principles in an organised manner. Distinguished guests and members of the legal fraternity attended the inaugural ceremony along with faculty members from our Faculty of Law. Organised by Dr. Mohammad Nasir and Dr. Azim Khan B. Pathan, the initiative proves our commitment towards research-focused legal education.</p>`,
    extraImages: images("kalinga-university-unveils-the-dr-yashwant-singh-parmar-legacy-special-collection", 5, "Kalinga University&rsquo;s Central Library Unveils the &lsquo;Dr. Yashwant Singh Parmar Legacy&rsquo; Special Collection", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #9
  "guest-lecture-on-ipr-for-innovators-and-entrepreneurs": {
    heading: "<p>Guest Lecture on IPR for Innovators and Entrepreneurs</p>",
    short_para: "<p>To address the importance of IPR in innovation and research to young scientists and entrepreneurs, an impactful guest lecture was organised by the Faculty of Science.</p>",
    date: "19 Nov, 2025",
    content: `<p>Our Faculty of Science successfully organised a guest lecture on IPR for Innovators and Entrepreneurs. The session began with a warm welcome by Dr. Anjaneyulu Bendi, Deputy Dean, Academic Affairs and Dean (In-charge), Faculty of Science, who highlighted the importance of Intellectual Property Rights (IPR) in innovation and research. Dr. Amit Dubey, Scientist &lsquo;D&rsquo;, Chhattisgarh Council of Science &amp; Technology, Raipur, simplified the basic concepts of IPR such as patents, copyrights, trademarks, and more. An interactive Q&amp;A session was held in which students and faculty members actively participated and addressed concerns about IPR. The program was aligned with the United Nations Sustainable Development Goals, promoting responsible innovation and economic sustainability.</p>`,
    extraImages: images("guest-lecture-on-ipr-for-innovators-and-entrepreneurs", 3, "Guest Lecture on IPR for Innovators and Entrepreneurs", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #11
  "blood-donation-camp-2025": {
    heading: "<p>Blood Donation Camp 2025</p>",
    short_para: "<p>In collaboration with the Good Hope Blood Centre, our Pharma club successfully organised a Blood Donation Camp aligned with the United Nations Sustainable Development Goals (UN SDG).</p>",
    date: "06 Nov, 2025",
    content: `<p>The Faculty of Pharmacy, under the Pharma Club, in collaboration with the Good Hope Blood Centre, successfully organised a Blood Donation Camp aligned with the United Nations Sustainable Development Goals (UN SDG) Nos. 3 (Good Health and Well-being) and 17 (Partnerships for the Goals). Students and faculty members participated, and a total of 73 units of blood were collected. The event was organised by Dr. Rahul Mishra, Dean of Academic Affairs, and Dr. Sandip Prasad Tiwari, Principal, Faculty of Pharmacy, Kalinga University. Each donor received a Certificate of Appreciation, a T-Shirt, a Pen, and refreshments as tokens of gratitude. Through this initiative, we not only contributed towards a noble cause but also contributed to saving people&rsquo;s lives.</p>`,
    extraImages: images("blood-donation-camp-2025", 6, "Blood Donation Camp 2025", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #13
  "international-conference": {
    heading: "<p>International Conference on &ldquo;Smart Technologies and Digital Transformation for Sustainable Development&rdquo; (ICSTDTSD 2025)</p>",
    short_para: "<p>The Faculty of Computer Science and Information Technology organised a two-day international conference, which saw an active participation of speakers and researchers from India and abroad.</p>",
    date: "30 Oct, 2025",
    display_date: "30–31 Oct, 2025",
    content: `<p>The Faculty of Computer Science and Information Technology organised a two-day international conference on &ldquo;Smart Technologies and Digital Transformation for Sustainable Development&rdquo;. The Chief Guests of the event were Dr. O. P. Vyas, Director of the International Institute of Information Technology (IIIT), Naya Raipur, and Dr. Sanjay Kumar, Professor and Head of the Department of Computer Science and Information Technology, and speakers and researchers from India and abroad. The conference featured technical sessions on innovation, renewable energy, and technological transformation. Over 700 participants, including faculty members, research scholars, and students, actively took part in discussions and paper presentations.</p>`,
    extraImages: images("international-conference", 10, "International Conference on &ldquo;Smart Technologies and Digital Transformation for Sustainable Development&rdquo; (ICSTDTSD 2025)", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #18
  "world-pharmacists-day-celebration": {
    heading: "<p>World Pharmacists&rsquo; Day Celebration</p>",
    short_para: "<p>We celebrated World Pharmacists Day, recognising its important role in healthcare and the treatment of diseases.</p>",
    date: "25 Sep, 2025",
    content: `<p>Our Faculty of Pharmacy celebrated World Pharmacists Day, recognising its important role in healthcare and treatment of diseases. The theme for this year&rsquo;s celebration was &ldquo;Think Health, Think Pharmacy&rdquo;, highlighting the role of pharmacists in addressing global healthcare challenges and promoting safe and effective medication. On this occasion, a Health &amp; Wellness Camp, Women&rsquo;s Health Screening, and Basic Life Support Training (CPR) were organised in collaboration with Shree Medishine Hospital, in which our students and faculty members actively participated. The event was inaugurated by Dr. Neha Pagare, Dr. Poonam Gupta, and their team from Shree Medishine Hospital, and was well coordinated under the guidance of Dr. Sandip Prasad Tiwari, Principal, Faculty of Pharmacy.</p>`,
    extraImages: images("world-pharmacists-day-celebration", 4, "World Pharmacists&rsquo; Day Celebration", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #21
  "world-ozone-day-2025": {
    heading: "<p>World Ozone Day 2025 Celebration with Painting Competition</p>",
    short_para: "<p>To spread awareness about the importance of protecting the ozone layer, the Green Club and Department of Zoology organised a painting competition on World Ozone Day for students.</p>",
    date: "24 Sep, 2025",
    content: `<p>To spread awareness about the importance of protecting the ozone layer, the Green Club and Department of Zoology organised a painting competition on World Ozone Day for students. The event was supported by the Chhattisgarh Environment Conservation Board (CECB). A total of 150 students from six government and private schools of Naya Raipur, along with the students of our University, participated in the competition. Students showcased their creativity in drawing and painting by making pictures relevant to the topic. Their creativity reflected concern for the environment as well as solutions for protecting the ozone layer. The program concluded with a prize distribution ceremony, where Mr. Amar Prakash Sawant, Public Relations Officer of CECB, awarded the winners. In the student category, the first prize was won by Chrystal House School, while the second and third prizes went to Kendriya Vidyalaya (Naya Raipur) and Government High School, Rakhi. Additionally, five consolation prizes were also awarded to encourage young talents.</p>`,
    extraImages: images("world-ozone-day-2025", 6, "World Ozone Day 2025 Celebration with Painting Competition", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #23
  "grand-book-fair-2025": {
    heading: "<p>Grand Book Fair 2025</p>",
    short_para: "<p>Our Central Library organised a two-day book Fair as part of the instructions received from the Department of Higher Education to organise special programs in celebration of the 25 years of Chhattisgarh Statehood.</p>",
    date: "18 Sep, 2025",
    display_date: "18–19 Sep, 2025",
    content: `<p>Our Central Library organised a two-day book Fair as part of the instructions received from the Department of Higher Education to organise special programs in celebration of the 25 years of Chhattisgarh Statehood (Silver Jubilee Year). The event began with Hon&rsquo;ble Chairman of Kalinga University Dr. Rajeev Kumar, in the presence of Shri Harendra Singh, Retired District Session Judge, Mewat (Haryana), along with Dr. Mohammad Nasir, University Librarian and staff members and faculty members from various departments. The Book Fair transformed the library into a lively hub, bringing book lovers together in one place. A major highlight was the &ldquo;Author Interaction Session,&rdquo; in which our faculty members who published their books shared their writing experiences. A total of six popular vendors were invited to the Book Fair, who showcased a wide range of books. This literary festival promoted knowledge and a culture of reading among students.</p>`,
    extraImages: images("grand-book-fair-2025", 3, "Grand Book Fair 2025", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #24
  "international-conference-scisustain-2025": {
    heading: "<p>International Conference &lsquo;SCISUSTAIN 2025&rsquo;</p>",
    short_para: "<p>Our Faculty of Science successfully organised a two-day International Conference - SCISUSTAIN 2025 in collaboration with the Council of Industrial Research, New Delhi, in a hybrid mode.</p>",
    date: "17 Sep, 2025",
    display_date: "17–18 Sep, 2025",
    content: `<p>Our Faculty of Science successfully organised a two-day International Conference - SCISUSTAIN 2025 in collaboration with Council of Industrial Research, New Delhi, on &ldquo;Fostering Sustainable Development through Interdisciplinary Scientific Research&rdquo;, in Hybrid Mode. The conference was inaugurated by Dr. Varnika Sharma, Chairperson, Chhattisgarh State Child Rights Protection Commission, and Mr. Raju Agasimani, Chief Conservator, Forest Department, Government of Chhattisgarh. The program began with a welcome address by Dr. Sandeep Gandhi, Registrar, Kalinga University. Other keynote speakers highlighted the role of youth towards environmental responsibility and scientific innovation. National and international experts from leading institutions in India, the USA, and South Korea covered topics such as cancer research, artificial intelligence for sustainability, forensic science, and energy technologies. Over 720 participants from across India and abroad joined the conference, presenting 66+ Online Presentations, 44 Oral Presentations, and 30 Poster Presentations. The afternoon session began with cultural performances by students, followed by the valedictory ceremony. The conference was successfully coordinated by the faculty members with the help of student volunteers. SCISUSTAIN 2025 promoted scientific collaboration and sustainable innovation.</p>`,
    extraImages: images("international-conference-scisustain-2025", 5, "International Conference &lsquo;SCISUSTAIN 2025&rsquo;", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #28
  "national-seminar-on-waste-optimization-and-sustainable-practices": {
    heading: "<p>A 3-day National Seminar on Waste Optimisation and Sustainable Practices</p>",
    short_para: "<p>The three-day National Seminar inspired participants to adopt sustainable practices for a cleaner and greener future and even promoted cross-cultural collaboration.</p>",
    date: "03 Sep, 2025",
    display_date: "03–05 Sep, 2025",
    content: `<p>Under the auspices of AICTE-ATAL VAANI, we organised a three-day National Seminar on &ldquo;Waste Optimisation and Sustainable Practices&rdquo;: A Sustainable Approach to Solid and E-Waste Management, Energy Recovery, and Climate Change Mitigation.&rdquo; Experts, researchers, students, and faculty members discussed solid and e-waste management, climate change mitigation, and energy recovery. The seminar promoted cross-cultural collaboration by featuring resource persons from Tamil Nadu. The inaugural speech was delivered by Chief Guest Dr. C.R. Prasanna, IAS, who delivered a speech on waste-to-wealth strategies. Guest of Honour Mr. Gurunanthan, IFS, mentioned sustainability policies, while other dignitaries shared their knowledge on cleaner technologies and energy recovery to seaweed-based recycling innovations. The seminar inspired participants to adopt sustainable practices for a cleaner and greener future.</p>`,
    extraImages: images("national-seminar-on-waste-optimization-and-sustainable-practices", 3, "A 3-day National Seminar on Waste Optimisation and Sustainable Practices", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #29
  "role-of-microorganisms-in-plants-and-human-health": {
    heading: "<p>Guest lecture on the &ldquo;Role of Microorganisms in Plants and Human Health&rdquo;</p>",
    short_para: "<p>The session highlighted the impact of microorganisms on human health and the use of techniques like prebiotics, probiotics, biotechnological applications, antibiotic resistance, natural remedies, and more.</p>",
    date: "28 Aug, 2025",
    content: `<p>The Department of Microbiology and Botany of our Faculty of Science organised an online guest lecture on &ldquo;Role of Microorganisms in Plants and Human Health&rdquo;. The session was delivered by Dr. Chayanika Putatunda, Associate Professor (Microbiology) at Om Sterling Global University, Haryana. He explained that the impact of microorganisms is not limited only to digestion, but it also affects our bones, kidneys, liver, lungs, heart, brain, and reproductive organs. It can lead to some serious diseases like depression, heart problems, diabetes, obesity, or cancer. For this, she informed the attendees about modern techniques like prebiotics, probiotics, synbiotics, and faecal microbiome transplantation as solutions. In the session, she also covered biotechnological applications of microbiology, the cleanliness of the Ganga River, the use of cyanobacteria, and indigenous remedies like the use of soil and turmeric. Organised by Dr. Faiz Baksh and Dr. Pradeep Kumar, the program was highly beneficial and informative.</p>`,
    extraImages: images("role-of-microorganisms-in-plants-and-human-health", 2, "Guest lecture on the &ldquo;Role of Microorganisms in Plants and Human Health&rdquo;", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #33
  "guest-lecture-on-essential-narcotic-drugs": {
    heading: "<p>Guest Lecture on &ldquo;Essential Narcotic Drugs: The Vigilance Needed for Safe Usage and Misuse Prevention&rdquo;</p>",
    short_para: "<p>The session highlighted the clinical importance of narcotic drugs in pain management and palliative care, and attendees were informed about proper usage and risks associated with misuse.</p>",
    date: "20 Aug, 2025",
    content: `<p>Our Faculty of Pharmacy organised a Guest Lecture on &ldquo;Essential Narcotic Drugs: The Vigilance Needed for Safe Usage and Misuse Prevention&rdquo;. The guest speaker was Dr. T. Pugazhenthan, Associate Professor, Faculty-in-Charge, Central Pharmacy &amp; Essential Narcotics Officer, AIIMS Raipur, Chhattisgarh, who highlighted the clinical importance of narcotic drugs in pain management and palliative care. He informed the attendees about proper usage and risks associated with misuse. The session focused on regulatory compliance, national guidelines, and ethical responsibilities in drug handling. The program was successfully conducted under the guidance of Dr. Sandip Prasad Tiwari, Principal, Faculty of Pharmacy, Kalinga University.</p>`,
    extraImages: images("guest-lecture-on-essential-narcotic-drugs", 2, "Guest Lecture on &ldquo;Essential Narcotic Drugs: The Vigilance Needed for Safe Usage and Misuse Prevention&rdquo;", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #42
  "judex-30-moot-court-competition-2025-26": {
    heading: "<p>Judex 3.0 Moot Court Competition 2025-26</p>",
    short_para: "<p>Virtual: 11.7.2025 - 12.7.2025 On-Campus: 01.08.2025 - 02.08.2025 The Judex 3.0 Human Rights Law Moot Court Competition 2025-26 featured Hon&rsquo;ble Justice Gautam Chourdiya, who shared insights on the role of law in protecting human rights.</p>",
    date: "11 Jul, 2025",
    display_date: "11 Jul – 02 Aug, 2025",
    content: `<p>Jointly organised by Surana &amp; Surana International Attorneys and our Faculty of Law, the Judex 3.0 Human Rights Law Moot Court Competition 2025-26 featured Hon&rsquo;ble Justice Gautam Chourdiya, who shared insights on the role of law in protecting human rights. Dr. R. Shridhar, Vice-Chancellor of Kalinga University, commenced the ceremony by welcoming all participants, while Dr. Azim Khan B. Pathan, Dean, Faculty of Law, highlighted the Faculty&rsquo;s commitment towards legal excellence. Mr. Preetam Surana, Partner &ndash; Dispute Resolution and Head of Academic Initiatives, shared the vision behind JUDEX. Twenty teams from across India presented arguments on human rights issues, among which eight top-performing teams were selected for the quarter-final round. The entire competition was effectively managed by Prof. (Mrs.) Saloni Tyagi Shrivastava, HOD in charge, along with Ms. Paluck Sharma, Mrs. Darshi Sharma Guhey, and student coordinators, ensured smooth coordination.</p>`,
    extraImages: images("judex-30-moot-court-competition-2025-26", 4, "Judex 3.0 Moot Court Competition 2025-26", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #48
  "icetsd-2025": {
    heading: "<p>International Conference on Emerging Technology for Sustainable Development (ICETSD) 2025</p>",
    short_para: "<p>Our Faculty of Technology successfully organised a Two-Day International Conference on &ldquo;Emerging Technology for Sustainable Development&rdquo; (ICETSD) 2025.</p>",
    date: "17 Apr, 2025",
    display_date: "17–18 Apr, 2025",
    content: `<p>Our Faculty of Technology successfully organised a Two-Day International Conference on &ldquo;Emerging Technology for Sustainable Development&rdquo; (ICETSD) 2025. It was in collaboration with Government Engineering College Raipur, Guru Ghasidas University Bilaspur, Visvesvaraya Group of Institutions Gautam Buddha Nagar, Ultra Tech Cement and Centre for Energy and Environmental Sustainability. Students, faculty members, researchers, industry experts, and policymakers explored the impact of emerging technologies on sustainable development. The Chief Guest of the event was Dr. S.P. Pandey, Advisor, Visvesvaraya Group of Institutions. The keynote speakers of the event were Dr. Sharad Chandra Srivastava, Professor and Dean, School of Engineering, Guru Ghasidas Vishwavidyalaya Bilaspur, who shared his thoughts on Industry 5.0, also known as Human-Tech Partnership, and Dr. Brijesh Patel, Research Professor, National Taiwan University, informed the participants on how new technologies are being used in Taiwan through social work and administrative actions. With over 550 participants, a total of 305 research papers were presented on different topics and a total of 7 technical sessions were conducted.</p>`,
    extraImages: images("icetsd-2025", 2, "International Conference on Emerging Technology for Sustainable Development (ICETSD) 2025", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #52
  "international-conference-icetsimd-2025": {
    heading: "<p>A Two-Day International Conference on 'Emerging Technology for Sustainable Innovation Management and Development' (ICETSIMD) 2025</p>",
    short_para: "<p>The Faculty of Information Technology and the IPR Cell organised a Two-Day International Conference on &ldquo;Emerging Technology for Sustainable Innovation Management and Development&rdquo;.</p>",
    date: "27 Mar, 2025",
    display_date: "27–28 Mar, 2025",
    content: `<p>The Faculty of Information Technology and the IPR Cell organised a Two-Day International Conference on 'Emerging Technology for Sustainable Innovation Management and Development'. The chief guests were Mr. Ravi Singh, Abhanpur, Sub-Divisional Officer (Revenue), Dr. R. Shridhar, Vice-Chancellor, Dr. Byju John, Director General, Dr. R. Udaya Kumar, Director of IPR Cell and Chairman of the conference Dr. O. P. Dewangan. Mr. Ravi Singh addressed in his speech that we should empower students with knowledge and skills to use existing technologies effectively. The Keynote speakers of the conference were Senior professors of Deakin University, Australia, Dr. Saman A. Gorji, Associate Professor of Mariano Marcos State University, Philippines, Dr. Erlin L. Gonzales, Associate Professor of Kamphaengphet Rajabhat University, Thailand and Dr. Khamphicha, Vice President, Kamphaengphet Rajabhat University, Thailand. There were various technical sessions conducted in which professors, academicians, and technology experts from India and abroad participated through a hybrid mode. Out of 1200 registered research scholars, a total of 319 research papers were selected, and 300 were presented in technical rounds. The event was well-coordinated by the students and faculty members of the IT department.</p>`,
    extraImages: images("international-conference-icetsimd-2025", 5, "A Two-Day International Conference on 'Emerging Technology for Sustainable Innovation Management and Development' (ICETSIMD) 2025", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #53
  "public-awareness-program-on-groundwater-quality-and-monitoring": {
    heading: "<p>Public Awareness Program on Groundwater Quality and Monitoring</p>",
    short_para: "<p>The event was organised to educate our students and local communities about the importance of sustainable groundwater management practices.</p>",
    date: "26 Mar, 2025",
    content: `<p>To educate our students and local communities about the importance of sustainable groundwater management practices, the Department of Zoology, in collaboration with the Central Groundwater Board (CGWB), Raipur, organised a Public Awareness Program on Groundwater Quality and Monitoring. Students and faculty members from Zoology, Botany, Biotechnology, and BBA participated in the program. To build engagement among participants, slogan-writing and extempore competitions were conducted on innovative ideas and powerful messages. The guests were Dr. Rajni Kant Sharma (Scientist-C, CGWB, NCCR, Raipur) and Dr. Priyanka Sonbarse (Scientist-D, CGWB, NCCR, Raipur), Senior Scientists from the Jal Shakti Department.</p>`,
    extraImages: images("public-awareness-program-on-groundwater-quality-and-monitoring", 2, "Public Awareness Program on Groundwater Quality and Monitoring", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #54
  "emerging-perspectives-and-future-trends-in-pharmaceuticals": {
    heading: "<p>Two&ndash;Day International Conference on \"Emerging Perspectives and Future Trends in Pharmaceuticals and Allied Sciences for Global Health and Well-being&rdquo;</p>",
    short_para: "<p>Our Faculty of Pharmacy successfully organised a Two-Day DST-SERB/ANRF, Govt. of India Sponsored International Conference to discuss advancements and challenges in the field of pharmaceuticals and allied sciences.</p>",
    date: "25 Mar, 2025",
    display_date: "25–26 Mar, 2025",
    content: `<p>Our Faculty of Pharmacy successfully organised a Two-Day DST-SERB/ANRF, Govt. of India Sponsored International Conference on &ldquo;Emerging Perspectives and Future Trends in Pharmaceuticals and Allied Sciences for Global Health and Well-being&rdquo; under the guidance of Conference Convener and Principal of Faculty of Pharmacy, Dr. Sandip Prasad Tiwari. Students, researchers, and industry professionals participated in the discussions related to advancements and challenges in the field of pharmaceuticals and allied sciences. Various dignitaries from around the globe gave remarkable speeches on global healthcare, innovations and well-being. The conference welcomed 640 students as participants. Day 2 welcomed 20 participants in online oral presentations, 10 participants in offline oral presentations and 18 participants in poster presentations. Winners of the competitions were awarded with certificates and trophies. The conference was concluded by Dr. Sandip Prasad Tiwari, Convenor and Principal of the Faculty of Pharmacy, Kalinga University, with a vote of thanks to all the Chief Guests, Guest of Honours, Special Guests, Keynote Speakers, Esteemed Delegates and Participants for their presence to make this event successful.</p>`,
    extraImages: images("emerging-perspectives-and-future-trends-in-pharmaceuticals", 4, "Two&ndash;Day International Conference on \"Emerging Perspectives and Future Trends in Pharmaceuticals and Allied Sciences for Global Health and Well-being&rdquo;", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #59
  "kalinga-university-clinches-gold-at-woodball": {
    heading: "<p>Kalinga University Clinches Gold at AIU Woodball Championship 2024-25 in Vadodara, Gujarat</p>",
    short_para: "<p>Among 44 universities of India, our Woodball team secured a Gold Medal in the Mixed Double Event and a Bronze Medal in the Women&rsquo;s Team Stroke category.</p>",
    date: "07 Mar, 2025",
    display_date: "07–10 Mar, 2025",
    unit: "Sports",
    content: `<p>Among 44 universities of India, our Woodball team secured a Gold Medal in the Mixed Double Event and a Bronze Medal in the Women&rsquo;s Team Stroke category at the AIU Woodball Championship 2024-25, held at Parul University, Vadodara, Gujarat. Our athletes were accompanied by Dr. Sanjeev Kumar Yadav (Assistant Professor, Faculty of Physical Education) and Ms. Anamika Shukla (Assistant, Department of Sports), under the mentorship of Dr. D. Kalidoss, Director, Sports of Kalinga University. Their outstanding performance is proof of their hard work and exceptional sportsmanship.</p>`,
    extraImages: images("kalinga-university-clinches-gold-at-woodball", 3, "Kalinga University Clinches Gold at AIU Woodball Championship 2024-25 in Vadodara, Gujarat", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #60
  "health-wellness-through-ayurveda": {
    heading: "<p>A session on \"Health &amp; Wellness through Ayurveda\"</p>",
    short_para: "<p>To raise awareness about Ayurveda, the Office of the Chief Proctor and the Faculty of Pharmacy organised a powerful discussion on &ldquo;Health &amp; Wellness through Ayurveda&rdquo;.</p>",
    date: "07 Mar, 2025",
    content: `<p>To raise awareness about Ayurveda, the Office of the Chief Proctor and the Faculty of Pharmacy organised a powerful discussion on &ldquo;Health &amp; Wellness through Ayurveda&rdquo;, presented by Dr. K. B. Srinivas Rao, a renowned Ayurveda Consultant and Panchkarma Specialist from Raipur. He addressed various misconceptions regarding Ayurvedic medicines and treatments of different diseases. He also explained its scientific principles and how it works effectively in disease prevention, along with other modern medical practices. Students and staff members actively participated in the discussion, and the event marked the University&rsquo;s commitment towards holistic education and well-being.</p>`,
    extraImages: images("health-wellness-through-ayurveda", 1, "A session on \"Health &amp; Wellness through Ayurveda\"", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #62
  "two-days-global-conference-on-recent-trends-in-law": {
    heading: "<p>Two Days Global Conference On Recent Trends in Law, Arbitration, Mediation, Economy and Society</p>",
    short_para: "<p>Our Faculty of Law, in collaboration with several prestigious institutions, organised a Two-Day Global Conference which was attended by legal experts, policymakers, and academicians.</p>",
    date: "28 Feb, 2025",
    display_date: "28 Feb – 01 Mar, 2025",
    content: `<p>Our Faculty of Law, in collaboration with several prestigious institutions, organised a Two-Day Global Conference on Recent Trends in Law, Arbitration, Mediation, Economy and Society, which was attended by legal experts, policymakers, and academicians. The welcome speech was given by Prof. (Dr.) Azimkhan B. Pathan, Dean, Faculty of Law, which was further carried on by Dr. R. Shridhar, Vice-Chancellor and Dr. Sandeep Gandhi, Registrar, Kalinga University. The keynote address was given by Hon&rsquo;ble Justice Saleem Marsoof, Former Judge of the Supreme Court of Sri Lanka, who presented a detailed analysis of global dispute resolution mechanisms, particularly focusing on arbitration and alternative dispute resolution (ADR). Adv. K. Riju Raj S. Jamwal, Advocate &amp; Legal Consultant, Supreme Court of India and Managing Partner, JRD &amp; Partners, highlighted the impact of artificial intelligence on the legal profession. Panel discussions formed an integral part of the event, covering topics such as the role of law and mediation in economic growth and social justice. The Vote of Thanks was delivered by Mrs. Saloni Tyagi Shrivastava, HOD, Faculty of Law, Kalinga University. The second day of the conference continued with technical sessions, research paper presentations, and interactive discussions. The conference saw the participation of 200 research paper presenters and 150 attendees, and Certificates of Merit were awarded to the top three best paper presentations.</p>`,
    extraImages: images("two-days-global-conference-on-recent-trends-in-law", 4, "Two Days Global Conference On Recent Trends in Law, Arbitration, Mediation, Economy and Society", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
  // Sheet 2025 #64
  "hackathon-2025": {
    heading: "<p>Hackathon-2025</p>",
    short_para: "<p>The Faculty of Information Technology successfully conducted the 24-hour KU Hackathon-2025 at its campus, bringing together 26 teams from six different states.</p>",
    date: "13 Feb, 2025",
    display_date: "13–14 Feb, 2025",
    content: `<p>The Faculty of Information Technology successfully conducted the 24-hour KU Hackathon-2025 at its campus, bringing together 26 teams from six different states. The Chief Guest was Mr. Vinod Pande, Project Manager at Yasham Software Services and the Guest of Honour was Dr. Piyush Mehta, CEO of Foresight Edge Private Limited. Dr. Omprakash Dewangan, Head of the Department of CS and IT and Convener of the event, delivered the opening speech, followed by Dr. R. Shridhar, Vice-Chancellor of Kalinga University and Dr. Byju John, Director General of Kalinga University.</p>
<p>The winners were:</p>
<ul><li>1st Prize (INR 10,000/-) &ndash; Team BW Zero Waste Pioneers (Hirak Ganguly &amp; Ipsita Tanaya Phukan, Braneware University, Kolkata)</li><li>2nd Prize (INR 7,500/-) &ndash; Team Spartans (Amarjit Singh &amp; Priyanshu Prasad, IIT Madras)</li><li>3rd Prize (INR 5,000/-) &ndash; Team Kavach (Arhasi Soni &amp; Jasleen Kaur Matharoo, Amity University, Raipur)</li></ul>
<p>The event was well-coordinated by Mr. Kamlesh Kumar Yadav, Assistant Professor, with support from other faculty members of the CS &amp; IT department. The valedictory ceremony was graced by Chief Guest Dr. Sreejit Panicker, Training Head at Techment Technology Pvt. Ltd.</p>`,
    extraImages: images("hackathon-2025", 4, "Hackathon-2025", IMG_2025).map((img) => ({ ...img, is_featured: false })),
  },
};

/**
 * Events shown in the News & Events page's Event Calendar: only the ones listed
 * in the "Events Sheet - Website" sheet. Every CMS event not listed here is
 * left out. Events added to LOCAL_NEWS_EVENTS or CMS_EVENT_PATCHES appear
 * automatically; add a slug to EXTRA_CALENDAR_SLUGS to show an untouched CMS event.
 */
const EXTRA_CALENDAR_SLUGS = [];
export const EVENT_CALENDAR_SLUGS = new Set([
  ...LOCAL_NEWS_EVENTS.map((item) => item.slug),
  ...Object.keys(CMS_EVENT_PATCHES),
  ...EXTRA_CALENDAR_SLUGS,
]);

/**
 * Events listed under "Past Events (Registrations Close)" in the Event
 * Calendar, whatever their date. Upcoming events not listed here show under
 * "Upcoming Events (Registrations Open)".
 */
export const REGISTRATION_CLOSED_SLUGS = new Set([
  // Moved here from the News & Events page's Upcoming Conferences section
  "icdiacs-2026-conference",
  "global-conference-on-ai-and-legal-governance",
]);

const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

/** Parses the CMS "23 May, 2026" date format; returns NaN for anything else. */
function eventTime(item) {
  const m = /^(\d{1,2}) ([A-Z][a-z]{2})[a-z]*,? (\d{4})$/.exec((item?.date || "").trim());
  if (!m || MONTHS[m[2]] === undefined) return NaN;
  return Date.UTC(+m[3], MONTHS[m[2]], +m[1]);
}

function applyPatch(item) {
  const patch = item && CMS_EVENT_PATCHES[item.slug];
  if (!patch) return item;
  const { extraImages = [], ...fields } = patch;
  return { ...item, ...fields, images: [...(item.images || []), ...extraImages] };
}

function matchesParams(item, params = {}) {
  if (params.department && String(item.department) !== String(params.department)) return false;
  if (params.category && String(item.category) !== String(params.category)) return false;
  if (params.slug && item.slug !== params.slug) return false;
  return true;
}

/**
 * Merges local events into a `/news-events/` list response, applies CMS
 * patches, and keeps the list newest-first (undated CMS items stay last, in
 * their API order).
 */
export function mergeLocalNewsEvents(data, params = {}) {
  const apiResults = (data?.results || []).map(applyPatch);
  const apiSlugs = new Set(apiResults.map((item) => item.slug));
  const local = LOCAL_NEWS_EVENTS.filter((item) => !apiSlugs.has(item.slug) && matchesParams(item, params));
  if (local.length === 0 && apiResults.every((item, i) => item === data?.results?.[i])) return data;

  const merged = [...apiResults, ...local]
    .map((item, index) => ({ item, index, t: eventTime(item) }))
    .sort((a, b) => {
      const aDated = !Number.isNaN(a.t);
      const bDated = !Number.isNaN(b.t);
      if (aDated && bDated) return b.t - a.t || a.index - b.index;
      if (aDated !== bDated) return aDated ? -1 : 1;
      return a.index - b.index;
    })
    .map(({ item }) => item);

  return { ...(data || {}), count: (data?.count || apiResults.length) + local.length, results: merged };
}

const stripTags = (html = "") =>
  html
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lsquo;|&rsquo;/g, "'")
    .replace(/&ndash;/g, "–")
    .trim();

/**
 * StudentActivities-ready cards for the given local event slugs, for pages
 * that show a hand-picked set of events rather than a CMS department feed.
 */
export function getLocalEventActivities(slugs) {
  return slugs
    .map(getLocalNewsEvent)
    .filter(Boolean)
    .map((item) => ({
      id: item.id,
      title: stripTags(item.heading),
      description: stripTags(item.short_para),
      imageSrc: item.primary_image.image,
      imageAlt: stripTags(item.heading),
      date: item.date,
      buttonText: "Read More",
      slug: item.slug,
    }));
}

/** Local events tagged to a course page outside its faculty's events. */
export function getCourseEvents(courseSlug) {
  return courseSlug ? LOCAL_NEWS_EVENTS.filter((item) => item.courses?.includes(courseSlug)) : [];
}

/** Local record for a slug, if any. */
export function getLocalNewsEvent(slug) {
  return LOCAL_NEWS_EVENTS.find((item) => item.slug === slug) || null;
}

/** Applies a CMS patch (if any) to a single detail response. */
export function patchNewsEventDetail(item) {
  return applyPatch(item);
}
