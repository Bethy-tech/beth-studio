import type { Metadata } from "next";
import { Clock, Globe2, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Beth Studio. Book a discovery call or send an inquiry for brand identity, product design, or Next.js engineering.",
};

const faqs = [
  {
    question: "How far in advance should we reach out?",
    answer:
      "Typically 3 to 6 weeks before your ideal kickoff. Because Beth takes on two client partnerships per quarter, early inquiries help reserve dedicated studio bandwidth.",
  },
  {
    question: "Do you work with early-stage teams?",
    answer:
      "Yes. Roughly half of our collaborations are with seed and Series A founders preparing for a flagship launch or rebrand.",
  },
  {
    question: "Can you join an existing engineering workflow?",
    answer:
      "Absolutely. We deliver clean, documented TypeScript & Tailwind pull requests directly in GitHub alongside Figma specs.",
  },
];

export default function ContactPage() {
  return (
    <div className="pb-20 pt-12 sm:pb-28 sm:pt-16">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                New Collaborations
              </p>
              <h1 className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl">
                Let&apos;s shape your next release.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                Share a few details about your goals, timeline, and scope.
                You&apos;ll hear back personally within two business days.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div className="space-y-4 rounded-3xl border border-border bg-surface-elevated p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 text-accent" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm font-medium text-ink hover:text-accent"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Globe2 className="mt-0.5 h-4 w-4 text-accent" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                      Location
                    </p>
                    <p className="text-sm font-medium text-ink">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 text-accent" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                      Availability
                    </p>
                    <p className="text-sm font-medium text-ink">
                      {siteConfig.availability}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                  Common Questions
                </p>
                <div className="space-y-3">
                  {faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-border bg-surface/60 p-5"
                    >
                      <h2 className="text-sm font-medium text-ink">
                        {faq.question}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
}
