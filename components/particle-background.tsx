"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  color: string
  pulsePhase: number
}

const colors = [
  "168, 85, 247",   // Purple
  "236, 72, 153",   // Pink
  "139, 92, 246",   // Violet
  "217, 70, 239",   // Fuchsia
  "59, 130, 246",   // Blue
  "6, 182, 212",    // Cyan
]

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const animationRef = useRef<number>(0)
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Initialize particles with more variety
    const particleCount = Math.min(100, Math.floor((window.innerWidth * window.innerHeight) / 12000))
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      size: Math.random() * 4 + 2,
      opacity: Math.random() * 0.7 + 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
      pulsePhase: Math.random() * Math.PI * 2,
    }))

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener("mousemove", handleMouseMove)

    const animate = () => {
      timeRef.current += 0.02
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((particle, i) => {
        // Update position with slight wave motion
        particle.x += particle.vx + Math.sin(timeRef.current + particle.pulsePhase) * 0.1
        particle.y += particle.vy + Math.cos(timeRef.current + particle.pulsePhase) * 0.1

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        // Pulsing opacity
        const pulsingOpacity = particle.opacity * (0.7 + 0.3 * Math.sin(timeRef.current * 2 + particle.pulsePhase))

        // Draw particle with enhanced glow
        ctx.save()
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * (1 + 0.2 * Math.sin(timeRef.current + particle.pulsePhase)), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${particle.color}, ${pulsingOpacity})`
        ctx.shadowBlur = 25
        ctx.shadowColor = `rgba(${particle.color}, 0.9)`
        ctx.fill()
        ctx.restore()

        // Connect nearby particles with gradient lines
        particlesRef.current.slice(i + 1).forEach((other) => {
          const dx = particle.x - other.x
          const dy = particle.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            const gradient = ctx.createLinearGradient(particle.x, particle.y, other.x, other.y)
            const lineOpacity = 0.3 * (1 - distance / 150)
            gradient.addColorStop(0, `rgba(${particle.color}, ${lineOpacity})`)
            gradient.addColorStop(0.5, `rgba(255, 255, 255, ${lineOpacity * 0.3})`)
            gradient.addColorStop(1, `rgba(${other.color}, ${lineOpacity})`)
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = gradient
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        })

        // Mouse interaction - particles flee from cursor
        const mdx = particle.x - mouseRef.current.x
        const mdy = particle.y - mouseRef.current.y
        const mouseDistance = Math.sqrt(mdx * mdx + mdy * mdy)

        if (mouseDistance < 200) {
          const force = (200 - mouseDistance) / 200
          particle.x += (mdx / mouseDistance) * force * 3
          particle.y += (mdy / mouseDistance) * force * 3
        }
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      />
      {/* Enhanced, Futuristic Dynamic Backgrounds synced with Landing Page */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        {/* Layer 1: Giant Animated Gradients */}
        <div className="absolute -top-1/4 -left-1/4 w-[80vw] h-[80vw] bg-purple-600/30 rounded-full blur-[150px] mix-blend-screen animate-[spin_20s_linear_infinite]" />
        <div className="absolute -bottom-1/4 right-0 w-[70vw] h-[70vw] bg-cyan-600/30 rounded-full blur-[130px] mix-blend-screen animate-[spin_15s_linear_infinite_reverse]" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] bg-violet-700/20 rounded-full blur-[200px] animate-pulse" />

        {/* Layer 2: Futuristic Highlights */}
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/25 rounded-full blur-[100px] mix-blend-plus-lighter animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/25 rounded-full blur-[120px] mix-blend-plus-lighter animate-[bounce_10s_ease-in-out_infinite]" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-[60%] right-[10%] w-[350px] h-[350px] bg-blue-500/20 rounded-full blur-[90px] mix-blend-screen animate-pulse" style={{ animationDelay: "2.5s" }} />

        {/* Ambient Overlay to deepen the "space" feel */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background/90 z-0 pointer-events-none" />
      </div>
    </>
  )
}
