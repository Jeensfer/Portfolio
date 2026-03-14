"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import dynamic from "next/dynamic"

const NeuralNetCanvas = dynamic(() => import("./NeuralNetCanvas"), { ssr: false })

const roles = [
  "AIML Engineer",
  "Python Developer",
  "Data Scientist",
  "Computer Vision Researcher",
  "LLM Fine-Tuner",
]

const codeSnippet = `# Building intelligence, one model at a time
import torch
import numpy as np
from sklearn.pipeline import Pipeline

model = torch.load('pest_detector.pt')
result = model.predict(agri_image)
# accuracy: 94.2% 🌿`

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const timeout = deleting
      ? 40
      : charIndex === currentRole.length
      ? 2000
      : 80

    const timer = setTimeout(() => {
      if (!deleting && charIndex < currentRole.length) {
        setDisplayText(currentRole.slice(0, charIndex + 1))
        setCharIndex((c) => c + 1)
      } else if (!deleting && charIndex === currentRole.length) {
        setDeleting(true)
      } else if (deleting && charIndex > 0) {
        setDisplayText(currentRole.slice(0, charIndex - 1))
        setCharIndex((c) => c - 1)
      } else {
        setDeleting(false)
        setRoleIndex((r) => (r + 1) % roles.length)
      }
    }, timeout)

    return () => clearTimeout(timer)
  }, [charIndex, deleting, roleIndex])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cyber-bg">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30 pointer-events-none" />
      
      {/* Neural net animation */}
      <NeuralNetCanvas />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyber-blue opacity-[0.04] blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-cyber-purple opacity-[0.05] blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyber-green/30 bg-cyber-green/5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
              <span className="text-cyber-green text-xs font-mono">Available for Opportunities</span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-4xl sm:text-5xl xl:text-6xl font-bold font-mono leading-tight mb-4"
            >
              Building{" "}
              <span className="text-cyber-blue text-glow">Intelligent</span>
              <br />
              Systems with{" "}
              <span className="relative">
                <span className="text-cyber-purple">Python</span>
                <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-cyber-purple to-transparent" />
              </span>
              <span className="text-cyber-blue">.</span>
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg sm:text-xl text-cyber-muted font-mono mb-6 min-h-[1.75rem]"
            >
              <span className="text-cyber-blue">&gt;&gt;&gt; </span>
              <span className="text-cyber-text">{displayText}</span>
              <span className="animate-blink text-cyber-blue">_</span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-cyber-muted text-base leading-relaxed mb-8 max-w-lg"
            >
              AIML student crafting intelligent pipelines with{" "}
              <span className="text-cyber-blue">NumPy</span>,{" "}
              <span className="text-cyber-blue">Pandas</span>,{" "}
              <span className="text-cyber-blue">Scikit-learn</span> & deep learning frameworks.
              Turning raw data into real-world intelligence.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="group flex items-center gap-2 px-6 py-3 bg-cyber-blue text-cyber-bg font-mono font-bold text-sm rounded hover:bg-cyber-blue/90 transition-all duration-200 shadow-lg shadow-cyber-blue/20"
              >
                View Projects
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href="https://github.com/Jeensfer"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border border-cyber-border text-cyber-text font-mono text-sm rounded hover:border-cyber-blue hover:text-cyber-blue transition-all duration-200"
              >
                GitHub Profile ↗
              </a>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-8 mt-10"
            >
              {[
                { val: "10+", label: "ML Projects" },
                { val: "5+", label: "Algorithms" },
                { val: "Python", label: "Primary Stack" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-cyber-blue font-mono">{stat.val}</div>
                  <div className="text-xs text-cyber-muted">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: code snippet card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:block"
          >
            <div className="glass rounded-xl cyber-border overflow-hidden animate-float">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-cyber-border bg-cyber-surface/50">
                <span className="w-3 h-3 rounded-full bg-red-500/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-cyber-muted font-mono">model_inference.py</span>
              </div>
              <pre className="p-5 text-sm font-mono text-cyber-text leading-relaxed">
                {codeSnippet.split("\n").map((line, i) => (
                  <div key={i}>
                    {line.startsWith("#") ? (
                      <span className="text-cyber-muted">{line}</span>
                    ) : line.includes("import") ? (
                      <span>
                        <span className="text-cyber-purple">import</span>
                        <span>{line.replace("import", "")}</span>
                      </span>
                    ) : line.includes("=") ? (
                      <span>
                        <span className="text-cyber-blue">{line.split("=")[0]}</span>
                        <span className="text-cyber-text">=</span>
                        <span className="text-cyber-green">{line.split("=").slice(1).join("=")}</span>
                      </span>
                    ) : (
                      <span>{line}</span>
                    )}
                  </div>
                ))}
              </pre>
              {/* Output */}
              <div className="mx-5 mb-5 p-3 rounded border border-cyber-green/20 bg-cyber-green/5">
                <span className="text-cyber-green text-xs font-mono">✓ Inference complete — Pest: Aphid (conf: 0.942)</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-cyber-muted"
        >
          <span className="text-xs font-mono">scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-cyber-blue to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}
