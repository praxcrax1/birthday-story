import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap transition-opacity duration-[var(--dur-in)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--crimson)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        story: "border-b border-[var(--hairline)] text-[var(--cream)]",
        ghost: "text-[var(--taupe)]",
      },
      size: { default: "px-2", icon: "h-10 w-10 p-0" },
    },
    defaultVariants: { variant: "story", size: "default" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return <Component data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
