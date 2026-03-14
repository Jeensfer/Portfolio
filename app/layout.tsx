import type { Metadata } from "next"
import { JetBrains_Mono, Inter } from "next/font/google"
import "./globals.css"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500", "600", "700"],
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Jeensfer | AIML Engineer & Data Scientist",
  description:
    "Portfolio of an AIML student specializing in Python-based data science, computer vision, and generative AI. Building intelligent systems with Python, PyTorch, and Scikit-learn.",
  keywords: ["AIML", "Machine Learning", "Python", "Data Science", "Computer Vision", "LLM", "Portfolio"],
  authors: [{ name: "Jeensfer" }],
  openGraph: {
    title: "Jeensfer | AIML Engineer & Data Scientist",
    description: "Building Intelligent Systems with Python.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${jetbrainsMono.variable} ${inter.variable} font-mono bg-cyber-bg text-cyber-text antialiased`}>
        {children}
      </body>
    </html>
  )
}
