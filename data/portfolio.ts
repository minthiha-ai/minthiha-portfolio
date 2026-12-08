// Single source of site content. Facts come from the master resume or direct
// confirmation. Do not add roles, dates, figures or claims that are not verified.

export const profile = {
    name: "Min Thiha",
    title: "Senior Full Stack Developer",
    stackLine: "Java · PHP/Laravel · Node.js · React · TypeScript",
    location: "Bangkok, Thailand",
    email: "minthiha.prog@gmail.com",
    site: "https://www.minthiha.dev",
    siteLabel: "minthiha.dev",
    github: "https://github.com/minthiha-ai",
    githubLabel: "github.com/minthiha-ai",
    linkedin: "https://www.linkedin.com/in/min-thiha-dev/",
    linkedinLabel: "linkedin.com/in/min-thiha-dev",
    // Set to a file in public/ (for example "/resume.pdf") to show the download button.
    resumeUrl: null as string | null,
    headline: "I build production systems, from the database to the timeline editor",
    intro: "8+ years across Java, Laravel, Node.js and React/TypeScript: peak-traffic commerce, real-time auctions, SQL and caching work, and multi-tenant web apps",
};

export const navItems = [
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
];

export type Category = "fullstack" | "backend" | "frontend";

export const filters: { id: Category | "all"; label: string }[] = [
    { id: "all", label: "All" },
    { id: "fullstack", label: "Full stack" },
    { id: "backend", label: "Backend" },
    { id: "frontend", label: "Frontend / UI" },
];

export type Project = {
    id: string;
    name: string;
    summary: string;
    notes: string[];
    stack: string[];
    categories: Category[];
    image: { src: string; width: number; height: number; alt: string };
    link: string | null;
    featured: boolean;
};

export const projects: Project[] = [
    {
        id: "writevideo",
        name: "WriteVideo",
        summary: "Multi-tenant video-editing platform used across 21+ languages",
        notes: [
            "Architected the editor and timeline UI against a GraphQL backend",
            "Resolved UI freezes during export and jank during timeline drag and zoom",
            "Led the staging migration to AWS Amplify Gen2",
            "Helped ship a variant-aware AI narration feature",
        ],
        stack: ["React", "TypeScript", "GraphQL", "AWS Amplify"],
        categories: ["frontend"],
        image: { src: "/work/writevideo.webp", width: 1280, height: 639, alt: "WriteVideo home page showing the video editor and its timeline" },
        link: "https://www.writevideo.ai/en",
        featured: true,
    },
    {
        id: "b2hd",
        name: "B2HD Computer Sale",
        summary: "Gaming PC and component storefront, part of the App.com.mm marketplace",
        notes: ["Owned cart, checkout and system-builder functionality end to end"],
        stack: ["Java", "PHP"],
        categories: ["fullstack", "backend"],
        image: { src: "/work/b2hd.webp", width: 1280, height: 639, alt: "B2HD Computer Sale storefront home page" },
        link: "https://b2hd.com",
        featured: true,
    },
    {
        id: "shwenyarmyay",
        name: "ShweNyarMyay",
        summary: "Grocery e-commerce platform for the Myanmar diaspora in Japan",
        notes: ["Built the whole site, from frontend to backend", "English, Japanese and Myanmar interface"],
        stack: ["E-commerce", "EN / JA / MY"],
        categories: ["fullstack"],
        image: { src: "/work/shwenyarmyay.webp", width: 1280, height: 531, alt: "ShweNyarMyay grocery categories and promotions" },
        link: "https://shwenyarmyay.com",
        featured: true,
    },
    {
        id: "aliarlie",
        name: "Aliarlie",
        summary: "Streetwear storefront with cart, checkout and CSRF-protected sessions",
        notes: [],
        stack: ["Laravel"],
        categories: ["fullstack"],
        image: { src: "/work/aliarlie.webp", width: 1280, height: 671, alt: "Aliarlie streetwear storefront home page" },
        // aliarlie.com returned HTTP 525 in December 2026. Restore the link once it loads.
        link: null,
        featured: false,
    },
    {
        id: "ukarka",
        name: "Ukarka Tea",
        summary: "Corporate and product-catalog site for a Myanmar tea exporter",
        notes: [],
        stack: ["Java"],
        categories: ["fullstack"],
        image: { src: "/work/ukarka.webp", width: 1280, height: 639, alt: "Ukarka Tea home page with tea leaves and a cup of tea" },
        link: "https://ukarka.com",
        featured: false,
    },
    {
        id: "goodmorning",
        name: "Good Morning Myanmar",
        summary: "Brand site for a Myanmar bakery and confectionery company",
        notes: [],
        stack: ["WordPress", "Elementor"],
        categories: ["frontend"],
        image: { src: "/work/goodmorning.webp", width: 1280, height: 639, alt: "Good Morning Myanmar home page with a wheat field" },
        link: "https://goodmorning.com.mm",
        featured: false,
    },
];

export const repositories = {
    summary: "49 public repositories across Java, Laravel and the React / Next.js ecosystem",
    link: profile.github,
};

export type Track = "engineering" | "freelance" | "teaching";

export const tracks: { id: Track; label: string }[] = [
    { id: "engineering", label: "Roles" },
    { id: "freelance", label: "Freelance" },
    { id: "teaching", label: "Teaching" },
];

export type Role = {
    id: string;
    role: string;
    company: string;
    place?: string;
    track: Track;
    start: string; // YYYY-MM
    end: string | null; // null = present
    points: string[];
    stack: string[];
};

export const experience: Role[] = [
    {
        id: "freelance-2026",
        role: "Freelance Full Stack Developer",
        company: "Independent",
        place: "Remote",
        track: "freelance",
        start: "2026-08",
        end: null,
        points: ["Full-stack client delivery in Laravel/PHP, Java, Node.js and React"],
        stack: ["Laravel", "Java", "Node.js", "React"],
    },
    {
        id: "x-inc",
        role: "Full Stack Developer",
        company: "X, Inc.",
        place: "Remote, Japan",
        track: "engineering",
        start: "2025-04",
        end: "2026-07",
        points: [
            "Architected the editor and timeline UI for WriteVideo, used across 21+ languages",
            "Modernized staging, preprod and production deployment, leading the staging migration to AWS Amplify Gen2",
            "Resolved export freezes and timeline drag and zoom jank",
            "Helped ship a variant-aware AI narration feature, across 72 merged pull requests",
        ],
        stack: ["React", "TypeScript", "GraphQL", "AWS Amplify"],
    },
    {
        id: "freelance-2024",
        role: "Freelance Full Stack Developer",
        company: "Independent",
        place: "Remote",
        track: "freelance",
        start: "2024-02",
        end: "2025-01",
        points: ["Delivered full-stack Laravel/PHP and React projects for clients"],
        stack: ["Laravel", "React"],
    },
    {
        id: "app-com-mm",
        role: "Senior Backend Developer",
        company: "App.com.mm",
        track: "engineering",
        start: "2022-04",
        end: "2024-01",
        points: [
            "Led Java and PHP backend work for a multi-vendor marketplace, including B2HD cart, checkout and system builder",
            "Kept order processing and payments stable through peak traffic with a microservices architecture",
            "Cut database load during traffic spikes by rewriting SQL queries and adding caching",
        ],
        stack: ["Java", "PHP", "Microservices", "SQL", "Caching"],
    },
    {
        id: "honestrades",
        role: "Java Developer",
        company: "HonesTrades",
        track: "engineering",
        start: "2018-12",
        end: "2021-02",
        points: [
            "Built the Java backend from scratch for an AgriTech farmer and trader marketplace",
            "Developed real-time commodity bidding and auctions with transaction data integrity",
            "Designed SQL schemas for historical pricing and product listings",
        ],
        stack: ["Java", "SQL"],
    },
    {
        id: "majjhima-sukha",
        role: "Programming Tutor, part-time",
        company: "Majjhima Sukha Foundation",
        track: "teaching",
        start: "2017-12",
        end: "2020-01",
        points: ["Mentored students in Java fundamentals, OOP and web development basics"],
        stack: ["Java", "OOP"],
    },
    {
        id: "technique-myanmar",
        role: "Junior Java Developer",
        company: "Technique Myanmar",
        track: "engineering",
        start: "2017-10",
        end: "2018-09",
        points: [
            "Built internal tools and client sites in Java, including Ukarka Tea",
            "Supported database management and server troubleshooting",
        ],
        stack: ["Java", "OOP"],
    },
];

export const skills = [
    { group: "Backend", items: ["Java", "Spring Boot", "Hibernate", "PHP", "Laravel", "Node.js", "REST APIs", "GraphQL", "Microservices", "System design"] },
    { group: "Frontend", items: ["React", "TypeScript", "Next.js", "React Native", "Vue.js"] },
    { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Database optimization"] },
    { group: "Cloud and DevOps", items: ["AWS EC2", "S3", "Lambda", "SAM", "Amplify", "Docker", "CI/CD", "DigitalOcean", "Firebase", "Git"] },
];

export const aiWorkflow = {
    practice: [
        "Claude Code is part of daily work: plan first, narrow changes, human review at each step",
        "Helped ship a variant-aware AI narration feature for WriteVideo",
    ],
    // Interests and growth areas, not shipped experience.
    exploring: [
        "RAG pipelines and LLM orchestration",
        "AI-assisted dubbing and localization",
        "Speech and translation tools for Southeast Asian languages",
    ],
};

export const education = [
    { name: "BSc Computer Science", place: "KMD Institute", when: "2023 – Present", note: "In progress, currently paused" },
    { name: "ICM Single Subject Diploma, Project Management", place: "Myanmar Business and Technology University", when: "2020 – 2023", note: "" },
    { name: "ITPEC Fundamental IT Engineer (FE)", place: "Certification exam", when: "Oct 2026", note: "Sat the exam, results expected Jan 2027" },
];
