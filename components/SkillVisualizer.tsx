"use client"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js"
import { Radar } from "react-chartjs-2"

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const skills = [
  { name: "Python",         pct: 95, color: "#00d4ff" },
  { name: "NumPy / Pandas", pct: 92, color: "#00d4ff" },
  { name: "Scikit-learn",   pct: 88, color: "#00d4ff" },
  { name: "PyTorch",        pct: 80, color: "#a855f7" },
  { name: "Computer Vision",pct: 82, color: "#a855f7" },
  { name: "NLP / LLMs",     pct: 78, color: "#a855f7" },
  { name: "FastAPI",        pct: 75, color: "#39ff14" },
  { name: "MLOps / Docker", pct: 70, color: "#39ff14" },
  { name: "SQL / Supabase", pct: 73, color: "#39ff14" },
]

const radarData = {
  labels: ["Python", "NumPy/Pandas", "Scikit-learn", "PyTorch", "CV", "NLP/LLMs", "FastAPI", "MLOps"],
  datasets: [
    {
      label: "Proficiency",
      data: [95, 92, 88, 80, 82, 78, 75, 70],
      borderColor: "#00d4ff",
      backgroundColor: "rgba(0, 212, 255, 0.08)",
      pointBackgroundColor: "#00d4ff",
      pointBorderColor: "#00d4ff",
      pointHoverBackgroundColor: "#a855f7",
      borderWidth: 2,
      pointRadius: 4,
    },
  ],
}

const radarOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx: any) => ` ${ctx.raw}%`,
      },
      backgroundColor: "#111120",
      borderColor: "#1e1e3a",
      borderWidth: 1,
      titleColor: "#00d4ff",
      bodyColor: "#cbd5e1",
    },
  },
  scales: {
    r: {
      angleLines:   { color: "rgba(0, 212, 255, 0.1)" },
      grid:         { color: "rgba(0, 212, 255, 0.08)" },
      pointLabels:  { color: "#94a3b8", font: { family: "JetBrains Mono, monospace", size: 11 } },
      ticks:        { display: false, stepSize: 20 },
      min: 0,
      max: 100,
    },
  },
}

function SkillBar({ skill, visible, index }: { skill: typeof skills[0]; visible: boolean; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="mb-4"
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-mono text-cyber-text">{skill.name}</span>
        <span className="text-xs font-mono text-cyber-muted">{skill.pct}%</span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={visible ? { width: `${skill.pct}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.07, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  )
}

export default function SkillVisualizer() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="skills" className="py-24 px-6 relative bg-cyber-surface/20">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="text-cyber-muted text-sm font-mono mb-2">03 // capabilities</div>
          <h2 className="text-3xl sm:text-4xl font-bold font-mono">
            <span className="text-cyber-blue">&gt; </span>
            SKILL_MATRIX
          </h2>
          <p className="text-cyber-muted mt-3 max-w-xl">
            Proficiency across the full ML stack — from raw data wrangling to model deployment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Radar chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="glass rounded-xl p-6 cyber-border max-w-md mx-auto w-full"
          >
            <div className="text-xs font-mono text-cyber-muted mb-4 text-center">// radar_proficiency.json</div>
            <Radar data={radarData} options={radarOptions as any} />
          </motion.div>

          {/* Bar skills */}
          <div>
            <div className="text-xs font-mono text-cyber-muted mb-6">// horizontal_breakdown</div>
            {skills.map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} visible={inView} index={i} />
            ))}

            {/* Tool badges */}
            <div className="mt-6">
              <div className="text-xs font-mono text-cyber-muted mb-3">// tools & ecosystem</div>
              <div className="flex flex-wrap gap-2">
                {["Git", "Docker", "Jupyter", "Hugging Face", "Streamlit", "LangChain", "FAISS", "PostgreSQL", "Vercel"].map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 text-xs font-mono border border-cyber-border text-cyber-muted rounded-full hover:border-cyber-blue/40 hover:text-cyber-blue transition-colors cursor-default"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
