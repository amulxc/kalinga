"use client";

import React, { useEffect, useState } from "react";
import ProgramCard from "../general/program-card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../general/tab";
import GlobalArrowButton from "../general/global-arrow_button";
import SectionHeading from "../general/SectionHeading";

export default function ProgramsTabs() {
  const [activeTab, setActiveTab] = useState("45Days");
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // /central-instrumentation-facility#six-month-internship (the "Know More"
  // link on the internship event page) opens on the 6 Months tab
  useEffect(() => {
    const openSixMonth = () => {
      if (window.location.hash !== "#six-month-internship") return;
      setActiveTab("6Months");
      document.getElementById("six-month-internship")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    openSixMonth();
    window.addEventListener("hashchange", openSixMonth);
    return () => window.removeEventListener("hashchange", openSixMonth);
  }, []);

  // Detailed information for 45 Days programs
  const programs45DaysDetails = {
    "Biotech Tools & Techniques": {
      about: "The main objective of this program is to encourage the bright and well-motivated students of self and different institutions to pursue innovative research and development of project work. This enables the trainees to gain first-hand knowledge, especially working skills with sophisticated instruments frequently used in research setups and the biotech industry.",
      advantages: [
        "Help the students develop the skills and employability competencies.",
        "It provides an opportunity for students to apply theoretical knowledge acquired in the classroom with the practical application of knowledge required to perform a task.",
        "It gives the students a feel of how their work environment will be when they join the company. Industrial training also exposes the students to the tools used in the industry.",
        "The development of hands-on biological science process skills enables students to better understand science and perform better during interviews. As practical, skilled knowledge is the most important aspect of technology-driven science, like Biotechnology or Bioinformatics.",
        "Internships provide students numerous perks: They gain experience, develop skills, make connections, strengthen their resumes, learn about a field, and assess their interests and abilities."
      ]
    },
    "Zoological Tools & Techniques": {
      about: "The main objective of this program is to encourage the bright and well-motivated students of self and different institutions to pursue innovative research and development of project work. This enables the trainees to gain first-hand knowledge, especially working skills with Zoological techniques frequently used.",
      advantages: [
        "It helps the students develop skills and employability competencies.",
        "It provides an opportunity for students to apply theoretical knowledge acquired in the classroom with the practical application of knowledge required to perform a task.",
        "It gives them a feel of how their work environment will be when they get employed. Industrial training also exposes students to the tools used in the industry.",
        "Developments of in-hand training in zoological tools and technical skills to enable students to better understand and perform during interviews. As practical, skilled knowledge is the most important aspect of technology-driven science.",
        "Internships provide students numerous perks: They gain experience, develop skills, make connections, strengthen their resumes, learn about a field, assess their interests & abilities and end up in the desired jobs."
      ]
    },
    "Physics Tools & Techniques": {
      about: "The main objective of this program is to encourage the bright and well-motivated students of Kalinga University and other institutions to pursue innovative research and development of project work. The purpose of this internship is to enrich the learning experience by immersing students in an international-level research activity, along with hands-on experience in certain aspects of Physics (Scientific research, laboratory work, scientific problem solving, and computer programming) for academic credit.",
      advantages: [
        "It helps the students develop skills and employability competencies.",
        "It provides an opportunity for students to apply theoretical knowledge acquired in the classroom with the practical application of knowledge required to perform a task.",
        "It will give them experience in the work environment and research activities. They will have exposure to concurrent research in the field of material science and astrophysics.",
        "Apart from theoretical knowledge, participants will learn about the statistical tools and techniques required to present the results.",
        "Internships provide students numerous perks: They gain experience, develop skills, make connections, strengthen their resumes, learn about a field, assess their interests & abilities and end up in the desired jobs."
      ]
    },
    "Pharmaceutical Techniques": {
      about: "The main objective of this program is to encourage bright and well-motivated students to pursue innovative research and development of project work. This enables the trainees to gain first-hand knowledge, especially working skills with sophisticated instruments frequently used in research setups in pharmaceutical industries.",
      advantages: [
        "Students will learn to operate advanced instruments that are used in pharma labs.",
        "They will be able to apply theoretical knowledge to practical lab experiments.",
        "From formulation to drug design, participants will explore different pharma areas.",
        "They will be able to add certified lab internship experience to their resume.",
        "Participants will explore software tools that are used in modern drug design."
      ]
    },
    "Applied Business Management": {
      about: "The internship program named \"Kalinga Eklavya\" is a 45-day internship intended to encourage innovative and creative minds to experiment with the concepts and practices of business management.\n\nTo prepare participants with the management skills required in the modern corporate world.\nTo infuse the practical and applied aspects of management in the participants.\nTo provide hands-on experience in the advanced fields of management.",
      advantages: [
        "Help the students develop skills and employability competencies.",
        "It provides an opportunity for students to apply theoretical knowledge acquired in the classroom with the practical application of knowledge required to perform a task.",
        "It gives them a feel of how their work environment will be when they get employed.",
        "Industrial training also exposes students to the tools used in the industry.",
        "Developments of in-hand business process skills to enable students to better understand business and perform better during interviews.",
        "Practical knowledge is the most important aspect of technology-driven modern business.",
        "Personality development and placement training form an inevitable part of the program."
      ]
    },
    "Botany & Microbiology Tools & Techniques": {
      about: "The main objective of this program is to encourage the bright and well-motivated students to self and different institutions to pursue innovative research and development of project work. This enables the trainees to gain first-hand knowledge, especially working skills with design tools & techniques frequently used in the Clinical, Pharma & Microbiology-based industry.",
      advantages: [
        "Help the students develop skills and employability competencies.",
        "It provides an opportunity for students to apply theoretical knowledge acquired in the classroom to the practical application of knowledge required to perform a task.",
        "It gives them a feel of how their work environment will be when they get employed. Industrial training also exposes students to the tools used in the industry.",
        "Developments of in-hand biological science process skills enable students to better understand science and perform better during interviews. As practical, skilled knowledge is the most important aspect of technology-driven science, such as Botany and Microbiology.",
        "Internships provide students numerous perks: They gain experience, develop skills, make connections, strengthen their resumes, learn about a field, assess their interests & abilities and end up in desired jobs."
      ]
    },
    "Chemistry Tools & Techniques": {
      about: "The main objective of this program is to encourage the bright and well-motivated students of Kalinga University and other institutions to pursue innovative research and development of project work. This enables the trainees to gain first-hand knowledge, especially working skills with sophisticated instruments frequently used in research setups and in Life Sciences.",
      advantages: [
        "Help the students develop their skills and employability competencies.",
        "It provides an opportunity for students to apply theoretical knowledge acquired in the classroom to the practical application of knowledge required to perform a task.",
        "It gives them a feel of how their work environment will be when they get employed. Industrial training also exposes students to the tools used in the industry.",
        "Developments of hands-on practical training skills. Enable students to better understand chemistry. As practical, skilled knowledge is the most important aspect of Chemical Science.",
        "Internships provide students numerous perks: They gain experience, develop skills, make connections, strengthen their resumes, learn about a field, assess their interests & abilities and end up in desired jobs."
      ]
    },
    "Artificial Intelligence & Machine Learning (AI & ML)": {
      about: "Most technological advancements as of now have components of Artificial Intelligence and Machine learning. This 45-Day Artificial Intelligence and Machine Learning Course is remarkably planned by Kalinga University with experts, to help you ace precisely what the Artificial Intelligence and Machine Learning needs to position market requests.",
      advantages: [
        "Internship Program in AI and Machine Learning will assist you in pursuing a career in AI, Computer Vision, Machine learning, and Deep Learning.",
        "Assemble ML models with NumPy and scikit-learn, construct and train supervised models for prediction & binary classification tasks (linear, logistic regression).",
        "Build & train a neural network with TensorFlow to perform multi-class classification, & build & use decision trees & tree ensemble methods.",
        "Apply best practices for ML development & use unsupervised learning techniques for unsupervised learning, including clustering & anomaly detection.",
        "Understand the definition of AI, its applications, and use cases, and explain terms like machine learning, deep learning and neural networks."
      ]
    },
    "Python and R Programming": {
      about: "Python and R are very popular programming languages today. They are widely used in various business sectors, such as programming, web development, machine learning, and data science. This Internship Program has been designed for beginners to help them understand the basics and the advanced concepts of Python and the R Programming Language. After completing this tutorial, you will find yourself at a great level of expertise in Python and R programming, from where you can take yourself to the next level to become a world-class Software Engineer or Data Scientist.",
      advantages: [
        "The Python language provides several job opportunities and promises high growth with huge salary prospects.",
        "Python's large open-source community means Pythonists can enjoy strong peer support and help documentation.",
        "Python's simple syntax, combined with its large set of libraries, helps us do more with fewer lines of code. This saves a lot of development time and is one of the reasons for Python's popularity"
      ]
    },
    "E-Vehicle": {
      about: "This internship program provides students with practical experience and an in-depth knowledge of one of the fastest-growing sectors. It covers all technical aspects like EV components and real-time project works. They will also get exposure to market trends, insights and sustainable solutions. It is a great opportunity for students who want to build their careers in green mobility.",
      advantages: [
        "Hands-on learning experience with EV tools and technologies",
        "Learn from industry experts and understand the future of transportation",
        "Networking Opportunities with industry professionals",
        "Opportunity to work on practical projects"
      ]
    },
    "Forensic Science": {
      about: "The main objective of this internship program is to encourage students of our university and other academic institutes to get engaged in innovative research and hands-on project work in the field of forensic science. This program aims to provide trainees with practical exposure to forensic methodologies, evidence handling protocols, and advanced analytical techniques.",
      advantages: [
        "Skill Development and Employability",
        "Application of Theoretical Knowledge",
        "Exposure to Professional Work Environment",
        "Hands-on Experience with Forensic Tools and Techniques",
        "Preparation for Competitive Careers",
        "Networking and Professional Connections",
        "Resume Strengthening and Career Assessment"
      ]
    }
  };

  // Detailed information for 6 Months programs (content from the Jan–June 2027 posters)
  // Shared fee; a program's own `fee` (e.g. the MERN poster's INR 25,000) overrides it.
  const programs6MonthsFee = "INR 22,500/-";
  const programs6MonthsDetails = {
    "Ecozoology": {
      about: "Explore the world of ecozoology through hands-on training and practical exposure to field research, laboratory techniques, and the study of animal interactions with their environment.",
      why: [
        "Learn animal identification, classification, and biodiversity studies",
        "Gain practical experience in ecological surveys and field sampling",
        "Understand soil and water analysis and microbial techniques",
        "Learn ecological data analysis and scientific report writing",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Zoology and Life Sciences",
        "Research Scholars",
        "Interested students from Environmental Science and related academic backgrounds"
      ]
    },
    "Physics": {
      about: "Gain practical exposure to Physics through scientific research, laboratory experiments, and project work, with opportunities to explore specialised fields such as Materials Science and Astrophysics.",
      why: [
        "Understand advanced concepts of Physics through practical experiments",
        "Gain hands-on experience with advanced laboratory instruments",
        "Learn scientific data collection, analysis, and interpretation",
        "Learn Python programming for scientific data analysis",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Physics",
        "Research Scholars",
        "Interested students from related academic backgrounds"
      ]
    },
    "Pharmaceutical Sciences": {
      about: "Gain hands-on experience in pharmaceutical research through practical training in drug formulation, experimental techniques, and laboratory procedures, while developing skills in pharmaceutical analysis and quality control.",
      why: [
        "Learn the fundamentals of drug formulation and development",
        "Work with advanced pharmaceutical laboratory instruments",
        "Understand drug testing and quality control procedures",
        "Develop skills in research, data analysis, and dissertation writing",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Pharmaceutical Sciences",
        "Research Scholars",
        "Interested students from Pharmacy and related disciplines"
      ]
    },
    "Chemistry": {
      about: "Explore Chemistry through hands-on laboratory training in analytical techniques, chemical synthesis and research, while gaining practical experience with advanced instruments and laboratory procedures.",
      why: [
        "Gain hands-on experience in titration and chromatography",
        "Learn spectrophotometric analysis techniques",
        "Develop skills in qualitative and quantitative chemical analysis",
        "Work with advanced instruments like FTIR and HPLC",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Science backgrounds",
        "Research Scholars",
        "Interested students from all academic backgrounds"
      ]
    },
    "Botany": {
      about: "Explore the world of plant sciences through hands-on training in plant identification, classification, morphology, anatomy, and physiology.",
      why: [
        "Learn plant identification, classification, and specimen preparation",
        "Gain hands-on experience in microscopy and botanical experiments",
        "Explore plant tissue culture and phytochemical analysis",
        "Learn scientific data analysis and research report writing",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Botany and Life Sciences",
        "Research Scholars",
        "Interested students from related academic backgrounds"
      ]
    },
    "Microbiology": {
      about: "Gain hands-on experience in microbial isolation, cultivation, identification, and characterization, along with practical exposure to laboratory experiments and research work.",
      why: [
        "Learn microbial isolation, cultivation, and culture techniques",
        "Develop skills in microbial identification and biochemical testing",
        "Perform antimicrobial activity and drug resistance studies",
        "Understand fermentation, industrial microbiology, and bioremediation",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Microbiology",
        "Research Scholars",
        "Interested students from Biotechnology, Life Sciences, and related disciplines"
      ]
    },
    "Biotechnology": {
      about: "Explore the field of biotechnology through hands-on laboratory training in advanced instruments and techniques, while developing practical skills through research-based projects and activities.",
      why: [
        "Hands-on training in DNA isolation and PCR",
        "Learn gel electrophoresis and molecular techniques",
        "Gain practical skills in microbial culture",
        "Work with advanced laboratory instruments",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students of Biotechnology",
        "Research Scholars",
        "Interested students from all academic backgrounds"
      ]
    },
    "Full Stack Web Development With MERN": {
      about: "Learn to build complete web applications by exploring user interfaces, server-side functionality, and database management, from development to deployment.",
      why: [
        "Learn HTML, CSS, JavaScript and the fundamentals of web development",
        "Explore the MERN Stack: MongoDB, Express.js, React.js, and Node.js",
        "Understand front-end and back-end development",
        "Gain practical knowledge of database management",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG, and PhD students of Computer Science",
        "Research Scholars",
        "Interested students from all academic backgrounds"
      ],
      fee: "INR 25,000/-"
    },
    "Forensic Science": {
      about: "Gain practical exposure to forensic science through hands-on training in crime scene investigation, forensic laboratory techniques, evidence examination, and digital forensics.",
      why: [
        "Learn biological evidence handling, forensic serology, and toxicology",
        "Gain hands-on experience in fingerprint analysis",
        "Explore crime scene investigation and trace evidence analysis",
        "Develop skills in digital evidence acquisition and cyber forensic tools",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Forensic Science",
        "Research Scholars",
        "Interested students from related academic backgrounds"
      ]
    },
    "Electric Vehicle (EV)": {
      about: "Explore the future of electric mobility through hands-on training in EV components, battery technologies, and charging systems, while gaining practical knowledge of EV design, simulation, and testing.",
      why: [
        "Understand EV architecture, components, and working principles",
        "Explore electric motors, controllers, and power electronics",
        "Gain knowledge of EV charging systems and infrastructure",
        "Learn EV simulation, performance testing, and troubleshooting",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Engineering and Technology",
        "Research Scholars",
        "Interested students from related technical backgrounds"
      ]
    },
    "EV & Smart Energy Technologies": {
      about: "Gain practical knowledge of electric vehicle technology and smart energy systems through hands-on training in EV fundamentals, battery technologies, and renewable energy applications.",
      why: [
        "Understand EV architecture, components, and performance",
        "Learn about electric motors, power electronics, and regenerative braking",
        "Understand EV charging, solar integration, and smart energy systems",
        "Gain exposure to MATLAB/Simulink and EV performance simulation",
        "Explore battery technologies, BMS, and thermal management",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Engineering and Technology",
        "Research Scholars",
        "Interested students from related technical backgrounds"
      ]
    },
    "Conditions Affecting the Strength and Durability of Concrete": {
      about: "Explore the factors affecting concrete strength and durability through hands-on training in concrete mix design, material testing, and experimental analysis.",
      why: [
        "Learn concrete mix design and material testing",
        "Gain hands-on experience in concrete casting and curing",
        "Perform compressive, tensile, and flexural strength tests",
        "Explore concrete durability and chemical resistance testing",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Civil Engineering",
        "Research Scholars",
        "Interested students from all academic backgrounds"
      ]
    },
    "Geotechnical Engineering: Soil & Flyash Stabilisation": {
      about: "Explore geotechnical engineering through hands-on training in soil classification, soil testing, and fly ash stabilisation, while gaining practical experience in evaluating soil properties through laboratory tests.",
      why: [
        "Learn soil classification and sieve analysis techniques",
        "Understand soil investigation and ground improvement techniques",
        "Gain hands-on experience in compaction and CBR testing",
        "Perform permeability, moisture content, and density tests",
        "Receive a Certificate of Participation"
      ],
      who: [
        "All UG, PG and PhD students from Civil Engineering",
        "Research Scholars",
        "Interested students from related technical backgrounds"
      ]
    }
  };

  const programs45Days = [
    { id: 1, title: "Biotech Tools & Techniques", specialization: "Start Date: May | End Date: July", duration: "45 Days  ", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true },
    { id: 2, title: "Zoological Tools & Techniques", specialization: "Start Date: May | End Date: July", duration: "45 Days", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true },
    { id: 3, title: "Physics Tools & Techniques", specialization: "Start Date: May | End Date: July", duration: "45 Days", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true },
    { id: 4, title: "Pharmaceutical Techniques", specialization: "Start Date: May | End Date: July", duration: "45 Days", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true },
    { id: 5, title: "Applied Business Management", specialization: "Start Date: May | End Date: July", duration: "45 Days", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true },
    { id: 6, title: "Botany & Microbiology Tools & Techniques", specialization: "Start Date: May | End Date: July", duration: "45 Days", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true },
    { id: 7, title: "Chemistry Tools & Techniques", specialization: "Start Date: May | End Date: July", duration: "45 Days", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true },
    { id: 8, title: "Artificial Intelligence & Machine Learning (AI & ML)", specialization: "Start Date: May | End Date: July", duration: "45 Days", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true },
    { id: 9, title: "Python and R Programming", specialization: "Start Date: May | End Date: July", duration: "45 Days", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true },
    { id: 10, title: "E-Vehicle", specialization: "Start Date: May | End Date: July", duration: "45 Days", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true },
    { id: 11, title: "Forensic Science", specialization: "Start Date: May | End Date: July", duration: "45 Days", checkEligibilityLink: "#cif-form", applyNowLink: "#cif-form", hideScholarshipLink: true, hideExploreLink: true }
  ];

  // applyNowLink = the "Scan To Register" Google Form on each poster
  const sixMonthForm = (id) => `https://docs.google.com/forms/d/e/${id}/viewform`;
  const programs6Months = [
    { title: "Ecozoology", formId: "1FAIpQLSdtKv8NxaXUZpbhLWs2dSoTjq2gUHwq2um0t8GT3s3BxTQkuw" },
    { title: "Physics", formId: "1FAIpQLSds-QNA6FWnSf9vVS4MUBu0zLKjOYjTkZaVjmjVut8GDlrvDQ" },
    { title: "Pharmaceutical Sciences", formId: "1FAIpQLSchk1BXjbmPX1mj-HhG_hHiuskY68zxRYMY-JO51Jka91rXjA" },
    { title: "Chemistry", formId: "1FAIpQLSdMpZIx6-7ZqEyu4d_mT0IJthrI6ziUSm7sjscqUB97SXLtDg" },
    { title: "Botany", formId: "1FAIpQLSfzK5mpIfvn1pniZUXg-QSBJvWNutsP_QlCR9h3eo8JDYSUog" },
    { title: "Microbiology", formId: "1FAIpQLSfJTPbfLIF6sZen_50XNgggEsUA0ABqM2ZBFk-iSsPN5JX_qA" },
    { title: "Biotechnology", formId: "1FAIpQLSehIVtfSHwGzms02XvtDIivyoHTDB5chiATWaBUVDHWV8g9Aw" },
    { title: "Full Stack Web Development With MERN", formId: "1FAIpQLSe_FJo2wu9pDTln-NIAEax-GXHz2LwMjwx7pt5yT2aPdcjLBw" },
    { title: "Forensic Science", formId: "1FAIpQLSe1UKrZy_Ka3iLK5HVdNzw6puI_D7v4gm9Ry9SiuUP3_GidOA" },
    { title: "Electric Vehicle (EV)", formId: "1FAIpQLSc_KmqNOOf0etWk53PiFg3vZnm7UpDZshUiAfboQ2k1cGj6Mg" },
    { title: "EV & Smart Energy Technologies", formId: "1FAIpQLSe9TdfGwVWHUqcckYPm2N8HVxSLJtwU85XpaYzDtV4Egi8qwQ" },
    { title: "Conditions Affecting the Strength and Durability of Concrete", formId: "1FAIpQLScIRC7AHy10JHiB9UJh5XPqtqqRJ5EQy4dFODZxpZ9ZKcORWQ" },
    { title: "Geotechnical Engineering: Soil & Flyash Stabilisation", formId: "1FAIpQLSe9pIuD6rVadlLquHYMbHt_A9lZq7FQuBu_ngilQZ4q5De7fg" }
  ].map(({ title, formId }, i) => ({
    id: i + 1,
    title,
    specialization: "Start Date: Jan 2027 | End Date: June 2027",
    duration: "6 Months",
    venue: "Kalinga University",
    checkEligibilityLink: "#cif-form",
    applyNowLink: sixMonthForm(formId),
    hideScholarshipLink: true,
    hideExploreLink: true
  }));

  const handleKnowMore = (program) => {
    setSelectedProgram(program);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProgram(null);
  };

  const getProgramDetails = (title) => {
    if (activeTab === "45Days") {
      return programs45DaysDetails[title] || null;
    } else {
      return programs6MonthsDetails[title] || null;
    }
  };

  return (
    <section id="six-month-internship" className="bg-white scroll-mt-24">
      <div className="px-2">
        {/* Tabs Container */}
        <div className="bg-[var(--dark-blue)] rounded-2xl py-16">
          <div className="container mx-auto">
            <div className="text-center mb-8">
              <SectionHeading
                title="Internship Programs"
                subtitle=""
                titleClassName="text-white"
              />
            </div>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-8 justify-center">
                <TabsTrigger value="45Days" className="flex-1 min-w-[calc(50%-7px)] md:min-w-[200px]">
                  45 Days Internship Program
                </TabsTrigger>
                <TabsTrigger value="6Months" className="flex-1 min-w-[calc(50%-7px)] md:min-w-[200px]">
                  6 Months Internship Program
                </TabsTrigger>
              </TabsList>

              {/* Tab Content */}
              <TabsContent value="45Days" className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {programs45Days.map((program) => (
                    <div key={program.id} className="bg-white flex items-center justify-between rounded-xl p-4 md:p-6 relative overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                      {/* Background Text */}
                      <div className="absolute top-2 right-2 md:top-4 md:right-4 text-6xl md:text-8xl !font-bold text-gray-200 leading-none opacity-50 z-0 font-stix">
                        {program.duration}
                      </div>

                      {/* Program Content */}
                      <div className="relative z-10 w-full">
                        <h3 className="text-[var(--button-red)] text-xl md:text-2xl lg:text-3xl !font-medium mb-2 font-plus-jakarta-sans normal-case">
                          {program.title}
                        </h3>

                        {program.specialization && (
                          <p className="text-[var(--button-red)] text-xs md:text-sm lg:text-base mb-3 md:mb-4 leading-relaxed font-plus-jakarta-sans">
                            {program.specialization}
                          </p>
                        )}

                        <div className="mb-4 md:mb-6">
                          <p className="whitespace-nowrap">
                            Duration : {program.duration}
                          </p>
                        </div>

                        {/* Know More Button Only */}
                        <div className="flex flex-row gap-2 md:gap-3">
                          <GlobalArrowButton
                            className="!bg-[var(--dark-orange-red)] !text-[var(--background)] whitespace-nowrap text-xs md:text-sm lg:text-base !h-[38px] md:!h-[40px] !rounded-lg !px-1"
                            arrowClassName="!bg-[var(--background)] !px-1"
                            arrowIconClassName="!text-[var(--button-red)]"
                            textClassName="!text-[12px] md:!text-[14px] !px-2 md:!px-3"
                            onClick={() => handleKnowMore(program)}
                          >
                            Know More
                          </GlobalArrowButton>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="6Months" className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {programs6Months.map((program) => (
                    <ProgramCard
                      key={program.id}
                      program={program}
                      href={program.checkEligibilityLink || "/admissions"}
                      applyNowLink={program.applyNowLink || "#cif-application-form"}
                      exploreLinkText="Know More"
                      onCheckEligibility={(program) => {
                        handleKnowMore(program);
                      }}
                      onScholarshipsClick={(program) => console.log('Scholarships', program)}
                      onExploreProgramClick={(program) => handleKnowMore(program)}
                    />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && selectedProgram && (
        <div
          className="fixed inset-0 bg-[#00000094] bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={handleCloseModal}
        >
          <div
            className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
              <h2 className="text-2xl font-bold text-[var(--button-red)]">{selectedProgram.title}</h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-6">
              {(() => {
                const details = getProgramDetails(selectedProgram.title);
                if (!details) return null;

                return (
                  <>
                    {/* About Section */}
                    <div>
                      <h4 className="text-lg font-semibold text-[var(--button-red)] mb-3">
                        About the Internship Program
                      </h4>
                      <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                        {details.about}
                      </div>
                    </div>

                    {/* Advantages Section */}
                    {details.advantages && details.advantages.length > 0 && (
                      <div>
                        <h4 className="text-lg font-semibold text-[var(--button-red)] mb-3">
                          Advantages
                        </h4>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                          {details.advantages.map((advantage, index) => (
                            <li key={index}>{advantage}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* 6 Months poster sections */}
                    {[
                      ["Why Participate?", details.why],
                      ["Who Can Participate?", details.who]
                    ].map(([heading, items]) =>
                      items && items.length > 0 ? (
                        <div key={heading}>
                          <h4 className="text-lg font-semibold text-[var(--button-red)] mb-3">
                            {heading}
                          </h4>
                          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-2">
                            {items.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null
                    )}

                    {details.why && (
                      <>
                        <div>
                          <h4 className="text-lg font-semibold text-[var(--button-red)] mb-3">
                            Registration Fees
                          </h4>
                          <p className="text-gray-700">{details.fee || programs6MonthsFee}</p>
                        </div>

                        <div className="text-gray-700 space-y-1">
                          <p className="font-semibold">For more information,</p>
                          <p>
                            Phone: <a href="tel:+919109179430" className="text-[var(--button-red)] hover:underline">+91-9109179430</a>
                          </p>
                          <p>
                            Email: <a href="mailto:cif@kalingauniversity.ac.in" className="text-[var(--button-red)] hover:underline">cif@kalingauniversity.ac.in</a>
                          </p>
                        </div>

                        <a
                          href={selectedProgram.applyNowLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block bg-[var(--button-red)] text-white px-5 py-2 rounded-lg font-medium hover:opacity-90"
                        >
                          Apply Now
                        </a>
                      </>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
