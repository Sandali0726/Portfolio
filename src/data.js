// All portfolio content lives here, so the site can be kept in sync with the CV.
import {
  Radar,
  UtensilsCrossed,
  Dumbbell,
  Sprout,
  Wifi,
  Landmark,
} from "lucide-react";

export const profile = {
  name: "Sandali Jayawardhana",
  initials: "SJ",
  role: "Software Engineer",
  title: "Computer Science & Engineering Undergraduate | Software Engineer",
  // Replace this file in /public to update the downloadable CV.
  cv: "Sandali_Jayawardhana_CV.pdf",
  about:
    "Motivated Computer Science and Engineering undergraduate with a strong interest in solving complex problems through software engineering disciplines. Experienced in full-stack development, passionate about designing efficient and scalable software solutions. A dedicated learner and collaborative team member committed to creating high-quality, user-centered solutions that address real-world challenges.",
  email: "sandali.22@cse.mrt.ac.lk",
  links: {
    github: "https://github.com/Sandali0726",
    linkedin:
      "https://www.linkedin.com/in/sandali-sathsarani-jayawardhana-913372265/",
    leetcode: "https://leetcode.com/u/jayawardhanasandali2/",
    hackerrank: "https://www.hackerrank.com/profile/SSJ_LIFE",
  },
};

export const experience = [
  {
    company: "Information Systems Associates (ISA) (Pvt) Ltd",
    logo: "logos/isa.png",
    logoFill: true, // the logo has its own background, so show it edge to edge
    role: "Software Engineering Intern | AeroPORT Team (Departure Control System)",
    period: "Dec 2025 – May 2026",
    points: [
      "Developed and enhanced backend services using Java Spring Boot in a microservices architecture, using gRPC for inter-service calls and Apache Kafka for event-driven communication.",
      "Delivered the Email Onboard Documents feature end-to-end: React UI, Redux state management, REST API integration, and extending the backend email service to support multiple recipients.",
      "Implemented audit transaction tracking for passenger details and comments, generating structured audit records sent to the central Audit Service via Kafka.",
      "Refactored the Passenger Details View onto a dedicated API, removing stale Redux cache data and unneeded payload in unrelated API responses.",
      "Wrote BDD tests (Cucumber, Scala), JUnit backend tests and Jest frontend tests, keeping coverage above 80%; resolved SonarQube issues and critical bugs.",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "React",
      "Redux",
      "gRPC",
      "Apache Kafka",
      "PostgreSQL",
      "Oracle DB",
      "Docker",
      "JUnit",
      "Jest",
      "Cucumber",
      "SonarQube",
      "Jira",
      "Bitbucket",
    ],
  },
  {
    company: "University of Moratuwa",
    logo: "logos/uom.png",
    role: "Teaching Assistant | Communication Skills",
    period: "Jul 2026 – Dec 2026",
    points: [
      "Assisted in conducting the Communication Skills module under the supervision of Dr. Nisansa de Silva and Ms. Vishaka Nanayakkara.",
    ],
    tech: [],
  },
];

export const education = [
  {
    school: "University of Moratuwa",
    logo: "logos/uom.png",
    degree: "B.Sc. Engineering (Hons) in Computer Science & Engineering",
    period: "2023 – Present",
    details: ["CGPA: 3.48 / 4.00"],
  },
  {
    school: "Sri Lanka Singapore Friendship Girls' National School, Weeraketiya",
    logo: "logos/ssfc.png",
    degree: "G.C.E. Advanced Level & Ordinary Level",
    period: "2013 – 2022",
    details: [
      "G.C.E. A/L 2021 (Physical Science): 3A | Z-score 2.6007 | District Rank 2 | Island Rank 78",
      "G.C.E. O/L 2018: 8A 1C",
    ],
  },
];

export const projects = [
  {
    title:
      "GPU-Accelerated Real-Time Small Multi-Drone Detection and Classification Using Radar",
    image: "projects/drone-radar.jpg",
    visual: { icon: Radar, gradient: "from-slate-900 via-indigo-900 to-cyan-700" },
    subtitle: "Final Year Project (Ongoing)",
    period: "May 2026 – Present",
    points: [
      "Building a real-time, GPU-accelerated FMCW radar system to detect multiple small drones at once in urban environments.",
      "Classifying targets by rotor configuration (single-, two-, three-, four- and six-rotor) and separating drones from non-drone targets such as birds.",
      "Implemented Range-OMP for fine multi-target range estimation and developed a micro-Doppler feature extraction pipeline.",
      "Validated public datasets (DIAT-µSAT) and generated synthetic radar data for classification model training.",
    ],
    tech: [
      "Python",
      "MATLAB",
      "CUDA",
      "TI IWR6843ISK FMCW Radar",
      "DCA1000EVM",
      "RadMamba",
      "CNN",
      "Jetson Orin Nano",
      "NumPy",
      "SciPy",
    ],
  },
  {
    title: "Yumy – Food Delivery Platform",
    image: "projects/yumy.jpg",
    visual: { icon: UtensilsCrossed, gradient: "from-orange-500 via-rose-500 to-pink-600" },
    subtitle: "Internship Project",
    period: "Dec 2025 – Jan 2026",
    link: "https://github.com/Sandali0726/Food-Delivery-App",
    points: [
      "Multi-role platform where customers browse restaurants, place orders and track deliveries in real time.",
      "Designed and built the Customer, Restaurant and Rider microservices end-to-end with REST APIs, gRPC calls and Kafka event streaming.",
      "Built restaurant order management, live rider tracking (WebSockets, Mapbox) and JWT / Google OAuth role-based authentication.",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "React",
      "Vite",
      "PostgreSQL",
      "Apache Kafka",
      "gRPC",
      "WebSockets",
      "JWT",
      "Google OAuth",
      "Docker",
      "Mapbox",
      "Cloudinary",
    ],
  },
  {
    title: "FitNest – Fitness & Subscription Platform",
    image: "projects/fitnest.jpg",
    visual: { icon: Dumbbell, gradient: "from-emerald-500 via-teal-600 to-cyan-700" },
    period: "Jul 2025 – Oct 2025",
    link: "https://github.com/hirunanimesh/FitNest",
    points: [
      "Role-based microservice platform for gym members, trainers and gyms.",
      "Developed the Trainer and User services end-to-end (frontend, backend, database) and contributed to documentation.",
      "Supports subscription purchases (Stripe), workout scheduling, BMI & weight tracking and location-based trainer/gym search with Google Maps.",
    ],
    tech: [
      "Next.js",
      "Node.js",
      "Supabase",
      "Apache Kafka",
      "Stripe",
      "Google Maps API",
      "OAuth",
      "Cloudinary",
      "Docker",
      "Vercel",
      "Railway",
    ],
  },
  {
    title: "AgriLink – Agricultural Price Intelligence Platform",
    image: "projects/agrilink.jpg",
    visual: { icon: Sprout, gradient: "from-lime-500 via-green-600 to-emerald-800" },
    subtitle: "Team Leader | SLT-Mobitel Code Blast 2.0 (Finalist)",
    link: "https://github.com/mSpace-dev/mspace-project",
    points: [
      "Agricultural marketplace for Sri Lanka connecting farmers, sellers and customers, with real-time wholesale and retail prices by category and district.",
      "Led a 4-member team, designed the system architecture and built the frontend, Next.js API routes, MongoDB models and JWT authentication.",
      "Integrated AI demand forecasting and price prediction served from a Python FastAPI model.",
      "Built automated price alerts (SMS and email newsletters) and an admin panel for users, campaigns and market data.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "JWT",
      "Python FastAPI",
      "Scikit-learn",
      "Nodemailer",
    ],
  },
  {
    title: "Campus Wi-Fi vs Cellular Performance Study",
    image: "projects/campus-wifi.jpg",
    // Show the whole picture (it is wider than the card) on its own background colour.
    imageClass: "object-contain bg-[#13213c]",
    visual: { icon: Wifi, gradient: "from-sky-500 via-blue-600 to-indigo-800" },
    period: "Nov 2026 – Dec 2026",
    link: "https://github.com/Sandali0726/Campus-wifi-vs-cellular",
    points: [
      "Built a Kotlin Android app that logs signal strength, latency, download speed, GPS position and network events every 10 s to CSV.",
      "Set up a laptop probe server and validated readings against WiFiAnalyzer (within 3–5 dB) and server logs.",
      "Compared campus Wi-Fi and LTE along a 5-point route at peak and off-peak times over 1,140 probes.",
      "Wrote a reproducible Python analysis: Wi-Fi was faster where available, but cellular was far more reliable (99.5% vs 65% success).",
    ],
    tech: [
      "Kotlin",
      "Android",
      "Python",
      "Pandas",
      "NumPy",
      "SciPy",
      "Matplotlib",
    ],
  },
  {
    title: "Bank Management System",
    image: "projects/bank-management.jpg",
    visual: { icon: Landmark, gradient: "from-blue-800 via-indigo-700 to-violet-700" },
    link: "https://github.com/Kisara-k/bank-sys",
    points: [
      "Banking system with Savings, Checking and Fixed Deposit accounts, same-bank fund transfers and withdrawals with account-type limits.",
      "Built branch and online loan workflows (online loans up to 60% of FD value) with automatic monthly installment calculation.",
      "Designed the ACID-compliant MySQL schema with keys and indexing, and connected the React frontend to Express REST APIs.",
      "Added branch-wise manager reports on total transactions and late loan installments.",
    ],
    tech: ["React.js", "Axios", "Node.js", "Express.js", "MySQL"],
  },
];

export const githubProfile = "https://github.com/Sandali0726?tab=repositories";

// Earlier projects that are not on the CV, shown in a compact list.
export const otherProjects = [
  {
    title: "RPAL Interpreter",
    description:
      "Interpreter for the RPAL language in Python: lexer, parser, AST and a CSE machine.",
    link: "https://github.com/Gangadari11/RPAL-Interpreter",
  },
  {
    title: "Fantasy Cricket Team Builder",
    description:
      "Next.js app for building a fantasy cricket team from university players based on their statistics.",
    link: "https://github.com/Dulakshi-2002/Spirit11",
  },
  {
    title: "SecureConnect",
    description:
      "MERN application with JWT-based login and registration.",
    link: "https://github.com/Dulakshi-2002/SecureConnect",
  },
  {
    title: "Telegram Bot",
    description:
      "AI joke bot built with LangChain and the Hugging Face API, deployed on Railway.",
    link: "https://github.com/Sandali0726/Telegram-Bot",
  },
];

export const skills = [
  {
    category: "Languages",
    items: [
      "Java",
      "Python",
      "C++",
      "Scala",
      "TypeScript",
      "JavaScript",
      "HTML/CSS",
    ],
  },
  {
    category: "Frameworks",
    items: [
      "Spring Boot",
      "React",
      "Redux",
      "Next.js",
      "Node.js",
      "Express.js",
      "gRPC",
      "Tailwind CSS",
    ],
  },
  {
    category: "Testing & Quality",
    items: ["JUnit", "Jest", "Cucumber (BDD)", "SonarQube"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "Oracle DB", "MongoDB", "Supabase"],
  },
  {
    category: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "Bitbucket",
      "Docker",
      "Apache Kafka",
      "Postman",
      "Jira",
      "Vercel",
      "Railway",
      "Cloudinary",
      "Figma",
    ],
  },
  {
    category: "Concepts",
    items: [
      "Full-Stack Development",
      "Microservices",
      "REST APIs",
      "WebSockets",
      "Event-Driven Architecture",
      "OOP",
      "Data Structures & Algorithms",
    ],
  },
  {
    category: "Soft Skills",
    items: ["Leadership", "Teamwork", "Communication", "Time Management"],
  },
  {
    category: "Spoken Languages",
    items: ["Sinhala (Native)", "English (Fluent)"],
  },
];

export const certifications = [
  {
    name: "Docker Certified Associate (DCA) Specialization",
    issuer: "LearnKartS, Coursera",
    link: "https://www.coursera.org/account/accomplishments/specialization/ER8C8CKXMYEO",
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    link: "https://drive.google.com/file/d/1Rf6GdEHP0zCCgeQyd1i1ejSX66Vr8CSZ/view",
  },
];

// Competitions. `image` is shown on the card and opens full size when clicked.
export const achievements = [
  {
    name: "SLT-Mobitel Code Blast 2.0",
    result: "Finalist",
    detail: "Team Leader – AgriLink",
    date: "2025",
    image: "competitions/codeblast-2025.jpg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7417062391223463936/",
  },
  {
    name: "Hackelite 3.0",
    result: "Finalist",
    detail: "Team Stack Overlords",
    date: "2026",
    image: "competitions/hackelite-3.jpg",
  },
  {
    name: "ComFix 2025 – Communication Ideathon",
    result: "Finalist",
    detail: "Team Techtitan",
    date: "Jun 2025",
    image: "competitions/comfix-2025-certificate.jpg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7335206407710941186/",
  },
];

// Volunteering roles. `images` open in a pop-up; the first one is shown in the circle.
// `thumbPosition` picks which part of the picture shows in the circle (CSS object-position).
export const volunteering = [
  {
    role: "Events Committee Member",
    event: "STRATUM 2025",
    org: "IEEE IAS Student Branch Chapter, University of Moratuwa",
    period: "Jun – Oct 2025",
    images: ["volunteering/stratum-2025-certificate.jpg"],
  },
  {
    role: "Programme Committee Member",
    event: "Rise Up Mora 2025",
    org: "IEEE Student Branch, University of Moratuwa",
    period: "2025",
    images: ["volunteering/rise-up-mora-2025.jpg"],
  },
  {
    role: "Publicity Committee Member",
    event: "Beyond The Pages 1.0",
    org: "IEEE Robotics & Automation Society, University of Moratuwa",
    period: "Mar – May 2025",
    images: ["volunteering/beyond-the-pages-publicity.jpg"],
  },
  {
    role: "Programme & Logistics Committee Member",
    event: "IEEE RAS Term 24/25",
    org: "IEEE Robotics & Automation Society, University of Moratuwa",
    period: "2024 – 2025",
    images: ["volunteering/ieee-ras-programme-logistics.jpg"],
  },
  {
    role: "Publicity Committee Member",
    event: "IEEE NPSS Term 24/25",
    org: "IEEE Nuclear & Plasma Sciences Society, University of Moratuwa",
    period: "2024 – 2025",
    images: ["volunteering/ieee-npss-publicity.jpg"],
  },
  {
    role: "Logistics Committee Member",
    event: "IESL RoboGames 2024",
    org: "IESL & University of Moratuwa",
    period: "2024 – 2025",
    images: ["volunteering/robogames-2024.jpg"],
  },
  {
    role: "Partnership Development Team Member",
    event: "CSE 40",
    org: "Dept. of Computer Science & Engineering, University of Moratuwa",
    // No picture yet: add one to public/volunteering and list it in `images`.
    images: [],
  },
];
