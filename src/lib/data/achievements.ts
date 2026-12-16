type Achievement = {
  id: "ai-society" | "daira-commerce";
  title: string;
  organization: string;
  period: string;
  category?: string;
  description: string;
  era: "2025" | "2026";
};

export const leadership = {
  heading: "Leadership & Recognition",
  items: [
    {
      id: "ai-society",
      title: "President — AI Society",
      organization: "National Textile University",
      period: "2025–2026",
      description: "Served as President of the university's Artificial Intelligence Society, taking on a leadership role alongside his academic and technical journey.",
      era: "2026",
    },
    {
      id: "daira-commerce",
      title: "E-commerce Award — DAIRA ’25",
      organization: "DAIRA ’25, FAST-NUCES",
      period: "2025",
      category: "E-commerce",
      description: "Won an award in the e-commerce category at DAIRA ’25, reflecting his interest in applying technology and digital commerce to business opportunities.",
      era: "2025",
    },
  ] satisfies Achievement[],
} as const;
