import type { Metadata } from "next";
import { site } from "@/lib/site";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  absoluteTitle?: boolean;
  socialImage?: { url: string; alt: string };
};

export const seoTheme = {
  background: "#081415",
  lightBackground: "#F4FAF9",
  surface: "#10201F",
  line: "#294943",
  text: "#EDF9F7",
  muted: "#B3D0CB",
  accent: "#8EE5D9",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
  socialImage = { url: "/opengraph-image", alt: site.seo.openGraph.alt },
}: PageMetadataOptions): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  const image = { ...socialImage, width: 1200, height: 630, type: "image/png" };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      title: socialTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
