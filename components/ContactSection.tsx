"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { FiGithub, FiLinkedin, FiMail, FiSend, FiCheck } from "react-icons/fi"
import { SiKaggle } from "react-icons/si"

const socials = [
  {
    icon: <FiGithub className="w-5 h-5" />,
    label: "GitHub",
    handle: "@Jeensfer",
    href: "https://github.com/Jeensfer",
    color: "hover:border-cyber-blue hover:text-cyber-blue",
  },
  {
    icon: <SiKaggle className="w-5 h-5" />,
    label: "Kaggle",
    handle: "@Jeensfer",
    href: "https://kaggle.com/jeensfer",
    color: "hover:border-cyber-purple hover:text-cyber-purple",
  },
  {
    icon: <FiLinkedin className="w-5 h-5" />,
    label: "LinkedIn",
    handle: "Jeensfer",
    href: "https://linkedin.com/in/jeensfer",
    color: "hover:border-cyber-green hover:text-cyber-green",
  },
]

export default function ContactSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:jeensfer@example.com?subject=Portfolio Contact from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${encodeURIComponent(form.email)}`
    window.open(mailtoLink)
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="py-24 px-6 relative bg-cyber-surface/10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-blue/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-blue/10 to-transparent" />
      {/* Ambient */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <div className="text-cyber-muted text-sm font-mono mb-2">06 // get in touch</div>
          <h2 className="text-3xl sm:text-4xl font-bold font-mono">
            <span className="text-cyber-blue">&gt; </span>
            CONTACT.init()
          </h2>
          <p className="text-cyber-muted mt-3 max-w-lg mx-auto">
            Have a cool ML project or internship opportunity? Let&apos;s build something together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <div className="text-xs font-mono text-cyber-muted mb-2">// find me at</div>
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1 }}
                className={`flex items-center gap-4 p-4 glass rounded-xl border border-cyber-border transition-all duration-200 group ${s.color}`}
              >
                <span className="text-cyber-muted group-hover:text-inherit transition-colors">{s.icon}</span>
                <div>
                  <div className="font-mono text-sm font-semibold text-cyber-text group-hover:text-inherit transition-colors">
                    {s.label}
                  </div>
                  <div className="text-xs text-cyber-muted">{s.handle}</div>
                </div>
                <span className="ml-auto text-cyber-muted text-xs opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
              </motion.a>
            ))}

            {/* Email link */}
            <motion.a
              href="mailto:jeensfer@example.com"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-4 p-4 glass rounded-xl border border-cyber-border hover:border-cyber-blue hover:text-cyber-blue transition-all group"
            >
              <FiMail className="w-5 h-5 text-cyber-muted group-hover:text-cyber-blue transition-colors" />
              <div>
                <div className="font-mono text-sm font-semibold text-cyber-text group-hover:text-cyber-blue transition-colors">Email</div>
                <div className="text-xs text-cyber-muted">jeensfer@example.com</div>
              </div>
            </motion.a>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 glass rounded-xl cyber-border p-6 space-y-5"
          >
            <div className="text-xs font-mono text-cyber-blue mb-4">// send_message.py</div>

            <div>
              <label className="block text-xs font-mono text-cyber-muted mb-1.5">name: str</label>
              <input
                type="text"
                id="contact-name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="your_name"
                className="w-full bg-cyber-bg border border-cyber-border rounded px-4 py-2.5 font-mono text-sm text-cyber-text placeholder:text-cyber-muted/40 focus:outline-none focus:border-cyber-blue transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-cyber-muted mb-1.5">email: str</label>
              <input
                type="email"
                id="contact-email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full bg-cyber-bg border border-cyber-border rounded px-4 py-2.5 font-mono text-sm text-cyber-text placeholder:text-cyber-muted/40 focus:outline-none focus:border-cyber-blue transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-cyber-muted mb-1.5">message: str</label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Hey Jeensfer, I'd love to collaborate on..."
                className="w-full bg-cyber-bg border border-cyber-border rounded px-4 py-2.5 font-mono text-sm text-cyber-text placeholder:text-cyber-muted/40 focus:outline-none focus:border-cyber-blue transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              id="contact-submit"
              className="w-full flex items-center justify-center gap-2 py-3 bg-cyber-blue text-cyber-bg font-mono font-bold text-sm rounded hover:bg-cyber-blue/90 transition-all duration-200 shadow-lg shadow-cyber-blue/20"
            >
              {sent ? (
                <>
                  <FiCheck className="w-4 h-4" /> Message opened in mail client!
                </>
              ) : (
                <>
                  <FiSend className="w-4 h-4" /> send_message()
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
