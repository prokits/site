import * as React from "react"
import { cn } from "@/lib/utils"

// A native, uncontrolled input. Its look is the kit's field (system.css `.field input`: the control
// height, the one small radius, the strong line); system.js validates it and writes its error.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <input type={type} data-slot="input" className={cn(className) || undefined} {...props} />
}

export { Input }
