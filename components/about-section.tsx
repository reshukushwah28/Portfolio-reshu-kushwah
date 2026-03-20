"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, GraduationCap, Target, Rocket, Code, Sparkles } from "lucide-react"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const stats = [
    { label: "DSA Problems", value: "200+", icon: Target, color: "from-purple-500 to-violet-500" },
    { label: "Projects Built", value: "10+", icon: Rocket, color: "from-purple-500 to-blue-500" },
    { label: "Current CGPA", value: "7.74", icon: GraduationCap, color: "from-violet-500 to-purple-500" },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-4">
            {"/* About */"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Who Am I
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - About Text */}
          <div
            className={`space-y-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="flex items-center gap-2 text-purple-300">
              <MapPin className="h-4 w-4" />
              <span>Punjab, India</span>
            </div>

            <p className="text-lg leading-relaxed text-foreground/90">
              I&apos;m <span className="text-purple-400 font-semibold">Reshu Kushwah</span>, a{" "}
              <span className="text-cyan-400 font-semibold">
                Computer Science student
              </span>{" "}
              at Lovely Professional University passionate about turning data into intelligent solutions.
            </p>

            <p className="text-lg leading-relaxed text-foreground/90">
              My interests lie at the intersection of{" "}
              <span className="text-purple-400 font-semibold">Machine Learning</span>,{" "}
              <span className="text-cyan-400 font-semibold">Data Analytics</span>, and{" "}
              <span className="text-violet-400 font-semibold">Software Engineering</span>, 
              where I enjoy building systems that are both technically robust and practically useful.
            </p>

            <p className="text-lg leading-relaxed text-foreground/90">
              I constantly challenge myself by solving algorithmic problems, experimenting with new tools, 
              and working on projects that push my boundaries as a developer.
            </p>

            <p className="text-lg leading-relaxed text-foreground/90">
              My mission is simple:{" "}
              <span className="text-cyan-400 font-semibold">learn relentlessly</span>,{" "}
              <span className="text-purple-400 font-semibold">build thoughtfully</span>, and{" "}
              <span className="text-cyan-400 font-semibold">create technology that matters</span>.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              {["Data Science", "Machine Learning", "Full Stack", "Python", "Analytics"].map(
                (tag, index) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30 hover:border-purple-400 transition-colors"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Right Column - Stats */}
          <div
            className={`space-y-6 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="grid gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="group relative overflow-hidden rounded-2xl border border-purple-500/30 bg-card/30 backdrop-blur-sm p-6 transition-all duration-300 hover:border-purple-500/60 hover:scale-[1.02]"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                    <div className="relative flex items-center gap-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className={`text-3xl font-bold font-mono bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                          {stat.value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Training Card */}
            <div className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-purple-500/5 to-purple-500/5 p-6">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl" />
              <div className="flex items-center gap-2 mb-3">
                <Code className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold font-mono bg-gradient-to-r from-purple-400 to-purple-400 bg-clip-text text-transparent">
                  Latest Training
                </h3>
              </div>
              <p className="text-foreground font-semibold mb-2">
                Cipher Schools — DSA with Java
              </p>
              <p className="text-sm text-muted-foreground mb-3">
                70-hour structured program covering arrays, linked lists, stacks,
                and graphs with hands-on practice
              </p>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-purple-300">Jun 2025 – Jul 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
