// Single source of site content. Facts come from the master resume or direct
// confirmation. Do not add roles, dates, figures or claims that are not verified.
// `tags` drive tracing: the same spelling links roles, projects and the toolbox.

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
    // Set to a file in public/ (for example "/resume.pdf") to show the download link.
    resumeUrl: null as string | null,
    headline: "Production systems, from the database to the interface",
    intro: "8+ years shipping in Java (Spring Boot, Hibernate), PHP (Laravel) and Node.js, with strong React and TypeScript delivery. Video editing interfaces, e-commerce under peak traffic, real-time auctions, SQL and caching.",
};

export const sections = [
    { id: "work", number: "01", label: "Work" },
    { id: "record", number: "02", label: "Record" },
    { id: "toolbox", number: "03", label: "Toolbox" },
    { id: "contact", number: "04", label: "Write" },
];

export type Category = "fullstack" | "backend" | "frontend";

export const filters: { id: Category | "all"; label: string }[] = [
    { id: "all", label: "All cards" },
    { id: "fullstack", label: "Full stack" },
    { id: "backend", label: "Backend" },
    { id: "frontend", label: "Frontend / UI" },
];

export type Project = {
    id: string;
    name: string;
    kind: string;
    summary: string;
    notes: string[];
    tags: string[];
    categories: Category[];
    image: string;
    imageAlt: string;
    link: string | null;
    roleId?: string; // the experience entry the work came from, only where the resume says so
};

export const projects: Project[] = [
    {
        id: "writevideo",
        name: "WriteVideo",
        kind: "Video-editing platform",
        summary: "Multi-tenant video-editing platform used across 21+ languages",
        notes: [
            "Architected the editor and timeline UI in React and TypeScript against GraphQL",
            "Resolved UI freezes during export and jank during timeline drag and zoom",
            "Modernized deployment, leading the staging migration to AWS Amplify Gen2",
            "Helped ship a variant-aware AI narration feature",
        ],
        tags: ["React", "TypeScript", "GraphQL", "Amplify"],
        categories: ["frontend"],
        image: "/work/writevideo.webp",
        imageAlt: "WriteVideo home page showing the video editor and its timeline",
        link: "https://xinc.co.jp/writevideo",
        roleId: "x-inc",
    },
    {
        id: "b2hd",
        name: "B2HD Computer Sale",
        kind: "E-commerce storefront",
        summary: "Gaming PC and component storefront with cart, checkout and system builder",
        notes: ["Delivered during the App.com.mm engagement", "Owned cart, checkout and system-builder functionality end to end"],
        tags: ["Java", "PHP"],
        categories: ["fullstack", "backend"],
        image: "/work/b2hd.webp",
        imageAlt: "B2HD Computer Sale storefront home page",
        link: "https://b2hd.com",
        roleId: "app-com-mm",
    },
    {
        id: "shwenyarmyay",
        name: "ShweNyarMyay",
        kind: "Grocery e-commerce",
        summary: "Multilingual grocery platform for the Myanmar diaspora in Japan, in English, Japanese and Myanmar",
        notes: ["Built the whole site, from frontend to backend"],
        tags: [],
        categories: ["fullstack"],
        image: "/work/shwenyarmyay.webp",
        imageAlt: "ShweNyarMyay grocery categories and promotions",
        link: "https://shwenyarmyay.com",
    },
    {
        id: "aliarlie",
        name: "Aliarlie",
        kind: "Streetwear storefront",
        summary: "Laravel streetwear storefront with cart, checkout and CSRF-protected sessions",
        notes: [],
        tags: ["Laravel", "PHP"],
        categories: ["fullstack"],
        image: "/work/aliarlie.webp",
        imageAlt: "Aliarlie streetwear storefront home page",
        // aliarlie.com returned HTTP 525 in December 2026. Restore the link once it loads.
        link: null,
    },
    {
        id: "ukarka",
        name: "Ukarka Tea",
        kind: "Corporate and catalog site",
        summary: "Corporate and product-catalog site for a Myanmar tea exporter",
        notes: ["Delivered through the Technique Myanmar engagement"],
        tags: ["Java"],
        categories: ["fullstack"],
        image: "/work/ukarka.webp",
        imageAlt: "Ukarka Tea home page with tea leaves and a cup of tea",
        link: "https://ukarka.com",
        roleId: "technique-myanmar",
    },
    {
        id: "goodmorning",
        name: "Good Morning Myanmar",
        kind: "Brand site",
        summary: "Brand site for a Myanmar bakery and confectionery company",
        notes: [],
        tags: ["WordPress", "Elementor"],
        categories: ["frontend"],
        image: "/work/goodmorning.webp",
        imageAlt: "Good Morning Myanmar home page with a wheat field",
        link: "https://goodmorning.com.mm",
    },
];

export const repositories = "49 public repositories across Java, Laravel and the React / Next.js ecosystem";

export type Role = {
    id: string;
    role: string;
    company: string;
    short: string;
    place?: string;
    start: string; // YYYY-MM
    end: string | null; // null = present
    points: string[];
    tags: string[];
};

export const experience: Role[] = [
    {
        id: "freelance-2026",
        role: "Freelance Full Stack Developer",
        company: "Independent",
        short: "Freelance",
        place: "Remote",
        start: "2026-08",
        end: null,
        points: ["Full-stack client work in Laravel/PHP, Java, Node.js and React"],
        tags: ["Laravel", "PHP", "Java", "Node.js", "React"],
    },
    {
        id: "x-inc",
        role: "Full Stack Developer",
        company: "X, Inc.",
        short: "X, Inc.",
        place: "Remote, Japan",
        start: "2025-04",
        end: "2026-07",
        points: [
            "Architected the editor and timeline UI in React and TypeScript against GraphQL for WriteVideo, used across 21+ languages",
            "Modernized deployment across staging, preprod and production, leading the staging migration to AWS Amplify Gen2",
            "Resolved UI export freezes and timeline drag and zoom jank",
            "Helped ship a variant-aware AI narration feature, across 72 merged pull requests",
        ],
        tags: ["React", "TypeScript", "GraphQL", "Amplify"],
    },
    {
        id: "freelance-2024",
        role: "Freelance Full Stack Developer",
        company: "Independent",
        short: "Freelance",
        place: "Remote",
        start: "2024-02",
        end: "2025-01",
        points: ["Delivered full-stack Laravel/PHP and React projects for clients"],
        tags: ["Laravel", "PHP", "React"],
    },
    {
        id: "app-com-mm",
        role: "Senior Backend Developer",
        company: "App.com.mm",
        short: "App.com.mm",
        start: "2022-04",
        end: "2024-01",
        points: [
            "Led Java and PHP backend work for a multi-vendor e-commerce marketplace, including B2HD cart, checkout and system builder",
            "Kept order processing and payment integrations stable during peak traffic with microservices",
            "Cut database load during traffic spikes by rewriting SQL queries and adding caching",
        ],
        tags: ["Java", "PHP", "Microservices"],
    },
    {
        id: "honestrades",
        role: "Java Developer",
        company: "HonesTrades",
        short: "HonesTrades",
        start: "2018-12",
        end: "2021-02",
        points: [
            "Built the Java backend from scratch for an AgriTech marketplace connecting farmers and traders",
            "Developed real-time bidding and auctions with transaction data integrity",
            "Designed SQL schemas for historical commodity price data and product listings",
        ],
        tags: ["Java"],
    },
    {
        id: "majjhima-sukha",
        role: "Programming Tutor, part-time",
        company: "Majjhima Sukha Foundation",
        short: "Tutoring",
        start: "2017-12",
        end: "2020-01",
        points: ["Mentored students in Java fundamentals, object-oriented programming and web development basics"],
        tags: ["Java"],
    },
    {
        id: "technique-myanmar",
        role: "Junior Java Developer",
        company: "Technique Myanmar",
        short: "Technique",
        start: "2017-10",
        end: "2018-09",
        points: [
            "Built internal business tools and client sites in Java, including Ukarka Tea, following OOP best practices",
            "Supported database management and server troubleshooting",
        ],
        tags: ["Java"],
    },
];

export const toolbox = [
    { group: "Backend", items: ["Java", "Spring Boot", "Hibernate", "PHP", "Laravel", "Node.js", "REST APIs", "GraphQL", "Microservices", "System design"] },
    { group: "Frontend", items: ["React", "TypeScript", "Next.js", "React Native", "Vue.js"] },
    { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Database optimization"] },
    { group: "Cloud and DevOps", items: ["EC2", "S3", "Lambda", "SAM", "Amplify", "Docker", "CI/CD", "DigitalOcean", "Firebase", "Git"] },
];

export const aiWorkflow = {
    practice: [
        "Claude Code is a core part of daily work: plan first, narrow changes, human review at each step",
        "Helped ship a variant-aware AI narration feature for WriteVideo",
    ],
    // Interests and growth areas, not shipped experience.
    exploring: [
        "RAG pipelines and LLM orchestration",
        "AI-assisted dubbing and localization",
        "Speech and translation tools for Myanmar and other Southeast Asian languages",
    ],
};

export const education = [
    { name: "BSc Computer Science", place: "KMD Institute", when: "2023 – Present", note: "In progress, currently paused" },
    { name: "ICM Single Subject Diploma, Project Management", place: "Myanmar Business and Technology University", when: "2020 – 2023", note: "" },
    { name: "ITPEC Fundamental IT Engineer (FE)", place: "Certification exam", when: "Oct 2026", note: "Sat the exam, results expected Jan 2027" },
];
