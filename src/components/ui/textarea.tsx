import * as React from "react"
import { cn } from "@/lib/utils"

// A native, uncontrolled textarea in the kit's field look (system.css `.field textarea`).
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn(className) || undefined} {...props} />
}

export { Textarea }
