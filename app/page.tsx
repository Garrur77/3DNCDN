"use client"

import { Hero } from "@/components/Hero"
import { VideoSection } from "@/components/VideoSection"
import { Features } from "@/components/Features"
import { Testimonials } from "@/components/Testimonials"
import { Footer } from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <VideoSection />
      <Features />
      <Testimonials />
      <Footer />
    </main>
  )
}
