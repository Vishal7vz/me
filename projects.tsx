import { ExternalLink, Github } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "MindfulMe",
      description:
        "A mental health and wellness application with mood tracking, journaling, and AI therapist features.",
      tags: ["React", "Next.js", "AI", "Mental Health"],
      links: {
        live: "https://effulgent-kashata-d11f9d.netlify.app/",
        github: "https://github.com/Vishal7vz",
      },
    },
    {
      title: "Portfolio Website",
      description: "A modern, responsive portfolio showcasing my projects and skills with smooth animations.",
      tags: ["Next.js", "Tailwind CSS", "TypeScript"],
      links: {
        live: "https://gleeful-pika-d28ef4.netlify.app/",
        github: "https://github.com/Vishal7vz/portfolio",
      },
    },
    {
      title: "Tech Store",
      description: "An e-commerce platform for technology products with shopping cart and checkout functionality.",
      tags: ["JavaScript", "React", "E-commerce"],
      links: {
        live: "#",
        github: "https://github.com/Vishal7vz/techstore",
      },
    },
    {
      title: "Tic Tac Toe Game",
      description: "A classic tic-tac-toe game implementation with AI opponent and game statistics.",
      tags: ["C", "Game Development"],
      links: {
        live: "#",
        github: "https://github.com/Vishal7vz/tic-toe-game-c",
      },
    },
  ]

  return (
    <section className="space-y-8 animate-fade-in">
      <h2 className="text-4xl font-bold text-white">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-cyan-500 transition-all hover:shadow-lg hover:shadow-cyan-500/20"
          >
            <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-slate-300 mb-4 text-sm leading-relaxed">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag, i) => (
                <span key={i} className="px-2 py-1 bg-slate-800 text-cyan-400 rounded text-xs">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
              >
                <ExternalLink size={16} />
                Live
              </a>
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
              >
                <Github size={16} />
                Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
