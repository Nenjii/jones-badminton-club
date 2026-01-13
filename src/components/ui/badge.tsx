import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-all duration-200 overflow-hidden uppercase tracking-wider",
  {
    variants: {
      variant: {
        default:
          "border-volt-400/30 bg-volt-400/20 text-volt-400 [a&]:hover:bg-volt-400/30",
        secondary:
          "border-cyan-400/30 bg-cyan-400/20 text-cyan-400 [a&]:hover:bg-cyan-400/30",
        destructive:
          "border-red-400/30 bg-red-400/20 text-red-400 [a&]:hover:bg-red-400/30 focus-visible:ring-destructive/20",
        outline:
          "border-white/20 text-foreground [a&]:hover:bg-white/10",
        success:
          "border-green-400/30 bg-green-400/20 text-green-400 [a&]:hover:bg-green-400/30",
        warning:
          "border-amber-400/30 bg-amber-400/20 text-amber-400 [a&]:hover:bg-amber-400/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
