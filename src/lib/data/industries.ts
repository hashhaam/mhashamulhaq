import type { IndustrySlug } from "@/lib/data/industry-options";
import { industryOptions } from "@/lib/data/industry-options";
import type { Project } from "@/lib/data/projects";
import { isPublishable, type Disclosure } from "@/lib/review";

export type IndustryIcon =
  | "fitness" | "fashion" | "services" | "trade" | "property" | "textiles" | "nutrition" | "food" | "beauty";

export type Industry = {
  /** Stable identifier. Also the slug, the page anchor and the contact-form value. */
  id: IndustrySlug;
  slug: IndustrySlug;
  name: string;
  icon: IndustryIcon;
  /** Business systems are shown with their case studies; commerce and web work as a compact editorial list. */
  focus: "systems" | "commerce";
  /** Owner-reported business or project name, shown only once publication is approved. */
  business?: { name: string; kind: "client" | "employer" | "project"; disclosure: Disclosure };
  /** Neutral description used in the index whenever the business name is not publishable. */
  anonymous: string;
  /** One sentence on the work, limited to the owner-supplied scope. */
  description: string;
  /** Up to three short capability tags that add information to the description. */
  capabilities: readonly string[];
  relatedProjects: readonly Project["slug"][];
  /** A related project that is separate from the commercial work, linked with its own label. */
  related?: { slug: Project["slug"]; label: string };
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
    description: "Commercial software that replaces spreadsheets and manual records in day-to-day operations.",
  },
  commerce: {
    label: "Commerce and web",
    title: "Storefronts, websites and growth",
    description: "Online stores and websites, and the marketing work that brings customers to them.",
  },
  illustrations: {
    note: "Industry scenes are AI-generated illustrations. Application screenshots come from the actual software, shown with sample data.",
  },
  labels: {
    capabilities: "Capabilities",
    caseStudy: "Case study",
    discuss: "Discuss a project",
    explore: "Explore industries",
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
    description: "Developed business software that manages client accounts, service charges, payments and daily operational tasks.",
    capabilities: ["CRM", "Accounting", "Workflow management"],
    relatedProjects: ["utility-operations-suite"],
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
    description: "Built an accounting and inventory platform that connects shipments, landed costs, stock movements, sales and financial reporting.",
    capabilities: ["Inventory management", "Landed costs", "Financial reporting"],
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
    description: "Developed a commercial property management system for tracking units, tenants, rental agreements and monthly utility billing.",
    capabilities: ["Tenant management", "Rent billing", "Utility billing"],
    relatedProjects: ["commercial-plaza-management"],
    illustrationAlt: "Street-level view of a mid-rise commercial plaza with glazed storefronts",
    contactValue: "real-estate-property",
  },
  {
    id: "fitness-wellness",
    slug: "fitness-wellness",
    name: label("fitness-wellness"),
    icon: "fitness",
    focus: "commerce",
    anonymous: "A gym and fitness club",
    description: "Designed and built a gym website that helps prospective members explore the facilities, compare membership options and send an enquiry.",
    capabilities: ["Website development", "Membership journeys", "Lead generation"],
    relatedProjects: [],
    illustrationAlt: "Modern gym with squat racks, weights and tall windows",
    contactValue: "fitness-wellness",
  },
  {
    id: "fashion-apparel",
    slug: "fashion-apparel",
    name: label("fashion-apparel"),
    icon: "fashion",
    focus: "commerce",
    anonymous: "An unstitched clothing store",
    description: "Built and managed a Shopify storefront for an unstitched clothing brand, covering the shopping experience, social media and paid advertising.",
    capabilities: ["Shopify", "Conversion tracking", "Paid social"],
    relatedProjects: [],
    related: { slug: "avafit", label: "Related AI project — AvaFit virtual try-on" },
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
    description: "Managed e-commerce operations for a home textiles brand, supporting its online storefront and digital sales.",
    capabilities: ["E-commerce operations", "Storefront management"],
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
    description: "Managed the end-to-end e-commerce experience for a nutrition and supplements brand, from the storefront to day-to-day store management.",
    capabilities: ["E-commerce", "Store management"],
    relatedProjects: [],
    illustrationAlt: "Unlabelled supplement containers and a ceramic scoop of powder",
    contactValue: "nutrition-supplements",
  },
  {
    id: "food-hospitality",
    slug: "food-hospitality",
    name: label("food-hospitality"),
    icon: "food",
    focus: "commerce",
    anonymous: "A food business",
    description: "Developed a complete website for a food business to establish its online presence and present its offerings to customers.",
    capabilities: ["Website development", "Digital presence"],
    relatedProjects: [],
    illustrationAlt: "A plated meal with roasted vegetables and herbs on a restaurant table",
    contactValue: "food-hospitality",
  },
  {
    id: "beauty-skincare",
    slug: "beauty-skincare",
    name: label("beauty-skincare"),
    icon: "beauty",
    focus: "commerce",
    anonymous: "A beauty and skincare brand",
    description: "Worked on e-commerce operations for a skincare brand and the online shopping experience it offers customers.",
    capabilities: ["E-commerce", "Online retail"],
    relatedProjects: [],
    illustrationAlt: "Frosted serum bottle, cream jar and lotion bottle on a stone surface",
    contactValue: "beauty-skincare",
  },
];

/** The business name when its publication is approved, or during local owner review. */
export function industryBusinessName(industry: Industry) {
  return industry.business && isPublishable(industry.business.disclosure) ? industry.business.name : undefined;
}
