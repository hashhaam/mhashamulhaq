/**
 * Single source of truth for site-wide content.
 * Every component reads copy, links, and stats from here — no hardcoded
 * strings in components.
 */

import { career } from "@/lib/data/career";
import { inventoryProjectTitle } from "@/lib/data/projects";

const positioning = {
  headline: "More than a developer.",
  supportingHeadline: "I build solutions around real business needs.",
  description: "I combine software engineering, AI and business understanding to solve practical problems, simplify operations and help businesses grow. From identifying what a business needs to building and deploying the right solution, I work across the entire process.",
};

export const site = {
  name: "M Hasham Ul Haq",
  handle: "mhashamulhaq",
  url: "https://mhashamulhaq.vercel.app",
  language: "en",
  role: career.current.title,
  tagline: "Software Engineer bringing business understanding, applied AI, and product delivery together.",
  location: "Faisalabad, Pakistan",
  availability: "Open to discussing roles and projects",

  seo: {
    title: "M Hasham Ul Haq · Software Engineer",
    description:
      "M Hasham Ul Haq is a Software Engineer who turns business needs into practical software, applied AI, and digital solutions, from identifying the problem through deployment.",
    keywords: [
      "M Hasham Ul Haq",
      "software engineer",
      "commercial business systems",
      "full-stack engineering",
      "applied AI",
      "production delivery",
      "Faisalabad software engineer",
    ],
    lastUpdated: "2026-12-16",
    openGraph: {
      eyebrow: career.current.title,
      title: positioning.headline,
      description: positioning.supportingHeadline,
      alt: "M Hasham Ul Haq, Software Engineer",
    },
    breadcrumbs: {
      home: "Home",
      projects: "Projects",
    },
    schema: {
      addressLocality: "Faisalabad",
      addressCountry: "PK",
      expertise: ["Business requirements", "Custom software development", "Business systems and automation", "Applied AI", "Production delivery", "E-commerce and digital growth"],
    },
  },

  accessibility: {
    skipToContent: "Skip to main content",
  },

  notFound: {
    metadataTitle: "Page not found",
    eyebrow: "404 · Route not found",
    title: "Page not found",
    description: "Return to the homepage or browse the selected case studies.",
    primary: { label: "Back to home", href: "/" },
    secondary: { label: "View projects", href: "/projects" },
  },

  hero: {
    label: "Introduction",
    ...positioning,
    portrait: {
      src: "/images/hero/hasham-portrait.webp",
      alt: "M Hasham Ul Haq wearing sunglasses and a dark jacket",
    },
    /** Decorative oversized name behind the portrait. Hidden from assistive technology. */
    backdropName: ["HASHAM", "UL", "HAQ"],
    /** Floating technology accents, drawn from the documented capabilities inventory. */
    symbols: ["React", "Next.js", "Python", "PostgreSQL"],
    snapshot: "mhashamulhaq — at a glance",
    stackLabel: "STACK",
  },

  links: {
    github: "https://github.com/hashhaam",
    linkedin: "https://www.linkedin.com/in/hasham-ul-haq-2770b0248/",
    email: "hashamulhaq068@gmail.com",
    phone: "+923203487887",
  },

  nav: [
    { label: "Work", href: "/projects" },
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  navigation: {
    label: "Primary navigation",
    home: "Home",
    menuLabel: "Open navigation menu",
    menuTitle: "Navigation menu",
    closeMenuLabel: "Close navigation menu",
  },
  footer: {
    navigationLabel: "Footer navigation",
    exploreLabel: "Explore",
    connectLabel: "Connect",
    rights: "All rights reserved.",
  },

  cta: {
    primary: { label: "Get in touch", href: "/contact" },
    work: { label: "View selected work", href: "/projects" },
  },

  /** Terminal "at a glance" summary card rows. */
  stats: [
    { key: "role", value: career.current.title, accent: true },
    { key: "company", value: career.current.company },
    { key: "focus", value: "Software, AI, and business solutions" },
    { key: "degree", value: career.education.degree },
    { key: "based_in", value: "Faisalabad, Pakistan" },
  ],

  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "FastAPI",
    "Node.js",
    "Supabase",
    "PostgreSQL",
    "MongoDB",
    "Tailwind",
    "Vercel",
    "Flutter",
  ],

  home: {
    stats: {
      eyebrow: "Selected milestones",
      items: [
        { value: career.handsOnExperience, label: "Years of Experience", detail: "Technology & Digital Solutions" },
        { value: career.counts.contributions, label: "Project Contributions", detail: "Software & Web Applications" },
        { value: career.counts.brands, label: "E-commerce Brands" },
        { value: career.counts.aiProjects, label: "AI Projects" },
      ],
    },
    about: {
      eyebrow: "About",
      title: "Business experience shapes how I build",
      description:
        "Running online stores taught me to pay attention to what happens after a site goes live, from tracking conversions to making day-to-day work easier.",
      secondary:
        "I bring the same questions to software projects. Who needs it, how do they work today, and what would make the job easier? Those answers guide what I build and how I deliver it.",
      cta: { label: "See my background", href: "/about" },
    },
    skills: {
      eyebrow: "Skills",
      title: "Tools I work with",
      description:
        "Planning infrastructure, testing, security, and deployment is part of the engineering work across these projects.",
      groups: [
        {
          label: "Backend",
          items: ["Node.js", "FastAPI", "Express.js", "PostgreSQL", "Prisma", "MongoDB", "Supabase", "Firebase"],
        },
        {
          label: "Frontend",
          items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS"],
        },
        {
          label: "AI & mobile",
          items: ["Python", "OpenCV", "Computer vision", "Flutter", "Dart", "n8n"],
        },
        {
          label: "Auth & integrations",
          items: ["Role-based access", "Supabase Auth", "Resend", "EmailJS", "Payment flows"],
        },
        {
          label: "Delivery & operations",
          items: ["GitHub Actions", "Vitest", "Windows services", "Vercel", "VPS deployment", "DNS"],
        },
        {
          label: "Growth",
          items: ["Shopify", "Liquid", "Meta Pixel", "Meta Ads", "TikTok Ads", "Technical SEO"],
        },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "What I can help build",
      description:
        "I start with the business problem, then choose what to build, improve, or automate.",
      items: [
        {
          title: "Business Systems & Automation",
          description:
            "Organize day-to-day operations and reduce repetitive work with tools that fit the way your team handles customers, accounts, and stock.",
          deliverables: ["CRM", "Accounting applications", "Inventory management", "ERP-style workflows", "Internal tools", "Business automation"],
        },
        {
          title: "Custom Software Development",
          description:
            "Build web and mobile applications around how your business works. Connect the interfaces, data, and services people need to get the job done.",
          deliverables: ["Full-stack web applications", "APIs", "Databases", "Mobile applications", "Integrations"],
        },
        {
          title: "AI & Intelligent Solutions",
          description:
            "Apply AI to specific tasks where it can make a workflow more useful, such as helping shoppers visualize a garment before they buy.",
          deliverables: ["Applied AI", "Computer vision", "Machine learning", "Intelligent automation"],
        },
        {
          title: "Digital Growth & Business Enablement",
          description:
            "Make it easier for people to find your business, use your storefront, and enquire or buy. Set up tracking so you can see where they drop off.",
          deliverables: ["E-commerce", "Shopify customization", "Tracking integrations", "Technical SEO", "Digital growth"],
        },
      ],
    },
    closing: {
      eyebrow: "Contact",
      title: "Have a project or role in mind?",
      description:
        "Tell me about your team and what you’d like to improve. We can talk through the options.",
      primary: { label: "Get in touch", href: "/contact" },
      secondary: { label: "View selected work", href: "/projects" },
    },
  },

  about: {
    metadata: {
      title: "About",
      description:
        "M Hasham Ul Haq’s experience in digital commerce, applied AI, team leadership, and commercial software at Webix Solutions and Vertex Solutions.",
      keywords: [
        "M Hasham Ul Haq experience",
        "software engineering experience",
        "commercial software and applied AI",
      ],
    },
    intro: {
      eyebrow: "About",
      title: "From online stores to business software",
      lead:
        "I started by building online stores and learning what helped people find and buy from them. As a software engineer, I still start with what people are trying to do before I decide what to build.",
      body:
        "I’ve worked across APIs, databases, interfaces, and deployment, and led delivery on client projects. Studying AI gave me another way to tackle product problems, including virtual try-on for online shopping.",
    },
    journey: {
      eyebrow: "Career journey",
      title: "What I learned and built",
      items: [
        {
          date: "2023",
          title: "The Digital Commerce Era",
          description:
            `I built ${career.counts.brands} e-commerce brands, customized Shopify storefronts with Liquid, and integrated Meta Pixel to track conversions. Managing campaigns and social channels taught me what a store needs from its software.`,
          tools: "Shopify, Liquid, HTML, CSS, Python, Meta Pixel, Meta Ads, TikTok Ads, Canva, social media management, and conversion tracking.",
          work: [],
        },
        {
          date: "2024",
          title: "The Software Engineering Era",
          description:
            `I moved from customizing existing platforms to building ${career.counts.websites} websites. I learned to connect frontend and backend code, collaborate through Git, and deploy and monitor web projects.`,
          tools: "React, Next.js, Node.js, Tailwind CSS, Bootstrap, ngrok, Grafana, Git, GitHub, Vercel, and Netlify.",
          work: [],
        },
        {
          date: "2025",
          title: "The Intelligence & Innovation Era",
          description:
            `I built ${career.counts.aiProjects} AI projects. For my final-year project, AvaFit, I built a Flutter and Dart mobile app that connects a catalog and wishlist to a multi-angle virtual try-on flow using FastAPI, Python, Firebase, and computer vision.`,
          tools: "I explored OpenCV, machine learning, artificial intelligence, computer vision, natural language processing, neural networks, deep learning, agentic AI, and n8n.",
          work: [{ label: "AvaFit case study", href: "/projects/avafit" }],
        },
        {
          date: "2026",
          title: "The Production Engineering Era",
          description:
            `I’ve contributed to ${career.counts.contributions} projects, mostly web-based. This year I led client delivery and worked on commercial systems, including Windows service packaging for Vertex Business Suite and PostgreSQL-backed CI for ${inventoryProjectTitle}.`,
          tools: "I worked with Hostinger, VPS servers, domain management and ownership transfers, DNS, GitHub Actions, and CI/CD. I also explored Docker, Kubernetes, AWS, Railway, Render, and Cloudinary.",
          work: [
            { label: "Vertex Business Suite case study", href: "/projects/utility-operations-suite" },
            { label: inventoryProjectTitle, href: "/projects/import-accounts-inventory" },
          ],
        },
      ],
    },
    experience: {
      eyebrow: "Employment & education",
      title: "Professional experience",
      summary: "My hands-on work in technology and digital solutions began in 2023. I started working in the software industry in February 2026, progressing from backend development into team leadership and full-stack delivery.",
      educationTitle: "Education",
    },
    capabilities: {
      eyebrow: "Capabilities",
      title: "How I work across a product",
      intro:
        "My work spans the rules behind a workflow, the tools people use to complete it, and the systems that keep it running.",
      areas: [
        {
          title: "Commercial systems and full-stack delivery",
          description:
            "Model billing, property, and inventory workflows with PostgreSQL and Prisma. Build the interfaces, APIs, permissions, and audit trails that support them.",
          tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Supabase"],
        },
        {
          title: "AI and integrations",
          description:
            "Connect mobile and web interfaces to APIs and data services. AvaFit is my example of bringing a computer vision workflow into a product people can try.",
          tags: ["Python", "OpenCV", "FastAPI", "Firebase", "Flutter", "Dart"],
        },
        {
          title: "Infrastructure and release workflows",
          description:
            `Package applications for Windows services, set up CI and integration tests, and work through deployment and recovery steps. VPS deployment for ${inventoryProjectTitle} remains pending after a local rehearsal.`,
          tags: ["WinSW", "GitHub Actions", "Vitest", "VPS", "DNS", "Nginx", "PM2", "TLS/SSL"],
        },
        {
          title: "Commerce and digital growth",
          description:
            "Customize Shopify with Liquid, integrate conversion tracking, and build lead flows. Paid acquisition work helps me understand what people need from a storefront after launch.",
          tags: ["Shopify Liquid", "Meta Pixel", "Meta Ads", "TikTok Ads", "Technical SEO"],
        },
      ],
    },
    approach: {
      eyebrow: "Approach",
      title: "What I check before a release",
      values: [
        {
          title: "Understand the workflow",
          description:
            "Find out who uses the system, which steps take the most time, and where errors are expensive.",
        },
        {
          title: "Check data and permissions",
          description:
            "Put rules close to the data and test the cases that affect money, access, or reporting.",
        },
        {
          title: "Make the release repeatable",
          description:
            "Review changes with the team and document how to deploy, verify, and recover the application.",
        },
      ],
    },
    closing: {
      eyebrow: "Contact",
      title: "Have a project or role in mind?",
      description:
        "Tell me about a problem your team needs to solve or a software engineering role you’re hiring for.",
      cta: "Get in touch",
      href: "/contact",
    },
  },

  contact: {
    metadata: {
      title: "Contact",
      description:
        "Contact M Hasham Ul Haq about software engineering roles, commercial business systems, web products, or integrations.",
      keywords: [
        "contact M Hasham Ul Haq",
        "software engineering roles",
        "commercial software freelance",
      ],
    },
    eyebrow: "Contact",
    title: "Tell me what you’re building.",
    lead: "Tell me about the role, project, or business problem you’re working on. A short note about your team and what you want to improve is enough to start.",
    channels: {
      eyebrow: "Direct",
      title: "Reach me here",
      items: [
        { label: "Email", value: "hashamulhaq068@gmail.com" },
        { label: "LinkedIn", value: "linkedin.com/in/hasham-ul-haq-2770b0248" },
        { label: "GitHub", value: "github.com/hashhaam" },
        { label: "WhatsApp", value: "+923203487887" },
      ],
    },
    form: {
      eyebrow: "Send a message",
      fields: {
        name: { label: "name", placeholder: "Your name" },
        email: { label: "email", placeholder: "you@company.com" },
        company: { label: "company", placeholder: "Company or team (optional)" },
        budget: {
          label: "budget",
          placeholder: "Select a range (optional)",
          options: [
            { value: "under-1k", label: "Under $1k" },
            { value: "1k-3k", label: "$1k–$3k" },
            { value: "3k-7k", label: "$3k–$7k" },
            { value: "7k-plus", label: "$7k+" },
            { value: "role", label: "Full-time role" },
          ],
        },
        industry: { label: "industry", placeholder: "Select your industry (optional)" },
        industryOther: { label: "your industry", placeholder: "Tell me your industry (optional)" },
        message: { label: "message", placeholder: "A little about the role or project…" },
        website: { label: "website", placeholder: "Leave this field empty" },
      },
      submit: "Send message",
      submitting: "Sending…",
      note: "For project enquiries, a short outline and your target timeline are helpful.",
      success: "Message sent. I’ll get back to you soon.",
      error: "I couldn’t send that message. Please try again or email me directly.",
      fallbackPrefix: "Prefer to write directly?",
    },
  },
} as const;

export type Site = typeof site;
