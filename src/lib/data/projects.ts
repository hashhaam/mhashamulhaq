export type ProjectType = "personal" | "client";

type CaseStudy = {
  implemented?: readonly string[];
  engineering?: readonly { title: string; detail: string }[];
  release?: { status: string; detail: string };
  deferred?: readonly string[];
};

type ProjectCapture = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: readonly string[];
  type: ProjectType;
  /** Controls the NDA label on client cards. Defaults to showing it. */
  nda?: boolean;
  image: string;
  imageAlt: string;
  imageCaption?: string;
  heroImage?: ProjectCapture;
  screenshots?: readonly ProjectCapture[];
  github?: string;
  live?: string;
  problem: string;
  role?: string;
  stack: readonly string[];
  outcome?: string;
  caseStudy?: CaseStudy;
};

export const projectsContent = {
  metadata: {
    title: "Projects",
    description:
      "Case studies in commercial software, accounting, billing, and inventory systems, alongside full-stack and AI projects.",
    keywords: ["commercial software", "business systems", "backend case studies", "full-stack projects", "AI projects"],
    socialAlt: "Project case study by M Hasham Ul Haq",
  },
  intro: {
    eyebrow: "Selected work",
    title: "Business software, web products, and applied AI",
    description:
      "Six case studies: three commercial business systems, a virtual try-on mobile app, an event photo finder, and an image-similarity model.",
  },
  featured: {
    eyebrow: "Featured work",
    title: "Software for business operations",
    description:
      "Three client projects covering utility office operations, commercial property billing, and import accounting.",
    cta: "View selected work",
    href: "/projects",
  },
  labels: {
    personal: "Personal project",
    client: "Client project",
    nda: "NDA",
    details: "View case study",
    github: "GitHub",
    live: "Live site",
    back: "Back to projects",
    problem: "Problem",
    role: "My role",
    stack: "Stack",
    outcome: "Outcome",
    screenshot: "Project preview",
    screenshots: "Application screenshots",
    fullSizeImage: "Open full-size image",
    placeholder: "Abstract project placeholder",
    designedThumbnail: "Designed project thumbnail. An illustrative preview, not a screenshot of the running application.",
    aiProject: "AI project",
    implemented: "Delivered workflows",
    engineering: "Engineering decisions",
    release: "Release status",
    deferred: "Deferred scope",
  },
  closing: {
    eyebrow: "Contact",
    title: "Need something similar?",
    cta: "Get in touch",
    href: "/contact",
  },
} as const;

const placeholder = "/projects/project-placeholder.svg";
const utilityMedia = "/projects/utility-operations-suite";
const plazaMedia = "/projects/commercial-plaza-management";
const inventoryMedia = "/projects/import-accounts-inventory";
export const inventoryProjectTitle = "SAHO Accounts & Inventory";

export const projects: readonly Project[] = [
  {
    slug: "utility-operations-suite",
    title: "Vertex Business Suite",
    summary:
      "An accounting, CRM, and office management suite for a utility services business, covering client sites, charges, payments, and reporting.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Windows services"],
    type: "client",
    nda: false,
    image: `${utilityMedia}/thumbnail.webp`,
    imageAlt: "Vertex Business Suite dashboard with sample collections, amounts due, and task activity",
    heroImage: {
      src: `${utilityMedia}/hero.webp`,
      width: 1920,
      height: 960,
      alt: "Operations dashboard showing scheduled amounts, collections, outstanding balances, and task status",
      caption: "Operations dashboard for the fictional Alderline Utility Services, using synthetic financial and client records.",
    },
    screenshots: [
      {
        src: `${utilityMedia}/01-clients.webp`,
        width: 1920,
        height: 1200,
        alt: "Client register showing site counts, billing basis, and balances for fictional clients",
        caption: "The client register brings together sites, billing basis, and balances for each sample account.",
      },
      {
        src: `${utilityMedia}/02-site-charges.webp`,
        width: 1920,
        height: 1200,
        alt: "Site charge record with a utility service line, fictional reference, fee, and billing frequency",
        caption: "A sample site’s Charges tab shows the service reference, fee, and billing frequency.",
      },
      {
        src: `${utilityMedia}/03-payment-schedule.webp`,
        width: 1920,
        height: 1200,
        alt: "Scheduled payments register with due dates, client sites, and service categories",
        caption: "The schedule groups synthetic payment obligations by site, service, and due date.",
      },
      {
        src: `${utilityMedia}/04-tasks.webp`,
        width: 1920,
        height: 1200,
        alt: "Task register with client follow-ups, assignees, due dates, and progress statuses",
        caption: "The task register tracks sample renewals, reconciliation checks, and client follow-ups.",
      },
      {
        src: `${utilityMedia}/05-client-summary.webp`,
        width: 1920,
        height: 1200,
        alt: "Client summary report with billed, received, and overdue amounts for demo accounts",
        caption: "The client summary rolls up payments, balances, and overdue items from the demo ledger.",
      },
      {
        src: `${utilityMedia}/06-invoice.webp`,
        width: 1245,
        height: 1760,
        alt: "Generated utility-services invoice with synthetic site charges, billing periods, and amounts",
        caption: "The application generated this invoice from fictional site charges and sample payment details.",
      },
    ],
    problem:
      "A utility services office needed to track the work and money attached to each client site, from service charges and payment schedules through receipts, invoices, and follow-up. Staff also needed different levels of access to those records and totals.",
    role:
      "Built invoice and receipt screens, role-based masking for financial totals, and audit and recovery tools. Packaged the application for installation and updates as a Windows service.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Tailwind CSS", "shadcn/ui", "Vitest", "WinSW"],
    caseStudy: {
      implemented: [
        "Manage clients, sites, and service lines, with charges and scheduled payments tied to the relevant site.",
        "Record payments, issue receipts and invoices, write off bad debt, and review financial reports.",
        "Assign tasks, receive notifications, and keep documents with the relevant records.",
      ],
      engineering: [
        {
          title: "Integer-pence accounting",
          detail: "Amounts are stored and calculated in pence so schedule totals, payment allocations, and invoices use exact minor units.",
        },
        {
          title: "Access and recovery",
          detail: "Role permissions control access to business records and financial totals. The audit log records changes, and the recycle bin, backups, and restore tools support recovery.",
        },
        {
          title: "Private Windows installation",
          detail: "The application and database run as Windows services on a private LAN. Runtime assets, including fonts used in PDFs, ship with the release for offline use.",
        },
      ],
      release: {
        status: "Client beta · private deployment",
        detail: "The release record shows a client update in November 2026, and the project README describes active beta use on a private network.",
      },
    },
  },
  {
    slug: "commercial-plaza-management",
    title: "Ahmad Hub Manager",
    summary:
      "A commercial property management application that connects units, tenants, and rental agreements with monthly billing and reporting.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "React PDF"],
    type: "client",
    nda: false,
    image: `${plazaMedia}/thumbnail.webp`,
    imageAlt: "Ahmad Hub Manager dashboard showing sample billing and collections totals",
    heroImage: {
      src: `${plazaMedia}/hero.webp`,
      width: 1920,
      height: 960,
      alt: "Property dashboard with billed, cleared and outstanding amounts, billing status, and cash balances",
      caption: "November dashboard for the fictional Juniper Plaza, using synthetic financial records.",
    },
    screenshots: [
      {
        src: `${plazaMedia}/01-unit-management.webp`,
        width: 1920,
        height: 1200,
        alt: "Units list with occupancy totals and filters for floor, unit type, and status",
        caption: "Units by floor, with occupied, vacant, and owner-use spaces in the demo building.",
      },
      {
        src: `${plazaMedia}/02-monthly-billing.webp`,
        width: 1920,
        height: 1200,
        alt: "Monthly billing screen with separate stages for rent and service charges and for electricity",
        caption: "November billing shows draft and finalized rent bills alongside the separate electricity workflow.",
      },
      {
        src: `${plazaMedia}/03-electricity-billing.webp`,
        width: 1920,
        height: 1200,
        alt: "Electricity readings with previous and current meter values, calculated usage, and charges",
        caption: "December billing uses synthetic readings to calculate electricity use and charges for each unit.",
      },
      {
        src: `${plazaMedia}/04-monthly-summary.webp`,
        width: 1920,
        height: 1200,
        alt: "Monthly summary report grouping billed income by type and collections by payment method",
        caption: "The November report groups finalized bills, collections, and expenses from the demo ledger.",
      },
      {
        src: `${plazaMedia}/05-bill-preview.webp`,
        width: 1245,
        height: 1760,
        alt: "Generated electricity bill for a fictional tenant with meter usage, rate, and payment totals",
        caption: "A generated electricity bill shows the readings, charge, and amount due before and after the due date.",
      },
    ],
    problem:
      "A commercial plaza needed monthly bills that reflected which tenants occupied each unit, what each agreement charged, and how much electricity each sub-meter recorded. Staff also needed to see payments and outstanding balances against those bills.",
    role:
      "Implemented electricity bill finalization and PDFs, built reporting workflows for electricity and account statements, and wrote the Windows installation, update, and restore scripts.",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "shadcn/ui", "React PDF", "ExcelJS", "Vitest"],
    caseStudy: {
      implemented: [
        "Manage the building, floors, units, sub-meters, tenants, and rental agreements.",
        "Draft and finalize monthly rent, service-charge, and metered electricity bills, then generate billing documents.",
        "Allocate payments, review tenant ledgers and balances, and use dashboard views and reports for collections and electricity recovery.",
      ],
      engineering: [
        {
          title: "Transactional billing and payments",
          detail: "Domain services handle bill finalization, payment allocation, and their related writes inside database transactions. Amounts are stored and calculated as integer paisa.",
        },
        {
          title: "Independent Windows deployment",
          detail: "The Windows LAN installer provisions a separate database and app configuration, keeping the plaza’s records and settings independent.",
        },
      ],
      release: {
        status: "Core workflows implemented · client go-live unconfirmed",
        detail: "Documentation records a Windows installation, update, and restore rehearsal. The latest recorded milestone adds a setup checklist and go-live settings.",
      },
      deferred: [
        "Opening tenant balances and deposits, along with the full go-live rehearsal, remain deferred.",
      ],
    },
  },
  {
    slug: "import-accounts-inventory",
    title: inventoryProjectTitle,
    summary:
      "An accounting and inventory portal that connects shipping containers and landed costs with stock, sales, payments, and monthly profit and loss.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Vitest"],
    type: "client",
    nda: false,
    image: `${inventoryMedia}/thumbnail.webp`,
    imageAlt: "SAHO Accounts & Inventory dashboard with sample stock, receivables, payables, and recent transactions",
    heroImage: {
      src: `${inventoryMedia}/hero.webp`,
      width: 1920,
      height: 960,
      alt: "Accounts and inventory dashboard showing stock, overdue invoices, and recent transactions",
      caption: "Operations dashboard for the fictional Northfen Housewares, using synthetic stock and financial records.",
    },
    screenshots: [
      {
        src: `${inventoryMedia}/01-landed-cost.webp`,
        width: 1920,
        height: 1200,
        alt: "Shipment cost breakdown with supplier invoices, freight, customs, and delivery charges",
        caption: "The Costs tab breaks a fictional shipment’s total into purchase, freight, customs, and delivery charges.",
      },
      {
        src: `${inventoryMedia}/02-inventory.webp`,
        width: 1920,
        height: 1200,
        alt: "Shipment stock table with quantities sold and remaining, warehouse location, and unit costs",
        caption: "The inventory view shows what sold, what remains, and where the demo stock is held.",
      },
      {
        src: `${inventoryMedia}/03-sale.webp`,
        width: 1920,
        height: 1200,
        alt: "Sales invoice detail with item quantities, payment received, and amount still due",
        caption: "A sample sale traces individual items to the invoice total and partial payment.",
      },
      {
        src: `${inventoryMedia}/04-customer-ledger.webp`,
        width: 1920,
        height: 1200,
        alt: "Customer ledger with an invoice, recorded bank payment, and running balance",
        caption: "The customer ledger shows how a synthetic payment changes the balance owed.",
      },
      {
        src: `${inventoryMedia}/05-profit-and-loss.webp`,
        width: 1920,
        height: 1500,
        alt: "Admin profit-and-loss report showing sales, cost of goods, expenses, and monthly net profit",
        caption: "An authorized demo admin view shows three months of profit and loss using fictional transactions.",
      },
      {
        src: `${inventoryMedia}/06-sales-invoice.webp`,
        width: 1245,
        height: 1760,
        alt: "Generated sales invoice showing product quantities, unit prices, VAT, and a total in pounds",
        caption: "The application generated this invoice for a fictional customer from demo inventory and sale records.",
      },
    ],
    problem:
      "An import and distribution business needed to know what each item cost after shipping and import charges, which stock remained, and how sales and payments flowed into its ledgers and month-end reporting.",
    role:
      "Built the landed-cost calculations and their worked-example tests, implemented monthly profit-and-loss reporting and the audit log viewer, and set up PostgreSQL-backed CI checks.",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "shadcn/ui", "Zod", "Vitest", "GitHub Actions"],
    caseStudy: {
      implemented: [
        "Track containers, items, stock locations, and the per-unit landed cost of imported goods.",
        "Record sales and payments, generate invoices and receipts, and review customer and supplier ledgers.",
        "Review monthly profit and loss with access restricted to authorized roles.",
      ],
      engineering: [
        {
          title: "Costing and financial visibility",
          detail: "Shared decimal calculations allocate shipment costs to individual items. Profit calculations run server-side for authorized users.",
        },
        {
          title: "Audit records and automated verification",
          detail: "The write path validates input, checks permissions, and records the audit entry in the same transaction as the change. GitHub Actions runs unit tests and integration tests against PostgreSQL, then builds the application.",
        },
      ],
      release: {
        status: "Deployment pending",
        detail: "The web-server deployment kit was rehearsed locally. The available records still list VPS rollout, server-side recovery checks, and client testing as pending.",
      },
    },
  },
  {
    slug: "avafit",
    title: "AvaFit",
    summary:
      "An AI virtual try-on mobile app with a brand catalog, wishlist, and multi-angle garment visualization.",
    tags: ["Flutter", "FastAPI", "Firebase", "Computer Vision"],
    type: "personal",
    image: placeholder,
    imageAlt: "AvaFit project preview",
    github: "https://github.com/hashhaam/Avafit-mobile-app",
    problem:
      "Online fashion shopping makes it difficult to judge how an item may look before purchase, especially across different viewing angles.",
    role:
      "Designed and built the final-year project across the mobile experience, backend services, Firebase integration, and computer-vision workflow.",
    stack: ["Flutter", "FastAPI", "Firebase", "Python", "Computer Vision"],
    outcome:
      "A working mobile proof of concept that connects catalog browsing, wishlists, and a multi-angle virtual try-on flow in one product experience.",
  },
  {
    slug: "snapmatch",
    title: "SnapMatch",
    summary:
      "An event photo finder. Photographers upload an event’s photos, and guests find the pictures they appear in by uploading a selfie.",
    tags: ["Python", "Streamlit", "OpenCV", "face_recognition", "SQLite"],
    type: "personal",
    image: placeholder,
    imageAlt: "SnapMatch project preview",
    github: "https://github.com/hashhaam/snapmatch-ai-photo-finder",
    problem:
      "Guests at large events often have to scroll through hundreds of photos to find the few that include them.",
    role:
      "Built the Streamlit app, the SQLite event and photo storage, and the face pipeline. It detects and encodes faces in uploaded event photos, compares them with one or more guest selfies, and retries detection on rotated images.",
    stack: ["Python", "Streamlit", "OpenCV", "face_recognition (dlib)", "SQLite", "Pillow"],
    outcome:
      "A working local application. Photographers create a shareable event code and upload photos. Guests upload selfies, review their matches with an optional blur on other faces, and download them as a ZIP archive. When the face_recognition or InsightFace backends are unavailable, detection falls back to OpenCV Haar cascades.",
  },
  {
    slug: "siamese-network-image-similarity",
    title: "Siamese Network for Image Similarity",
    summary:
      "A Siamese neural network that decides whether two handwritten digit images show the same digit, with an ONNX model and a Streamlit comparison app.",
    tags: ["Python", "TensorFlow", "Keras", "ONNX", "Streamlit"],
    type: "personal",
    image: placeholder,
    imageAlt: "Siamese Network for Image Similarity project preview",
    github: "https://github.com/hashhaam/siamese-network-for-image-similarity",
    problem:
      "Comparing two images directly needs a model that learns a similarity measure instead of predicting from a fixed list of classes. The model also has to be evaluated on data it has never seen.",
    role:
      "Trained a shared CNN encoder with symmetric comparison features on MNIST. Found and removed a train/test leakage bug, chose the decision threshold on validation data, and exported the model to ONNX with Keras/ONNX parity checks.",
    stack: ["Python", "TensorFlow", "Keras", "ONNX Runtime", "NumPy", "Streamlit"],
    outcome:
      "99.08% accuracy on 17,820 balanced pairs built only from the official MNIST test split. The 2.2 MB ONNX model powers a Streamlit app that compares two uploaded digit images. It is trained for isolated digits, not general photographs.",
  },
  {
    slug: "jooblie",
    title: "Jooblie",
    summary:
      "A job platform with authentication, branded transactional email, Supabase data, and a custom-domain setup.",
    tags: ["Next.js", "React", "Supabase", "Resend", "TypeScript"],
    type: "client",
    // Built for a client, but shipped publicly under its own name with an open repo.
    nda: false,
    image: placeholder,
    imageAlt: "Placeholder preview for the Jooblie project",
    github: "https://github.com/hashhaam/Jooblie",
    problem:
      "Job platforms need a trustworthy account flow and dependable communication before listings and applications can feel cohesive.",
    role:
      "Implemented the full-stack application, authentication and data flows, branded transactional email, and production domain configuration.",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Resend"],
    outcome:
      "A coherent platform foundation with account access, persisted product data, and branded email communication ready for continued feature work.",
  },
  {
    slug: "construction-marketing-site",
    title: "Construction company marketing website",
    summary:
      "A conversion-focused company site with structured SEO data, clear service positioning, and lead capture.",
    tags: ["Next.js 14", "Tailwind CSS", "JSON-LD", "Vercel"],
    type: "client",
    image: placeholder,
    imageAlt: "Placeholder preview for an anonymized construction website",
    problem:
      "The company needed a credible web presence that explained its services clearly and turned local search traffic into enquiries.",
    role:
      "Built the responsive marketing experience, lead path, technical SEO structure, and production deployment.",
    stack: ["Next.js 14", "Tailwind CSS", "JSON-LD", "Vercel"],
    outcome:
      "A fast, search-ready marketing site with a focused homepage and a direct route from service discovery to lead capture.",
  },
  {
    slug: "cleaning-services-platform",
    title: "Cleaning services platform",
    summary:
      "A Canadian booking platform with guest checkout, customer dashboards, support tickets, and row-level security.",
    tags: ["Next.js", "Supabase", "RLS", "Booking flows"],
    type: "client",
    image: placeholder,
    imageAlt: "Placeholder preview for an anonymized cleaning platform",
    problem:
      "Customers needed a lower-friction way to book services, manage requests, and get support without forcing every visitor through account creation.",
    role:
      "Implemented the booking journey, guest checkout, authenticated dashboard, support workflow, database policies, and integration logic.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "RLS"],
    outcome:
      "A unified service workflow covering first-time guest bookings through repeat-customer account management and support.",
  },
  {
    slug: "internal-crm-platform",
    title: "Internal CRM and operations platform",
    summary:
      "An operations system for lead assignment, permissions, follow-ups, white-label demos, and mixed infrastructure.",
    tags: ["Next.js", "MongoDB", "VPS", "Vercel"],
    type: "client",
    image: placeholder,
    imageAlt: "Placeholder preview for an anonymized CRM platform",
    problem:
      "The operations team needed clearer lead ownership, controlled access, scheduled follow-ups, and a reusable environment for product demonstrations.",
    role:
      "Built core CRM workflows, role-aware permissions, follow-up tooling, a white-label demo clone, and deployments across VPS and Vercel.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Nginx", "Vercel", "VPS"],
    outcome:
      "A centralized operating workflow that made lead responsibility, follow-up activity, and demo preparation easier to manage.",
  },
  {
    slug: "law-firm-website",
    title: "Law firm website",
    summary:
      "A multi-page legal site with a mega menu, practice-area filtering, searchable articles, and map integration.",
    tags: ["Next.js", "Search", "Content UX", "Maps"],
    type: "client",
    image: placeholder,
    imageAlt: "Placeholder preview for an anonymized law firm website",
    problem:
      "A broad legal service catalogue needed navigation that helped visitors find the right practice area and supporting information quickly.",
    role:
      "Developed the multi-page interface, large navigation system, practice-area filters, blog search, and location integration.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Maps"],
    outcome:
      "A structured legal information experience that makes a dense set of services and articles easier to navigate.",
  },
  {
    slug: "healthcare-staffing-site",
    title: "Healthcare staffing company site",
    summary:
      "A responsive staffing website with multiple service pages and a search-focused technical foundation.",
    tags: ["Next.js 14", "Tailwind CSS v4", "SEO", "Vercel"],
    type: "client",
    image: placeholder,
    imageAlt: "Placeholder preview for an anonymized healthcare staffing site",
    problem:
      "The staffing company needed distinct service paths for employers and candidates without fragmenting its brand or search presence.",
    role:
      "Built the responsive page system, reusable service layouts, on-page SEO structure, and deployment-ready frontend.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS v4", "SEO", "Vercel"],
    outcome:
      "A consistent multi-service site that gives each audience a clear route while preserving maintainable shared components.",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

const featuredSlugs = [
  "utility-operations-suite",
  "commercial-plaza-management",
  "import-accounts-inventory",
] as const;

const selectedSlugs = [
  ...featuredSlugs,
  "avafit",
  "snapmatch",
  "siamese-network-image-similarity",
] as const;

function requireProjectBySlug(slug: string) {
  const project = getProjectBySlug(slug);
  if (!project) {
    throw new Error(`Project is missing from the catalog: ${slug}`);
  }
  return project;
}

export const featuredProjects = featuredSlugs.map(requireProjectBySlug);
export const selectedProjects = selectedSlugs.map(requireProjectBySlug);
