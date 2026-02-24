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
  tagline: "Computer Science + Learning Sciences student building high-performance products.",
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
      org: "Le Alfre",
      role: "Website and Operations Intern",
      location: "New York, NY (Remote)",
      dates: "Jun 2025 - Oct 2025",
      bullets: [
        "Improved Product Detail Page to Add-to-Cart conversion by 12 percent in two weeks by reducing mobile checkout friction.",
        "Implemented Shopify Liquid and JavaScript components including accessible variant controls, model-info overlays, and reservation calendar integrations."
      ]
    },
    {
      org: "Korean American Student Association (KASA)",
      role: "Lead Developer",
      location: "Evanston, IL",
      dates: "Nov 2024 - Jul 2025",
      bullets: [
        "Launched a mobile-first React plus Vite website with client-side routing and CI/CD using GitHub Pages and Actions.",
        "Reached 100/100 Lighthouse audits and improved LCP from 7.4s to 0.40s using preload, media prioritization, code splitting, and image optimization.",
        "Built a headless CMS publishing workflow so administrators could update events and profiles without developer support."
      ]
    },
    {
      org: "48fund",
      role: "Software Engineer Intern",
      location: "Chicago, IL",
      dates: "Jan 2025 - Mar 2025",
      bullets: [
        "Built a Next.js plus Prisma wage management app with role-based access and optimistic UI patterns.",
        "Developed an async Python ETL prototype for Department of Labor wage datasets, validating schemas across 100K plus files."
      ]
    }
  ] as ExperienceItem[],
  projects: [
    {
      name: "DoFinance",
      stack: "React, Firebase, Gemini",
      dates: "May 2025 - Present",
      bullets: [
        "Leading engineering for a stock portfolio tracker with AI-assisted holdings insight.",
        "Automated research workflows with Firebase Cloud Functions that consume quote and news APIs."
      ]
    },
    {
      name: "DotByDot",
      stack: "Next.js, FastAPI, Gemini",
      dates: "Apr 2025",
      highlight: "Finalist: Best Use of AI in Education (WildHacks 2025)",
      bullets: [
        "Created a web app for learning Braille compatible with a custom 6-key keyboard.",
        "Integrated Gemini through FastAPI for adaptive drills and formative feedback.",
        "Achieved 100/100 Lighthouse audits, sub-40ms input-to-render performance, and full i18n support."
      ]
    }
  ] as ProjectItem[],
  skills: {
    languages: ["TypeScript", "JavaScript", "Python", "SQL", "Java", "C/C++", "Liquid"],
    frontend: ["React", "Next.js", "Vite", "Tailwind", "shadcn/ui"],
    backendCloud: ["Express", "FastAPI", "Flask", "PostgreSQL", "Firebase", "AWS", "Cloudflare"],
    testingTools: ["Git", "Vitest", "Postman", "Figma"]
  },
  additional: {
    interests: ["Weightlifting", "Wizards basketball", "Film photography", "Movies", "Pop culture"],
    honors: ["Questbridge Finalist (2023)", "MCPS Scholarship (2023)", "KASF Scholarship (2024)", "KIMBO Scholarship (2025)"]
  }
};

export type ResumeData = typeof resume;
