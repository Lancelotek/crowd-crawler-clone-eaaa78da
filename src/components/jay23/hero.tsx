import * as React from "react";

import { cn } from "@/lib/utils";
import { Jay23Button } from "@/components/jay23/button";

type Cta = { label: string; href: string };

export interface Jay23HeroProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  /** White part of the h1. */
  title: string;
  /** Purple part of the h1, rendered after the title. */
  accent?: string;
  description?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
}

export function Jay23Hero({
  eyebrow,
  title,
  accent,
  description,
  primaryCta,
  secondaryCta,
  className,
  ...props
}: Jay23HeroProps) {
  return (
    <section className={cn("bg-j23-dark px-6 py-24 text-white md:py-32", className)} {...props}>
      <div className="mx-auto max-w-5xl">
        {eyebrow && (
          <p className="mb-6 font-j23-body text-xs font-bold uppercase tracking-[0.2em] text-j23-purple">{eyebrow}</p>
        )}
        <h1 className="font-j23-heading text-5xl font-bold uppercase leading-[0.95] tracking-j23-heading md:text-7xl">
          {title}
          {accent && <span className="text-j23-purple"> {accent}</span>}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl font-j23-body text-lg font-light leading-relaxed text-white/70">{description}</p>
        )}
        {(primaryCta || secondaryCta) && (
          <div className="mt-10 flex flex-wrap gap-4">
            {primaryCta && (
              <Jay23Button asChild size="lg">
                <a href={primaryCta.href}>{primaryCta.label}</a>
              </Jay23Button>
            )}
            {secondaryCta && (
              <Jay23Button asChild size="lg" variant="outline-light">
                <a href={secondaryCta.href}>{secondaryCta.label}</a>
              </Jay23Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
