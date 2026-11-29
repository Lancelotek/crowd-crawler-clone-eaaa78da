import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const jay23ButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-j23-pill font-j23-body font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-j23-purple focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-j23-purple text-white hover:bg-j23-purple/90",
        dark: "bg-j23-dark text-white hover:bg-j23-dark/85",
        outline: "border border-j23-text/15 bg-transparent text-j23-text hover:bg-j23-section",
        "outline-light": "border border-white/30 bg-transparent text-white hover:bg-white/10",
        inverse: "bg-white text-j23-purple hover:bg-white/90",
        link: "rounded-none px-0 text-j23-purple underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface Jay23ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof jay23ButtonVariants> {
  asChild?: boolean;
}

const Jay23Button = React.forwardRef<HTMLButtonElement, Jay23ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(jay23ButtonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Jay23Button.displayName = "Jay23Button";

export { Jay23Button, jay23ButtonVariants };
