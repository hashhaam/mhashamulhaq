import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { seoTheme } from "@/lib/seo";
import { site } from "@/lib/site";

type OpenGraphCardProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export async function createOpenGraphCard({ eyebrow, title, description }: OpenGraphCardProps) {
  const logo = await readFile(join(process.cwd(), "public/images/brand/huh-social.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: seoTheme.background,
        color: seoTheme.text,
        padding: "72px 78px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14, color: seoTheme.accent }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse embeds the local PNG directly. */}
        <img src={logoSrc} width={88} height={35.5} alt="" />
        <div style={{ fontSize: 24, letterSpacing: 2, textTransform: "uppercase" }}>{eyebrow}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ maxWidth: 1040, fontSize: 74, fontWeight: 700, lineHeight: 1.03, letterSpacing: -3 }}>
          {title}
        </div>
        <div style={{ maxWidth: 930, color: seoTheme.muted, fontSize: 30, lineHeight: 1.35 }}>
          {description}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1px solid ${seoTheme.line}`,
          paddingTop: 26,
          fontSize: 24,
        }}
      >
        <div style={{ fontWeight: 600 }}>{site.name}</div>
        <div style={{ color: seoTheme.muted }}>{site.role}</div>
      </div>
    </div>
  );
}
