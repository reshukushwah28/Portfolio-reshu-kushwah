import { Github, Linkedin, Mail, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-purple-500/20 bg-card/20 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">RK</span>
            <span className="text-purple-500/50">|</span>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              Built with <Heart className="w-3 h-3 text-cyan-500 fill-cyan-500" /> & code
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/reshukushwah28"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted-foreground hover:text-purple-400 hover:bg-purple-500/20 transition-all"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/reshu-kushwah/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted-foreground hover:text-cyan-400 hover:bg-cyan-500/20 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:reshukushwah234@gmail.com"
              className="p-2 rounded-lg text-muted-foreground hover:text-violet-400 hover:bg-violet-500/20 transition-all"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} <span className="text-purple-400">Reshu Kushwah</span>. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
