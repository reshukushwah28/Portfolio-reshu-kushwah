"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Github, Brain, BarChart, Wind, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Obesity Intelligence Platform",
    description:
      "Built a dual-engine AI platform classifying 7 obesity risk levels and predicting healthy weight with 92% accuracy. Engineered an automated ML pipeline evaluating 4+ models and improving model selection efficiency by 40%.",
    highlights: [
      { label: "92%", desc: "Accuracy" },
      { label: "7", desc: "Risk Levels" },
      { label: "40%", desc: "Efficiency Gain" },
      { label: "4+", desc: "ML Models" },
    ],
    tech: ["Python", "Scikit-learn", "XGBoost", "LightGBM", "Pandas", "SHAP", "Streamlit", "Plotly"],
    icon: Brain,
    date: "Jan 2026 – Feb 2026",
    github: "https://github.com/reshukushwah28/-Obesity-Intelligence-Platform",
    liveDemo: "https://obesity-classification-wqnc.onrender.com/",
    color: "from-purple-500 to-violet-500",
    borderColor: "border-purple-500/50",
  },
  {
    title: "Public Libraries Dashboard",
    description:
      "Centralized 500+ library records into a single interactive digital dashboard. Visualized 15+ KPIs using Python and Power BI. Improved data accessibility by 60% with filtering and geo-mapping features.",
    highlights: [
      { label: "500+", desc: "Records" },
      { label: "15+", desc: "KPIs" },
      { label: "60%", desc: "Accessibility" },
      { label: "Real-time", desc: "Mapping" },
    ],
    tech: ["Python", "Power BI", "Excel", "SQL", "Data Visualization"],
    icon: BarChart,
    date: "Mar 2025 – Apr 2025",
    github: "https://github.com/reshukushwah28/Public-libraries-dashbard-",
    liveDemo: "https://app.powerbi.com/groups/me/reports/a6dbcfcb-8e28-4569-b357-c8b3b5b2f699?ctid=e14e73eb-5251-4388-8d67-8f9f2e2d5a46&pbi_source=linkShare",
    color: "from-purple-500 to-blue-500",
    borderColor: "border-cyan-500/50",
  },
  {
    title: "Air Quality Dashboard",
    description:
      "Analyzed 1,000+ hourly sensor records to detect pollution trends. Built a Streamlit app with 5+ interactive charts for pollutant levels. Delivered 95% accurate real-time insights for public health awareness.",
    highlights: [
      { label: "1000+", desc: "Records" },
      { label: "95%", desc: "Accuracy" },
      { label: "5+", desc: "Charts" },
      { label: "Live", desc: "Insights" },
    ],
    tech: ["Python", "Streamlit", "Pandas", "Matplotlib", "Plotly", "NumPy"],
    icon: Wind,
    date: "Jan 2025 – Feb 2025",
    github: "https://github.com/reshukushwah28/air-quality-dashboard-python",
    liveDemo: "https://github.com/reshukushwah28/air-quality-dashboard-python",
    color: "from-violet-500 to-purple-500",
    borderColor: "border-violet-500/50",
  },
]

export function ProjectsSection() {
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
    <section id="projects" ref={sectionRef} className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-4">
            {"{ Projects }"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Featured Work
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Data-driven solutions that solve real-world problems with cutting-edge technology
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <div
                key={project.title}
                data-index={index}
                className={`group relative overflow-hidden rounded-3xl border ${project.borderColor} bg-card/30 backdrop-blur-sm transition-all duration-700 hover:scale-[1.01] ${
                  visibleCards.has(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Top accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color}`} />

                <div className="relative z-10 p-8 md:p-10">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className={`p-4 rounded-2xl bg-gradient-to-br ${project.color} text-white shadow-lg shadow-purple-500/20`}>
                        <Icon className="h-10 w-10" />
                      </div>
                    </div>

                    <div className="flex-1 space-y-6">
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl md:text-3xl font-bold font-mono text-foreground group-hover:text-purple-300 transition-colors duration-300">
                            {project.title}
                          </h3>
                          <Sparkles className="w-5 h-5 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className="text-sm text-purple-300 font-mono px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                          {project.date}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {project.description}
                      </p>

                      {/* Highlights - Key Metrics */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {project.highlights.map((highlight, i) => (
                          <div
                            key={i}
                            className="text-center p-4 rounded-xl bg-secondary/80 border border-purple-500/40 group-hover:border-purple-400 transition-colors"
                          >
                            <div className="text-2xl font-bold font-mono text-white">
                              {highlight.label}
                            </div>
                            <div className="text-sm text-purple-200 mt-1 font-medium">{highlight.desc}</div>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 text-sm bg-secondary/50 text-purple-200 rounded-lg border border-purple-500/30 hover:border-purple-500/60 hover:bg-purple-500/20 transition-all cursor-default"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-4 pt-2">
                        <Button
                          className={`bg-gradient-to-r ${project.color} text-white font-semibold px-6 py-5 rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all duration-300 hover:scale-105`}
                          asChild
                        >
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="h-5 w-5 mr-2" />
                            View Code
                          </a>
                        </Button>
                        <Button
                          variant="outline"
                          className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 px-6 py-5 rounded-xl transition-all duration-300 hover:scale-105"
                          asChild
                        >
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-5 w-5 mr-2" />
                            Live Demo
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
