import type { ReactNode } from "react"

export default function Button({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="max-w-[1280px] mx-auto px-6">
      {children}
    </div>
  )
}