import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { FeaturedWork } from "@/components/sections/FeaturedWork";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore case studies across product design, brand identity, and Next.js web engineering by Beth Studio.",
};

export default function WorkPage() {
  return (
    <div className="pt-6 sm:pt-10">
      <FeaturedWork
        projects={projects}
        showViewAll={false}
        eyebrow="Complete Archive"
        title="Case studies in product, brand, and engineering."
        description="Filter by discipline to see how strategy, visual direction, and clean Next.js architecture come together in production."
      />
    </div>
  );
}
