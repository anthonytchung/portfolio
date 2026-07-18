export type ExperienceItem = {
  org: string;
  role: string;
  location: string;
  dates: string;
  bullets: string[];
};

export type ProjectItem = {
  name: string;
  stack: string;
  dates: string;
  highlight?: string;
  bullets: string[];
};

export const resume = {
  name: "Anthony Chung",
  tagline: "Computer Science and Learning Sciences student building fast, thoughtful products.",
  location: "Evanston, IL",
  email: "anthonytnchung@gmail.com",
  phone: "(240) 406-3993",
  phoneHref: "+12404063993",
  github: "https://github.com/anthonytchung",
  linkedin: "https://www.linkedin.com/in/anthonytnchung",
  education: {
    school: "Northwestern University",
    degree: "Bachelor of Science in Computer Science and Learning Sciences",
    graduation: "Expected Jun 2027",
    gpa: "3.86/4.0",
    coursework: [
      "Operating Systems",
      "Computer Systems",
      "Data Structures",
      "Algorithms",
      "Machine Learning",
      "Human-Computer Interaction",
      "Agile Methodologies",
      "AI Equity and Public Education"
    ]
  },
  experience: [
    {
      org: "Le Alfré",
      role: "Website & Operations Intern",
      location: "New York, NY (Remote)",
      dates: "Jun 2025 - Oct 2025",
      bullets: [
        "Increased Product Detail Page (PDP) to Add-to-Cart conversion rate by 12% over two weeks by reducing mobile friction and product checkout flow with larger tap targets and a simplified PDP layout.",
        "Implemented custom Shopify Liquid/JavaScript components, including accessible variant/size buttons, a model-info overlay, and a reservation calendar for in-store appointments."
      ]
    },
    {
      org: "Korean American Student Association (KASA)",
      role: "Lead Developer",
      location: "Evanston, IL",
      dates: "Nov 2024 - Jul 2025",
      bullets: [
        "Launched a mobile-first React + Vite site with client-side routing and automated CI/CD using GitHub Pages and Actions.",
        "Achieved 100/100 Lighthouse audits and cut LCP from 7.4s to 0.40s through critical media prioritization, preconnect/preload, JavaScript code splitting, and aggressive image optimization.",
        "Created a headless CMS workflow that allows site administrators to instantly update banners, profiles, and events without developer involvement."
      ]
    },
    {
      org: "48fund",
      role: "Software Engineer Intern",
      location: "Chicago, IL",
      dates: "Jan 2025 - Mar 2025",
      bullets: [
        "Built a Next.js + Prisma wage manager app with role-based access and optimistic UI standardized with shadcn/ui.",
        "Developed an asynchronous Python Extract-Transform-Load (ETL) pipeline prototype for U.S. Department of Labor prevailing wage data, validating schemas and processing 100K+ files."
      ]
    }
  ] as ExperienceItem[],
  projects: [
    {
      name: "DoFinance",
      stack: "React, Firebase (Auth, Functions, Firestore), Gemini",
      dates: "May 2025 - Present",
      bullets: [
        "Leading technical development of a stock portfolio tracker featuring personalized, AI-assisted holdings insight.",
        "Automated investment research tools with Firebase Cloud Functions calling real-time quote and news APIs."
      ]
    },
    {
      name: "DotByDot",
      stack: "Next.js, FastAPI, Gemini",
      dates: "Apr 2025",
      highlight: "Finalist: Best Use of AI in Education (WildHacks 2025)",
      bullets: [
        "Created a web application for learning Braille compatible with a custom-engineered 6-key Braille keyboard.",
        "Integrated Gemini via FastAPI to generate personalized adaptive drills and formative feedback based on user progress.",
        "Achieved 100/100 Lighthouse audits, sub-40ms input-to-render time in prototype demos, and full i18n support."
      ]
    }
  ] as ProjectItem[],
  skills: {
    languages: ["TypeScript", "JavaScript", "Python", "SQL", "Java", "C/C++", "Liquid"],
    frontend: ["React", "Next.js", "Vite", "Tailwind", "shadcn/ui"],
    backendCloud: [
      "Express",
      "FastAPI",
      "Flask",
      "PostgreSQL",
      "Firebase",
      "AWS (DynamoDB, Lambda, S3)",
      "Cloudflare"
    ],
    testingTools: ["Git", "Vitest", "Postman", "Figma"]
  },
  additional: {
    interests: ["Weightlifting", "Wizards basketball", "Film photography", "Movies", "Pop culture"],
    honors: ["Questbridge Finalist (2023)", "MCPS Scholarship (2023)", "KASF Scholarship (2024)", "KIMBO Scholarship (2025)"]
  }
};

export type ResumeData = typeof resume;
