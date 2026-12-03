"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"
import "lenis/dist/lenis.css"

// Site-wide smooth wheel scrolling (Lenis). Runs on the browser's native scroll, so sticky
// elements, keyboard scrolling and the scrollbar keep working. Touch scrolling stays native.
// Lenis disables its smoothing on its own when the visitor asks for reduced motion.
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true, // in-page links (#catalogue, #faq…) glide instead of jumping
      autoToggle: true, // pauses while a modal locks the page (overflow: hidden)
      allowNestedScroll: true, // scrollable lists inside the page scroll natively
      stopInertiaOnNavigate: true, // no leftover glide when an internal link changes page
    })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // A new page opens at its top (or at its #section), as it did before Lenis.
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    const target = window.location.hash ? document.querySelector(window.location.hash) : null
    if (target instanceof HTMLElement) lenis.scrollTo(target, { immediate: true, force: true })
    else lenis.scrollTo(0, { immediate: true, force: true })
  }, [pathname])

  return null
}
