"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const features = [
  {
    title: "Realistic 3D Rendering",
    description:
      "Experience photorealistic 3D models with advanced lighting and material systems that bring digital objects to life.",
    image: "/dummy1.png", // Replace with actual image
    delay: 0,
  },
  {
    title: "Interactive Experiences",
    description:
      "Engage with immersive interfaces that respond to your touch, creating memorable and intuitive user interactions.",
    image: "/dummy2.png", // Replace with actual image
    delay: 0.2,
  },
  {
    title: "Performance Optimized",
    description:
      "Built with cutting-edge optimization techniques to ensure smooth performance across all devices and platforms.",
    image: "/dummy1.png", // Replace with actual image
    delay: 0.4,
  },
  {
    title: "Cross-Platform Ready",
    description: "Deploy seamlessly across web, mobile, and desktop platforms with consistent quality and performance.",
    image: "/dummy2.png", // Replace with actual image
    delay: 0.6,
  },
]

export function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Powerful Features</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover the advanced capabilities that make our platform the perfect choice for next-generation digital
            experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              transition={{ duration: 0.8, delay: feature.delay }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-48 mb-6 rounded-xl overflow-hidden">
                <Image src={feature.image || "/placeholder.svg"} alt={feature.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
