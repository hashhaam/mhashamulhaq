import type { IndustrySlug } from "@/lib/data/industry-options";
import { industryOptions } from "@/lib/data/industry-options";
import type { Project } from "@/lib/data/projects";
import { isPublishable, type Disclosure } from "@/lib/review";

export type ServiceArea =
  | "Business Systems & Automation"
  | "Custom Software Development"
  | "AI & Intelligent Solutions"
  | "Digital Growth & Business Enablement";

export type IndustryIcon =
  | "fitness" | "fashion" | "services" | "trade" | "property" | "textiles" | "nutrition" | "food" | "beauty";

export type Industry = {
  /** Stable identifier. Also the slug, the page anchor and the contact-form value. */
  id: IndustrySlug;
  slug: IndustrySlug;
  name: string;
  icon: IndustryIcon;
  /** Business systems are shown as feature rows with their case studies; commerce and web work as a compact index. */
  focus: "systems" | "commerce";
  /** Owner-reported business or project name, shown only once publication is approved. */
  business?: { name: string; kind: "client" | "employer" | "project"; disclosure: Disclosure };
  /** Neutral description used whenever the business name is not publishable. */
  anonymous: string;
  description: string;
  /** The owner’s actual contribution, limited to the supplied scope. */
  contribution: string;
  scope: readonly string[];
  services: readonly ServiceArea[];
  relatedProjects: readonly Project["slug"][];
  /** Clarifies how a related case study relates to this industry. */
  relatedNote?: string;
  /** Alternative text for a fictional industry scene. */
  illustrationAlt: string;
  contactValue: IndustrySlug;
};

const label = (slug: IndustrySlug) => industryOptions.find((option) => option.value === slug)!.label;

export const industriesContent = {
  metadata: {
    title: "Industries",
    description:
      "Industries M Hasham Ul Haq has worked with, from business systems for import, property and business services to e-commerce for fashion, textiles, nutrition and beauty brands.",
    keywords: ["industry experience", "business systems", "e-commerce development", "Shopify development", "software engineer Pakistan"],
  },
  intro: {
    eyebrow: "Industries",
    title: "Work across nine industries",
    lead:
      "Each industry runs on different workflows. I’ve built business systems for import, property management and business services, and e-commerce and websites for consumer brands.",
  },
  overview: {
    label: "Industry index",
    title: "Where I’ve worked",
  },
  systems: {
    label: "Business systems",
    title: "Operations, accounting and reporting",
    description: "Software that replaces spreadsheets and manual records in day-to-day operations.",
  },
  commerce: {
    label: "Commerce and web",
    title: "Storefronts, websites and growth",
    description: "Online stores and websites, plus the marketing work that brings people to them.",
  },
  illustrations: {
    note: "Industry scenes are AI-generated illustrations.",
    systemsTitle: "Business systems by industry",
  },
  labels: {
    contribution: "My contribution",
    services: "Services",
    caseStudy: "Related case study",
    discuss: "Discuss a project in",
    explore: "Explore industries",
    reviewNotice: "Local review · Client names are shown for owner review and need disclosure approval before publication.",
    business: { client: "Client", employer: "Employer", project: "Project" },
  },
  home: {
    label: "Industries",
    title: "Experience across nine industries",
    description: "From business systems for import, property and business services to e-commerce for consumer brands.",
  },
  closing: {
    eyebrow: "Contact",
    title: "Working in one of these industries?",
    description: "Tell me what your team does today and what you’d like to improve. Choose your industry in the contact form.",
    cta: "Start a conversation",
  },
} as const;

export const industries: readonly Industry[] = [
  {
    id: "bpo-business-services",
    slug: "bpo-business-services",
    name: label("bpo-business-services"),
    icon: "services",
    focus: "systems",
    business: { name: "Vertex Solutions", kind: "employer", disclosure: "approved" },
    anonymous: "A business services company",
    description: "Business management software for a company’s accounting, customer relationships and daily operations.",
    contribution: "Work on commercial business management software covering accounting, CRM and daily operations.",
    scope: ["Business management software", "Accounting", "CRM", "Daily operations"],
    services: ["Business Systems & Automation", "Custom Software Development"],
    relatedProjects: ["utility-operations-suite"],
    relatedNote: "Vertex Business Suite serves a utility services business. Its case study describes that operating context.",
    illustrationAlt: "Office with rows of workstations, glass partitions and indoor plants",
    contactValue: "bpo-business-services",
  },
  {
    id: "import-export",
    slug: "import-export",
    name: label("import-export"),
    icon: "trade",
    focus: "systems",
    anonymous: "An import and distribution business",
    description: "Accounting and inventory software for importing and distributing goods.",
    contribution: "Built import and distribution accounting with container tracking, inventory, landed cost and financial reporting.",
    scope: ["Import and distribution accounting", "Container tracking", "Inventory", "Landed cost", "Financial reporting"],
    services: ["Business Systems & Automation", "Custom Software Development"],
    relatedProjects: ["import-accounts-inventory"],
    illustrationAlt: "Stacks of shipping containers and a gantry crane at a cargo terminal",
    contactValue: "import-export",
  },
  {
    id: "real-estate-property",
    slug: "real-estate-property",
    name: label("real-estate-property"),
    icon: "property",
    focus: "systems",
    business: { name: "Ahmad Hub Manager", kind: "project", disclosure: "approved" },
    anonymous: "A commercial plaza",
    description: "Management software for a commercial plaza, from units and tenants to monthly billing.",
    contribution: "Built commercial plaza management covering units, tenants, rental agreements, recurring billing and reporting.",
    scope: ["Commercial plaza management", "Units", "Tenants", "Rental agreements", "Recurring billing", "Reporting"],
    services: ["Business Systems & Automation", "Custom Software Development"],
    relatedProjects: ["commercial-plaza-management"],
    illustrationAlt: "Street-level view of a mid-rise commercial plaza with glazed storefronts",
    contactValue: "real-estate-property",
  },
  {
    id: "fashion-apparel",
    slug: "fashion-apparel",
    name: label("fashion-apparel"),
    icon: "fashion",
    focus: "commerce",
    anonymous: "An unstitched clothing store",
    description: "E-commerce for men’s and women’s unstitched clothing.",
    contribution: "Developed the Shopify website and managed social media and paid advertising for the store.",
    scope: ["Shopify website development", "Men’s and women’s unstitched clothing e-commerce", "Social media management", "Paid advertising"],
    services: ["Digital Growth & Business Enablement", "Custom Software Development"],
    relatedProjects: ["avafit"],
    relatedNote: "AvaFit is a separate AI project exploring virtual try-on for online fashion shopping.",
    illustrationAlt: "Folded unstitched fabrics beside a rail of tailored garments",
    contactValue: "fashion-apparel",
  },
  {
    id: "home-textiles",
    slug: "home-textiles",
    name: label("home-textiles"),
    icon: "textiles",
    focus: "commerce",
    anonymous: "A home textiles brand",
    description: "Online selling for a home textiles brand.",
    contribution: "Managed the brand’s e-commerce.",
    scope: ["E-commerce management"],
    services: ["Digital Growth & Business Enablement"],
    relatedProjects: [],
    illustrationAlt: "Layered linen bedding and a woven throw in a sunlit bedroom",
    contactValue: "home-textiles",
  },
  {
    id: "nutrition-supplements",
    slug: "nutrition-supplements",
    name: label("nutrition-supplements"),
    icon: "nutrition",
    focus: "commerce",
    anonymous: "A nutrition and supplements brand",
    description: "Online selling for a nutrition and supplements brand.",
    contribution: "Managed the brand’s e-commerce end to end.",
    scope: ["End-to-end e-commerce management"],
    services: ["Digital Growth & Business Enablement"],
    relatedProjects: [],
    illustrationAlt: "Unlabelled supplement containers and a ceramic scoop of powder",
    contactValue: "nutrition-supplements",
  },
  {
    id: "beauty-skincare",
    slug: "beauty-skincare",
    name: label("beauty-skincare"),
    icon: "beauty",
    focus: "commerce",
    anonymous: "A beauty and skincare brand",
    description: "Online selling for a beauty and skincare brand.",
    contribution: "Worked on the brand’s e-commerce.",
    scope: ["E-commerce"],
    services: ["Digital Growth & Business Enablement"],
    relatedProjects: [],
    illustrationAlt: "Frosted serum bottle, cream jar and lotion bottle on a stone surface",
    contactValue: "beauty-skincare",
  },
  {
    id: "fitness-wellness",
    slug: "fitness-wellness",
    name: label("fitness-wellness"),
    icon: "fitness",
    focus: "commerce",
    anonymous: "A gym and fitness club",
    description: "A gym website that presents memberships and turns visits into enquiries.",
    contribution: "Developed the gym’s website, including how memberships are presented and the lead-generation workflows.",
    scope: ["Gym website development", "Membership presentation", "Lead-generation workflows"],
    services: ["Custom Software Development", "Digital Growth & Business Enablement"],
    relatedProjects: [],
    illustrationAlt: "Modern gym with squat racks, weights and tall windows",
    contactValue: "fitness-wellness",
  },
  {
    id: "food-hospitality",
    slug: "food-hospitality",
    name: label("food-hospitality"),
    icon: "food",
    focus: "commerce",
    anonymous: "A food business",
    description: "A website for a food business.",
    contribution: "Developed the full website.",
    scope: ["Full website development"],
    services: ["Custom Software Development"],
    relatedProjects: [],
    illustrationAlt: "A plated meal with roasted vegetables and herbs on a restaurant table",
    contactValue: "food-hospitality",
  },
];

/** The business name when its publication is approved, or during local owner review. */
export function industryBusinessName(industry: Industry) {
  return industry.business && isPublishable(industry.business.disclosure) ? industry.business.name : undefined;
}

export function hasPendingDisclosure() {
  return industries.some((industry) => industry.business?.disclosure === "pending");
}
