"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { FiExternalLink, FiMaximize2 } from "react-icons/fi"

const demos = [
  {
    id: "agrivision",
    title: "AgriVision — Pest Detector",
    description: "Upload a crop image and the YOLOv8 model will identify pests in real-time.",
    tech: "Streamlit",
    url: "https://share.streamlit.io",
    placeholder: "// Streamlit demo — connect your deployed app URL",
    color: "cyber-blue",
  },
  {
    id: "documind",
    title: "DocuMind — RAG Chatbot",
    description: "Chat with your study PDFs. Powered by LangChain + GPT-4o + FAISS vector search.",
    tech: "Gradio",
    url: "https://huggingface.co/spaces",
    placeholder: "// Gradio space — embed your Hugging Face Space URL",
    color: "cyber-purple",
  },
]

export default function LiveDemoSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [active, setActive] = useState<string | null>(null)

  return (
    <section id="demos" className="py-24 px-6 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-blue/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="text-cyber-muted text-sm font-mono mb-2">04 // live interaction</div>
          <h2 className="text-3xl sm:text-4xl font-bold font-mono">
            <span className="text-cyber-blue">&gt; </span>
            LIVE_DEMO_LAB
          </h2>
          <p className="text-cyber-muted mt-3 max-w-2xl">
            Test the models directly in your browser. No API key needed — just interact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {demos.map((demo, i) => (
            <motion.div
              key={demo.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="glass rounded-xl cyber-border overflow-hidden flex flex-col"
            >
              {/* Card header */}
              <div className="p-5 border-b border-cyber-border">
                <div className="flex items-start justify-between">
                  <div>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded border border-${demo.color}/30 text-${demo.color} bg-${demo.color}/5`}>
                      {demo.tech}
                    </span>
                    <h3 className="text-lg font-bold font-mono text-white mt-2">{demo.title}</h3>
                    <p className="text-cyber-muted text-sm mt-1">{demo.description}</p>
                  </div>
                  <a
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-4 p-2 rounded border border-cyber-border hover:border-cyber-blue/40 text-cyber-muted hover:text-cyber-blue transition-all shrink-0"
                    title="Open in full screen"
                  >
                    <FiMaximize2 className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* iframe embed placeholder */}
              <div className="relative bg-cyber-bg min-h-[340px] flex items-center justify-center">
                {/* Realistic fake terminal/IDE placeholder */}
                <div className="text-center px-8">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-dashed border-cyber-blue/30 flex items-center justify-center">
                    <FiExternalLink className="w-7 h-7 text-cyber-blue/50" />
                  </div>
                  <p className="text-cyber-muted text-sm font-mono mb-2">{demo.placeholder}</p>
                  <p className="text-cyber-muted/60 text-xs font-mono">
                    Deploy your Streamlit / Gradio app and paste the URL here
                  </p>
                  <a
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 px-4 py-2 border border-cyber-blue/30 text-cyber-blue text-xs font-mono rounded hover:bg-cyber-blue/10 transition-all"
                  >
                    <FiExternalLink className="w-3 h-3" />
                    Open {demo.tech} App ↗
                  </a>
                </div>
                {/* Scan line overlay */}
                <div className="absolute inset-0 scanlines pointer-events-none opacity-30" />
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-cyber-border flex items-center justify-between">
                <span className="text-xs font-mono text-cyber-muted">
                  <span className="text-cyber-green">●</span> Hosted on {demo.tech === "Streamlit" ? "Streamlit Cloud" : "Hugging Face Spaces"}
                </span>
                <a
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-cyber-muted hover:text-cyber-blue transition-colors"
                >
                  ↗ view source
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* How to embed guide */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 glass rounded-xl cyber-border p-6"
        >
          <div className="text-xs font-mono text-cyber-blue mb-3">// how_to_embed.md</div>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            {[
              { step: "01", title: "Deploy your app", desc: "Push your Streamlit / Gradio app to Streamlit Cloud or Hugging Face Spaces" },
              { step: "02", title: "Copy the URL", desc: "Get the public share URL from your deployed app dashboard" },
              { step: "03", title: "Update the config", desc: "Replace the placeholder URL in LiveDemoSection.tsx and redeploy" },
            ].map((s) => (
              <div key={s.step} className="flex gap-3">
                <span className="text-cyber-blue font-mono text-2xl font-bold opacity-40">{s.step}</span>
                <div>
                  <div className="text-cyber-text font-mono text-sm font-semibold">{s.title}</div>
                  <div className="text-cyber-muted text-xs mt-1 leading-relaxed">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
