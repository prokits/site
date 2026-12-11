import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"

// shadcn's Button API (variant, size, asChild) over the kit's one button (system.css .btn, the dealt
// look from <html data-buttons>): it emits the kit's classes and nothing else, so the page keeps one
// button style, one height and one radius.
const buttonVariants = cva("", {
  variants: {
    variant: {
      primary: "btn btn--primary",
      secondary: "btn btn--secondary",
      link: "link",
    },
    size: {
      default: "",
      xl: "btn--xl btn--wide",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "default",
  },
})

function Button({
  className,
  variant = "primary",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

export { Button, buttonVariants }
