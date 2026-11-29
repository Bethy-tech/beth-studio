import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-36">
      <Container className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          404 &mdash; Page Not Found
        </p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-6xl">
          This page slipped off the grid.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-ink-muted">
          The route you requested doesn&apos;t exist or has been archived. Let&apos;s
          bring you back to the studio showcase.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" />
            <span>Return home</span>
          </Button>
          <Button href="/work" variant="outline" size="lg">
            <span>Browse case studies</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
