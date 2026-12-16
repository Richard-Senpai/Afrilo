/**
 * PhasePlaceholder — clean editorial stub for upcoming phase routes so
 * navigation links work cleanly with zero 404s during Phase 1 review.
 */

import Link from "next/link";
import { Badge, Container, buttonClasses } from "@/components/ui";

export interface PhasePlaceholderProps {
  phase: string;
  title: string;
  description: string;
}

export function PhasePlaceholder({
  phase,
  title,
  description,
}: PhasePlaceholderProps) {
  return (
    <section className="py-20 lg:py-28">
      <Container size="narrow" className="flex flex-col items-start gap-5">
        <Badge variant="blush">{phase}</Badge>
        <h1 className="font-heading text-4xl font-extrabold text-burgundy sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-black/75">
          {description}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/" className={buttonClasses({ variant: "primary" })}>
            Back to Home
          </Link>
          <Link
            href="/design-system"
            className={buttonClasses({ variant: "outline" })}
          >
            Inspect Design System
          </Link>
        </div>
      </Container>
    </section>
  );
}
