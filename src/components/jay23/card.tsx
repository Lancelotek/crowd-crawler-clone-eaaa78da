import * as React from "react";

import { cn } from "@/lib/utils";

const Jay23Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("rounded-j23-card border border-j23-text/[0.06] bg-white p-6 text-j23-text font-j23-body", className)}
      {...props}
    />
  ),
);
Jay23Card.displayName = "Jay23Card";

const Jay23CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("font-j23-heading text-2xl font-bold uppercase leading-none tracking-[-0.5px]", className)}
      {...props}
    />
  ),
);
Jay23CardTitle.displayName = "Jay23CardTitle";

const Jay23CardText = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("mt-3 text-sm font-light leading-relaxed text-j23-muted", className)} {...props} />
  ),
);
Jay23CardText.displayName = "Jay23CardText";

export { Jay23Card, Jay23CardTitle, Jay23CardText };
