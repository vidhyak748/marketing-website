import * as React from "react"
import { cn } from "@/lib/utils"

/** Shared page gutter so header, hero and later sections align on the same edges. */
function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full max-w-[120rem] px-7 md:px-12 lg:px-20 xl:px-40", className)}
      {...props}
    />
  )
}

export { Container }
