import type { Project } from "@/lib/data/projects";

/**
 * Feedback shown on the homepage.
 * - `quote`: the reviewer's own words, published only after they approve the wording and attribution.
 * - `summary`: a faithful, anonymous paraphrase of feedback whose attribution is still awaiting approval.
 *   Summaries carry no names or company names. The card's opening quotation mark is decorative, and a single
 *   section note identifies the feedback as paraphrased.
 */
export type Testimonial =
  | {
      kind: "quote";
      id: string;
      text: string;
      name: string;
      role: string;
      organisation: string;
      projectSlug?: Project["slug"];
    }
  | {
      kind: "summary";
      id: string;
      text: string;
      role: string;
      context: string;
    };

export const testimonialContent = {
  heading: "What people are saying",
  /** One section-level note: the summaries are paraphrased, so each card carries no label of its own. */
  note: "Paraphrased from client and academic feedback.",
} as const;

export const testimonials: readonly Testimonial[] = [
  {
    kind: "summary",
    id: "operations-software-founder",
    role: "Founder",
    context: "Business operations software",
    text: "The software works exactly the way they wanted, and in some ways better than they expected. They genuinely enjoy using it.",
  },
  {
    kind: "summary",
    id: "inventory-software-director",
    role: "Director",
    context: "Accounting and inventory software",
    text: "They find the software very user-friendly. Tasks that used to be difficult now take a few simple steps, which has made their work much easier.",
  },
  {
    kind: "summary",
    id: "fitness-website-founder",
    role: "Founder",
    context: "Gym website",
    text: "The website looks great and was designed with conversions in mind. It is already bringing in leads for the business.",
  },
  {
    kind: "summary",
    id: "home-textiles-founder",
    role: "Founder",
    context: "Home textiles e-commerce",
    text: "Professional and easy to work with throughout the project. They were very satisfied with the quality of the work, and everything was delivered on time.",
  },
  {
    kind: "summary",
    id: "university-professor",
    role: "University professor",
    context: "Academic feedback",
    text: "A very talented individual with excellent problem-solving skills and a strong sense of design.",
  },
];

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
