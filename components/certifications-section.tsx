"use client"

import { useEffect, useRef, useState } from "react"
import { Award, Sparkles, Brain, Cloud, BarChart, ExternalLink, Trophy, Target } from "lucide-react"
import { Button } from "@/components/ui/button"

const certifications = [
  {
    title: "Master Generative AI and Generative AI Tools",
    issuer: "Professional Certification",
    date: "Aug 2025",
    icon: Brain,
    color: "from-purple-500 to-violet-500",
    borderColor: "border-purple-500/50",
    description: "Comprehensive training in generative AI technologies and tools",
    link: "https://drive.google.com/file/d/1KYcHfX7PNzH_NbCoTIzOcXdDWlOd8Q_n/view",
    skills: ["ChatGPT", "Prompt Engineering", "AI Tools"],
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    date: "Jun 2025",
    icon: BarChart,
    color: "from-purple-500 to-blue-500",
    borderColor: "border-cyan-500/50",
    description: "Real-world data analytics experience with industry-leading methodologies",
    link: "https://drive.google.com/file/d/1AQAXngytXJWyxNBMYgLUF80XhzLZ6HjK/view",
    skills: ["Data Analysis", "Business Intelligence", "Reporting"],
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL",
    date: "May 2025",
    icon: Cloud,
    color: "from-violet-500 to-purple-500",
    borderColor: "border-violet-500/50",
    description: "Foundations of cloud computing architecture and services",
    link: "https://drive.google.com/file/d/1NJjwBXtlgwRI_yxBa-xu4HMPFFQLoUqw/view",
    skills: ["Cloud Architecture", "AWS", "Virtualization"],
  },
]

const achievements = [
  {
    title: "200+ DSA Problems Solved",
    description: "Practiced on LeetCode and GeeksforGeeks, strengthening algorithmic thinking and problem-solving speed by 40%",
    icon: Target,
    color: "from-purple-500 to-cyan-500",
    link: "https://leetcode.com/u/reshu_kushwah28/",
    linkText: "View LeetCode Profile",
    date: "May 2025",
  },
  {
    title: "7-Day NSS Summer Camp",
    description: "Completed 7-day NSS Summer Camp, contributing 40+ service hours through community initiatives with LPU",
    icon: Trophy,
    color: "from-violet-500 to-purple-500",
    date: "Jun 2024",
  },
]

export function CertificationsSection() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleCards((prev) => new Set([...prev, index]))
          }
        })
      },
      { threshold: 0.1 }
    )

    const cards = sectionRef.current?.querySelectorAll("[data-index]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="certifications" ref={sectionRef} className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-4">
            {"[Certifications]"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Credentials & Achievements
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional certifications and accomplishments that showcase continuous learning
          </p>
        </div>

        {/* Certifications */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {certifications.map((cert, index) => {
            const Icon = cert.icon
            return (
              <div
                key={cert.title}
                data-index={index}
                className={`group relative overflow-hidden rounded-2xl border ${cert.borderColor} bg-card/30 backdrop-blur-sm p-6 transition-all duration-500 hover:scale-105 ${
                  visibleCards.has(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`} />
                
                {/* Top gradient bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color}`} />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${cert.color} text-white shadow-lg shadow-purple-500/20`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <Award className="h-6 w-6 text-purple-400" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold font-mono mb-2 text-foreground group-hover:text-purple-300 transition-colors duration-300">
                    {cert.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4">
                    {cert.description}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-2 py-1 text-xs rounded-full bg-gradient-to-r ${cert.color} bg-opacity-20 text-purple-200 border border-purple-500/30`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between text-sm pt-4 border-t border-purple-500/20">
                    <div>
                      <span className="text-purple-400 font-medium block">{cert.issuer}</span>
                      <span className="text-muted-foreground text-xs">{cert.date}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/20 p-2"
                    >
                      <a href={cert.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-2xl font-bold font-mono text-center mb-8 flex items-center justify-center gap-3">
            <Sparkles className="h-6 w-6 text-cyan-400" />
            <span className="bg-gradient-to-r from-purple-400 to-purple-400 bg-clip-text text-transparent">
              Key Achievements
            </span>
            <Sparkles className="h-6 w-6 text-cyan-400" />
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <div
                  key={achievement.title}
                  data-index={index + certifications.length}
                  className={`group relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-purple-500/5 to-purple-500/5 p-6 transition-all duration-500 hover:border-cyan-500/60 hover:shadow-lg hover:shadow-cyan-500/20 ${
                    visibleCards.has(index + certifications.length)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${(index + certifications.length) * 100}ms` }}
                >
                  {/* Glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`} />

                  <div className="flex items-start gap-4 relative z-10">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${achievement.color} text-white shadow-lg flex-shrink-0`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-bold font-mono bg-gradient-to-r from-purple-400 to-purple-400 bg-clip-text text-transparent">
                          {achievement.title}
                        </h4>
                        <span className="text-xs text-muted-foreground">{achievement.date}</span>
                      </div>
                      <p className="text-muted-foreground text-sm mb-3">
                        {achievement.description}
                      </p>
                      {achievement.link && (
                        <a
                          href={achievement.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors group/link"
                        >
                          {achievement.linkText}
                          <ExternalLink className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
