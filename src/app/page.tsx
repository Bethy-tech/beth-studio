import { projects } from "@/data/projects";
import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AboutPreview } from "@/components/sections/AboutPreview";

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <>
      <Hero />
      <MarqueeStrip />
      <FeaturedWork projects={featuredProjects} />
      <ServicesSection />
      <TestimonialsSection />
      <AboutPreview />
    </>
  );
}
