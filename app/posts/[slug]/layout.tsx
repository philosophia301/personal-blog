import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Post Detail - Luxury Blog",
  description: "A beautifully crafted blog post with Arc-inspired design",
}

export default function PostLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
