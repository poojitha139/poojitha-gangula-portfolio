/**
 * Single source of truth for Poojitha Gangula's personal website.
 * Update URLs below (LinkedIn, GitHub, project repos, live demos, custom domain)
 * and the site updates automatically — no HTML editing required.
 */
window.PROFILE_DATA = {
  identity: {
    name: "Poojitha Gangula",
    initials: "PG",
    roleLine: "Full-Stack Engineer · Data & ML · SAP Generative AI",
    location: "Amaravati, Andhra Pradesh, India",
    university: "SRM University-AP",
    degree: "B.Tech in Computer Science & Engineering (Big Data Analytics)",
    minor: "Minor in English",
    graduation: "Expected May 2027",
    cgpa: "8.06 / 10",
    email: "gangulapoojitha@gmail.com",
    phone: "+91 90109 27011",
    showPhone: false, // Set to true if you want your phone number displayed publicly
    availability: "Open to Software, Data & SAP AI Internships · 2026–27 Roles",
    portrait: "assets/poojitha-gangula.jpg",
    links: {
      linkedin: "https://www.linkedin.com/in/gangulapoojitha",
      github: "https://github.com/poojitha139",
      credly: "https://www.credly.com/badges/96df22e4-7326-4acf-b92e-3c97904b80ca",
      siteUrl: "https://poojitha-gangula.vercel.app"
    }
  },

  metrics: [
    { value: "3×", label: "Industry Certified", note: "Oracle · MongoDB · SAP" },
    { value: "330K+", label: "Sales Records Modeled", note: "~90% ML test accuracy" },
    { value: "Top 10", label: "MSC 2.0 Hackathon", note: "Among 150+ competing teams" },
    { value: "4", label: "Hands-On Internships", note: "MERN · Salesforce · IT" },
    { value: "8.06", label: "CGPA at SRM-AP", note: "Big Data · Minor in English" }
  ],

  pillars: [
    {
      id: "fullstack",
      label: "Full-Stack Engineering",
      eyebrow: "01 / BUILD",
      title: "Reliable web applications from database schema to clean interface.",
      summary:
        "I build end-to-end MERN and Java applications designed around real user workflows—complete with JWT authentication, role-based access control, optimized MongoDB queries, and thoroughly tested REST APIs.",
      highlights: [
        "Built RentEasy, a full-stack property rental platform solving real owner–tenant workflows",
        "Designed RESTful APIs validated via Postman & Thunder Client with structured debugging",
        "Oracle Certified Professional in Java SE 17 & MongoDB Certified Associate Developer"
      ],
      tags: ["Java", "Node.js", "Express.js", "React.js", "MongoDB", "MySQL", "REST APIs", "JWT"]
    },
    {
      id: "data",
      label: "Data Science & Analytics",
      eyebrow: "02 / DECIDE",
      title: "Turning large, messy datasets into clear forecasts and visual insight.",
      summary:
        "Specialising in Big Data Analytics, I work across the full data lifecycle—cleaning, EDA, feature engineering, ETL, predictive modeling, and interactive dashboards that help stakeholders act with confidence.",
      highlights: [
        "Processed 330,000+ sales records through rigorous cleaning, EDA, and feature engineering",
        "Trained ensemble forecasting models (Linear Regression, Random Forest, XGBoost) reaching ~90% test accuracy",
        "Delivered interactive Streamlit dashboards with 5+ decision-ready visualizations"
      ],
      tags: ["Python", "SQL", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "EDA", "Streamlit", "ETL"]
    },
    {
      id: "enterprise",
      label: "SAP & Enterprise AI",
      eyebrow: "03 / SCALE",
      title: "Connecting technical systems to real business processes and Gen AI.",
      summary:
        "Certified as an SAP Generative AI Developer, I bridge code and enterprise operations—mapping SAP S/4HANA MM–PP workflows, Salesforce automation, and LLM-powered extensions on SAP BTP.",
      highlights: [
        "Simulated a Solar Panel Installation Plant ERP across Purchase Requisition, PO, Goods Receipt, BOM, MRP & Production Orders",
        "Built workflow automation using Salesforce Flow and Triggers in the Agentblazer Champion Program",
        "SAP Certified in Business AI, SAP AI Core / Launchpad & Generative AI Hub"
      ],
      tags: ["SAP S/4HANA", "SAP MM & PP", "SAP Gen AI Hub", "SAP AI Launchpad", "Salesforce Flow", "ERP", "Business Analysis"]
    }
  ],

  projects: [
    {
      id: "swachh-ai",
      index: "01",
      title: "Swachh AI",
      subtitle: "Civic Waste Reporting & Resolution Platform",
      category: "fullstack",
      categoryLabel: "Full-Stack · Hackathon",
      featuredBadge: "Top 10 / 150+ Teams",
      year: "MSC 2.0 Hackathon",
      role: "Full-Stack Developer & Team Collaborator",
      summary:
        "A civic-tech reporting platform enabling citizens to upload waste complaints with photo evidence while equipping municipal workers with structured tracking and resolution workflows.",
      visualType: "swachh",
      tech: ["MERN Stack", "Image Uploads", "REST APIs", "Database Workflows", "Team Collaboration"],
      problem:
        "Civic waste complaints often stall because citizens lack an effortless way to submit photographic proof, while field teams lack a clear status pipeline to prioritize and close issues.",
      approach: [
        "Designed dual-sided workflows separating citizen complaint submission from field-worker assignment and resolution updates.",
        "Enabled image-backed complaint uploads connected directly to structured database operations for live status tracking.",
        "Collaborated tightly inside a cross-functional team under hackathon time constraints to ship a cohesive end-to-end demo."
      ],
      impact: [
        "Secured a Top 10 Finalist spot among 150+ competing teams in the MSC 2.0 Hackathon.",
        "Streamlined the complaint-to-resolution lifecycle with transparent status updates for both residents and workers.",
        "Demonstrated strong execution under pressure across backend, database, and workflow design."
      ],
      repoUrl: "",
      liveUrl: ""
    },
    {
      id: "sales-forecasting",
      index: "02",
      title: "Sales Forecasting System",
      subtitle: "End-to-End ML Pipeline & Interactive Dashboard",
      category: "data",
      categoryLabel: "Data Science & ML",
      featuredBadge: "~90% Test Accuracy",
      year: "Data Analytics Project",
      role: "Data Scientist & ML Developer",
      summary:
        "Processed 330,000+ historical sales records through preprocessing, EDA, and feature engineering to build an ensemble forecasting system paired with an interactive Streamlit dashboard.",
      visualType: "forecast",
      tech: ["Python", "Pandas", "NumPy", "XGBoost", "Random Forest", "Linear Regression", "Streamlit"],
      problem:
        "Businesses working with high-volume historical sales data need accurate forward-looking demand estimates—not static spreadsheets—to make timely inventory and revenue decisions.",
      approach: [
        "Cleaned, preprocessed, and performed exploratory data analysis (EDA) across 330,000+ sales records to surface seasonality and feature relationships.",
        "Engineered high-signal features and trained an ensemble comparison using Linear Regression, Random Forest, and XGBoost.",
        "Built an interactive Streamlit dashboard with 5+ visualizations so non-technical stakeholders can explore trends and forecasts."
      ],
      impact: [
        "Achieved approximately 90% prediction accuracy on the held-out test dataset.",
        "Reduced raw data noise through structured preprocessing and feature engineering.",
        "Turned complex model outputs into an accessible, decision-ready visual web interface."
      ],
      repoUrl: "",
      liveUrl: ""
    },
    {
      id: "renteasy",
      index: "03",
      title: "RentEasy",
      subtitle: "Full-Stack Rental Property Management Platform",
      category: "fullstack",
      categoryLabel: "Full-Stack · MERN",
      featuredBadge: "JWT + RBAC",
      year: "Edunet × IBM Internship",
      role: "Full-Stack Developer",
      summary:
        "A MERN-stack rental platform solving practical owner–tenant workflows—featuring property listings, booking management, image uploads, JWT authentication, and role-based access control.",
      visualType: "renteasy",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "RBAC", "Postman"],
      problem:
        "Independent property owners and tenants often coordinate listings, bookings, and access permissions over fragmented chats, leading to missed updates and poor visibility.",
      approach: [
        "Architected a full MERN-stack application translating owner–tenant pain points into dedicated listing, booking, and account workflows.",
        "Implemented secure JWT-based authentication with role-based access control (RBAC) across RESTful Express APIs.",
        "Modeled and optimized MongoDB collections for fast CRUD operations and validated endpoints thoroughly using Postman."
      ],
      impact: [
        "Delivered a complete, end-to-end production-style full-stack platform with reliable API error handling.",
        "Strengthened backend integration, debugging, and MongoDB query optimization skills.",
        "Combined business problem framing with clean engineering delivery."
      ],
      repoUrl: "",
      liveUrl: ""
    },
    {
      id: "solar-erp",
      index: "04",
      title: "Solar Panel Installation Plant ERP",
      subtitle: "SAP S/4HANA MM–PP Enterprise Workflow Simulation",
      category: "enterprise",
      categoryLabel: "SAP · Enterprise ERP",
      featuredBadge: "MM ↔ PP Integration",
      year: "Enterprise Systems Project",
      role: "ERP Process Designer",
      summary:
        "An end-to-end SAP S/4HANA workflow simulation for a solar panel manufacturing and installation enterprise, connecting procurement, inventory, and production planning.",
      visualType: "erp",
      tech: ["SAP S/4HANA", "SAP MM", "SAP PP", "BOM & Routing", "MRP", "Procurement", "Supply Chain"],
      problem:
        "Manufacturing and solar installation operations stall whenever procurement, inventory stock, and production schedules operate in disconnected silos.",
      approach: [
        "Mapped the full Materials Management (MM) procure-to-pay flow: Material Master, Purchase Requisition, Purchase Order, Goods Receipt, and Invoice Verification.",
        "Structured Production Planning (PP) core data including Bill of Materials (BOM), Routings, Work Centers, MRP runs, and Production Orders.",
        "Analyzed MM–PP integration checkpoints to show how real-time material availability sustains manufacturing efficiency."
      ],
      impact: [
        "Demonstrated practical fluency across enterprise procurement, inventory, and manufacturing workflows.",
        "Bridged computer science fundamentals directly with real-world SaaS & ERP business processes.",
        "Complements the SAP Certified Generative AI Developer credential with operational domain depth."
      ],
      repoUrl: "",
      liveUrl: ""
    }
  ],

  experience: [
    {
      period: "Jun 2025 – Aug 2025",
      role: "Full Stack Web Developer Intern",
      company: "Edunet Foundation (IBM Collaboration)",
      tag: "MERN · REST APIs",
      bullets: [
        "Developed full-stack web applications using the MERN stack—including RentEasy—translating real owner–tenant challenges into software workflows.",
        "Designed and implemented RESTful APIs with JWT authentication, role-based authorization, and optimized MongoDB CRUD operations.",
        "Collaborated using Agile development practices, strengthening reliability through structured testing and debugging."
      ]
    },
    {
      period: "May 2025 – Jul 2025",
      role: "Full Stack Development Intern (MERN)",
      company: "APSCHE & SmartBridge Summer Internship",
      tag: "Node.js · MongoDB",
      bullets: [
        "Built and maintained scalable MERN-stack applications with secure authentication and complete CRUD operations.",
        "Developed RESTful APIs with Node.js and Express.js, designed MongoDB collections, and validated endpoints using Postman.",
        "Partnered with teammates to debug backend integration issues and improve response performance."
      ]
    },
    {
      period: "May 2025 – Jul 2025",
      role: "Salesforce Developer Intern",
      company: "Agentblazer Champion Program",
      tag: "Automation · AI",
      bullets: [
        "Built workflow automation and business process solutions using Salesforce Flow and Triggers.",
        "Completed Agentblazer modules exploring the Salesforce enterprise platform, process optimization, and AI-enabled capabilities."
      ]
    },
    {
      period: "Internship",
      role: "IT Support Intern",
      company: "SkillMini",
      tag: "Debugging · Comms",
      bullets: [
        "Diagnosed and resolved user-reported software and technical issues following structured debugging procedures.",
        "Documented resolutions clearly and translated technical concepts into plain language for non-technical users."
      ]
    }
  ],

  certifications: [
    {
      id: "sap-genai",
      vendor: "SAP",
      theme: "sap",
      title: "SAP Certified – SAP Generative AI Developer",
      issued: "April 30, 2026",
      expires: "Valid through May 01, 2027",
      credentialLabel: "Credly Badge",
      credentialId: "96df22e4-7326-4acf-b92e-3c97904b80ca",
      summary:
        "Validates expertise in SAP Business AI, extending SAP BTP applications with leading LLMs via SAP AI Core, SAP AI Launchpad, and SAP's Generative AI Hub.",
      verifyUrl: "https://www.credly.com/badges/96df22e4-7326-4acf-b92e-3c97904b80ca",
      pdfUrl: "assets/certificates/sap-generative-ai-developer.pdf"
    },
    {
      id: "oracle-java",
      vendor: "Oracle University",
      theme: "oracle",
      title: "Oracle Certified Professional: Java SE 17 Developer",
      issued: "February 16, 2026",
      expires: "Professional Credential",
      credentialLabel: "Credential ID",
      credentialId: "103344000OCPJSE17",
      summary:
        "Recognized by Oracle Corporation for mastery of Java SE 17—object-oriented design, concurrency, functional streams, collections, and resilient software engineering.",
      verifyUrl: "",
      pdfUrl: "assets/certificates/oracle-java-se-17-developer.pdf"
    },
    {
      id: "mongodb-assoc",
      vendor: "MongoDB, Inc.",
      theme: "mongodb",
      title: "MongoDB Certified Associate Developer",
      issued: "April 19, 2026",
      expires: "Associate Credential",
      credentialLabel: "License #",
      credentialId: "MDB03w55vyipi",
      summary:
        "Certifies hands-on competence in document data modeling, aggregation pipelines, indexing, CRUD operations, and scalable application development with MongoDB.",
      verifyUrl: "",
      pdfUrl: "assets/certificates/mongodb-certified-associate-developer.pdf"
    }
  ],

  skillGroups: [
    {
      code: "01",
      title: "Languages & Core CS",
      items: ["Java", "Python", "JavaScript", "SQL", "C++", "Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"]
    },
    {
      code: "02",
      title: "Full-Stack & Databases",
      items: ["React.js", "Node.js", "Express.js", "HTML5", "CSS3", "RESTful APIs", "JWT & RBAC", "MongoDB", "MySQL"]
    },
    {
      code: "03",
      title: "Data, ML & Analytics",
      items: ["Pandas", "NumPy", "Scikit-learn", "XGBoost", "Machine Learning", "EDA", "Feature Engineering", "ETL", "Data Warehousing", "Big Data", "Streamlit"]
    },
    {
      code: "04",
      title: "SAP, Cloud & Enterprise",
      items: ["SAP S/4HANA", "SAP MM & PP", "SAP AI Launchpad", "SAP Generative AI Hub", "Salesforce Flow & Triggers", "AWS (Foundations)", "Procurement & MRP", "Business Process Analysis"]
    },
    {
      code: "05",
      title: "Developer Tools",
      items: ["Git", "GitHub", "Postman", "Thunder Client", "Jupyter Notebook", "VS Code", "Microsoft Excel", "Agile Practices"]
    },
    {
      code: "06",
      title: "Human & Product Strengths",
      items: ["Technical Communication", "Minor in English", "Problem Solving", "Requirements Understanding", "Analytical Thinking", "Team Collaboration", "Structured Debugging"]
    }
  ]
};
