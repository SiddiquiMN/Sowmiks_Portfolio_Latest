export type ProjectCategory =
  | "All"
  | "ERP & Full-Stack"
  | "SQA & Security"
  | "AI / ML & Data"
  | "Frontend & UI";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  tech: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  shortTitle: string;
  institution: string;
  period: string;
  result: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  code: string;
  items: string[];
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  publisher: string;
  date: string;
  doi?: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  duration: string;
  type: "Foreign" | "Domestic" | "Club Training";
  summary: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  venue: string;
  summary: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: string;
  details: string;
  level: number;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const portfolioData = {
  profile: {
    name: "M N Alam Siddiqui",
    shortName: "M N ALAM SIDDIQUI",
    handle: "~/siddiquimn",
    role: "Backend & Full-Stack Software Engineer",
    tagline:
      "PHP & Laravel ERP · Next.js & ASP.NET Core · SQA & Security Testing",
    bio: "Computer Science graduate from MIST, currently working as a Backend Developer at EndowTech, Endow Corporation Ltd. I build PHP and Laravel ERP modules, work across MySQL, MariaDB, Oracle, and MongoDB, and enjoy full-stack TypeScript/.NET development along with hands-on SQA and security testing.",
    location: "Dhaka, Bangladesh",
    educationHistory: [
      {
        id: "bsc-mist",
        degree: "B.Sc. in Computer Science and Engineering (CSE)",
        shortTitle: "B.Sc. in CSE",
        institution: "Military Institute of Science and Technology (MIST)",
        period: "2020 – 2023",
        result: "CGPA: 3.00 out of 4.00",
      },
      {
        id: "hsc-acc",
        degree: "Higher Secondary Certificate (HSC)",
        shortTitle: "HSC",
        institution: "Adamjee Cantonment College",
        period: "2019",
        result: "GPA: 5.00 out of 5.00",
      },
      {
        id: "ssc-acps",
        degree: "Secondary School Certificate (SSC)",
        shortTitle: "SSC",
        institution: "Adamjee Cantonment Public School",
        period: "2017",
        result: "GPA: 5.00 out of 5.00",
      },
    ] satisfies EducationItem[],
    avatarPath: `${BASE_PATH}/profile.jpg`,
    resumePath: `${BASE_PATH}/resume.pdf`,
  },
  socials: {
    email: "siddiqui.work26@gmail.com",
    phone: "+8801700808277",
    github: "https://github.com/SiddiquiMN",
    linkedin: "https://www.linkedin.com/in/m-n-alam-siddiqui-832b761ba",
    facebook: "https://www.facebook.com/alamsiddiqui2000",
    whatsapp: "https://wa.me/8801700808277",
  },
  experience: [
    {
      id: "endowtech",
      role: "Backend Developer",
      company: "EndowTech, Endow Corporation Ltd.",
      period: "Aug 2026 – Present",
      location: "Bangladesh",
      current: true,
      responsibilities: [
        "Developing backend functionality for enterprise ERP projects using PHP and Laravel, supporting core application logic and business workflows.",
        "Working with MySQL, MariaDB, and Oracle for database operations, schema management, and cross-module integration.",
        "Implementing reliable backend data flow and validation between administrative modules and relational databases.",
      ],
    },
    {
      id: "mod",
      role: "Assistant Maintenance Engineer (IT Officer)",
      company: "Ministry of Defence of Bangladesh",
      period: "Mar 2024 – Jun 2025",
      location: "Dhaka, Bangladesh",
      responsibilities: [
        "Supported ICT infrastructure operations, technical documentation, and technology coordination across projects.",
        "Performed quality assessments of technical deliverables and participated in technical capacity building initiatives.",
      ],
    },
    {
      id: "grameenphone",
      role: "Industrial Attachment",
      company: "Grameenphone Corporate Headquarters (GP House)",
      period: "Jan 2023 – Feb 2023",
      location: "Dhaka, Bangladesh",
      responsibilities: [
        "Gained hands-on exposure to telecommunications architecture, corporate IT operations, and base station / transmission network infrastructure.",
      ],
    },
  ] satisfies ExperienceItem[],
  skills: [
    {
      id: "backend",
      code: "Backend",
      title: "Backend & Core Languages",
      items: [
        "PHP",
        "Laravel",
        "C#",
        "ASP.NET Core (.NET 10)",
        "Java",
        "Python",
        "C / C++",
        "REST APIs",
        "JWT & RBAC",
        "MVC Architecture",
      ],
    },
    {
      id: "frontend",
      code: "Frontend & Mobile",
      title: "Frontend & Mobile Development",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Bootstrap",
        "GSAP",
        "HTML5 / CSS3",
        "Flutter",
        "Dart",
      ],
    },
    {
      id: "databases",
      code: "Data & ML",
      title: "Databases, BI & Machine Learning",
      items: [
        "MySQL",
        "MariaDB",
        "Oracle DB",
        "MongoDB",
        "SQL",
        "Power BI",
        "Siamese-LSTM",
        "Image Processing",
      ],
    },
    {
      id: "sqa-devops",
      code: "Testing & Tools",
      title: "SQA, DevOps & Networking Tools",
      items: [
        "Git & GitHub",
        "Docker",
        "Linux",
        "Functional & API Testing",
        "Security Testing",
        "Performance Testing",
        "Cross-Browser QA",
        "Debugging & SDLC",
        "Cisco Packet Tracer",
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      id: "pharmacy-erp",
      title: "Pharmacy Management System",
      category: "ERP & Full-Stack",
      description:
        "Laravel-based pharmacy ERP & storefront with multi-role access control, batch inventory tracking, expiry monitoring, invoicing, and profit/loss reporting.",
      tech: ["PHP", "Laravel", "Blade", "MySQL", "MVC", "RBAC"],
      highlights: [
        "Role-based access for Superadmin, Admin, and Staff",
        "Batch stock tracking, expiry alerts & printable invoices",
        "Weekly and monthly profit & loss analytics",
      ],
      githubUrl: "https://github.com/SiddiquiMN/Pharmacy_Project",
    },
    {
      id: "assignment-submission",
      title: "Assignment Submission Management",
      category: "ERP & Full-Stack",
      description:
        "Full-stack academic workflow platform for managing assignments and student submissions with JWT authentication and multi-role access.",
      tech: ["Next.js", "React", "TypeScript", "ASP.NET Core", "C#", "MongoDB"],
      highlights: [
        "RESTful backend powered by ASP.NET Core (.NET 10) & MongoDB",
        "JWT authentication with Admin, Teacher, and Student roles",
      ],
      githubUrl:
        "https://github.com/SiddiquiMN/Assignment_Submission_Management",
    },
    {
      id: "thaura-sqa",
      title: "Thaura AI — SQA & Security Assessment",
      category: "SQA & Security",
      description:
        "Comprehensive Software Quality Assurance audit covering functional, API, security, performance, and cross-browser testing with structured bug reports.",
      tech: [
        "SQA",
        "API Testing",
        "Security Testing",
        "Performance QA",
        "Bug Reporting",
      ],
      highlights: [
        "Documented test suites, execution evidence, and severity logs",
        "Validated API edge cases, security posture, and cross-browser stability",
      ],
      githubUrl: "https://github.com/SiddiquiMN/Thuara_app_SQA_Practice",
    },
    {
      id: "mist-readers-dbms",
      title: "MIST Reader's Club Book Management",
      category: "ERP & Full-Stack",
      description:
        "Database-driven web application built for MIST Reader's Club to manage book catalogs, member records, and structured borrowing operations.",
      tech: ["PHP", "Oracle DB", "HTML5", "CSS3", "Bootstrap"],
      highlights: [
        "Structured Oracle Database schema for catalog & member retrieval",
        "Clean user-facing catalog and administrative CRUD pages",
      ],
      githubUrl:
        "https://github.com/SiddiquiMN/MIST_READER-S_CLUB_DBMS_project",
    },
    {
      id: "siamese-lstm",
      title: "Siamese-LSTM Green Space Framework",
      category: "AI / ML & Data",
      description:
        "Deep learning framework implementing a Siamese-LSTM predictive model on historical satellite imagery, published in Springer Earth Science Informatics.",
      tech: ["Python", "Deep Learning", "Siamese-LSTM", "Jupyter Notebook"],
      highlights: [
        "Temporal satellite image analysis for urban green space prediction",
        "Published peer-reviewed research implementation",
      ],
      githubUrl: "https://github.com/SiddiquiMN/Siamese-LSTM-Framework",
    },
    {
      id: "anchor-eye",
      title: "Anchor Eye — IoT & ML Aquaculture",
      category: "AI / ML & Data",
      description:
        "Award-winning capstone solution combining image-based fish growth estimation and sensor-based water-quality monitoring.",
      tech: [
        "Flutter",
        "Dart",
        "Machine Learning",
        "Image Processing",
        "Raspberry Pi",
      ],
      highlights: [
        "1st Prize at Esonance 2023 (IUT) & 1st Runner-Up at Robo Carnival 2024 (BUET)",
        "Real-time mobile telemetry via Flutter and Raspberry Pi sensors",
      ],
    },
    {
      id: "garibook-clone",
      title: "Garibook Interactive Landing UI",
      category: "Frontend & UI",
      description:
        "Responsive, animation-driven frontend implementation built with React, Vite, and GSAP featuring interactive service tabs and booking UI.",
      tech: ["React", "JavaScript", "Vite", "GSAP"],
      highlights: [
        "Smooth GSAP timeline animations and interactive service tabs",
        "Responsive booking form workflow and scroll-to-top navigation",
      ],
      githubUrl: "https://github.com/SiddiquiMN/Garibook_home_page_clone",
      liveUrl: "https://siddiquimn.github.io/Garibook_home_page_clone/",
    },
    {
      id: "powerbi-dashboards",
      title: "Power BI Business Intelligence Suite",
      category: "AI / ML & Data",
      description:
        "Interactive Power BI dashboards built to track company KPIs, operational metrics, and comparative business insights.",
      tech: ["Power BI", "Data Modeling", "KPI Analytics"],
      highlights: [
        "Multi-company executive reporting dashboards",
        "Interactive drill-downs for business performance metrics",
      ],
      githubUrl: "https://github.com/SiddiquiMN/PowerBI_Projects",
    },
    {
      id: "attendance-java",
      title: "Attendance Management System",
      category: "ERP & Full-Stack",
      description:
        "Java application for tracking student attendance with automated percentage calculation and rule-based eligibility evaluation.",
      tech: ["Java", "OOP"],
      highlights: [
        "Automated attendance percentage computation",
        "Rule-based eligibility status verification",
      ],
      githubUrl: "https://github.com/SiddiquiMN/Javaproject",
      liveUrl: "https://siddiquimn.github.io/Javaproject/",
    },
    {
      id: "explore-360",
      title: "Explore 360 — Travel Information Portal",
      category: "Frontend & UI",
      description:
        "Responsive web portal presenting travel destinations, historical sites, and accommodation guides.",
      tech: ["HTML5", "CSS3", "Bootstrap"],
      highlights: [
        "Responsive multi-section travel layout",
        "Hosted live via GitHub Pages",
      ],
      githubUrl: "https://github.com/SiddiquiMN/Travel_Vlog-Website",
      liveUrl: "https://siddiquimn.github.io/Travel_Vlog-Website/",
    },
  ] satisfies ProjectItem[],
  publications: [
    {
      id: "pub-siamese-lstm",
      title:
        "Siamese-LSTM: A predictive model for predicting green space of a location through historical image analysis",
      venue: "Earth Science Informatics",
      publisher: "Springer Nature",
      date: "December 2024",
      doi: "10.1007/s12145-024-01625-8",
    },
    {
      id: "pub-icaeee",
      title:
        "An Ensemble Based Approach for Green Area Segmentation from Satellite Images",
      venue:
        "2024 3rd International Conference on Advancement in Electrical and Electronic Engineering (ICAEEE)",
      publisher: "IEEE",
      date: "June 2024",
      doi: "10.1109/ICAEEE62219.2024.10561836",
    },
    {
      id: "pub-ecce",
      title:
        "Exploring the Usability of Vending Machines through Multi-Method Evaluation Techniques",
      venue:
        "International Conference on Electrical, Computer and Communication Engineering (ECCE 2025)",
      publisher: "IEEE",
      date: "February 2025",
    },
  ] satisfies PublicationItem[],
  leadership: [
    {
      role: "Management Lead",
      organization: "Mongol Barota — MIST Mars Rover Society",
      period: "2020 – 2024",
      summary:
        "Achieved 1st Globally in URC 2020 (Virtual) and 5th Globally in ARC 2023 (Ankara, Türkiye).",
    },
    {
      role: "President of Communication & VP",
      organization: "MIST Cyber Security Club & MIST Computer Club",
      period: "2022 – 2024",
      summary:
        "Led technical communications, event operations, and inter-university programming/security initiatives (IAUPC 2023, NCPC 2020).",
    },
    {
      role: "Department Sports Captain",
      organization: "Dept. of CSE, MIST",
      period: "2023 – 2024",
      summary:
        "Represented and coordinated departmental athletics and team operations.",
    },
  ] satisfies LeadershipItem[],
  training: [
    {
      id: "csl-drone-foreign",
      title: "Drone Operation & Maintenance (Foreign)",
      organization: "CSL · Ministry of Defence (IT Officer)",
      duration: "1 Week",
      type: "Foreign",
      summary:
        "Completed an intensive 1-week international training program under CSL focused on UAV operation, system maintenance, diagnostics, and field readiness during tenure as IT Officer.",
    },
    {
      id: "csl-drone-domestic",
      title: "Drone Operation & Maintenance (Domestic)",
      organization: "CSL · Ministry of Defence (IT Officer)",
      duration: "1 Week",
      type: "Domestic",
      summary:
        "Completed a 1-week domestic technical training under CSL covering drone operational procedures, routine hardware maintenance, and technical support workflows.",
    },
    {
      id: "mongol-barota-training",
      title: "Communications, Software, Web & Embedded Systems",
      organization: "MIST Mongol Barota Club",
      duration: "Foundational Program",
      type: "Club Training",
      summary:
        "Completed foundational multi-track club training covering wireless communications, software development, website development, and embedded systems engineering.",
    },
  ] satisfies TrainingItem[],
  achievements: [
    {
      id: "urc-2020",
      title: "1st Position Globally — URC 2020 (Virtual)",
      category: "International Achievement",
      venue: "Hosted by The Mars Society · Utah, USA",
      summary:
        "Achieved 1st position globally in the University Rover Challenge (URC) 2020 virtual competition with MIST Mongol Barota.",
    },
    {
      id: "arc-2023",
      title: "5th Position Globally — ARC 2023",
      category: "International Achievement",
      venue: "METU · Ankara, Türkiye",
      summary:
        "Participated in the Anatolian Rover Challenge (ARC) 2023 held at Middle East Technical University and secured 5th position globally.",
    },
    {
      id: "esonance-2023",
      title: "1st Prize — Esonance 2023",
      category: "Undergraduate Project",
      venue: "Islamic University of Technology (IUT), Bangladesh",
      summary:
        "Awarded 1st prize in the Project Showcasing & Poster Presentation segment for the IoT and ML capstone project Anchor Eye.",
    },
    {
      id: "robo-carnival-2024",
      title: "1st Runner-Up — Robo Carnival 2024",
      category: "Undergraduate Project",
      venue: "BUET, Bangladesh",
      summary:
        "Secured 1st Runner-Up in the Project Showcasing segment at BUET Robo Carnival 2024 with Anchor Eye.",
    },
    {
      id: "csl-drone-pilot-2024",
      title: "Certified Drone Pilot — Operation & Maintenance",
      category: "Professional Certification",
      venue: "CSL · 2024",
      summary:
        "Earned certification in Drone Operation & Maintenance and qualified as a Certified Drone Pilot through CSL in 2024.",
    },
    {
      id: "mentors-english",
      title: "Certified English Course (80% Marks)",
      category: "Certified Course",
      venue: "Mentors', Bangladesh",
      summary:
        "Completed Professional Development in After-SSC English Course from Mentors' achieving 80% marks.",
    },
  ] satisfies AchievementItem[],
  languages: [
    {
      id: "bangla",
      name: "Bangla",
      proficiency: "Native / Fluent",
      details: "Speaking · Reading · Writing",
      level: 100,
    },
    {
      id: "english",
      name: "English",
      proficiency: "Fluent",
      details: "Speaking · Reading · Writing",
      level: 92,
    },
    {
      id: "hindi",
      name: "Hindi",
      proficiency: "Conversational",
      details: "Speaking & Comprehension",
      level: 65,
    },
  ] satisfies LanguageItem[],
};
