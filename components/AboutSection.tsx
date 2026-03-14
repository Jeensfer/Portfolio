"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const terminalLines = [
  { prefix: ">>> ", text: "whoami", color: "text-cyber-blue" },
  { prefix: "",    text: "Jeensfer — AIML Student & Developer", color: "text-cyber-text" },
  { prefix: ">>> ", text: "cat about.txt", color: "text-cyber-blue" },
  { prefix: "",    text: "Passionate about building intelligent systems that actually work.", color: "text-cyber-muted" },
  { prefix: ">>> ", text: "cat interests.json", color: "text-cyber-blue" },
  { prefix: "",    text: '{ "deep_tech": true, "consumer_gadgets": "obsessed", "guitar": "casual player 🎸" }', color: "text-cyber-green" },
  { prefix: ">>> ", text: "cat stack.py", color: "text-cyber-blue" },
  { prefix: "",    text: "stack = ['Python', 'PyTorch', 'Scikit-learn', 'LangChain', 'FastAPI']", color: "text-cyber-text" },
  { prefix: ">>> ", text: "echo $CURRENT_STATUS", color: "text-cyber-blue" },
  { prefix: "",    text: "Actively seeking challenging AIML internship / research opportunities.", color: "text-cyber-purple" },
]

const highlights = [
  { emoji: "🧠", label: "Deep Tech",    desc: "Obsessed with understanding how models work at a fundamental level" },
  { emoji: "🎧", label: "Consumer Tech", desc: "Earphones, gadgets, and the Indian tech ecosystem fascinate me" },
  { emoji: "🎸", label: "Guitar",       desc: "Casual player — love unwinding with a few chords after a long training run" },
  { emoji: "📊", label: "Data Stories", desc: "Finding narratives hidden inside numbers is genuinely exciting" },
]

export default function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-purple/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="text-cyber-muted text-sm font-mono mb-2">05 // human behind the models</div>
          <h2 className="text-3xl sm:text-4xl font-bold font-mono">
            <span className="text-cyber-blue">&gt; </span>
            ABOUT_ME
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Terminal card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="glass rounded-xl cyber-border overflow-hidden"
          >
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-cyber-border bg-cyber-surface/50">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-2 text-xs text-cyber-muted font-mono">terminal — jeensfer@portfolio:~</span>
            </div>
            <div className="p-5 font-mono text-sm space-y-1">
              {terminalLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.3 }}
                  className="leading-relaxed"
                >
                  {line.prefix && <span className="text-cyber-green">{line.prefix}</span>}
                  <span className={line.color}>{line.text}</span>
                </motion.div>
              ))}
              {/* Blinking cursor at the end */}
              <div className="text-cyber-green">
                &gt;&gt;&gt; <span className="animate-blink text-cyber-blue">_</span>
              </div>
            </div>
          </motion.div>

          {/* Right side: avatar + highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {/* Avatar */}
            <div className="flex items-center gap-5 mb-8">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center text-2xl font-bold font-mono text-cyber-bg glow-blue">
                  JN
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-cyber-green border-2 border-cyber-bg flex items-center justify-center">
                  <span className="text-xs">✓</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold font-mono text-white">Jeensfer</h3>
                <p className="text-cyber-muted text-sm">B.Tech — AI & ML</p>
                <p className="text-cyber-muted text-xs mt-0.5">India 🇮🇳</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-cyber-muted leading-relaxed mb-8">
              I&apos;m an AIML student who genuinely loves the craft of building models — from cleaning messy CSV files at 2 AM to watching a loss curve finally converge. My focus areas span computer vision, NLP, and building production-grade pipelines with Python.
            </p>
            <p className="text-cyber-muted leading-relaxed mb-8">
              Outside the terminal, I&apos;m a consumer tech enthusiast (especially Indian earphone market trends 👀) and I unwind by playing casual guitar. I believe the best ML engineers are curious humans first.
            </p>

            {/* Highlights grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="p-4 glass rounded-lg border border-cyber-border hover:border-cyber-blue/30 transition-colors"
                >
                  <div className="text-2xl mb-2">{h.emoji}</div>
                  <div className="text-sm font-bold font-mono text-cyber-text mb-1">{h.label}</div>
                  <div className="text-xs text-cyber-muted leading-relaxed">{h.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
