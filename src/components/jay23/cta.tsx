import * as React from "react";

import { cn } from "@/lib/utils";
import { Jay23Button } from "@/components/jay23/button";

export interface Jay23CtaProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  description?: string;
  cta: { label: string; href: string };
}

export function Jay23Cta({ title, description, cta, className, ...props }: Jay23CtaProps) {
  return (
    <section className={cn("bg-j23-purple px-6 py-20 text-white md:py-28", className)} {...props}>
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <h2 className="font-j23-heading text-4xl font-bold uppercase leading-[0.95] tracking-j23-heading md:text-6xl">
          {title}
        </h2>
        {description && (
          <p className="mt-5 max-w-xl font-j23-body text-lg font-light leading-relaxed text-white/80">{description}</p>
        )}
        <Jay23Button asChild size="lg" variant="inverse" className="mt-10">
          <a href={cta.href}>{cta.label}</a>
        </Jay23Button>
      </div>
    </section>
  );
}
