import type { CSSProperties } from "react";
import { CreditCard, Mail, Network, ScanEye, Server, ShieldCheck, Workflow } from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import {
  siFastapi,
  siFlutter,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siExpress,
  siPrisma,
  siFirebase,
  siJavascript,
  siPython,
  siOpencv,
  siDart,
  siN8n,
  siResend,
  siGithubactions,
  siVitest,
  siShopify,
  siMeta,
  siTiktok,
} from "simple-icons";

const icons: Record<string, SimpleIcon> = {
  "Next.js": siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  FastAPI: siFastapi,
  "Node.js": siNodedotjs,
  Supabase: siSupabase,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Tailwind: siTailwindcss,
  Vercel: siVercel,
  Flutter: siFlutter,
  "Express.js": siExpress,
  "Prisma": siPrisma,
  "Firebase": siFirebase,
  "JavaScript": siJavascript,
  "Tailwind CSS": siTailwindcss,
  "Python": siPython,
  "OpenCV": siOpencv,
  "Dart": siDart,
  "n8n": siN8n,
  "Supabase Auth": siSupabase,
  "Resend": siResend,
  "GitHub Actions": siGithubactions,
  "Vitest": siVitest,
  "Shopify": siShopify,
  "Liquid": siShopify,
  "Meta Pixel": siMeta,
  "Meta Ads": siMeta,
  "TikTok Ads": siTiktok,
};

const symbols = {
  "Computer vision": ScanEye,
  EmailJS: Mail,
  "Role-based access": ShieldCheck,
  "Payment flows": CreditCard,
  "Windows services": Server,
  "VPS deployment": Server,
  DNS: Network,
  "Technical SEO": Workflow,
};

/** Near-black or near-white marks (Next.js, Vercel, Express) follow the theme ink so they stay visible. */
function isNeutral(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  const luminance = (.2126 * r + .7152 * g + .0722 * b) / 255;
  return luminance < .12 || luminance > .92;
}

type StackIconProps = {
  name: string;
  brandColor?: boolean;
};

export function StackIcon({ name, brandColor = false }: StackIconProps) {
  const icon = icons[name];
  if (!icon) {
    const Symbol = symbols[name as keyof typeof symbols];
    return Symbol ? <Symbol className="h-5 w-5" aria-hidden="true" /> : null;
  }

  const style = brandColor && !isNeutral(icon.hex) ? { "--tech-brand": `#${icon.hex}` } as CSSProperties : undefined;
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" style={style}>
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
}
