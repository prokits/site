import * as React from "react"
import { cn } from "@/lib/utils"

// The browser's own select (its own arrow and list, on every device), uncontrolled, in the kit's field
// look (system.css `.field select`). No wrapper and no drawn chevron: one field style on the page.
function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return <select data-slot="native-select" className={cn(className) || undefined} {...props} />
}

function NativeSelectOption(props: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" {...props} />
}

function NativeSelectOptGroup(props: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" {...props} />
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
