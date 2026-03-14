import { FiGithub } from "react-icons/fi"

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-cyber-border bg-cyber-bg">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-sm text-cyber-muted">
          <span className="text-cyber-blue">[</span>JEENSFER<span className="text-cyber-blue">]</span>
          {" "}· Built with Next.js & ☕ ·{" "}
          <span className="text-cyber-muted/60">© 2026</span>
        </span>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Jeensfer"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyber-muted hover:text-cyber-blue transition-colors"
            aria-label="GitHub"
          >
            <FiGithub className="w-4 h-4" />
          </a>
          <span className="text-cyber-muted/40 text-xs font-mono">
            // No models were harmed in the making of this portfolio
          </span>
        </div>
      </div>
    </footer>
  )
}
