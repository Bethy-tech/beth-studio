import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Beth Studio Case Study`,
      description: project.summary,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="pb-20 pt-10 sm:pb-28 sm:pt-16">
      <Container>
        <Reveal>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to all work</span>
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="accent">{project.category}</Badge>
                <span className="font-mono text-xs text-ink-muted">
                  {project.client} &bull; {project.year}
                </span>
              </div>

              <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>

              <p className="max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl">
                {project.summary}
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              {project.liveUrl && (
                <Button
                  href={project.liveUrl}
                  external
                  variant="primary"
                  size="md"
                >
                  <span>Visit live case</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-xl shadow-ink/5">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-border bg-surface-elevated p-6"
              >
                <p className="font-serif text-3xl text-ink sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <Reveal>
              <section className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  01 / The Challenge
                </h2>
                <p className="text-base leading-relaxed text-ink sm:text-lg">
                  {project.challenge}
                </p>
              </section>
            </Reveal>

            <Reveal delay={80}>
              <section className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  02 / The Approach
                </h2>
                <p className="text-base leading-relaxed text-ink sm:text-lg">
                  {project.solution}
                </p>
              </section>
            </Reveal>

            <Reveal delay={140}>
              <section className="space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  03 / The Outcome
                </h2>
                <p className="text-base leading-relaxed text-ink sm:text-lg">
                  {project.outcome}
                </p>
              </section>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <Reveal delay={100}>
              <div className="sticky top-28 space-y-6 rounded-3xl border border-border bg-surface-elevated p-7">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                    Deliverables
                  </p>
                  <ul className="mt-4 space-y-3">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border pt-6">
                  <p className="text-sm text-ink-muted">
                    Planning a similar launch?
                  </p>
                  <Button
                    href="/contact"
                    variant="secondary"
                    size="md"
                    className="mt-3 w-full"
                  >
                    <span>Discuss your project</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>

        <nav
          aria-label="Case study pagination"
          className="mt-20 grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/work/${prevProject.slug}`}
            className="group rounded-2xl border border-border bg-surface-elevated p-6 transition-colors hover:border-ink/30"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-muted">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Previous project
            </span>
            <p className="mt-2 font-serif text-2xl text-ink group-hover:text-accent">
              {prevProject.title}
            </p>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group rounded-2xl border border-border bg-surface-elevated p-6 text-right transition-colors hover:border-ink/30"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-muted">
              Next project
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <p className="mt-2 font-serif text-2xl text-ink group-hover:text-accent">
              {nextProject.title}
            </p>
          </Link>
        </nav>
      </Container>
    </article>
  );
}
