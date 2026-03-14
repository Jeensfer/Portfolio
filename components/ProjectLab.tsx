"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import {
  FiGithub, FiExternalLink, FiEye, FiCpu, FiBarChart2
} from "react-icons/fi"

interface Project {
  category: "Computer Vision" | "Generative AI" | "Data Analysis"
  badgeClass: string
  icon: React.ReactNode
  title: string
  subtitle: string
  description: string
  metrics: { label: string; value: string }[]
  tech: string[]
  githubUrl: string
  demoUrl?: string
  gradient: string
}

const projects: Project[] = [
  {
    category: "Computer Vision",
    badgeClass: "badge-cv",
    icon: <FiEye className="w-5 h-5" />,
    title: "AgriVision",
    subtitle: "Crop Pest Detection System",
    description:
      "YOLOv8-powered real-time pest detection model for agricultural fields. Trained on 12K+ annotated crop images, deployed as a FastAPI + Streamlit app enabling farmers to upload field images and receive instant pest identification with treatment recommendations.",
    metrics: [
      { label: "mAP@0.5", value: "94.2%" },
      { label: "Inference", value: "23ms" },
      { label: "Classes", value: "15 pests" },
    ],
    tech: ["YOLOv8", "OpenCV", "FastAPI", "Streamlit", "PyTorch"],
    githubUrl: "https://github.com/Jeensfer",
    gradient: "from-cyber-blue/10 to-transparent",
  },
  {
    category: "Generative AI",
    badgeClass: "badge-genai",
    icon: <FiCpu className="w-5 h-5" />,
    title: "DocuMind",
    subtitle: "RAG-Based Study Chatbot",
    description:
      "Retrieval-Augmented Generation system that ingests academic PDFs, builds a FAISS vector store, and answers student questions with citations. Built with LangChain + GPT-4o. Reduces study time by providing accurate, source-grounded answers from course materials.",
    metrics: [
      { label: "Accuracy", value: "89%" },
      { label: "Response", value: "< 2s" },
      { label: "Docs", value: "500+ pages" },
    ],
    tech: ["LangChain", "FAISS", "GPT-4o", "Python", "Streamlit"],
    githubUrl: "https://github.com/Jeensfer/ChatStudy",
    gradient: "from-cyber-purple/10 to-transparent",
  },
  {
    category: "Data Analysis",
    badgeClass: "badge-data",
    icon: <FiBarChart2 className="w-5 h-5" />,
    title: "EarBuds India",
    subtitle: "Market Pulse & Sentiment Analysis",
    description:
      "End-to-end analysis of the Indian earphone/TWS market using K-Means clustering on consumer review data scraped from Flipkart & Amazon. Uncovered key price-performance segments, brand perception gaps, and emerging trends in the ₹500–₹5000 segment.",
    metrics: [
      { label: "Reviews", value: "25K+" },
      { label: "Clusters", value: "6 segments" },
      { label: "Brands", value: "40+" },
    ],
    tech: ["Pandas", "Scikit-learn", "Matplotlib", "Seaborn", "NLTK"],
    githubUrl:
      "https://github.com/Jeensfer/Implementation-of-K-Means-Clustering-for-Customer-Segmentation",
    gradient: "from-cyber-green/10 to-transparent",
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group relative glass rounded-xl cyber-border overflow-hidden cursor-pointer flex flex-col"
    >
      {/* Top gradient band */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient.replace("from-", "from-").replace("/10", "")}`} />

      <div className="p-6 flex flex-col flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex flex-col gap-2">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-mono ${project.badgeClass}`}>
              {project.icon}
              {project.category}
            </span>
            <h3 className="text-xl font-bold font-mono text-white group-hover:text-cyber-blue transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-cyber-muted">{project.subtitle}</p>
          </div>
          <div className="flex gap-2 ml-4 shrink-0">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 rounded border border-cyber-border text-cyber-muted hover:text-cyber-blue hover:border-cyber-blue transition-all"
              aria-label="GitHub"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 rounded border border-cyber-border text-cyber-muted hover:text-cyber-purple hover:border-cyber-purple transition-all"
                aria-label="Live demo"
              >
                <FiExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-cyber-muted text-sm leading-relaxed mb-5">{project.description}</p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {project.metrics.map((m) => (
            <div key={m.label} className="text-center p-2 rounded bg-cyber-surface/50 border border-cyber-border">
              <div className="text-cyber-blue font-mono font-bold text-sm">{m.value}</div>
              <div className="text-cyber-muted text-xs mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-xs font-mono bg-cyber-surface border border-cyber-border text-cyber-muted group-hover:border-cyber-blue/30 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Bottom CTA */}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex items-center gap-2 text-sm font-mono text-cyber-muted group-hover:text-cyber-blue transition-colors"
        >
          <span className="flex-1 h-px bg-cyber-border group-hover:bg-cyber-blue/40 transition-colors" />
          EXPLORE →
        </a>
      </div>
    </motion.div>
  )
}

export default function ProjectLab() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="projects" className="py-24 px-6 relative">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyber-blue opacity-[0.02] blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="text-cyber-muted text-sm font-mono mb-2">02 // featured work</div>
          <h2 className="text-3xl sm:text-4xl font-bold font-mono animate-glitch">
            <span className="text-cyber-blue">&gt; </span>
            PROJECT_LABORATORY
          </h2>
          <p className="text-cyber-muted mt-3 max-w-xl">
            Real-world ML systems built to solve tangible problems — from fields to chatbots to market intelligence.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* View all link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/Jeensfer"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-cyber-muted hover:text-cyber-blue transition-colors border border-cyber-border hover:border-cyber-blue/40 px-6 py-2.5 rounded"
          >
            <FiGithub className="w-4 h-4" />
            View all repositories on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
