import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 whitespace-nowrap",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        success:
          "border-0 bg-[hsl(var(--success-muted))] text-[hsl(var(--success-muted-foreground))] hover:bg-[hsl(var(--success-muted))]",
        warning:
          "border-0 bg-[hsl(var(--warning-muted))] text-[hsl(var(--warning-muted-foreground))] hover:bg-[hsl(var(--warning-muted))]",
        error:
          "border-0 bg-[hsl(var(--error-muted))] text-[hsl(var(--error-muted-foreground))] hover:bg-[hsl(var(--error-muted))]",
        info:
          "border-0 bg-[hsl(var(--info-muted))] text-[hsl(var(--info-muted-foreground))] hover:bg-[hsl(var(--info-muted))]",
        active:
          "border-0 bg-[hsl(var(--active-muted))] text-[hsl(var(--active-muted-foreground))] hover:bg-[hsl(var(--active-muted))]",
        inactive:
          "border-0 bg-[hsl(var(--inactive-muted))] text-[hsl(var(--inactive-muted-foreground))] hover:bg-[hsl(var(--inactive-muted))]",
        pending:
          "border-0 bg-[hsl(var(--pending-muted))] text-[hsl(var(--pending-muted-foreground))] hover:bg-[hsl(var(--pending-muted))]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
