import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { awards } from "@/data/services";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Bethany Vance, founder of Beth Studio — bridging tactile editorial design with production Next.js engineering.",
};

const principles = [
  {
    title: "Calm over clutter",
    description:
      "Interfaces earn trust when every pixel has a clear purpose. Restraint is our strongest differentiator.",
  },
  {
    title: "Design in the browser",
    description:
      "Typography, responsiveness, and motion behave differently in code than on static canvases, so we prototype early in real React components.",
  },
  {
    title: "Speed is part of the aesthetic",
    description:
      "A 99+ Lighthouse score and sub-second image loads aren't afterthoughts—they make a brand feel crisp and respectful of people's time.",
  },
];

const stack = [
  "Next.js App Router",
  "TypeScript",
  "Tailwind CSS",
  "React Server Components",
  "Figma Tokens",
  "Accessibility (WCAG AA/AAA)",
  "Technical SEO & Schema",
  "Vercel Edge Hosting",
];

export default function AboutPage() {
  return (
    <div className="pb-20 pt-12 sm:pb-28 sm:pt-16">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                About {siteConfig.name}
              </p>
              <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Where architectural restraint meets modern web engineering.
              </h1>
            </Reveal>

            <Reveal delay={80}>
              <div className="space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                <p>
                  After nine years leading product design and front-end
                  architecture for consumer fintech and cultural institutions in
                  San Francisco and Tokyo, {siteConfig.founder} founded{" "}
                  {siteConfig.name} with a straightforward conviction: the best
                  digital experiences are shaped by people who both design and
                  write the code.
                </p>
                <p>
                  Today, the studio partners directly with founders, creative
                  directors, and engineering leads—never handing projects off to
                  junior layers—to build brands and web applications that age
                  gracefully.
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="/contact" variant="primary" size="lg">
                  <span>Work with Beth</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/work" variant="outline" size="lg">
                  <span>Browse case studies</span>
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-xl shadow-ink/5">
                <Image
                  src="/images/beth-portrait.jpg"
                  alt="Bethany Vance in her studio"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120}>
          <section className="mt-24 grid gap-6 md:grid-cols-3">
            {principles.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-border bg-surface-elevated p-8"
              >
                <h2 className="font-serif text-2xl text-ink">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </section>
        </Reveal>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="rounded-3xl border border-border bg-surface-elevated p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Core Toolkit
              </p>
              <h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
                Built on durable, modern foundations.
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {stack.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2.5 text-sm text-ink"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sage" />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <div className="rounded-3xl border border-border bg-surface-elevated p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Selected Honors
              </p>
              <h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
                Industry recognition.
              </h2>
              <ul className="mt-6 divide-y divide-border">
                {awards.map((award) => (
                  <li
                    key={`${award.year}-${award.title}`}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {award.title}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {award.organization} &bull; {award.project}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ink-muted">
                      {award.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
