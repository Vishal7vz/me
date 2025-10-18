import { Mail, Github } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-20 border-t border-slate-800 mt-20">
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-white">Let's Connect</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
        </div>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="mailto:your-email@example.com"
            className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-slate-950 rounded-lg font-semibold hover:bg-cyan-400 transition-colors"
          >
            <Mail size={20} />
            Email Me
          </a>
          <a
            href="https://github.com/Vishal7vz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-cyan-500 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-500/10 transition-colors"
          >
            <Github size={20} />
            GitHub
          </a>
        </div>

        <div className="flex justify-center gap-6 pt-8">
          <a
            href="https://github.com/Vishal7vz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-cyan-400 transition-colors"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="mailto:your-email@example.com"
            className="text-slate-400 hover:text-cyan-400 transition-colors"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>

        <p className="text-slate-500 text-sm pt-8">© 2025 Vishal Singh. All rights reserved.</p>
      </div>
    </section>
  )
}
