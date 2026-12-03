"use client";

import React, { useState } from 'react';
import MainIntro from '../components/about/main_intro';
import ImageListItem from '../components/ccrc/imagelistitem';
import FAQ from '../components/general/faq';
import ProgramsOffered from '../components/department/programs-offered';
import OurPrograms from '../components/admissions/our_programs';
import MentorIntro from '../components/department/dept_head_intro';
import QuickLinks from '../components/general/quick_links';
import StandardFormatFAQ from '../components/general/standard-format-faq';
import PublicationCard from "../components/general/PublicationCard";
import SectionHeading from "../components/general/SectionHeading";
import { editorialBoardData } from './editorialBoardData';

const UnivistaJournalPage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTheme, setSelectedTheme] = useState(null);

    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);

    // Archives tabs: Volume 1 Issue 1 / Issue 2 / Issue 3
    const [activeArchiveTab, setActiveArchiveTab] = useState("issue1");

    const handleExploreMember = (member) => {
        setSelectedMember(member);
        setIsProfileModalOpen(true);
    };

    const boardDataWithHandler = editorialBoardData.map(member => ({
        ...member,
        title: member.name,
        subtitle: member.designation,
        designation: null,
        department: member.email,
        onExplore: handleExploreMember
    }));

    const EditorialMemberModal = ({ isOpen, onClose, member }) => {
        if (!isOpen || !member) return null;
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                onClick={onClose}>
                <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
                    onClick={(e) => e.stopPropagation()}>
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-[var(--dark-blue)] text-white">
                        <div className="flex flex-col">
                            <h2 className="text-xl md:text-2xl font-bold font-plus-jakarta-sans text-white">{member.name}</h2>
                            <p className="text-white/80 text-sm">{member.designation}</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                    </div>
                    <div className="p-8 overflow-y-auto custom-scrollbar flex-1 flex flex-col md:flex-row gap-8">
                        <div className="w-full md:w-1/3 flex flex-col gap-4">
                            <div className="rounded-xl overflow-hidden shadow-md border border-gray-100 bg-gray-50 flex items-center justify-center p-2">
                                <img src={member.img} alt={member.name} className="w-full max-h-64 object-contain rounded-lg" />
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-3 text-sm">
                                <div><strong className="text-[var(--dark-blue)]">Affiliation:</strong><br />{member.affiliation}</div>
                                <div><strong className="text-[var(--dark-blue)]">Email:</strong><br /><a href={`mailto:${member.email}`} className="text-[var(--button-red)] hover:underline break-all">{member.email}</a></div>
                                {member.scopus && member.scopus !== "NA" && <div><strong className="text-[var(--dark-blue)]">Scopus ID:</strong><br />{member.scopus}</div>}
                                {member.orcid && member.orcid !== "NA" && <div><strong className="text-[var(--dark-blue)]">ORCID:</strong><br />{member.orcid}</div>}
                                {member.irins && member.irins !== "NA" && <div><strong className="text-[var(--dark-blue)]">IRINS/Vidwan ID:</strong><br />{member.irins}</div>}
                            </div>
                        </div>
                        <div className="w-full md:w-2/3">
                            <h3 className="text-lg font-bold text-[var(--button-red)] mb-4 border-b border-gray-200 pb-2">Expertise & Biography</h3>
                            <div className="text-gray-700 leading-relaxed font-plus-jakarta-sans whitespace-pre-wrap">
                                {member.expertise}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const ThemeModal = ({ isOpen, onClose, theme }) => {
        if (!isOpen || !theme) return null;
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-[var(--dark-blue)] text-white">
                        <div className="flex flex-col">
                            <h2 className="text-xl md:text-2xl font-bold font-plus-jakarta-sans text-white">{theme.shortName}</h2>
                            <p className="text-white/80 text-sm">{theme.title}</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                    </div>
                    <div className="p-8 overflow-y-auto custom-scrollbar flex-1">
                        <div className="space-y-6 text-gray-700 leading-relaxed">
                            <div>
                                <h3 className="text-sm font-bold text-[var(--button-red)] uppercase tracking-wider mb-3">Sub-Themes</h3>
                                <ul className="list-disc pl-5 space-y-2 text-gray-800">
                                    {theme.items && theme.items.map((item, index) => (
                                        <li key={index} className="leading-relaxed">{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 border-t border-gray-100 flex justify-end">
                        <button onClick={onClose} className="px-6 py-2 bg-[var(--button-red)] text-white rounded-lg font-medium hover:bg-[var(--dark-orange-red)] transition-colors">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const aimsAndScopeItems = [
        { text: "Research Articles / Research Papers: Word Limit: 7,000 to 9,000 words, inclusive of footnotes. Submissions should present original, in-depth research with significant scholarly contribution." },
        { text: "Review Papers: Word Limit: 2,000 to 3,000 words, inclusive of footnote. Reviews should critically evaluate current literature and highlight developments or gaps in the field." },
        { text: "Case Studies: Word Limit: 1,500 to 2,500 words, excluding footnotes. Case studies should provide detailed analysis, practical insights, and implications for research or practice." },
        { text: "All submissions should follow academic standards for formatting, citations, and ethical research practices. Authors are encouraged to ensure originality, clarity, and relevance to multidisciplinary research." }
    ];

    const journalQuickLinks = [
        {
            id: 1,
            title: "Research Articles / Research Papers",
            description: "7,000 to 9,000 words, inclusive of footnotes.",
            icon: "https://cdn.kalingauniversity.ac.in/icons/Extensive+Research+Facilities.svg",
            href: "#"
        },
        {
            id: 2,
            title: "Review Papers",
            description: "2,000 to 3,000 words, inclusive of footnotes.",
            icon: "https://cdn.kalingauniversity.ac.in/kif/Entrepreneurial+Thinking.svg",
            href: "#"
        },
        {
            id: 3,
            title: "Case Studies",
            description: "1,500 to 2,500 words, excluding footnotes.",
            icon: "https://cdn.kalingauniversity.ac.in/academics/icons/teachings.svg",
            href: "#"
        }
    ];

    const consolidatedFAQItems = [
        {
            id: 1,
            question: "Format and Citation Guidelines",
            answer: `
                <ul class="list-disc pl-5 space-y-2">
                    <li><strong>File Format:</strong> Submit your manuscript in Microsoft Word format (.doc or .docx preferred).</li>
                    <li><strong>Main Title:</strong> Centered, bold, full capitals, 14-point font, Times New Roman.</li>
                    <li><strong>Author Details:</strong> Below the title, include author(s) name(s), designation(s), and institution(s). Capitalize Each Word, bold, 12-point Times New Roman, centered.</li>
                    <li><strong>Main Text:</strong> Times New Roman, 12-point font, 1.5 line spacing, justified alignment.</li>
                    <li><strong>Subtitles:</strong> Bold, sentence case, 12-point font, Times New Roman, left aligned.</li>
                    <li><strong>Footnotes:</strong> Times New Roman, 10-point font, single spacing.</li>
                    <li><strong>Citation Style:</strong> APA Citation Style.</li>
                    <li><strong>Plagiarism:</strong> Similarity index must be below 10%.</li>
                </ul>
            `
        },
        {
            id: 2,
            question: "Submission Procedure",
            answer: `
                <p><strong>Submission Email:</strong> Manuscripts must be submitted via email to: <a href="mailto:univista.journal@kalingauniversity.ac.in" class="text-[var(--button-red)] hover:underline">univista.journal@kalingauniversity.ac.in</a></p>
                <p class="mt-4"><strong>File Naming Convention:</strong> The manuscript file should be named using the Author’s Full Name followed by the Title of the Paper.</p>
            `
        },
        {
            id: 3,
            question: "Publication Policy",
            answer: `
                <div class="space-y-4">
                    <p><strong>Originality and Exclusivity:</strong> Submissions must be the original, unpublished work of the author(s) and should not be under consideration elsewhere. Any manuscript found to contain plagiarized material or infringing copyright laws will be immediately disqualified from publication.</p>
                    <p><strong>Copyright and Licensing:</strong> By submitting their manuscript to the Univista: International Journal of Research and Studies, the author(s) grant exclusive copyright to Kalinga University. The University reserves the right to publish, reproduce, and distribute the content in any format or medium, in full or in part, with due credit to the author(s), and in accordance with the provisions of fair use under the Copyright Act.</p>
                    <p><strong>Editorial Discretion:</strong> The editorial team reserves the right to make editorial changes to submissions for clarity, formatting, and language—either partially or fully—without requiring prior approval or further notice to the author(s), while ensuring the core content remains intact.</p>
                    <p><strong>Peer Review Process:</strong> All submissions that clear the preliminary editorial screening will undergo a double-blind peer review, ensuring anonymity of both the author(s) and reviewers. Final decisions regarding publication will be based on the recommendations received through this rigorous review process.</p>
                </div>
            `
        },
    ];

    const archivesData = [
        {
            id: 1,
            shortName: "Experimental Analysis and Modelling of Solar Panel of Two-Diode Model (TDM)...",
            title: "Praveen Kumar Yadaw, Mohammad Arsh Khan, Manoj Kumar Nigam",
            duration: "Page range: 1-10 | Jan - March 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/1.+Experimental+Analysis+and+Modelling+of+Solar+Panel+-+Naya+Raipur+(1)+(1).pdf"
        },
        {
            id: 2,
            shortName: "Green Finance and Its Impact on Business Models in Emerging Markets",
            title: "Sweta Srivastav and Dr. Deepti Patnaik",
            duration: "Page range: 11-21 | Jan - March 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/2.+Green+Finance+and+Its+Impact+on+Business+Models+in+Emerging+Markets_Updated+(1)+(1)+-+sweta+srivastav+(1)+(1).pdf"
        },
        {
            id: 3,
            shortName: "Impact of Artificial Intelligence on Rwandan Educational Sustainability",
            title: "Niyitanga gilbert beco",
            duration: "Page range: 22-33 | Jan - March 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/3.+Impact+of+Artificial+Intelligence+on+Rwandan+Educational+Sustainability+(1)+(1).pdf"
        },
        {
            id: 4,
            shortName: "Design and Modelling of Autonomous Quad Copter",
            title: "Vijayalaxmi Biradar, Sarat Chandra Mohanty",
            duration: "Page range: 34-39 | Jan - March 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/4.+Manuscript-Drone+_Modified+(1)+(1).pdf"
        },
        {
            id: 5,
            shortName: "Assistive Technology:- An Alternative for Locomotion Disability...",
            title: "Vijayalaxmi Biradar, Sarat Chandra Mohanty",
            duration: "Page range: 40-45 | Jan - March 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/5.+IEEE+Manuscript-1+Assistive+Technology+(1)+(1).pdf"
        },
        {
            id: 6,
            shortName: "Hybrid Nano fluid: An Overview on preparation methods, properties, and its application",
            title: "Priyanshu Mahanti, Shailesh Singh Thakur",
            duration: "Page range: 46-56 | Jan - March 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/6.+Hybrid+Nano+fluid+An+Overview+on+preparation+methods%2C+properties%2C+and+its+application+(1)+(1).pdf"
        }
    ];

    // Volume 1, Issue 2
    const archivesIssue2Data = [
        {
            id: 2,
            shortName: "Performance Evaluation Of Biodegradable Hydraulic Fluids In Industrial Actuators",
            title: "Kouakou Marius Kouakoul",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/2-marius-KK.pdf"
        },
        {
            id: 3,
            shortName: "Experimental Investigation Of Self-Compacting Concrete Using Rice Husk Ash",
            title: "Angel Lakra",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/3-Angel-Lakra.pdf"
        },
        {
            id: 4,
            shortName: "Causes Of Low Hydraulic Pressure In The Excavator Control Valve And Their Solutions",
            title: "Mr. Samuel P Zarwolo",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/4-Mr-Samuel-P-Zarwoloo.pdf"
        },
        {
            id: 5,
            shortName: "Building Construction: Planning, Structural Arrangement, And Execution Of A Healthcare Facility",
            title: "Ankit Yadav",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/5-Ankit-Yadav.pdf"
        },
        {
            id: 6,
            shortName: "The Comparison Of Resistance Of V-Groove Weld And Normal Butt Joint Weld In Metal",
            title: "Toure Natouyoman Julien",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/6-Toure-Natouyoman-Julien.pdf"
        },
        {
            id: 7,
            shortName: "Experimental Evaluation Of Construction Materials Used In Building Construction",
            title: "Rahul Raj Yadav",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/7-Rahul-raj.pdf"
        },
        {
            id: 8,
            shortName: "Analys Of Foundation Design Methods For Long-Life Road Pavements",
            title: "Evandra Bartolomeu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/8-Evandra-Bartolomeu.pdf"
        },
        {
            id: 9,
            shortName: "Analysis Of Ambient Temperature Impact On Ev Battery Degradation",
            title: "SK Farid",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/9-SK-Farid-Final-Paper.pdf"
        },
        {
            id: 10,
            shortName: "Comprehensive Analysis Of Planning, Design, Construction, And Quality Control In Nh 748a Highway Project",
            title: "Rohan Tiwari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/10-Rohan-Tiwari.pdf"
        },
        {
            id: 11,
            shortName: "Tracking And Digital Inspection Systems In Automotive Manufacturing",
            title: "Sahil Kumar Gupta",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/11-Sahil-Kumar-Gupta.pdf"
        },
        {
            id: 12,
            shortName: "A Comparative Review Of Performance Factors Affecting The Efficiency Of Solar Photovoltaic Systems",
            title: "Ankit Kumar Tirkey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/12-Ankit-Kumar-Tirkey-Technology.pdf"
        },
        {
            id: 14,
            shortName: "The Roles Of Diagnostic Tools In A Honda Maintenance Workshop",
            title: "Jessian Tanaka Mutsago",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/14-Jessian.pdf"
        },
        {
            id: 15,
            shortName: "A Comparative Case Study On Photovoltaic Material Used In Solar Power Generation In Industries And The Efficiency Of The Materials",
            title: "Ayush Parmar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/15-Ayush-Research-Paper.pdf"
        },
        {
            id: 16,
            shortName: "Execution Of Residential Building And Test For Quality Assurance",
            title: "Kwajok Jada Loloku",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/16-Kwajok-Jada-Loloku.pdf"
        },
        {
            id: 17,
            shortName: "Failure Analysis Of Collector Nozzle In Slide Gate System During Continuous Casting",
            title: "Shivam Prakash",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/17-Shivam-Prakash.pdf"
        },
        {
            id: 18,
            shortName: "Matlab-Based Analysis Of Condition Monitoring And Harmonic Mitigation In Industrial Motor Drives",
            title: "Saurabh Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/18-Saurabh-Kumar.pdf"
        },
        {
            id: 19,
            shortName: "Energy Efficiency, Thermodynamics, And Design Optimization In Internal Combution Engines: A Comprehensive Review",
            title: "Fokou Tchioffo Padoras",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/19-Fokou.pdf"
        },
        {
            id: 20,
            shortName: "Power Quality Improvement By Mitigation Of Harmonics Using Shunt Active Power Filter And Its Comparative Analysis",
            title: "Pradeep Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/20-Pradeep.pdf"
        },
        {
            id: 21,
            shortName: "Experiment The Effect Of Excessive Superplasticizer Dosage On Concrete Property",
            title: "Tashvendra dhruw",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/21-Tashvendra-dhruw.pdf"
        },
        {
            id: 23,
            shortName: "Experimental Study Of Use Of Waste Plastic In Road Construction",
            title: "Deepa Banerjee",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/23-Deepa.pdf"
        },
        {
            id: 24,
            shortName: "Fuzzy Logic-Based Prediction Of Weld Quality In Shielded Metal Arc Welding Of Mild Steel Joints",
            title: "Navin Shrivastava",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/24-Navin-Shrivastava.pdf"
        },
        {
            id: 25,
            shortName: "Design And Implementation Of Grid Connected To Solar Pv System",
            title: "Devwrath Telam",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/25-Devwrath-Telam.pdf"
        },
        {
            id: 26,
            shortName: "An Experimental Investigation On Plain And Reinforced Self - Curing Concrete",
            title: "Lokesh Verma",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/26-Lokesh.pdf"
        },
        {
            id: 27,
            shortName: "Impact Of Curing Techniques On Sustainable Concrete",
            title: "Piyush Kumar Dewangan",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/27-piyush.pdf"
        },
        {
            id: 28,
            shortName: "An Experimental Study On The Mechanical Properties Of High-Strength Self-Compacting Concrete Mixes",
            title: "Pankaj Singh Thakur",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/28-Pankaj-Singh.pdf"
        },
        {
            id: 29,
            shortName: "Experimental Investigation On The Use Of Fiber Reinforced Concrete In Rigid Pavement",
            title: "Anil Paikara",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/29-Anil.pdf"
        },
        {
           id: 30,
            shortName: "International Relations, Contemporary Issues, Challenges And Global Power Dynamics",
            title: "Prachi Pandey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/1-Prachi-Pandey.pdf" 
        },
        {
           id: 31,
            shortName: "Indian Loanwords In Digital Culture And Social Media",
            title: "Saanvi Verma",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/2-Saanvi.pdf" 
        },
        {
           id: 32,
            shortName: "Meme Culture In Political Issues: An Examination Of Public Opinion, Political Communication, And Its Impact On Audience Perception In The Digital Era",
            title: "Anjali Sharma",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/3-anjali-sharma-research-paper.pdf" 
        },
        {
           id: 33,
            shortName: "Role Of Youtube Journalism In Shaping Public Opinion Among Youth",
            title: "Ank Pandey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/4-Ank-pandey.pdf" 
        },
        {
           id: 34,
            shortName: "The Influence Of Environmental Science Journalism On Public Policy Discourse In India- An Analysis Of Media Framing And Agenda Setting",
            title: "Aadya Anuska Pani",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/5-Aadya.pdf" 
        },
        {
           id: 35,
            shortName: "Influence Of Short Videos (Reels/Shorts) On Youth’s News Understanding",
            title: "Nutan Chandrakar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/6-Nutan-Chandrakar.pdf" 
        },
        {
           id: 36,
            shortName: "Citizen Journalism And Media Ethics: Challenges And Opportunities",
            title: "Garima Agrawal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/7-Garima-Agrawal-JMS-A&H.pdf" 
        },
        {
           id: 37,
            shortName: "The Effect Of Ott Platforms On Television Advertising Revenue",
            title: "Geetanjali Naik",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/8-GEETANJALI-NAIK.pdf" 
        },
        {
           id: 38,
            shortName: "PR 2.0: Navigating The Artificial Revolution In Public Relations Practices In The Current Era",
            title: "Khushbu Shaw",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/9-Khushbu-Shaw.pdf" 
        },
        {
           id: 39,
            shortName: "Visual Storytelling Techniques In The Films Of Sanjay Leela Bhansali",
            title: "Sandili Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/10-Sandili-Singh-Research-Paper-BAJMC.pdf" 
        },
        {
           id: 40,
            shortName: "Impact Of Instagram Usage On Self-Esteem Among University Students",
            title: "Thabo Donald Maholela",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/11-Thabo-Maholela-Research-Paper-BAJMC.pdf" 
        },
        {
           id: 41,
            shortName: "Community Radio As A Tool For Development Communication In Raipur",
            title: "Jiya Saluja",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/12%20JIYA%20SALUJA-RESEARCH%20PAPER.pdf" 
        },
        {
           id: 42,
            shortName: "A Study On The Exploring Online Media Trends In News Content",
            title: "Takunda John Dzikadza",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/13%20Takunda%20John%20Dzikadza%20BAJMC.pdf" 
        },
        {
           id: 43,
            shortName: "The Role Of Parenting Styles In Child Behavioral Development",
            title: "Barkha Jagat",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/14%20barkha.pdf" 
        },
        {
           id: 44,
            shortName: "Macro Behavioral Responses To Geopolitical Price Shocks: An Svar Analysis Of Imported Inflation In India",
            title: "Rahul Sindhu, Dr. Bikash Behera",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/15%20Rahul%20Sindhu%20o.pdf" 
        },
        {
           id: 45,
            shortName: "The Impact Of Social Media On University Students",
            title: "Dr Esha Chatterjee",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/16%20Dr%20Esha%20Chatterjee.pdf" 
        },
        {
           id: 46,
            shortName: "Cultural Harmony And Cross-Cultural Friendship In Rabindranath Tagore’s Kabuliwala",
            title: "Aakash Barik",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/17%20Aakash%20Barik.pdf" 
        },
        {
           id: 47,
            shortName: "Digital Social Media And News: A New Age Journalism",
            title: "Chetan Agrawal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/18%20CHETAN%20AGRAWAL%20%20%20BAJMC%201.pdf" 
        },
        {
           id: 48,
            shortName: "Assesment On Political Campaign Among Youth Through Online Media Content",
            title: "Anjali Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/20%20Anjali%20Singh%20MAJMC%20IV.pdf" 
        },
        {
           id: 49,
            shortName: "Spatial Patterns Of Urban Heat Island In Raipur City: An Analysis Based On Land Surface Temperature And Land Use Characteristics",
            title: "Anushka Raj",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/21%20Anushka%20Raj.pdf" 
        },
        {
           id: 50,
            shortName: "Impact Of Youtube Journalism On Traditional Journalism",
            title: "Priya Haldar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/22%20RESEARCH%20PAPER%20PRIYA.pdf" 
        },
        {
           id: 51,
            shortName: "Rise Of Instagram News Pages And Youth Engagement: Patterns, Perceptions, And Implications",
            title: "Punam Kumari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/23%20Poonam%20Kumari.pdf" 
        },
        {
           id: 52,
            shortName: "Impact Of Placebo On Variance Psychological Disorders A Secondary Data Analysis Of Published Research Datasets",
            title: "Mr. Avinash Khandel",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/25%20Mr.%20Avinash%20Khandel.pdf" 
        },
        {
           id: 53,
            shortName: "Economic Benefits Of European Integration (European Union)",
            title: "Ankita Subudhi",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/27%20Ankita%20Subudhi%20o.pdf" 
        },
        {
           id: 54,
            shortName: "The Effects Of Social Media On Mental Health Among Adolescents",
            title: "Ankita Rathore",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/28%20Ankita%20Rathore%20o.pdf" 
        },
        {
           id: 55,
            shortName: "Financial Performance Of The Mahatma Gandhi National Rural Employment Guarantee Act In Chhattisgarh",
            title: "Bipul Kumar Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/29%20Bipul%20Kumar%20Singh%20o.pdf" 
        },
        {
           id: 56,
            shortName: "Social Structure And Cultural Interaction In India During The Delhi Sultanate 1206-1526",
            title: "Mohammad Aun Kamdar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/30%20Mohammad%20Aun%20Kamdar%20o.pdf" 
        },
        {
           id: 57,
            shortName: "Rural Development In India: Challenges, Policies, And Prospects",
            title: "Alok Parihari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/31%20Alok%20Parihari%20o.pdf" 
        },
        {
           id: 58,
            shortName: "Digital Payment Systems In India: Adoption, Growth, And Challenges",
            title: "Harsh Kumar Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/32%20Harsh%20Kumar%20o.pdf" 
        },
        {
           id: 59,
            shortName: "Non-Banking Financial Corporations: Adoption, Growth & Challenges",
            title: "Abhirup Banerjee",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/33%20Abhirup%20Banerjee%20o.pdf" 
        },
        {
           id: 60,
            shortName: "Historical Background Of The Indian Constitution: From British Acts To Independence (1773–1947)",
            title: "Aastha Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/34%20Aastha%20Sahu%20o.pdf" 
        },
        {
           id: 61,
            shortName: "Foundations Of Indian Foreign Policy Under Jawaharlal Nehru (1947-1964)",
            title: "Veleena Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/35%20Veleena%20o.pdf" 
        },
        {
           id: 62,
            shortName: "Indian Loanwords In Digital Culture And Social Media",
            title: "Yamini Pal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/36%20Yamini%20o.pdf" 
        },
        {
           id: 63,
            shortName: "The India–United Kingdom Comprehensive Economic And Trade Agreement",
            title: "Devanshi Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/37%20Devanshi%20Singh%20o.pdf" 
        },
        {
           id: 64,
            shortName: "Effect Of Sleep Deprivation On Cognitive Functions & Decision Making",
            title: "Nidhi Garg",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/38%20Nidhi%20Garg%20o.pdf" 
        },
        {
           id: 65,
            shortName: "Impact Of Inflation On Economic Growth In India",
            title: "Rewant Mishra",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/39%20Renawat%20Mishra.pdf" 
        },
        {
           id: 66,
            shortName: "Re-Examining The 'Principled Distance': Constitutional Secularism In India And Its Contemporary Challenges",
            title: "Anuradha Yadav",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/40%20Anuradha%20o.pdf" 
        },
        {
           id: 67,
            shortName: "Mgnrega And Rural Livelihoods In India: A Decade-Long Empirical Assessment Of Employment, Wages, Poverty Reduction, And Social Equity (2014–2024)",
            title: "Dhanendra Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/41%20Dhanendra%20Sahu%20o.pdf" 
        },
        {
           id: 68,
            shortName: "Epistemic Rupture: Dalit Standpoint Theory And Counter-Historiography In Post-Colonial India",
            title: "Dipendra Singh Dhruw",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/42%20Dipendra%20Singh%20Dhruw.pdf" 
        },
        {
           id: 69,
            shortName: "Financial Inclusion In India Through The Pradhan Mantri Jan Dhan Yojana: A Decade Of Evidence (2014–2025)",
            title: "Diksha Edikar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/43%20Diksha%20Edikar%20o.pdf" 
        },
        {
           id: 70,
            shortName: "A Comparative Study Of Mental Health Academic Stress Social Support And Well Being Among National And International University Students In Chhattisgarh",
            title: "Janet Ruben Samuel",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/44%20Janet%20Ruben%20Samuel%20o.pdf" 
        },
        {
            id: 78,
            shortName: "Customer Satisfaction And Service Quality Of Online Grocery Platforms In India",
            title: "Sourabh Singh Rajput",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/1+Sourabh+Singh+Rajput+o.pdf"
        },
        {
            id: 79,
            shortName: "Understanding Customer Perception And Usage Of Online Banking Services: Evidence From National Bank Of Malawi",
            title: "Faith Lusubilo Msonkho",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/2+FAITH+LUSUBILO+MSONKHO+o.pdf"
        },
        {
            id: 80,
            shortName: "Impact Of Digital Payment Systems On Consumer Buying Behavior In India",
            title: "Sajal",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/3+Sajal_Commerce+%26+Management+o.pdf"
        },
        {
            id: 81,
            shortName: "Management On Business Efficiency And Environmental Protection",
            title: "James Heah Wheeder",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/4+james_Heah_Wheeder+o.pdf"
        },
        {
            id: 82,
            shortName: "A Trend Analysis On Savings And Investment Patterns: Evidence From The Indian Economy",
            title: "Darsh Gandhi",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/5+Darsh_Gandhi+o.pdf"
        },
        {
            id: 83,
            shortName: "Concert Economy In India: A Conceptual Study",
            title: "Punya Prayas Mishra",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/6+PunyaPrayasMishra+o.pdf"
        },
        {
            id: 84,
            shortName: "The Role Of Green Procurement In Achieving Sustainable Supply Chains In Liberia",
            title: "James K. Davids",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/7+James+K.+Davids%2C+MBA%2C+o.pdf"
        },
        {
            id: 85,
            shortName: "Workplace Training And Employee Job Satisfaction: Empirical Evidence From Organisations In Chhattisgarh, India",
            title: "Ngurije Tjiroze",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/8+Ngurije+Tjiroze+o.pdf"
        },
        {
            id: 86,
            shortName: "Impact Of Equity, Diversity And Inclusion On Employee’s Engagement And Organizational Performance",
            title: "Alok Singh",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/9+Alok%2C+C%26M+o.pdf"
        },
        {
            id: 87,
            shortName: "Organizational Culture In The Indian Healthcare Sector",
            title: "Anushka Sharma",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/10+ANUSHKA+SHARMA-MBA+o.pdf"
        },
        {
            id: 88,
            shortName: "Does Psychological Safety Encourage Employee Learning: A Study Of Organizational Workplaces In India",
            title: "Krishna Sahu",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/11+KRISHNA+SHU+MBA+o.pdf"
        },
        {
            id: 89,
            shortName: "A Study On The Influence Of Leadership Styles On Team Performance",
            title: "Neha Netam",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/12+Neha+Netam++o.pdf"
        },
        {
            id: 90,
            shortName: "Evaluating Competency Based Training And Its Impact On Employee Performance",
            title: "Rupali Thakur",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/13+Rupali+thakur+o.pdf"
        },
        {
            id: 91,
            shortName: "Performance Management Systems In Marketing: Aligning HRM Practices With Marketing Objectives",
            title: "Anjali Sharma",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/14+Anjali-o.pdf"
        },
        {
            id: 92,
            shortName: "Role Of Digital Marketing In Increasing Retail Investors In The Share Market",
            title: "Kashish Santwani",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/15+KASHISH+SANTWANI+o.pdf"
        },
        {
            id: 93,
            shortName: "Cashless Payments But Continued Cash Dependency: A Sociocultural Analysis Of Small Retailers’ Reluctance Towards UPI In Raipur City",
            title: "Krish Agrawal",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/16+Krish+o.pdf"
        },
        {
            id: 94,
            shortName: "Capital Structure And Profitability Among Select Nifty-Listed Firms: A Five-Year Trend Study",
            title: "Rani Patel",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/17+Rani+Patel+o.pdf"
        },
        {
            id: 95,
            shortName: "A Study On Inventory Management Practices Of A Retail Store In Raipur",
            title: "Rishi Verma",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/18+Rishi+verma%2C+C%26M+o.pdf"
        },
        {
            id: 96,
            shortName: "Study On Patient Satisfaction And Its Impact On Hospital Performance In Private Hospitals",
            title: "Shaista Tanveer",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/19+Shaista+Tanveer+o.pdf"
        },
        {
            id: 97,
            shortName: "Impact Of Organizational Culture On The Job Performance Of Employees Working In Hospital",
            title: "Tasmiyah Naaz",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/20+Tasmiyah+Naaz+o.pdf"
        },
        {
            id: 98,
            shortName: "A Study On Young Employees’ Behavior And Mental Well-Being Concerns In The Corporate Environment",
            title: "Zaheen Fatima",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/21+Zaahen%2C+C%26M+o.pdf"
        },
        {
            id: 99,
            shortName: "Employee Retention Strategies And Their Impact On Organizational Growth",
            title: "Anjali Kumari",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/22+Anjali+kumari+MBA+o.pdf"
        },
        {
            id: 100,
            shortName: "Impact Of Social Media On Impulse Buying",
            title: "Purushottam Kumar Singh",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/23+Purushottam+Kumar+Singh+o.pdf"
        },
        {
            id: 101,
            shortName: "HR Innovation As A Catalyst For Sustainable Competitive Advantage In Modern Organizations: A Human-Centric Exploration",
            title: "Kumari Bharti",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/24+KUMARI+BHARTI_MBA+o.pdf"
        },
        {
            id: 102,
            shortName: "Impact Of Zomato’s Acquisitions On Financial Performance: A Pre- And Post-Merger Analysis",
            title: "Adarsh Vardhan Pattanaik",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/25+ADARSH%2C+C+%26+M+o.pdf"
        },
        {
            id: 103,
            shortName: "Employee Performance And Job Satisfaction In The Context Of India’s New Labour Codes: A Secondary Data Analysis",
            title: "Ambey Kumari",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/26+Ambey+kumari+o.pdf"
        },
        {
            id: 104,
            shortName: "Understanding How Brand Image Shapes Consumer Buying Behavior: Exploring Feelings, Perceptions, And Real-World Market Influences",
            title: "Ankitesh Kumar",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/27+Ankitesh+kumar+o.pdf"
        },
        {
            id: 105,
            shortName: "Inclusive Recruitment Practices And Hiring Of Persons With Disabilities In India: An Expanded Review Of Literature",
            title: "Gourav Das",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/28+Gourav+Das+mba+o.pdf"
        },
        {
            id: 106,
            shortName: "An Evaluation Of The Transformative Effect Of The UPI On The Indian Small Businesses: Financial Inclusion, Operational Efficiency, And Entrepreneurial Development In Digital Economy",
            title: "Sakshi Tandan",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/29+Sakshi%2C+BCOM+o.pdf"
        },
        {
            id: 107,
            shortName: "Patient Satisfaction: History, Myths, And Misinterpretations",
            title: "Mahak Khan",
            duration: "June 2026",
            level: "VOL 1",
            slug: "https://cdn.kalingauniversity.ac.in/departments/international-journal-of-research-and-studies/Vol-1-Issue-2/Univista-Archives-2/30+Mahak+Khan%2CManagement+o.pdf"
        },

        {
            id: 108,
            shortName: "Study On Training Of Workforce, And Its Impact On Hospital Performance & Patient Satisfaction",
            title: "Priyanshi Lohchab",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/31-Priyanshi-Lohchab.pdf"
        },
        {
            id: 109,
            shortName: "Performance Evaluation Of Sector-Specific Mutual Fund Schemes In The Indian Capital Market",
            title: "Rahul Chaurasiya",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/32-Rahul-Chaurasiya.pdf"
        },
        {
            id: 110,
            shortName: "Analyzing Relationship Between HR Policies And Work Culture In Organization",
            title: "Ankita Kumari Shah",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/33-Ankita-Kumari-Shah.pdf"
        },
        {
            id: 111,
            shortName: "Role Of Leadership In Enhancing Employee Engagement In The Education Sector",
            title: "Rudrani Acharya",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/34-Rudrani-Acharya.pdf"
        },
        {
            id: 112,
            shortName: "The Impact Of Human Resource Planning On Organizational Performance",
            title: "Khushboo Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/35-Khushboo-sahu.pdf"
        },
        {
            id: 113,
            shortName: "Lean Manufacturing, Green Value Co-Creation, And Green Product Innovation: Establishing Conceptual Linkages",
            title: "Mayank Shukla",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/36-Mayank-Shukla.pdf"
        },
        {
            id: 114,
            shortName: "An Assessment Of Mental Health Among Hospital Employees: A Study Of Healthcare Workers In Raipur, Chhattisgarh",
            title: "Latika Dembani",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/37-Latika-Dembani.pdf"
        },
        {
            id: 115,
            shortName: "The Rise Of \"Career Cushioning\" And Its Impact On Employee Loyalty",
            title: "Shrutika Sharma",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/38-Shrutika-Sharma.pdf"
        },
        {
            id: 116,
            shortName: "Understanding How Work–Life Balance Shapes Employee Productivity In Indian Workplaces: Insights Into Well-Being, Stress, And Supportive HR Practices",
            title: "Rajashree Panda",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/39-Rajashree-Panda.pdf"
        },
        {
            id: 117,
            shortName: "Implications Of AI In Early Disease Detection: Opportunities And Challenges",
            title: "Rusali Mohanty",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/40-Rusali-Mohanty.pdf"
        },
        {
            id: 118,
            shortName: "Role Of HR Analytics In Decision Making: A Bibliometric Review",
            title: "Saurabh Kumar Tiwari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/41-Saurabh-Kumar-Tiwari.pdf"
        },
        {
            id: 119,
            shortName: "Central Bank Digital Currency And The Future Of Banking In India: A Conceptual Perspective",
            title: "Shubham Kumar Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/42-Shubham-Kumar-Singh.pdf"
        },
        {
            id: 120,
            shortName: "Customer Trust In The Wake Of Digital Banking Errors: A Study Of SBI Users In Ranchi",
            title: "Suhana Parasar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/43-Suhana-Parasar.pdf"
        },
        {
            id: 121,
            shortName: "A Comprehensive Financial Performance Analysis Of Amul (GCMMF): A Study Of Profitability, Liquidity, And Solvency Trends",
            title: "Sujata Kumari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/44-Sujata-Kumari.pdf"
        },
        {
            id: 122,
            shortName: "Last-Mile Delivery Challenges In Indian E-Commerce: A Consumer Perspective",
            title: "Tukeshwer Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/45-Tukeshwer-Sahu.pdf"
        },
        {
            id: 123,
            shortName: "A Study Of Consumer Adoption And Usage Behaviour Of UPI In Raipur, Chhattisgarh",
            title: "Vedant Chandrakar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/46-Vedant-Chandrakar.pdf"
        },
        {
            id: 124,
            shortName: "How Corporate Governance Shapes A Petroleum Company In Juba City",
            title: "David Wani Sebit Ladu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/47-David-Wani-Sebit-Ladu.pdf"
        },
        {
            id: 125,
            shortName: "Role Of HR Policies In Promoting Employee Wellbeing And Mental Health",
            title: "Jeenal Gautam",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/48-Jeenal-Gautam.pdf"
        },
        {
            id: 126,
            shortName: "Working Capital Management In Small Business",
            title: "Sujal Sarraf",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/49-Sujal-Sarraf.pdf"
        },
        {
            id: 127,
            shortName: "Effect Of Discounts And Offers On Customer Purchase Intention",
            title: "Bhoovan Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/50-Bhoovan-Sahu.pdf"
        },
        {
            id: 128,
            shortName: "The Role Of Automation In Modern Warehousing",
            title: "Harsh Kumar Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/51-Harsh-Kumar-Sahu.pdf"
        },
        {
            id: 129,
            shortName: "The Mediating Role Of Customer Experience Between Digital Marketing Strategies And Supply Chain Performance In E-Commerce Firms",
            title: "Gaurinandan Kashyap",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/52-Gaurinandan-Kashyap.pdf"
        },
        {
            id: 130,
            shortName: "Impact Of Foriegn Institutional Investment Inflow And Outflow On Indian Stock Market Returns",
            title: "Pawan Rai",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/53-Pawan-Rai.pdf"
        },
        {
            id: 131,
            shortName: "Impact Of Work Life Balance Practices On Employee Retention In Indian Organisations",
            title: "Harshita Pitroda",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/54-Harshita-Pitroda.pdf"
        },
        {
            id: 132,
            shortName: "A Bibliometric Analysis Of Diversity, Equity, And Inclusion Practices In Higher Education Institutions",
            title: "Shruti Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/55-Shruti-Singh.pdf"
        },
        {
            id: 133,
            shortName: "Role Of Corporate Green Financing In Achieving Sustainability Goals",
            title: "Silvia Dwoki Ladu Laku",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/56-Silvia-Dwoki-Ladu-Laku.pdf"
        },
        {
            id: 134,
            shortName: "Influence Of Direct Marketing Strategies On Customer Perception And Purchase Intention: An Empirical Study Of Consumers In Raipur City",
            title: "Soumyadeep Sarkar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/57-Soumyadeep-Sarkar.pdf"
        },
        {
            id: 135,
            shortName: "Evaluating The Role Of Digital Financial Services In Strengthening Trust, Accessibility, And Growth Across The Banking, Insurance, And Business Sectors In India",
            title: "Suraj Kumar Pandey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/58-Suraj-Kumar-Pandey.pdf"
        },
        {
            id: 136,
            shortName: "Application Of Clustering Techniques For Customer Segmentation And Targeted Marketing Strategy",
            title: "Shubham Pradhan",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/59-Shubham-Pradhan.pdf"
        },
        {
            id: 137,
            shortName: "Liberia's Government Policies And Their Impact On The Startup Ecosystem",
            title: "Joseph K.M Benson",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/60-Joseph-KM-Benson.pdf"
        },
        {
            id: 138,
            shortName: "A Study On UPI Adoption In Raipur, Chhattisgarh",
            title: "Akanksha Patel",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/61-Akanksha-Patel.pdf"
        },
        {
            id: 139,
            shortName: "Impact Of Transportation Management On Logistics Performance",
            title: "Nishant Selukar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/62-Nishant-Selukar.pdf"
        },
        {
            id: 140,
            shortName: "Impact Of Online Shopping On Consumer Preferences: A Study Of Behavioural Shifts, Platform Preferences, And Satisfaction Levels",
            title: "Damini Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/63-Damini-Singh.pdf"
        },
        {
            id: 141,
            shortName: "Leadership And Organizational Culture: Exploring Their Synergistic Impact On Performance Of Employees",
            title: "Sneh Jain",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/64-Sneh-Jain.pdf"
        },
        {
            id: 142,
            shortName: "Efficiency Of Indian Stock Market: An Empirical Study",
            title: "Viranchi Kumar Neeraj",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/65-Viranchi-Kumar-Neeraj.pdf"
        },
        {
            id: 143,
            shortName: "The Study On Job Satisfaction On Young Employees",
            title: "Mercy Ritika Ekka",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/66-Mercy-Ritika-Ekka.pdf"
        },
        {
            id: 144,
            shortName: "Growth Of Mobile Commerce And Its Impact On E-Retailing",
            title: "Jaskiran Kaur, Natasha Millicent Gore",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/67-Jaskiran-Kaur-Natasha-Millicent-Gore.pdf"
        },
        {
            id: 145,
            shortName: "Effect Of Green HRM Practices On Sustainable Development Of Indian Banks",
            title: "S Harsh Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/68-S-Harsh-Kumar.pdf"
        },
        {
            id: 146,
            shortName: "Impact Of Digital Banking On Bank Efficiency",
            title: "Barkha Jain",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/69-Barkha-Jain.pdf"
        },
        {
            id: 147,
            shortName: "Role Of Social Media In Brand Visibility For Small Businesses",
            title: "Aman Tamboli",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/70-Aman-Tamboli.pdf"
        },
        {
            id: 148,
            shortName: "Impact Of Psychological Factors On Consumer Buying Decision-Making Process",
            title: "Sourav Kumar Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/71-Sourav-Kumar-Singh.pdf"
        },
        {
            id: 149,
            shortName: "Impact Of Brand Image On Consumer Buying Intentions",
            title: "Aman Sharma",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/72-Aman-Sharma.pdf"
        },
        {
            id: 150,
            shortName: "Market Access And Marketing Constraints Of Tribal Products In Chhattisgarh",
            title: "Biswas Agrawalla",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/73-Biswas-Agrawalla.pdf"
        },
        {
            id: 151,
            shortName: "Ethical Pricing Strategies And Consumer Fairness Perception In Online Markets",
            title: "Deepanshu Bharti",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/74-Deepanshu-Bharti.pdf"
        },
        {
            id: 152,
            shortName: "Social Media Marketing On Consumer Buying Behaviour, A Study With Reference To Instagram Users",
            title: "Harsh Vardhan Gupta",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/75-Harsh-Vardhan-Gupta.pdf"
        },
        {
            id: 153,
            shortName: "The Relationship Between Perceived Content Authenticity And Brand Trust Among Generation Z Social Media Users",
            title: "Himanshu Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/76-Himanshu-Sahu.pdf"
        },
        {
            id: 154,
            shortName: "Financial Statement Analysis Of Selected SMEs In Raipur Region",
            title: "Manas Mahato",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/78-Manas-Mahato.pdf"
        },
        {
            id: 155,
            shortName: "The Impact Artificial Intelligence On Hiring Process",
            title: "Neha Das",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/79-Neha-Das.pdf"
        },
        {
            id: 156,
            shortName: "Dark Patterns In Digital Marketing Interfaces And Long-Term Brand Trust",
            title: "Nischal Kulukeria",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/80-Nischal-Kulukeria.pdf"
        },
        {
            id: 157,
            shortName: "Factors Influencing Decision Making In Stock Market",
            title: "Payal Dahiya",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/81-Payal-Dahiya.pdf"
        },
        {
            id: 158,
            shortName: "A Study To Assess The Prevalence Of Waterborne Diseases And Their Impact On Healthcare Services Among The General Population In A Selected Urban Area Of Bilaspur (C.G.)",
            title: "Rahul Kumar Tiwari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/82-Rahul-Kumar-Tiwari.pdf"
        },
        {
            id: 159,
            shortName: "Impact Of Human Resource Management On Productivity In The Pharamaceutical Industry",
            title: "Piyush Banjare",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/83-Piyush-Banjare.pdf"
        },
        {
            id: 160,
            shortName: "The Role Of Taxation In Strengthening ESG Compliance: A Study Of Policy Incentives And Corporate Behavior",
            title: "Trivendra Pandey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/84-Trivendra-Pandey.pdf"
        },
        {
            id: 161,
            shortName: "The Role Of Pharmacy In Hospitals And Healthcare System",
            title: "Aliya Amroon An",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/85-Aliya-Amroon-An.pdf"
        },
        {
            id: 162,
            shortName: "Effect Of Work Environment On The Performance Of Nurses In Private Hospitals",
            title: "Reshma Hota",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/86-Reshma-Hota.pdf"
        },
        {
            id: 163,
            shortName: "A Study On Supply Chain Coodination And Its Impact On Business Performance",
            title: "Rohan Awasthi",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/87-Rohan-Awasthi.pdf"
        },
        {
            id: 164,
            shortName: "Study On The Effect Of Psychological Pricing On Consumer Purchasing Behaviour",
            title: "Aniket Gajbhiye",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/88-Aniket-Gajbhiye.pdf"
        },
        {
            id: 165,
            shortName: "Impact Of Discounts And Sales On Customer Purchase Decision In Raipur Retail Market",
            title: "Saorabh Tiwari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/89-Saorabh-Tiwari.pdf"
        },
        {
            id: 166,
            shortName: "A Study On The Spending Patterns Of Generation Z In India",
            title: "Alisha Yadav",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/90-Alisha-Yadav.pdf"
        },
        {
            id: 167,
            shortName: "Role Of Green Finance In Promoting Sustainable Banking Practices In India",
            title: "Anjali Agrawal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/91-Anjali-Agrawal.pdf"
        },
        {
            id: 168,
            shortName: "Psychological Capital: A Bibliometric Analysis",
            title: "Rukhmani Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/92-Rukhmani-Sahu.pdf"
        },
        {
            id: 169,
            shortName: "Impact Of Performance Appraisal Systems On Employee Motivation",
            title: "Adishri Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/93-Adishri-Singh.pdf"
        },
        {
            id: 170,
            shortName: "The Impact Of Strategic Wellness Interventions On The Productivity And Performance Of The Multi-Generational Workforce (Gen Z And Millennials)",
            title: "Manupriya Khemka",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/94-Manupriya-Khemka.pdf"
        },
        {
            id: 171,
            shortName: "Role Of Business Analytics In Improving Organisational Performance: An Empirical Study",
            title: "Antra Agrawal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/95-Antra-Agrawal.pdf"
        },
        {
            id: 172,
            shortName: "Understanding How Job Satisfaction Shapes Employee Performance: Real Experiences And Insights From Indian Workplaces",
            title: "Subhashree Subhasmita Panda",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/96-Subhashree-Subhasmita-Panda.pdf"
        },
        {
            id: 173,
            shortName: "Human Resource Practices For Managing Workplace Diversity And Building Inclusive Organizations",
            title: "Sreashree Das",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/97-Sreashree-Das.pdf"
        },
        {
            id: 174,
            shortName: "Impact Of Work-Life Balance On Employee Job Satisfaction",
            title: "Pragati Neura",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/98-Pragati-Neura.pdf"
        },
        {
            id: 175,
            shortName: "Personalized Promotions And Perceived Intrusiveness In Mobile Marketing",
            title: "Junaid Ansari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/99-Junaid-Ansari.pdf"
        },
        {
            id: 176,
            shortName: "Role Of Social Media In Stock Market Investment Decisions",
            title: "Jayaditya Pratap Singh Chandel",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/100-Jayaditya-Pratap-Singh-Chandel.pdf"
        },
        {
            id: 177,
            shortName: "Customer Perception And Satisfaction Towards Digital Wallets In India",
            title: "Akriti Upadhyay",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/101-Akriti-Upadhyay.pdf"
        },
        {
            id: 178,
            shortName: "Role Of Standard Operating Procedures In Improving Hospital Efficiency",
            title: "Laxmi Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/102-Laxmi-Sahu.pdf"
        },
        {
            id: 179,
            shortName: "Sustainable Green Sourcing: Implementing Environmetally Friendly Sourcing Strategies And Reducing Carbon Footprints",
            title: "MD. Zeeshan khan",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/103-MD-Zeeshan-khan.pdf"
        },
        {
            id: 180,
            shortName: "Behavioral Factors Influencing Financial Decision-Making: An Empirical And Theoretical Study",
            title: "Tanya Nema",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/104-Tanya-Nema.pdf"
        },
        {
            id: 181,
            shortName: "Role Of Green Marketing In Influencing Consumers Willingness To Pay A Premium",
            title: "Vaidika Bhandekar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/105-Vaidika-Bhandekar.pdf"
        },
        {
            id: 182,
            shortName: "Leveraging Big Data Analytics For Strategic Advantage In Highly Competitive Markets",
            title: "Apurva Chitransh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/107-Apurva-Chitransh.pdf"
        },
        {
            id: 183,
            shortName: "Impact Of Packaging On Retailers And Consumers: Navigating The Sustainability Paradox And Operational Efficiency Demands",
            title: "Purushottam Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/108-Purushottam-Kumar.pdf"
        },
        {
            id: 184,
            shortName: "The Impact Of Foreign Institutional Investment On Indian Stock Market: A Trend Analysis A Comprehensive Review",
            title: "Shubham Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/109-Shubham-Kumar.pdf"
        },
        {
            id: 185,
            shortName: "Understanding What Makes A Student Startup Succeed: A Complete Look At Its Finances, Marketing Approach, And Team Management",
            title: "Yash Agarwal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/110-Yash-Agarwal.pdf"
        },
        {
            id: 186,
            shortName: "A Study On The Gap Between Financial Literacy And Actual Investment Behaviour Among Young Professionals In India",
            title: "Prachi Garg",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/111-Prachi-Garg.pdf"
        },
        {
            id: 187,
            shortName: "A Comparative Study On OTT Platforms And Their Impact On India's Film Industry",
            title: "Salim Mallick",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/112-Salim-Mallick.pdf"
        },
        {
            id: 188,
            shortName: "Strategic Human Resource Management As A Catalyst For Scalable Growth In Early-Stage Start-Ups: Evidence From The Series A–C Transition",
            title: "Dr. Rambodh Sharma",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/114-Dr-Rambodh-Sharma.pdf"
        },
        {
            id: 189,
            shortName: "Digital Transformation In Startup And Entrepreneurship",
            title: "Mehul Jethwa",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/115-Mehul-Jethwa.pdf"
        },
        {
            id: 190,
            shortName: "IPSG Guidelines & Their Role In Enhancing Patient Safety & Reducing Clinical Errors",
            title: "Pranav Upadhyay",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/116-Pranav-Upadhyay.pdf"
        },
        {
            id: 191,
            shortName: "A Comparative Study & Analysis Of Leading BLDC Fan Brand In India With Special Reference To Atomberg Technologies Pvt Ltd",
            title: "Pratham Pincha",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/117-Pratham-Pincha.pdf"
        },
        {
            id: 192,
            shortName: "Work-From-Home Models And Employee Performance Outcomes: Evidence On Productivity And Work-Life Balance",
            title: "Rohan Das",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/118-Rohan-Das.pdf"
        },
        {
            id: 193,
            shortName: "Impact Of HR Policies On Performance Of Employees In MSMEs",
            title: "Shruti Kumari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/119-Shruti-Kumari.pdf"
        },
        {
            id: 194,
            shortName: "Risk-Return Relationship: A Study Of Selected Stocks In The Indian Equity Market",
            title: "Renu Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/120-Renu-Sahu.pdf"
        },
        {
            id: 195,
            shortName: "Examining The Role Of Employer Branding In Talent Acquisition And Retention Of Gen Z Employees: Evidence From Indian Startups",
            title: "Anurag Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/121-Anurag-Sahu.pdf"
        },
        {
            id: 196,
            shortName: "Impact Of Digital Payment Systems On The Promotion Of Online Shopping In Rural India",
            title: "Anshika Tiwari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/122-Anshika-Tiwari.pdf"
        },
        {
            id: 197,
            shortName: "The Rapid Growth Of Real Estate Development In Nigeria",
            title: "Jabir Etene Aliyu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/123-Jabir-Etene-Aliyu.pdf"
        },
        {
            id: 198,
            shortName: "The Impact Of Small-Ticket “Pocket Insurance” On Financial Security: A Study On Micro-Insurance Products For Youth",
            title: "Priyanshu Pratap Dev",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/124-Priyanshu-Pratap-Dev.pdf"
        },
        {
            id: 199,
            shortName: "The Role Of Employee Relations In Enhancing Employee Productivity: Evidence From Organizational Work Environments",
            title: "Ranu Thakur",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/125-Ranu-Thakur.pdf"
        },
        {
            id: 200,
            shortName: "Impact On Gig Workers Due To Digitalization In Work",
            title: "Nedhi Kumari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/126-Nedhi-Kumari.pdf"
        },
        {
            id: 201,
            shortName: "Influence Of Digital Marketing Strategies On Customer Engagement In Online Retail Platforms",
            title: "Ram Singh Sardar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/127-Ram-Singh-Sardar.pdf"
        },
        {
            id: 202,
            shortName: "A Study On Working Capital Management Of Selected FMCG Companies In India",
            title: "Payal Mulwani",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/128-Payal-Mulwani.pdf"
        },
        {
            id: 203,
            shortName: "Impact Of Mobile Trading Apps On Investment Behaviour Of Retail Investors",
            title: "Kriti Pandey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/129-Kriti-Pandey.pdf"
        },
        {
            id: 204,
            shortName: "Sustainable Human Resource Management In The Gig Economy: A Study Of Worker Well-Being, Career Sustainability, And HR Practices",
            title: "Atul Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/130-Atul-Singh.pdf"
        },
        {
            id: 205,
            shortName: "Role Of Green Warehousing Practices And Technology In Improving Operational Efficiency And Cost Reduction",
            title: "Kaustubh Gabel",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/131-Kaustubh-Gabel.pdf"
        },
        {
            id: 206,
            shortName: "Effect Of Cultural Difference In Society In Corporate Sector",
            title: "Riya Tiwari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/132-Riya-Tiwari.pdf"
        },
        {
            id: 207,
            shortName: "Impact Of Social Media Influencer Marketing On Purchase Intention Of Gen Z Consumers",
            title: "Vishesh Jaiswal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/133-Vishesh-Jaiswal.pdf"
        },
        {
            id: 208,
            shortName: "Consumer Preference Analysis In E-Commerce Platforms",
            title: "Himani Bisen",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/134-Himani-Bisen.pdf"
        },
        {
            id: 209,
            shortName: "Corporate Governance And Firm Performance: Evidence From Select Indian Listed Companies",
            title: "Pawan Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/135-Pawan-Kumar.pdf"
        },
        {
            id: 210,
            shortName: "Choice Overload In Online Retail And Its Influence On Purchase Abandonment",
            title: "Aayesha Naaz",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/136-Aayesha-Naaz.pdf"
        },
        {
            id: 211,
            shortName: "Managing Gen Z Workforce Emerging Challenges For HR Managers: A Bibliometrics Analysis",
            title: "Priyanka Ghritlahre",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/137-Priyanka-Ghritlahre.pdf"
        },
        {
            id: 212,
            shortName: "Fianancial Literary And Financial Reporting Practices Adaptation And Compliance Among SMEs In Raipur",
            title: "Shivansh Jaiswal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/138-Shivansh-Jaiswal.pdf"
        },
        {
            id: 213,
            shortName: "Market Analysis Of Emerging Therapeutic Segments And Opportunities For New Product Launches",
            title: "Rajaneesh Kumar Pandey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/139-Rajaneesh-Kumar-Pandey.pdf"
        },
        {
            id: 214,
            shortName: "Hazard Identification And Risk Assessment In Hospitals: An Occupational Safety Perspective",
            title: "Mili Kumari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/140-Mili-Kumari.pdf"
        },
        {
            id: 215,
            shortName: "An Analytical Study Of Operational Efficiency And Capacity Utilization In Tertiary Care Hospitals",
            title: "Aman Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/143-Aman-Sahu.pdf"
        },
        {
            id: 216,
            shortName: "Digital Marketing And Its Effect On Consumer Buying Behaviour: Evidence From The Indian Market",
            title: "Ankit Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/144-Ankit-Kumar.pdf"
        },
        {
            id: 217,
            shortName: "Customization In Fashion Designing: A Comprehensive Study Of Buyer And Seller Perspectives",
            title: "Nisha Agrawal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/145-Nisha-Agrawal.pdf"
        },
        {
            id: 218,
            shortName: "Subscription-Based Marketing Models And Customer Lifetime Value Optimization For Lifestyle Products",
            title: "Khushi Tiwari",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/146-Khushi-Tiwari.pdf"
        },
        {
            id: 219,
            shortName: "Remote Work And Employee Productivity: An Empirical Investigation Into The Post-Pandemic Work Paradigm Shift",
            title: "Shweta Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/147-Shweta-Singh.pdf"
        },
        {
            id: 220,
            shortName: "A Research Based Assessment Of Financial Companies Business Model And Growth Trends",
            title: "Karan Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/148-Karan-Sahu.pdf"
        },
        {
            id: 221,
            shortName: "Leveraging E-Commerce Analytics To Optimize The Customer Journey And Enhance Sales Performance",
            title: "Vanshika Lachhwani",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/149-Vanshika-Lachhwani.pdf"
        },
        {
            id: 222,
            shortName: "Impact Of Work Life Balance On Job Satisfaction Among Employees",
            title: "Anushri Hazra",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/150-Anushri-Hazra.pdf"
        },
        {
            id: 223,
            shortName: "Role Of The Medical Records Department (MRD) In NABH Accreditation Compliance Assessment Of Documentation",
            title: "Seema Dhritlhare",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/151-Seema-Dhritlhare.pdf"
        },
        {
            id: 224,
            shortName: "Chemotherapy And Management Of Pancreatic Cancer",
            title: "Jacques Niyonkuru",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-2-Jacques-Niyonkuru.pdf"
        },
        {
            id: 225,
            shortName: "Fast Dissolving Tablets: Formulation Approaches, Emerging Technologies, And Therapeutic Applications",
            title: "Rashmi Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-3-Rashmi-Singh.pdf"
        },
        {
            id: 226,
            shortName: "Formulation And Evaluation Of Piperazine As Controlled Release Matrix Tablets: A Comprehensive Review",
            title: "Ayush Sharma",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-7-Ayush-Sharma.pdf"
        },
        {
            id: 227,
            shortName: "Challenges And Emerging Treatment Strategies For Pediatric Asthma",
            title: "Harshita Chanap",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-8-Harshita-Chanap.pdf"
        },
        {
            id: 228,
            shortName: "Gastroretentive Superporous Hydrogel In Peptic Ulcer Therapy: A Comprehensive Review",
            title: "Raj Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-9-Raj-Singh.pdf"
        },
        {
            id: 229,
            shortName: "Advances In Herbal Transdermal Drug Delivery Systems For Anti-Inflammatory Therapy: Formulation, Evaluation, And Emerging Technologies",
            title: "Shreya Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-10-Shreya-Sahu.pdf"
        },
        {
            id: 230,
            shortName: "Use Of Polyherbal Formulations For The Effective Treatment Of Diabetes Mellitus",
            title: "Adarsh Rathore",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-11-Adarsh-Rathore.pdf"
        },
        {
            id: 231,
            shortName: "Artificial Intelligence And Machine Learning In Rational Drug Design And Lead Optimization Current Advances And Unborn Outlook",
            title: "Chitransh Khare",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-12-Chitransh-Khare.pdf"
        },
        {
            id: 232,
            shortName: "In Vitro Evaluation Of The Antioxidant And Anti-Inflammatory Potential Of Croton Bonplandianus",
            title: "Adarsh Ranjan Jagat",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-13-Adarsh-Ranjan-Jagat.pdf"
        },
        {
            id: 233,
            shortName: "Peptide-Based Strategies For Diagnosis And Therapy Of Lung Cancer: Mechanisms, Delivery Systems, And Clinical Translation",
            title: "Aditya Nishad",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-14-Aditya-Nishad.pdf"
        },
        {
            id: 234,
            shortName: "Dual Modulation Of CD44 P-GP Pathways Using Hyaluronic Acid Nanocarriers For Colon Cancer Therapy",
            title: "Aviral Pandey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-15-Aviral-Pandey.pdf"
        },
        {
            id: 235,
            shortName: "Polymeric Nanoparticles For Diabetic Wound Healing: Current Advances And Translational Prospects",
            title: "Devashish Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-16-Devashish-Kumar.pdf"
        },
        {
            id: 236,
            shortName: "Current Therapeutic Challenges In The Treatment Of Psoriasis In Ayurveda",
            title: "Ravi Ranjan",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-17-Ravi-Ranjan.pdf"
        },
        {
            id: 237,
            shortName: "Salicylic Acid In Psoriasis Management: Keratolytic And Therapeutic Implication - A Review",
            title: "Rohan Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-18-Rohan-Singh.pdf"
        },
        {
            id: 238,
            shortName: "Phytochemical Constituents of Amorphophallus paeoniifolius (Dennst.) Nicolson and Their Antioxidant Potential: A Comprehensive Review",
            title: "Mr. Ayush Jaiswal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-19-Mr-Ayush-Jaiswal.pdf"
        },
        {
            id: 239,
            shortName: "In-Vitro Evaluation Of Efflux Pump Inhibitory Activity Of Chenopodium Album Against Antibiotic-Resistant Bacteria",
            title: "Jyoti Rani",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-20-Jyoti-Rani.pdf"
        },
        {
            id: 240,
            shortName: "Assessment Of Synergistic Interaction Between Allium Sativum Extract, Honey, And Amoxicillin Against Multi-Drug Resistant (MDR) Clinical Isolates Of Escherichia Coli",
            title: "Anirban Maity",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-21-Anirban-Maity.pdf"
        },
        {
            id: 241,
            shortName: "In Vitro Protein Denaturation Inhibition Assay Of Cuscuta Reflexa For Potential Anti-Inflammatory Activity In Eczema Management",
            title: "Khushi Chaurasiya",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-22-Khushi-Chaurasiya.pdf"
        },
        {
            id: 242,
            shortName: "In-Vitro Enzyme Inhibition Approach For Pharmacological Management Of Type-2 Diabetes Mellitus Using A Combination Of Quercetin And Gallic Acid",
            title: "Anshul Prakash",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-23-Anshul-Prakash.pdf"
        },
        {
            id: 243,
            shortName: "Development And Evaluation Of Sustained Release Matrix Tablets Of Niclosamide For Anthelmintic Therapy",
            title: "Biswajeet Panda",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-24-Biswajeet-Panda.pdf"
        },
        {
            id: 244,
            shortName: "In Silico-Guided Development And Physicochemical Characterization Of Cinnamon Extract-Loaded Transdermal Patches For Postprandial Hyperglycemia Management: A Comprehensive Review",
            title: "Chinmay Kumar Pradhan",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-25-Chinmay-Kumar-Pradhan.pdf"
        },
        {
            id: 245,
            shortName: "Development And Evaluation Of A Sodium Alginate And HPMC-Based In Situ Gelling Gastroretentive System Of Curcumin For Anti-Ulcer Therapy",
            title: "Subashis Sahoo",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-26-Subashis-Sahoo.pdf"
        },
        {
            id: 246,
            shortName: "Advances In Effervescent Tablet Formulations: Design, Evaluation, And Therapeutic Applications",
            title: "Vishal Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-27-Vishal-Kumar.pdf"
        },
        {
            id: 247,
            shortName: "Comparative Study Of Acetycholinesterase Inhibitory Activity Of Various Extract Of Bacopa Monnieri And Aegle Marmelos",
            title: "Dhaneshwari Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-28-Dhaneshwari-Sahu.pdf"
        },
        {
            id: 248,
            shortName: "Development Of A Wireless Biochip For On-Demand Transdermal Drug Delivery",
            title: "Sunil Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-29-Sunil-Sahu.pdf"
        },
        {
            id: 249,
            shortName: "Enzymes Responsive Hydrogels For The Treatment Of Cancer Therapy",
            title: "Mohammad Faiz",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-30-Mohammad-Faiz.pdf"
        },
        {
            "id": 250,
            "shortName": "Emulgel-Based Drug Delivery Systems For Topical Antifungal Applications: A Review",
            "title": "Rachael Amin Elia Lupe",
            "duration": "April - June 2026",
            "level": "VOL 1",
            "slug": "/univista/vol-1-issue-2/250-Rachael-Amin-Elia-Lupe.pdf"
        },
        {
            "id": 251,
            "shortName": "The Matrimonial Home as Carceral Space: Property Rights of Women in Live-In Relationships and the Failure of the Domestic Violence Act's 'Shared Household' Doctrine",
            "title": "Asna Jabi",
            "duration": "April - June 2026",
            "level": "VOL 1",
            "slug": "/univista/vol-1-issue-2/251-Asna-Jabi-Matrimonial-Home.pdf"
        },
        {
            "id": 252,
            "shortName": "The Algorithmic Magistrate: Automated Judicial Orders in Traffic and Municipal Offences and the Constitutional Delegation of Judicial Power",
            "title": "Asna Jabi",
            "duration": "April - June 2026",
            "level": "VOL 1",
            "slug": "/univista/vol-1-issue-2/252-Asna-Jabi-Algorithmic-Magistrate.pdf"
        },
        {
            "id": 253,
            "shortName": "THE VIDEO-FORENSIC GAP: WHY 100% CCTV COVERAGE IN POLICE STATIONS HAS FAILED TO REDUCE CUSTODIAL DEATHS-A DISTRICT-LEVEL PROCESS TRACING STUDY",
            "title": "Asna Jabi",
            "duration": "April - June 2026",
            "level": "VOL 1",
            "slug": "/univista/vol-1-issue-2/253-Asna-Jabi-Video-Forensic-Gap.pdf"
        },
        {
            "id": 254,
            "shortName": "The Pedagogy of Statelessness: Education Exclusion of Children of Undocumented Migrants and the Right to Dignity Under Article 21",
            "title": "Asna Jabi",
            "duration": "April - June 2026",
            "level": "VOL 1",
            "slug": "/univista/vol-1-issue-2/254-Asna-Jabi-Pedagogy-of-Statelessness.pdf"
        },
        {
            id: 255,
            shortName: "Comparative Phytochemical, Antioxidant And Anthelmintics Evaluation Of Various Solvent Extracts Of Annona Squamosa",
            title: "Aditya Narayan Satapathy",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-31-Aditya-Narayan-Satapathy.pdf"
        },
        {
            id: 256,
            shortName: "Computational And Machine Learning Techniques To Predict ADMET Properties Of Novel Indazole Molecules",
            title: "Mr. Arun Toppo",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-32-Mr-Arun-Toppo.pdf"
        },
        {
            id: 257,
            shortName: "A Review On Formulation And Characterization Of Chewable Tablets With Analytical Evaluation",
            title: "Pratham Ajmera",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-33-Pratham-Ajmera.pdf"
        },
        {
            id: 258,
            shortName: "Advances In Salbutamol Formulations: Dosage Forms, Evaluation And Therapeutic Applications",
            title: "Sameer Patel",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-34-Sameer-Patel.pdf"
        },
        {
            id: 259,
            shortName: "Comparative Study Of Quality Control Parameters On Marketed Levodopa Tablets",
            title: "Shamsu Mainaira Abubakar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-35-Shamsu-Mainaira-Abubakar.pdf"
        },
        {
            id: 260,
            shortName: "Potential Use Of Bilayer Mucoadhesive Tablets For Peptic Ulcer",
            title: "Raj Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-36-Raj-Singh.pdf"
        },
        {
            id: 261,
            shortName: "Floating In-Situ Gelling Gastro-Retentive Systems: A Promising Strategy For Localized Anti-Ulcer Therapy",
            title: "Harsh Jain",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-37-Harsh-Jain.pdf"
        },
        {
            id: 262,
            shortName: "In Vitro Evaluation Of Antioxidant, Anti-Inflammatory And Anti-Microbial Activity Of Ipomoea Obscura Linn.",
            title: "Chittaranjan Rout",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-38-Chittaranjan-Rout.pdf"
        },
        {
            id: 263,
            shortName: "A Review On Film Forming Spray For The Treatment Of Rheumatoid Arthritis",
            title: "Ankit Pradhan",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-39-Ankit-Pradhan.pdf"
        },
        {
            id: 264,
            shortName: "Scientific Validation, Spectroscopics Chromatographic Method Development Of Herbal Vati",
            title: "Pranut Mourya",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-40-Pranut-Mourya.pdf"
        },
        {
            id: 265,
            shortName: "Physiologically Based Biopharmaceutics Modeling Of Colonic Drug Absorption And Extended-Release Drug Delivery Systems",
            title: "Ankaj Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-41-Ankaj-Kumar.pdf"
        },
        {
            id: 266,
            shortName: "Review On Superporous Hydrogel For The Treatment Of Gastroenteritis",
            title: "Ankit Bajpay",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-42-Ankit-Bajpay.pdf"
        },
        {
            id: 267,
            shortName: "Public Perception And Role Of Pharmacists During The Covid-19 Pandemic",
            title: "Apurba Bhusan Das",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-43-Apurba-Bhusan-Das.pdf"
        },
        {
            id: 268,
            shortName: "Nanostructured Lipid Carriers: A Review",
            title: "Ishan Nagwanshi",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-44-Ishan-Nagwanshi.pdf"
        },
        {
            id: 269,
            shortName: "Design And Development Of Novel Nanostructured Topical Formulations Of Retinoids",
            title: "Sourav Patel",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-45-Sourav-Patel.pdf"
        },
        {
            id: 270,
            shortName: "Formulation Strategies For Solubility Enhancement Of BCS II Class Drug",
            title: "Rustam Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-46-Rustam-Sahu.pdf"
        },
        {
            id: 271,
            shortName: "Evaluation Of Self-Medication Practices Among The General Population",
            title: "Ashish Kumar Pandey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-47-Ashish-Kumar-Pandey.pdf"
        },
        {
            id: 272,
            shortName: "Review On Advanced Hydrogel-Based Nasal Drug Delivery Systems For Effective Management Of Nasal Congestion",
            title: "Hemlata Yadav",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-48-Hemlata-Yadav.pdf"
        },
        {
            id: 273,
            shortName: "Solubility Enhancement Of Poorly Soluble Drugs: BCS Class II Drugs",
            title: "Mohammad Mohtashim",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-49-Mohammad-Mohtashim.pdf"
        },
        {
            id: 274,
            shortName: "Updated Studies On The Phytopharmacological Activity Of Eclipta Alba (L.)",
            title: "Rajneesh Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-50-Rajneesh-Kumar.pdf"
        },
        {
            id: 275,
            shortName: "Formulation, Development And Evaluation Of Sustained Release Transdermal Patches Of Scopolamine For The Management Of Motion Sickness",
            title: "Aditya Kumar Yadav",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-51-Aditya-Kumar-Yadav.pdf"
        },
        {
            id: 276,
            shortName: "Comprehensive Physiochemical And In Vitro Pharmacological Assessment Of Spathodea Campanulate: Antioxidant, Antimicrobial, And Anti-Inflammatory Activities",
            title: "Mr. Aditya Kumar Rai",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-52-Mr-Aditya-Kumar-Rai.pdf"
        },
        {
            id: 277,
            shortName: "Signalling Pathways For Cancer Treatment",
            title: "Shruti Jain",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-53-Shruti-Jain.pdf"
        },
        {
            id: 278,
            shortName: "A Review On Parkinson’s Disease",
            title: "Balwant Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-54-Balwant-Kumar.pdf"
        },
        {
            id: 279,
            shortName: "Carbon Dots In Cancer Therapy: Synthesis, Physiochemical Properties, Mechanistic Insights And Translational Perspectives",
            title: "Ashutosh Prajapati",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-55-Ashutosh-Prajapati.pdf"
        },
        {
            id: 280,
            shortName: "GC-MS Analysis Of Petroleum Ether Extract Of Grona Triflora",
            title: "Jayprakash Banjare",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-56-Jayprakash-Banjare.pdf"
        },
        {
            id: 281,
            shortName: "Traditional Leafy Vegetables (Bhaji) Of Chhattisgarh, India: Nutritional Value And Therapeutic Potential",
            title: "Md. Ismail Iqbal Batki",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-57-Md-Ismail-Iqbal-Batki.pdf"
        },
        {
            id: 282,
            shortName: "Emulgel A Novel Approach For Topical Drug Delivery, Formulation Evaluation, And Applications For The Treatment Of Anti-Inflammatory Diseases",
            title: "Muhammad Yusuf Nahuche",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-58-Muhammad-Yusuf-Nahuche.pdf"
        },
        {
            id: 283,
            shortName: "Insulin Resistance In Women: Implications For Type 2 Diabetes And PCOS (A Comprehensive Review)",
            title: "Khazi Lupiya",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-59-Khazi-Lupiya.pdf"
        },
        {
            id: 284,
            shortName: "Comparative Phytochemical Analysis Of Two Medicinal Plants (Cinchona Officinalis And Carica Papaya) With Antimalarial Potential",
            title: "Khamisa Ayuel Deng Angok",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-60-Khamisa-Ayuel-Deng-Angok.pdf"
        },
        {
            id: 285,
            shortName: "In Vitro Bioactivity Profiling Of Nyctanthes Arbor-Tristis L.: Insights Into Its Antioxidant, Antimicrobial, And Anti-Inflammatory Properties",
            title: "Akash Kumar Choudhury",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-61-Akash-Kumar-Choudhury.pdf"
        },
        {
            id: 286,
            shortName: "Gloriosa Superba Linn.: A Comprehensive Review On Phytoconstituents, In Vitro Pharmacological Activities, And In Silico Investigations",
            title: "Ravi Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-62-Ravi-Kumar.pdf"
        },
        {
            id: 287,
            shortName: "Design, Optimization, And Characterization Of Nanocrystal-Embedded Orodispersible Films For Anti-Motion Sickness Drug Delivery",
            title: "Biswaranjan Nayak",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-64-Biswaranjan-Nayak.pdf"
        },
        {
            id: 288,
            shortName: "Hepatoprotective Herbs With Special Emphasis On AMPK Pathways",
            title: "Bhiktor Mukharjee",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-65-Bhiktor-Mukharjee.pdf"
        },
        {
            id: 289,
            shortName: "Green Analytical Chemistry: Sustainable Approaches In Pharmaceutical Analysis",
            title: "Matimba Muzeya",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-67-Matimba-Muzeya.pdf"
        },
        {
            id: 290,
            shortName: "A Review On Nanoparticles Galantamine For The Treatment Of Alzheimer’s Disease",
            title: "Saad Bashir Musa",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-68-Saad-Bashir-Musa.pdf"
        },
        {
            id: 291,
            shortName: "Artificial Intelligence In Adverse Drug Reaction Reporting: Emerging Trends In Pharmacovigilance",
            title: "Abdul Karim",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-70-Abdul-Karim.pdf"
        },
        {
            id: 292,
            shortName: "Formulation, Optimization, And Evaluation Of Feverfew (Tanacetum Parthenium) Extract Tablets For Enhanced Drug Release And Stability",
            title: "Isha Narang",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-71-Isha-Narang.pdf"
        },
        {
            id: 293,
            shortName: "Theories And Mechanisms Of Nasal Muco-Adhesive Drug Delivery Systems",
            title: "Adarsh Panjabi",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-72-Adarsh-Panjabi.pdf"
        },
        {
            id: 294,
            shortName: "Medicinal Relevance Of Starch Rice In Traditional Practices: An Ethnopharmacological Perspective Review",
            title: "Suchita Sao",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-73-Suchita-Sao.pdf"
        },
        {
            id: 295,
            shortName: "GC-MS Analysis Of Chloroform Extract Of Thelypteris Interrupta",
            title: "Traun Kumar Sinha",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-74-Traun-Kumar-Sinha.pdf"
        },
        {
            id: 296,
            shortName: "Plant-Derived Sunscreens: Phytochemistry, Formulation Science, Evaluation, And Emerging Therapeutic Applications",
            title: "Adarsh Ranjan",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-75-Adarsh-Ranjan.pdf"
        },
        {
            id: 297,
            shortName: "In Silico Prediction Of Onion Peels Phytoconstituents Against Inflammation And Candida-Associated Targets",
            title: "B. Meenal",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-76-B-Meenal.pdf"
        },
        {
            id: 298,
            shortName: "Phytochemical Screening And Antimicrobial Activity Of Selected Medicinal Aromatic Plants",
            title: "Priyanka Netam",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-77-Priyanka-Netam.pdf"
        },
        {
            id: 299,
            shortName: "Phytochemical Investigation And Integrated In-Vitro, In-Silico Evaluation Of Anti-Diabetic Activity Of Alstonia Scholaris",
            title: "Dharna Kanwar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-78-Dharna-Kanwar.pdf"
        },
        {
            id: 300,
            shortName: "Targeting DNA Damage Response (DDR) In Triple-Negative Breast Cancer",
            title: "Chirag Kumar Kundey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-79-Chirag-Kumar-Kundey.pdf"
        },
        {
            id: 301,
            shortName: "A Comprehensive Review On In Vivo And In Vitro Antimicrobial Activity Of Indian Medicinal Herbs",
            title: "Laxmipati Balaji",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-80-Laxmipati-Balaji.pdf"
        },
        {
            id: 302,
            shortName: "Recent Advances In Ophthalmic Drug Delivery Systems: A Comprehensive Review",
            title: "Mahima Singh",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-81-Mahima-Singh.pdf"
        },
        {
            id: 303,
            shortName: "Development Of An Effective Wound Healing System For Diabetic Wounds",
            title: "Tilak Ram Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-82-Tilak-Ram-Sahu.pdf"
        },
        {
            id: 304,
            shortName: "Preparation And Assessment Of Anti Acne Gel Using Harbal Extract",
            title: "Tushar Patel",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-83-Tushar-Patel.pdf"
        },
        {
            id: 305,
            shortName: "Emerging Trends In Transdermal Drug Delivery System For Hypertension Management",
            title: "Sanskar Pandey",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-84-Sanskar-Pandey.pdf"
        },
        {
            id: 306,
            shortName: "Recent Advances In Process Validation For Tablet Manufacturing: A Comprehensive Review",
            title: "Ranjit Basak",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-85-Ranjit-Basak.pdf"
        },
        {
            id: 307,
            shortName: "Polyherbal Strategies For Alopecia Management: Emerging Molecular Targets And Translational Advances",
            title: "Shivam Bhoi",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-86-Shivam-Bhoi.pdf"
        },
        {
            id: 308,
            shortName: "Public Health And Drug Awareness",
            title: "Mushimiyimana Fillette",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-87-Mushimiyimana-Fillette.pdf"
        },
        {
            id: 309,
            shortName: "Development And Evaluation Of Budesonide And Berberine Loaded Microcapsules For Colon-Targeted Drug Delivery System In Inflammatory Bowel Disease",
            title: "Surjit Kumar Banjare",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-89-Surjit-Kumar-Banjare.pdf"
        },
        {
            id: 310,
            shortName: "An Overview Of Therapeutic Potential Of Moringa Oleifera In Alzheimer’s Disease",
            title: "Shekhan Sonkar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-90-Shekhan-Sonkar.pdf"
        },
        {
            id: 311,
            shortName: "In-Vitro And In-Silico Evaluation Of Antithyroid Potential Of Ficus Racemosa Phytoconstituents",
            title: "Raman Kumar",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-92-Raman-Kumar.pdf"
        },
        {
            id: 312,
            shortName: "Role Of Biosimilars In Modern Therapeutics",
            title: "Salome Julius Taban Natana",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-93-Salome-Julius-Taban-Natana.pdf"
        },
        {
            id: 313,
            shortName: "Review Paper On Rheumatoid Arthritis",
            title: "Vinayak Sarit",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-94-Vinayak-Sarit.pdf"
        },
        {
            id: 314,
            shortName: "Preparation And Evaluation Of Vitamin C Loaded PLGA Nanoparticles: A Review Conductivity In Different Land-Use Areas",
            title: "Pallavi Banjare",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-96-Pallavi-Banjare.pdf"
        },
        {
            id: 315,
            shortName: "Drug Polymer Conjugation",
            title: "Rupendra Sahu",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-98-Rupendra-Sahu.pdf"
        },
        {
            id: 316,
            shortName: "Stem Cell-Based Regenerative Medicine: Integrating iPSCs, Gene Editing, And Organoid Technologies",
            title: "Vishal Kumar Khunte",
            duration: "April - June 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-2/FOP-99-Vishal-Kumar-Khunte.pdf"
        },
    ];

    // Volume 1, Issue 3
    const archivesIssue3Data = [
        {
            id: 1,
            shortName: "Women, Work And Aviation Industry: Legal Challenges Faced By Cabin Crew",
            title: "Pranjal Bal",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOAH-45-Pranjal-Bal.pdf"
        },
        {
            id: 2,
            shortName: "Arabic Language Learning Motivation And Students’ Proficiency In Arabic Among Secondary School Students In Oyo State, Nigeria",
            title: "Opara Moses Chibueze",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOE-1-Opara-Moses-Chibueze.pdf"
        },
        {
            id: 3,
            shortName: "Influence Of Digital Innovation Competence On Classroom Instructional Practices Among Early Childhood Caregivers In Yola South, Adamawa State, Nigeria",
            title: "Dr. Abdulwahab Rafiu",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOE-3-Abdulwahab-Rafiu.pdf"
        },
        {
            id: 4,
            shortName: "From Colonial Codes To The New Sanhitas: Analyzing Pre-Trial Vulnerabilities And Institutional Gaps In India’s Criminal Justice System",
            title: "Vikas",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOL-5-Vikas.pdf"
        },
        {
            id: 5,
            shortName: "Evaluation Of Antibiotic Patterns In The Treatment Of Salmonella Typhi",
            title: "Abba Abdullahi Tunau",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOP-101-Abba-Abdullahi-Tunau.pdf"
        },
        {
            id: 6,
            shortName: "Phyllosphere Mycobiome Dynamics In Healthy And Diseased Almond (Prunus Dulcis) Leaves: Metabarcoding, Multi-Omics And Prospects For Sustainable Disease Management",
            title: "Joel Nsabiyumva",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOS-179-Joel-Nsabiyumva.pdf"
        },
        {
            id: 7,
            shortName: "Sex Estimation From Mandibular Measurements Using Panoramic Dental Radiographs (OPGS): A Morphometric, Discriminant Function, And Roc-Based Analysis",
            title: "Sanghamitra Mahakud",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOS-180-Sanghamitra-Mahakud.pdf"
        },
        {
            id: 8,
            shortName: "Plant-Derived Bioplastics: Feedstock Valorization, Sustainability Challenges And Circular Bioeconomy",
            title: "Vishal Jamuni",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOS-181-Vishal-Jamuni.pdf"
        },
        {
            id: 9,
            shortName: "Efficacy Of Herbal Formulation And Their Antioxidant Potential - A Review",
            title: "Mr. Bhupendra",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOS-182-Bhupendra.pdf"
        },
        {
            id: 10,
            shortName: "Natural Surfactants From Plant And Microbial Sources: Properties, Production And Application In Personal Care Products",
            title: "Indrajeet",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOS-183-Indrajeet.pdf"
        },
        {
            id: 11,
            shortName: "Panchmahabhuta-Based Interior Design For An Ayurvedic Wellness Centre In Bhilai, Chhattisgarh",
            title: "Sejal Vaishnav",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOS-184-Sejal-Vaishnav.pdf"
        },
        {
            id: 12,
            shortName: "Clitoria Ternatea-Mediated Metal And Metal Oxide Nanoparticles: Green Synthesis, Characterization, Environmental Remediation And Toxicological Challenges",
            title: "Amaresh Chandra Pradhan",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOS-185-Amaresh-Chandra-Pradhan.pdf"
        },
        {
            id: 13,
            shortName: "Experimental Investigation Of Sulfur Modified Asphalt For Enhanced Pavement Performance",
            title: "Dhaneshwar Sahu",
            duration: "July - September 2026",
            level: "VOL 1",
            slug: "/univista/vol-1-issue-3/FOT-30-Dhaneshwar-Sahu.pdf"
        },
    ];

    // Derived values based on the selected archives tab
    const archiveTabs = [
        { key: "issue1", label: "Vol. 1, Issue 1" },
        { key: "issue2", label: "Vol. 1, Issue 2" },
        { key: "issue3", label: "Vol. 1, Issue 3" }
    ];
    const archivesByTab = {
        issue1: archivesData,
        issue2: archivesIssue2Data,
        issue3: archivesIssue3Data,
    };
    const activeArchivePrograms = archivesByTab[activeArchiveTab] ?? archivesData;

    const callForPapersData = [
        {
            id: 1,
            shortName: "Sustainability and Development",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Climate change adaptation and mitigation",
                "Renewable energy and green technologies",
                "Sustainable urban planning and smart cities",
                "Environmental policy and governance",
                "Circular economy and waste management"
            ]
        },
        {
            id: 2,
            shortName: "Technology and Society",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Digital transformation and smart technologies",
                "Internet of Things (IoT) and society",
                "Ethical issues in emerging technologies",
                "Social media impact on communities",
                "Human-computer interaction"
            ]
        },
        {
            id: 3,
            shortName: "Health, Well-being, and Society",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Public health policy and management",
                "Mental health and psychosocial well-being",
                "Health equity and access to healthcare",
                "Nutrition and lifestyle interventions",
                "Pandemic preparedness and response"
            ]
        },
        {
            id: 4,
            shortName: "Law, Policy, and Governance",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Constitutional and human rights law",
                "Regulatory frameworks for technology",
                "Public policy and governance reforms",
                "International law and cross-border policy issues",
                "Anti-corruption and transparency measures"
            ]
        },
        {
            id: 5,
            shortName: "Education, Innovation, and Learning",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "E-learning and digital education",
                "Pedagogical innovations and teaching strategies",
                "Education policy and reform",
                "Lifelong learning and skill development",
                "STEM education and interdisciplinary learning"
            ]
        },
        {
            id: 6,
            shortName: "Business, Economics, and Entrepreneurship",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Global economic trends and policy",
                "Startups and entrepreneurship ecosystems",
                "Corporate social responsibility",
                "Digital economy and fintech innovations",
                "Sustainable business models"
            ]
        },
        {
            id: 7,
            shortName: "Media, Culture, and Communication",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Media ethics and freedom of expression",
                "Cultural heritage and preservation",
                "Digital storytelling and multimedia communication",
                "Social media and public opinion",
                "Social media and public opinion"
            ]
        },
        {
            id: 8,
            shortName: "Gender, Equity, and Inclusion",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Women’s empowerment and leadership",
                "Intersectionality and social justice",
                "Gender-based violence prevention strategies",
                "Workplace diversity and equality"
            ]
        },
        {
            id: 9,
            shortName: "Science, Research, and Innovation",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Interdisciplinary scientific research",
                "Emerging technologies and innovation",
                "Research ethics and reproducibility",
                "Scientific communication and outreach",
                "Collaborations in global research networks"
            ]
        },
        {
            id: 10,
            shortName: "Artificial Intelligence and Human Interaction",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "AI ethics and societal impact",
                "Human-AI collaboration in workplaces",
                "AI in healthcare, education, and governance",
                "Natural language processing and social applications",
                "AI policy and regulation"
            ]
        },
        {
            id: 11,
            shortName: "Arts, Humanities, and Social Change",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Literature, visual arts, and cultural critique",
                "Philosophy and ethics in contemporary society",
                "Performing arts and social activism",
                "Historical perspectives on social change",
                "Cultural narratives and identity formation"
            ]
        },
        {
            id: 12,
            shortName: "Rural and Urban Development",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Rural livelihoods and sustainable development",
                "Urbanization and smart city planning",
                "Infrastructure and transportation challenges",
                "Community engagement and participatory planning",
                "Rural-urban migration and social impact"
            ]
        },
        {
            id: 13,
            shortName: "Globalization and Cross-Cultural Perspectives",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Cross-cultural communication and diplomacy",
                "Global trade and economic interdependence",
                "Migration and transnational communities",
                "Cultural hybridization and identity",
                "Global governance and international cooperation"
            ]
        },
        {
            id: 14,
            shortName: "Security, Conflict, and Peace Studies",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Conflict resolution and peacebuilding",
                "Cybersecurity and digital threats",
                "International security and defense policies",
                "Humanitarian interventions and disaster response",
                "Community resilience and post-conflict reconstruction"
            ]
        },
        {
            id: 15,
            shortName: "Technology in Agriculture and Food Security",
            title: "",
            specialization: "",
            type: "BOARD",
            exploreLinkText: "View Details",
            hideScholarshipLink: true,
            hideDuration: true,
            hideApplyNow: true,
            items: [
                "Precision agriculture and smart farming",
                "Sustainable crop management",
                "Agricultural policy and rural development",
                "Food supply chains and logistics",
                "Agri-tech innovations and biotechnology",
                "Rural livelihoods and sustainable development",
                "Urbanization and smart city planning",
                "Infrastructure and transportation challenges",
                "Community engagement and participatory planning",
                "Rural-urban migration and social impact"
            ]
        }
    ];

    const contactInfo = {
        title: "Editorial Board Office",
        subtitle: "Contact Us",
        department: "For Any Query and Clarifications, Contact Us At:",
        quote: "<strong>Editorial Board Office:</strong> Kalinga University, Near Mantralaya, Kotni, Atal Nagar-Naya Raipur, Chhattisgarh 492101<br/><br/><strong>Address:</strong> Editor-in-chief, Kalinga University, Near Mantralaya, Kotni, Atal Nagar-Naya Raipur, Chhattisgarh 492101",
        contactInfo: {
            // email: "univista.journal@kalingauniversity.ac.in",
            phone: "+91-9754766411"
        },
        imageSrc: "https://cdn.kalingauniversity.ac.in/phd/Phd-Objectives.webp",
        showQuotes: false
    };

    return (
        <div className="pt-[100px] md:pt-0">
            <SectionHeading
                title="E-ISSN: 3139-0668"
                titleClassName="text-center mt-5 md:text-[40px]"
                titleTextColor="text-[#001f3f]"
            />
            <MainIntro
                title="Univista: International Journal of Research and Studies"
                subtitle="About the Journal"
                description={[
                    "<b style=\"color: #0d3b66\">Medium: Online Only | Subject Focus: Multidisciplinary | Language: English | Frequency: Quarterly | Starting Year of Journal: 2026</b>",
                    "Univista: International Journal of Research and Studies is a peer-reviewed, multidisciplinary journal committed to advancing knowledge across diverse fields of study. The journal provides a platform for scholars, researchers, and practitioners from around the world to share innovative research, critical analyses, and evidence-based insights. By embracing a broad spectrum of disciplines, UIJRS encourages dialogue and collaboration that transcend traditional academic boundaries, encouraging holistic and integrative approaches to research.",
                    "The journal publishes original research articles, research papers, review papers, and case studies that contribute to the understanding of complex global, social, and scientific challenges. Emphasizing both conceptual and applied research, UIJRS seeks to bridge the gap between theory and practice, promoting knowledge that is both academically rigorous and socially relevance.",
                    "UIJRS is dedicated to upholding the highest standards of academic integrity and ethical scholarship. All submissions undergo a thorough peer-review process to ensure originality, methodological soundness, and contribution to the field. The journal values diversity of thought and perspective, welcoming contributions from researchers at all career stages, from early-career scholars to established experts.",
                    "As an international platform, UIJRS encourages cross-cultural and interdisciplinary collaboration, recognizing that complex problems often require solutions that draw on multiple fields of expertise. By publishing high-quality research that spans disciplines, regions, and methodologies, Univista: International Journal of Research & Studies aims to inspire innovation, promote critical thinking, and advance global knowledge.",
                ]}
                imageUrl="https://cdn.kalingauniversity.ac.in/research/research-main-content.webp"
                imageAlt="Univista: International Journal of Research and Studies"
                showKnowMore={true}
                initialVisibleParagraphs={2}
            />

            <ImageListItem
                items={aimsAndScopeItems}
                imageSrc="https://cdn.kalingauniversity.ac.in/campus-life/whywork.webp"
                title="Univista: International Journal Of Research And Studies Submission Guidelines, Format & Publication Policy"
                description="UIJRS welcomes submissions in the following formats: research articles, research papers, review papers, and case studies. Authors are requested to adhere to the following word limits for each submission type:"
                buttonText="Read More"
                className="!bg-white"
                textClassName="text-gray-700"
                titleTextColor="text-[var(--foreground)]"
                headingClassName=""
            />

            <FAQ
                title="Format, Citation & Policy"
                subtitle="Guidelines"
                items={consolidatedFAQItems}
            />


            {/* <QuickLinks
                title="Journal Policies & Information"
                description="Explore the standards and processes that govern the Univista: International Journal of Research and Studies."
                links={journalQuickLinks}
                backgroundColor="bg-[var(--dark-blue)]"
                textColorClassName="text-white"
                titleClassName="text-white"
            /> */}

            <ProgramsOffered
                title="Archives"
                description="Explore past volumes and issues of the Univista: International Journal of Research and Studies."
                programs={activeArchivePrograms}
                exploreLabel="Download PDF"
                searchPlaceholder="Search Archives...."
                hideSearch={false}
                backgroundImage="https://cdn.kalingauniversity.ac.in/international-students/int-g-1.webp"
                backgroundColor="bg-white"
                textColor="text-gray-700"
                titleColor="text-[var(--foreground)]"
                topRightContent={
                    <div className="flex flex-wrap gap-2">
                        {archiveTabs.map((tab) => (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => setActiveArchiveTab(tab.key)}
                                className={`px-5 py-2.5 rounded-lg font-plus-jakarta-sans font-semibold transition-colors ${
                                    activeArchiveTab === tab.key
                                        ? "bg-[var(--button-red)] text-white"
                                        : "bg-white text-[var(--button-red)] border border-[var(--button-red)] hover:bg-[var(--button-red)]/10"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                }
            />
            {/* Reused Publication Card Section */}
            <section className="bg-gray-50">
                <div className="container mx-auto px-4 md:px-6 py-12">
                    <SectionHeading
                        title="Editorial Board Members"
                        description=""
                        titleClassName="text-center font-stix "
                        descriptionClassName="text-center mt-4"
                    />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto mt-12">
                        {boardDataWithHandler.map((member) => (
                            <PublicationCard key={member.id} data={member} className="bg-card-sandal" />
                        ))}
                    </div>
                </div>
            </section>
            <OurPrograms
                customPrograms={callForPapersData}
                hideSearchFilter={true}
                customTitle="Research Themes & Sub-Themes"
                customSubtitle="Call for Papers"
                programCardTitleClassName="!text-xl"
                backgroundColor="bg-gray-50"
                onExploreProgramClick={(theme) => {
                    setSelectedTheme(theme);
                    setIsModalOpen(true);
                }}
            />

            <StandardFormatFAQ />
            <ThemeModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                theme={selectedTheme}
            />

            <EditorialMemberModal
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
                member={selectedMember}
            />

            <MentorIntro {...contactInfo} />

        </div>
    );
};

export default UnivistaJournalPage;
