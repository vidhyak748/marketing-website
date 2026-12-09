import * as React from "react"
import { cn } from "@/lib/utils"

/** Shared page gutter so header, hero and later sections align on the same edges. */
function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full max-w-[120rem] px-5 md:px-8 lg:px-12", className)}
      {...props}
    />
  )
}

export { Container }
