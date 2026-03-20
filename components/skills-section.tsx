"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, Database, BarChart3, Wrench, Users, Brain } from "lucide-react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    color: "from-purple-500 to-violet-500",
    borderColor: "border-purple-500/50",
    glowColor: "shadow-purple-500/20",
    skills: [
      { name: "Python", level: 90 },
      { name: "Java", level: 85 },
      { name: "C/C++", level: 80 },
      { name: "JavaScript", level: 85 },
      { name: "SQL", level: 88 },
      { name: "HTML/CSS", level: 90 },
    ],
  },
  {
    title: "Data Science",
    icon: Brain,
    color: "from-purple-500 to-blue-500",
    borderColor: "border-cyan-500/50",
    glowColor: "shadow-cyan-500/20",
    skills: [
      { name: "Pandas", level: 92 },
      { name: "NumPy", level: 90 },
      { name: "Scikit-learn", level: 85 },
      { name: "Seaborn", level: 82 },
      { name: "XGBoost", level: 78 },
      { name: "LightGBM", level: 75 },
    ],
  },
  {
    title: "Visualization",
    icon: BarChart3,
    color: "from-violet-500 to-purple-500",
    borderColor: "border-violet-500/50",
    glowColor: "shadow-violet-500/20",
    skills: [
      { name: "Matplotlib", level: 88 },
      { name: "Tableau", level: 82 },
      { name: "Power BI", level: 85 },
      { name: "MS Excel", level: 90 },
      { name: "Plotly", level: 80 },
      { name: "Streamlit", level: 85 },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    color: "from-purple-500 to-cyan-500",
    borderColor: "border-cyan-500/50",
    glowColor: "shadow-cyan-500/20",
    skills: [
      { name: "Git", level: 88 },
      { name: "Jupyter", level: 92 },
      { name: "Google Colab", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "SHAP", level: 75 },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    color: "from-indigo-500 to-violet-500",
    borderColor: "border-indigo-500/50",
    glowColor: "shadow-indigo-500/20",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "PostgreSQL", level: 78 },
      { name: "MongoDB", level: 70 },
      { name: "SQL Server", level: 75 },
    ],
  },
  {
    title: "Soft Skills",
    icon: Users,
    color: "from-blue-500 to-cyan-500",
    borderColor: "border-blue-500/50",
    glowColor: "shadow-blue-500/20",
    skills: [
      { name: "Leadership", level: 90 },
      { name: "Problem-Solving", level: 95 },
      { name: "Communication", level: 88 },
      { name: "Adaptability", level: 92 },
      { name: "Decision Making", level: 85 },
    ],
  },
]

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), delay)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [level, delay])

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs font-mono text-purple-300">{level}%</span>
      </div>
      <div className="h-2.5 bg-secondary/50 rounded-full overflow-hidden border border-purple-500/20">
        <div
          className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000 ease-out relative`}
          style={{ width: `${width}%` }}
        >
          <div className="absolute inset-0 bg-white/20 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export function SkillsSection() {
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
    <section id="skills" ref={sectionRef} className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-4">
            {"<Skills />"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Technical Arsenal
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit spanning programming, data science, visualization, and beyond.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                data-index={categoryIndex}
                className={`group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border ${category.borderColor} hover:border-opacity-100 transition-all duration-500 hover:scale-[1.02] shadow-lg ${category.glowColor} hover:shadow-xl ${
                  visibleCards.has(categoryIndex)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${categoryIndex * 100}ms` }}
              >
                {/* Glow effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Header */}
                <div className="flex items-center gap-3 mb-6 relative">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold font-mono text-foreground">{category.title}</h3>
                </div>

                {/* Skills */}
                <div className="space-y-4 relative">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={category.color}
                      delay={categoryIndex * 100 + skillIndex * 50}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Languages", value: "6+", color: "from-purple-500 to-violet-500" },
            { label: "Tools", value: "15+", color: "from-purple-500 to-blue-500" },
            { label: "DSA Problems", value: "200+", color: "from-violet-500 to-purple-500" },
            { label: "Projects", value: "5+", color: "from-purple-500 to-cyan-500" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-purple-500/30 text-center group hover:scale-105 transition-transform duration-300"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              <div className={`text-4xl font-bold font-mono bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
