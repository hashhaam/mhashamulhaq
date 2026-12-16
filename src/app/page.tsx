import type { Metadata } from "next";
import { HomeMotion } from "@/components/motion/HomeMotion";
import { BusinessProcess } from "@/components/sections/BusinessProcess";
import { ContactCta } from "@/components/sections/ContactCta";
import { Faq } from "@/components/sections/Faq";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { IndustriesPreview } from "@/components/sections/IndustriesPreview";
import { HomeAbout } from "@/components/sections/HomeAbout";
import { Leadership } from "@/components/sections/Leadership";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Testimonials } from "@/components/sections/Testimonials";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import "./home.css";
import "./industries/industries.css";

export const metadata: Metadata = createPageMetadata({
  title: site.seo.title,
  description: site.seo.description,
  path: "/",
  keywords: site.seo.keywords,
  absoluteTitle: true,
});

export default function Home() {
  return (
    <HomeMotion>
      <Hero />
      <Services />
      <FeaturedProjects />
      <IndustriesPreview />
      <BusinessProcess />
      <Skills />
      <HomeAbout />
      <Leadership />
      <Testimonials />
      <Faq />
      <ContactCta />
    </HomeMotion>
  );
}
