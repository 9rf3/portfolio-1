"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"

const statements = [
  "Full-stack TypeScript developer.",
  "Four years of building for the web.",
  "Frontend to backend, end to end.",
  "Auth, databases, roles, dashboards.",
  "Modern apps with interactive logic.",
]

const education = [
  {
    label: "UNIVERSITY",
    name: "Westminster International University in Tashkent",
    detail: "INFORMATION TECHNOLOGY",
  },
  {
    label: "ACADEMY",
    name: "Monday IT Academy",
    detail: "JAVASCRIPT & WEB DEVELOPMENT",
  },
  {
    label: "ACADEMY",
    name: "IT Force Academy",
    detail: "PYTHON & PROGRAMMING FUNDAMENTALS",
  },
]

export function About() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"])
  const smoothX = useSpring(x, { stiffness: 100, damping: 30 })

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden md:py-0">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-8 md:px-12 mb-0 py-20"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground mb-4">03 — ABOUT</p>
        <h2 className="font-sans text-3xl md:text-5xl font-light italic">About Me</h2>
      </motion.div>

      {/* Horizontal Scroll Container */}
      <div className="relative flex items-center overflow-hidden py-0 gap-0 h-16">
        <motion.div style={{ x: smoothX }} className="flex gap-16 md:gap-24 px-8 md:px-12 whitespace-nowrap">
          {statements.map((statement, index) => (
            <motion.p
              key={index}
              className="text-4xl md:text-6xl lg:text-7xl font-sans font-light tracking-tight text-white/90"
              style={{
                WebkitTextStroke: index % 2 === 0 ? "none" : "1px rgba(255,255,255,0.3)",
                color: index % 2 === 0 ? "inherit" : "transparent",
              }}
            >
              {statement}
            </motion.p>
          ))}
        </motion.div>
      </div>

      {/* Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="mt-16 mx-8 md:mx-12 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent origin-left"
      />

      {/* Education */}
      <div className="px-8 md:px-12 mt-16 pb-24 md:pb-32 grid gap-10 md:grid-cols-3 md:gap-8">
        {education.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="min-w-0 border-t border-white/10 pt-6"
          >
            <p className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground mb-4">{item.label}</p>
            <h3 className="font-sans text-xl md:text-2xl font-light tracking-tight text-balance">{item.name}</h3>
            <p className="font-mono text-xs tracking-widest text-muted-foreground mt-3 break-words">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
