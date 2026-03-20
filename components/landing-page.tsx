"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, useSpring, AnimatePresence } from "framer-motion"
import { Sparkles, Brain, Code2, Rocket, ArrowRight, ScanLine, Fingerprint, DoorOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ParticleBackground } from "./particle-background"

interface LandingPageProps {
  onEnter: () => void
}

export function LandingPage({ onEnter }: LandingPageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mounted, setMounted] = useState(false)
  const [textIndex, setTextIndex] = useState(0)
  const [stage, setStage] = useState<"initial" | "opening" | "revealed">("initial")
  const [flashOn, setFlashOn] = useState(false)

  // 3D Profile Effects
  const rotateX = useSpring(0, { stiffness: 60, damping: 20 })
  const rotateY = useSpring(0, { stiffness: 60, damping: 20 })
  const [isHovered, setIsHovered] = useState(false)

  const motivationalTexts = [
    "Driven by Creativity, Built with Passion",
    "Transforming Ideas into Dynamic Digital Experiences",
    "Growth through Continuous Learning and Innovation",
    "Engineering the Future Layer by Layer",
  ]

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      if (stage !== "initial") {
        setTextIndex((prev) => (prev + 1) % motivationalTexts.length)
      }
    }, 4000)
    return () => clearInterval(interval)
  }, [motivationalTexts.length, stage])

  // Setup the door opening animation stage
  const handleOpenDoor = () => {
    setStage("opening")
    setTimeout(() => {
      setFlashOn(true)
      setTimeout(() => setFlashOn(false), 800)
      setStage("revealed")
    }, 1500) // Keep the door open animation, then trigger onEnter logic slightly after
  }

  // Continuous smooth 3D drift when not hovered
  useEffect(() => {
    let driftInterval: NodeJS.Timeout
    if (!isHovered && stage === "revealed") {
      let angle = 0
      driftInterval = setInterval(() => {
        angle += 0.03
        rotateX.set(Math.sin(angle) * 15)
        rotateY.set(Math.cos(angle) * 15)
      }, 50)
    } else if (isHovered) {
      clearInterval(driftInterval!)
    }
    return () => clearInterval(driftInterval!)
  }, [isHovered, stage, rotateX, rotateY])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    setIsHovered(true)
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = (mouseX / width) - 0.5
    const yPct = (mouseY / height) - 0.5
    
    rotateX.set(yPct * -40)
    rotateY.set(xPct * 40)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    rotateX.set(0)
    rotateY.set(0)
  }

  if (!mounted) return null

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden text-white font-sans selection:bg-pink-500/30">
      
      {/* PERFECTLY MATCHING PORTFOLIO BACKGROUND LAYER */}
      <ParticleBackground />

      {/* WHITE FLASH EFFECT OVERLAY */}
      <AnimatePresence>
        {flashOn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed inset-0 bg-white z-[90] pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* 3) THE HERO CONTENT REVEAL (Behind the doors) */}
      <div 
        className={`absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 w-full h-full transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]
          ${stage === "revealed" ? "opacity-100 scale-100" : "opacity-0 scale-90"}
        `}
      >
        <div className="w-full max-w-5xl mt-12 flex flex-col items-center">
            
            {/* Floating background elements for the Hero Area */}
            <div className={`absolute inset-0 pointer-events-none flex justify-center items-center transition-opacity duration-1000 ${stage === 'revealed' ? 'opacity-100 delay-500' : 'opacity-0'}`}>
                <Code2 className="absolute top-[15%] left-[10%] w-10 h-10 text-pink-400/60 animate-[bounce_5s_ease-in-out_infinite]" strokeWidth={1.5} />
                <Brain className="absolute bottom-[20%] right-[15%] w-12 h-12 text-cyan-400/60 animate-[bounce_6s_ease-in-out_infinite_reverse]" strokeWidth={1.5} />
                <Rocket className="absolute top-[25%] right-[12%] w-8 h-8 text-yellow-400/60 animate-[bounce_7s_ease-in-out_infinite]" strokeWidth={1.5} />
            </div>

            {/* Cinematic 3D Rotational Profile */}
            <div className="relative mb-10 group cursor-default" style={{ perspective: 1000 }}>
              
              <AnimatePresence>
                {stage === "revealed" && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
                    className="relative"
                  >
                    {/* Soft glow beneath the image */}
                    <motion.div 
                      animate={{ scale: isHovered ? 1.25 : 1.5 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 bg-cyan-500/20 blur-[60px] rounded-full" 
                    />

                    {/* Float down and up slightly */}
                    <motion.div
                      animate={{ y: [-10, 10, -10] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <motion.div
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        style={{
                          rotateX,
                          rotateY,
                          scale: isHovered ? 1.05 : 1,
                          transformStyle: "preserve-3d",
                        }}
                        transition={{ duration: 0.3 }}
                        className="relative w-44 h-44 md:w-56 md:h-56 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-black cursor-pointer rounded-full z-20"
                      >
                         <div className="w-full h-full px-1 py-1 rounded-full bg-gradient-to-tr from-pink-500 via-violet-500 to-cyan-500 overflow-hidden relative">
                            <div className="w-full h-full rounded-full overflow-hidden relative">
                              {/* The Image */}
                              <Image
                                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-03-09%20095217-T9WdlmFL0iVJz8CkC45HzaxeZGDQsJ.png"
                                alt="Reshu Kushwah"
                                fill
                                className="object-cover"
                                priority
                              />

                              {/* Light sweep effect occasionally */}
                              <div className="absolute inset-0 block bg-gradient-to-tr from-transparent via-white/30 to-transparent animate-light-sweep pointer-events-none" />
                              
                              {/* Soft inner shadow for 3D depth */}
                              <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] rounded-full pointer-events-none" />
                            </div>
                         </div>
                      </motion.div>

                      {/* Vibrant spinning 3D rings (behind the profile picture) */}
                      <motion.div 
                         style={{ rotateX, rotateY }} 
                         className="absolute inset-0 -m-8 pointer-events-none z-10"
                      >
                          <div className="w-full h-full rounded-full border-2 border-t-pink-500 border-r-transparent border-b-cyan-500 border-l-transparent animate-[spin_5s_linear_infinite]" />
                          <div className="absolute inset-0 m-4 rounded-full border-[3px] border-dashed border-yellow-400/50 animate-[spin_8s_linear_infinite_reverse]" />
                      </motion.div>

                      {/* Badges (Float next to image and rotate with it) */}
                      <motion.div 
                        style={{ rotateX, rotateY, z: 50 }} 
                        className="absolute top-4 -right-16 md:-right-20 px-6 py-2 bg-black/50 backdrop-blur-xl border border-pink-500/30 rounded-full text-xs font-bold text-white shadow-2xl animate-[bounce_3s_ease-in-out_infinite] z-30"
                      >
                        <span className="text-pink-400 mr-2 text-sm shadow-pink-500">200+</span> <span>DSA</span>
                      </motion.div>
                      <motion.div 
                        style={{ rotateX, rotateY, z: 50 }} 
                        className="absolute bottom-6 -left-16 md:-left-20 px-6 py-2 bg-black/50 backdrop-blur-xl border border-cyan-500/30 rounded-full text-xs font-bold text-white shadow-2xl animate-[bounce_4s_ease-in-out_infinite_reverse] z-30"
                      >
                        <span className="text-cyan-400 mr-2 text-sm">10+</span> <span>Projects</span>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Vibrant Typography WOW factor */}
            <div className="flex items-center gap-4 mb-6 mt-4">
              <Sparkles className="text-cyan-400 w-5 h-5 animate-pulse" />
              <span className="text-xs md:text-sm font-bold tracking-[0.4em] font-space text-cyan-300 uppercase">
                Welcome To The Future
              </span>
              <Sparkles className="text-cyan-400 w-5 h-5 animate-pulse" />
            </div>

            <h1 className="flex flex-col items-center justify-center text-center w-full mb-6">
              <span className="block text-white/80 font-space text-lg md:text-2xl mb-1 tracking-[0.3em] font-light uppercase">Hello, I'm</span>
              <div className="relative inline-block mt-2">
                {/* Elegant, high-contrast title */}
                <span className="relative font-outfit text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 tracking-tight text-5xl md:text-7xl lg:text-[7rem] font-extrabold drop-shadow-[0_10px_20px_rgba(255,0,127,0.3)]">
                  Reshu Kushwah
                </span>
              </div>
            </h1>

            <div className="h-20 flex items-center justify-center mb-10 w-full max-w-2xl px-8">
              <p 
                key={textIndex}
                className="text-lg md:text-2xl text-cyan-50 font-space font-light tracking-[0.1em] animate-[slideUpFade_0.5s_ease-out_forwards] text-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
              >
                {motivationalTexts[textIndex]}
              </p>
            </div>

            <Button
              onClick={onEnter}
              className="group relative overflow-hidden px-14 py-8 rounded-full bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-cyan-500 text-white border-0 shadow-[0_0_40px_rgba(255,0,127,0.4)] hover:shadow-[0_0_60px_rgba(0,240,255,0.6)] hover:scale-110 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-3 text-lg font-bold tracking-widest uppercase">
                Enter Full Portfolio
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </Button>
        </div>
      </div>

      {/* 4) THE SCI-FI SPLIT DOORS (Overlay that opens on click) */}
      <div 
        className={`absolute inset-0 z-50 flex pointer-events-none transition-opacity duration-500 ${stage === "revealed" ? "opacity-0" : "opacity-100"}`}
      >
        {/* Left Hand Door */}
        <div 
          className={`relative w-1/2 h-full bg-[#05050A]/90 backdrop-blur-2xl border-r border-white/20 shadow-[20px_0_50px_rgba(0,0,0,0.5)] flex items-center justify-end overflow-hidden transition-transform duration-[1500ms] ease-[cubic-bezier(0.8,0,0.2,1)]
            ${stage === "initial" ? "pointer-events-auto" : "pointer-events-none"}
            ${stage !== "initial" ? "-translate-x-full" : "translate-x-0"}
          `}
        >
          {/* Inner glass/glow detailing */}
          <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 via-pink-500 to-cyan-500 opacity-50 shadow-[0_0_20px_rgba(255,0,127,1)]" />
          
          <div className="mr-6 md:mr-10 absolute right-0 text-right w-[400px]">
             <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-l from-white to-transparent tracking-tighter mix-blend-overlay">INIT</h2>
             <div className="w-full h-[2px] bg-gradient-to-l from-pink-500 to-transparent my-4" />
          </div>
        </div>

        {/* Right Hand Door */}
        <div 
          className={`relative w-1/2 h-full bg-[#05050A]/90 backdrop-blur-2xl border-l border-white/20 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] flex items-center justify-start overflow-hidden transition-transform duration-[1500ms] ease-[cubic-bezier(0.8,0,0.2,1)]
            ${stage === "initial" ? "pointer-events-auto" : "pointer-events-none"}
            ${stage !== "initial" ? "translate-x-full" : "translate-x-0"}
          `}
        >
          {/* Inner glass/glow detailing */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 via-pink-500 to-cyan-500 opacity-50 shadow-[0_0_20px_rgba(0,255,255,1)]" />
          
          <div className="ml-6 md:ml-10 absolute left-0 text-left w-[400px]">
             <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-transparent tracking-tighter mix-blend-overlay">IALIZE</h2>
             <div className="w-full h-[2px] bg-gradient-to-r from-cyan-500 to-transparent my-4" />
          </div>
        </div>

        {/* The Action Button inside the seam of the doors */}
        <div 
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] transition-all duration-[800ms]
            ${stage === "opening" ? "scale-[3] opacity-0 blur-xl pointer-events-none" : "scale-100 opacity-100 cursor-pointer pointer-events-auto hover:scale-110"}
          `}
          onClick={handleOpenDoor}
        >
            <div className="relative flex items-center justify-center">
                {/* Massive pulsating glow behind button */}
                <div className="absolute w-32 h-32 bg-gradient-to-br from-pink-600 to-cyan-600 rounded-full blur-[30px] animate-pulse" />
                
                {/* Fingerprint / Touch to Open Button container */}
                <div className="relative w-28 h-28 bg-black border-[3px] border-white/20 rounded-full flex flex-col items-center justify-center gap-2 shadow-[0_0_50px_rgba(255,255,255,0.2)] hover:border-pink-500 hover:shadow-[0_0_60px_rgba(255,0,127,0.6)] transition-all duration-300">
                    <Fingerprint className="w-10 h-10 text-white mix-blend-screen animate-pulse" />
                    <span className="text-[10px] font-bold tracking-[0.3em] font-mono text-cyan-400">TOUCH</span>
                </div>
            </div>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;500;700;800;900&family=Space+Grotesk:wght@300;400;500;700&display=swap');
        
        .font-outfit {
          font-family: 'Outfit', sans-serif;
        }
        .font-space {
          font-family: 'Space Grotesk', sans-serif;
        }
        
        .animate-shine {
          background-size: 200% auto;
          animation: shine 4s linear infinite;
        }

        @keyframes shine {
          to { background-position: 200% center; }
        }

        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-light-sweep {
          animation: light-sweep 6s ease-in-out infinite;
        }

        @keyframes light-sweep {
          0% { transform: translateX(-150%) skewX(-15deg); }
          20%, 100% { transform: translateX(150%) skewX(-15deg); }
        }
      `}</style>
    </div>
  )
}
