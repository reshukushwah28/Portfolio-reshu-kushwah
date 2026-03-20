"use client"

import { useEffect, useState } from "react"
import { Github, Linkedin, Mail, Phone, Download, FileText, ExternalLink, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const roles = [
  "Data Science Enthusiast",
  "Software Engineer",
  "Problem Solver",
  "AI Explorer",
  "Full Stack Developer",
]

export function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [showCVModal, setShowCVModal] = useState(false)

  useEffect(() => {
    const role = roles[currentRole]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < role.length) {
          setDisplayText(role.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setCurrentRole((prev) => (prev + 1) % roles.length)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRole])

  return (
    <>
      <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <div className="inline-block mb-4">
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono">
                  {"<Hello World />"}
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-4 font-mono tracking-tight">
                <span className="text-foreground">I&apos;m </span>
                <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  Reshu
                </span>
              </h1>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-mono">
                <span className="bg-gradient-to-r from-purple-400 to-purple-400 bg-clip-text text-transparent">
                  Kushwah
                </span>
              </h2>
              
              <div className="h-16 flex items-center justify-center lg:justify-start mb-8">
                <span className="text-xl md:text-2xl text-muted-foreground font-mono">
                  {displayText}
                  <span className="animate-pulse text-purple-400">|</span>
                </span>
              </div>

              <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                B.Tech CSE student at Lovely Professional University with passion for 
                <span className="text-purple-400 font-semibold"> Data Science</span>, 
                <span className="text-cyan-400 font-semibold"> Machine Learning</span>, and 
                <span className="text-violet-400 font-semibold"> Problem Solving</span>.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
                <Button
                  onClick={() => setShowCVModal(true)}
                  className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-semibold px-6 py-6 rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  View My CV
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 px-6 py-6 rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <a href="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Generalised_CV%20%285%29-XjliSe7kJZ9jRLC2RcBzSqspEmBi99.pdf" download>
                    <Download className="w-5 h-5 mr-2" />
                    Download CV
                  </a>
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 justify-center lg:justify-start">
                <a
                  href="https://github.com/reshukushwah28"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-xl bg-secondary/50 border border-purple-500/30 hover:border-purple-400 hover:bg-purple-500/20 transition-all duration-300 hover:scale-110"
                >
                  <Github className="w-6 h-6 text-muted-foreground group-hover:text-purple-400 transition-colors" />
                </a>
                <a
                  href="https://www.linkedin.com/in/reshu-kushwah/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 rounded-xl bg-secondary/50 border border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="w-6 h-6 text-muted-foreground group-hover:text-cyan-400 transition-colors" />
                </a>
                <a
                  href="mailto:reshukushwah234@gmail.com"
                  className="group p-3 rounded-xl bg-secondary/50 border border-violet-500/30 hover:border-violet-400 hover:bg-violet-500/20 transition-all duration-300 hover:scale-110"
                >
                  <Mail className="w-6 h-6 text-muted-foreground group-hover:text-violet-400 transition-colors" />
                </a>
                <a
                  href="tel:+918273668410"
                  className="group p-3 rounded-xl bg-secondary/50 border border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110"
                >
                  <Phone className="w-6 h-6 text-muted-foreground group-hover:text-cyan-400 transition-colors" />
                </a>
              </div>
            </div>

            {/* Right side - Profile Image */}
            <div className="flex justify-center order-1 lg:order-2">
              <div className="relative">
                {/* Animated gradient ring */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-500 via-cyan-500 to-violet-500 opacity-75 blur-sm animate-pulse" />
                
                {/* Glowing background */}
                <div className="absolute -inset-6 bg-gradient-to-r from-purple-600/40 via-cyan-600/40 to-violet-600/40 rounded-full blur-3xl animate-pulse" />
                
                {/* Profile image container */}
                <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-2xl shadow-purple-500/30">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-03-09%20095217-T9WdlmFL0iVJz8CkC45HzaxeZGDQsJ.png"
                    alt="Reshu Kushwah"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>

                {/* Floating badges */}
                <div className="absolute -top-2 -right-2 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full text-xs font-bold text-white shadow-lg animate-bounce" style={{ animationDuration: "2s" }}>
                  200+ DSA
                </div>
                <div className="absolute -bottom-2 -left-2 px-3 py-1.5 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full text-xs font-bold text-white shadow-lg animate-bounce" style={{ animationDuration: "2.5s" }}>
                  10+ Projects
                </div>
                <div className="absolute top-1/2 -right-8 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full text-xs font-bold text-white shadow-lg animate-bounce" style={{ animationDuration: "3s" }}>
                  CGPA: 7.74
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-purple-500/50 flex justify-center pt-2">
            <div className="w-1 h-3 bg-purple-400 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* CV Modal */}
      {showCVModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setShowCVModal(false)}>
          <div className="relative w-full max-w-4xl h-[85vh] bg-card rounded-2xl border border-purple-500/30 shadow-2xl shadow-purple-500/20 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b border-purple-500/30 bg-gradient-to-r from-purple-900/50 to-cyan-900/50">
              <h3 className="text-xl font-bold font-mono text-foreground">Reshu Kushwah - CV</h3>
              <div className="flex gap-2">
                <a
                  href="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Generalised_CV%20%285%29-XjliSe7kJZ9jRLC2RcBzSqspEmBi99.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
                <button
                  onClick={() => setShowCVModal(false)}
                  className="p-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <iframe
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Generalised_CV%20%285%29-XjliSe7kJZ9jRLC2RcBzSqspEmBi99.pdf"
              className="w-full h-[calc(100%-60px)]"
              title="Reshu Kushwah CV"
            />
          </div>
        </div>
      )}
    </>
  )
}
