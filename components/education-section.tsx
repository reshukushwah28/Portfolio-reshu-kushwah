"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Calendar, MapPin, Sparkles, Award, ExternalLink, X } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const education = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Lovely Professional University",
    location: "Punjab, India",
    period: "Aug 2023 – Present",
    grade: "CGPA: 7.74",
    current: true,
    color: "from-purple-500 to-violet-500",
    marksheetUrl: null,
  },
  {
    degree: "Intermediate (12th) - CBSE",
    institution: "Saint Vivekanand Senior Secondary Public School",
    location: "Etawah, UP",
    period: "Apr 2022 – Mar 2023",
    grade: "85%",
    current: false,
    color: "from-purple-500 to-blue-500",
    marksheetUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iHnnwVL3vLvbKGpBBMQfhD0KikH9Vp.png",
  },
  {
    degree: "Matriculation (10th) - CBSE",
    institution: "Saint Vivekanand Senior Secondary Public School",
    location: "Etawah, UP",
    period: "Apr 2020 – Mar 2021",
    grade: "80%",
    current: false,
    color: "from-purple-500 to-blue-500",
    marksheetUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HLKqbWTdYeRARdjvYt1IJyCALjBBeT.png",
  },
]

export function EducationSection() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const [selectedMarksheet, setSelectedMarksheet] = useState<string | null>(null)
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
    <>
      <section id="education" ref={sectionRef} className="py-24 px-4 relative">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-4">
              {"class Education {}"}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-mono mb-4">
              <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                Academic Journey
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              My educational path in technology and computer science
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-500/50 to-transparent hidden md:block" />

            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={edu.degree}
                  data-index={index}
                  className={`relative transition-all duration-700 ${
                    visibleCards.has(index)
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 translate-x-8"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-6 w-4 h-4 rounded-full border-4 border-background hidden md:block z-10 bg-gradient-to-r ${edu.color}`}>
                    {edu.current && (
                      <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping opacity-50" />
                    )}
                  </div>

                  <div
                    className={`ml-0 md:ml-20 group relative overflow-hidden rounded-2xl border bg-card/30 backdrop-blur-sm p-6 transition-all duration-300 hover:shadow-lg ${
                      edu.current
                        ? "border-purple-500/50 hover:border-purple-400 hover:shadow-purple-500/20"
                        : "border-purple-500/30 hover:border-purple-500/50"
                    }`}
                  >
                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                    
                    {/* Top accent */}
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${edu.color}`} />

                    {edu.current && (
                      <div className="absolute top-4 right-4 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-purple-400" />
                        <span className="px-3 py-1 text-xs font-medium bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
                          Current
                        </span>
                      </div>
                    )}

                    <div className="flex flex-col lg:flex-row gap-6 relative z-10">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${edu.color} text-white shadow-lg`}>
                          <GraduationCap className="h-6 w-6" />
                        </div>

                        <div className="flex-1">
                          <h3 className="text-xl font-bold font-mono mb-1 text-foreground group-hover:text-purple-300 transition-colors duration-300">
                            {edu.degree}
                          </h3>
                          <p className="text-foreground/80 font-medium mb-3">
                            {edu.institution}
                          </p>

                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4 text-purple-400" />
                              {edu.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4 text-cyan-400" />
                              {edu.period}
                            </div>
                          </div>

                          <div className="mt-4 flex items-center gap-3 flex-wrap">
                            <span
                              className={`px-4 py-2 text-sm font-bold rounded-full bg-gradient-to-r ${edu.color} text-white shadow-lg`}
                            >
                              {edu.grade}
                            </span>
                            {edu.marksheetUrl && (
                              <Button
                                onClick={() => setSelectedMarksheet(edu.marksheetUrl)}
                                variant="outline"
                                size="sm"
                                className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20"
                              >
                                <Award className="w-4 h-4 mr-2" />
                                View Marksheet
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Marksheet Modal */}
      {selectedMarksheet && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedMarksheet(null)}
        >
          <div 
            className="relative max-w-3xl max-h-[90vh] bg-card rounded-2xl border border-purple-500/30 shadow-2xl shadow-purple-500/20 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-purple-500/30 bg-gradient-to-r from-purple-900/50 to-cyan-900/50">
              <h3 className="text-xl font-bold font-mono text-foreground flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-400" />
                Academic Marksheet
              </h3>
              <div className="flex gap-2">
                <a
                  href={selectedMarksheet}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
                <button
                  onClick={() => setSelectedMarksheet(null)}
                  className="p-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-4 overflow-auto max-h-[calc(90vh-80px)]">
              <Image
                src={selectedMarksheet}
                alt="Academic Marksheet"
                width={800}
                height={1000}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
