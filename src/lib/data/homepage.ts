import type { Project } from "@/lib/data/projects";

export type Testimonial = {
  clientName: string;
  designation: string;
  company: string;
  location?: string;
  text: string;
  classification: "client" | "academic";
  projectSlug?: Project["slug"];
  projectName?: string;
  publicationStatus: "pending" | "approved" | "declined";
};

export const testimonialContent = {
  heading: "What people are saying",
} as const;

export const testimonials: readonly Testimonial[] = [];

export const homePresentation = {
  servicesLabel: "What I Do",
  aboutLabel: "About Me",
  faqTitle: "Frequently asked questions",
  capabilityLabel: "Technical capabilities",
  websitesLabel: "Websites built",
  journeyNavigation: "Jump to a career milestone",
  employmentLink: "Employment history and education",
} as const;

export const businessApproach = {
  label: "How I Solve Business Problems",
  heading: "Good software starts with understanding the business.",
  description: "Before choosing a technology, I make sure we're solving the right problem.",
  steps: [
    { title: "Understand", description: "Understand the business, identify bottlenecks and establish what actually needs to improve." },
    { title: "Design", description: "Choose the right solution, define workflows and plan the system architecture." },
    { title: "Build", description: "Develop, integrate and test the solution around business requirements." },
    { title: "Deliver", description: "Deploy the software, verify its reliability and prepare it for everyday use." },
  ],
} as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: readonly FaqItem[] = [
  {
    question: "What types of businesses can you help?",
    answer: "I can help teams that need to organize daily operations, build or improve an application, or make it easier for customers to find and use their services online.",
  },
  {
    question: "Can you help if I don't know exactly what software I need?",
    answer: "Yes. Start by describing how the work happens today and what gets in the way. We can use that to decide whether to improve an existing tool, connect systems, or build something new.",
  },
  {
    question: "Can you improve an existing website or software system?",
    answer: "Yes. I start by looking at what already works, where people get stuck, and what the code and hosting can support. That helps define the changes worth making first.",
  },
  {
    question: "Do you handle deployment as well as development?",
    answer: "Yes. We can include deployment in the scope, along with testing in the target environment, release checks, and handover notes.",
  },
  {
    question: "How much does a project cost?",
    answer: "It depends on the scope, integrations, and state of any existing system. Once we understand the work, we can agree on an estimate and what it covers.",
  },
  {
    question: "Are you available for full-time roles and freelance projects?",
    answer: "I’m open to discussing both. Send the role or project details and your timing so we can see whether there’s a fit.",
  },
];
