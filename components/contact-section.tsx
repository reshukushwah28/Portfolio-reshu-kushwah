"use client"

import { useEffect, useRef, useState } from "react"
import { Github, Linkedin, Mail, Phone, Send, ExternalLink, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/reshukushwah28",
    username: "@reshukushwah28",
    color: "from-purple-500 to-violet-500",
    borderColor: "border-purple-500/30",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/reshu-kushwah/",
    username: "Reshu Kushwah",
    color: "from-purple-500 to-blue-500",
    borderColor: "border-cyan-500/30",
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:reshukushwah234@gmail.com",
    username: "reshukushwah234@gmail.com",
    color: "from-violet-500 to-purple-500",
    borderColor: "border-violet-500/30",
  },
  {
    name: "Phone",
    icon: Phone,
    href: "tel:+918273668410",
    username: "+91 8273668410",
    color: "from-purple-500 to-cyan-500",
    borderColor: "border-cyan-500/30",
  },
]

export function ContactSection() {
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

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full text-sm font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-4">
            {"console.log('Contact')"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Let&apos;s Connect
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I&apos;m always open to discussing new opportunities, collaborations, or
            just having a chat about technology and data science
          </p>
        </div>

        <div
          className={`relative overflow-hidden rounded-3xl border border-purple-500/30 bg-card/30 backdrop-blur-sm p-8 md:p-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-cyan-500/5" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

          <div className="relative z-10">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold font-mono bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  Get In Touch
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you have a project in mind, want to discuss data
                  science opportunities, or just want to say hi, I&apos;d love to
                  hear from you!
                </p>

                <div className="space-y-4">
                  {socialLinks.map((link, index) => {
                    const Icon = link.icon
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          link.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className={`group flex items-center gap-4 p-4 rounded-xl border ${link.borderColor} bg-secondary/30 hover:border-purple-400 hover:bg-purple-500/10 transition-all duration-300 ${
                          isVisible
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-8"
                        }`}
                        style={{ transitionDelay: `${index * 100 + 300}ms` }}
                      >
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${link.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-muted-foreground">
                            {link.name}
                          </div>
                          <div className="text-foreground font-medium truncate">
                            {link.username}
                          </div>
                        </div>
                        <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-purple-400 transition-colors duration-300" />
                      </a>
                    )
                  })}
                </div>
              </div>

              {/* CTA */}
              <div
                className={`flex flex-col justify-center items-center text-center p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 transition-all duration-700 delay-500 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div className="p-4 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 text-white mb-6 shadow-lg shadow-purple-500/30">
                  <Send className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold font-mono mb-3 text-foreground">
                  Ready to Start?
                </h3>
                <p className="text-muted-foreground mb-6 flex items-center gap-2">
                  Let&apos;s build something amazing together
                  <Heart className="w-4 h-4 text-cyan-400" />
                </p>
                <Button
                  className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105"
                  asChild
                >
                  <a href="mailto:reshukushwah234@gmail.com">
                    Send Me an Email
                    <Mail className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
