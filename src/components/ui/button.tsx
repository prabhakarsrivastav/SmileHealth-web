import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        outline: "border border-input bg-background",
        secondary: "bg-secondary text-secondary-foreground",
        teal: "bg-[#2B686C] text-white",
        orange: "bg-[#F38821] text-white",
        green: "bg-[#F38821] text-white",
        rainbow: "relative bg-white text-primary shadow-lg",
        ghost: "bg-transparent",
        link: "text-primary underline-offset-4",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    // If rainbow variant, render an extra colored bar element inside the button
    if (variant === "rainbow") {
      return (
        <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
          {props.children}
          <span className="absolute left-0 right-0 bottom-0 h-1 flex overflow-hidden rounded-b-md">
            <span className="w-1/5" style={{ backgroundColor: "#F43F5E" }} />
            <span className="w-1/5" style={{ backgroundColor: "#FB923C" }} />
            <span className="w-1/5" style={{ backgroundColor: "#FCD34D" }} />
            <span className="w-1/5" style={{ backgroundColor: "#34D399" }} />
            <span className="w-1/5" style={{ backgroundColor: "#38BDF8" }} />
          </span>
        </Comp>
      );
    }

    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
