export default function Experience() {
  const experiences = [
    {
      title: "Self-Taught Developer",
      company: "Independent",
      period: "2022 - Present",
      description:
        "Building projects and learning modern web technologies including React, Next.js, and full-stack development.",
      skills: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "Web Developer",
      company: "Personal Projects",
      period: "2023 - Present",
      description: "Developed multiple web applications and games, focusing on UI/UX design and user experience.",
      skills: ["Python", "JavaScript", "C++", "React", "UI/UX Design"],
    },
    {
      title: "Game Developer",
      company: "Personal Projects",
      period: "2022 - Present",
      description: "Created mobile games and interactive experiences using various game development tools.",
      skills: ["Game Development", "C++", "Java", "VFX"],
    },
  ]

  return (
    <section className="space-y-8 animate-fade-in">
      <h2 className="text-4xl font-bold text-white">Experience</h2>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-8">
            {/* Timeline dot */}
            <div className="absolute left-0 top-2 w-4 h-4 bg-cyan-500 rounded-full border-4 border-slate-950" />
            {/* Timeline line */}
            {index !== experiences.length - 1 && <div className="absolute left-1.5 top-8 w-0.5 h-24 bg-slate-700" />}

            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                  <p className="text-cyan-400">{exp.company}</p>
                </div>
                <span className="text-slate-400 text-sm whitespace-nowrap ml-4">{exp.period}</span>
              </div>
              <p className="text-slate-300">{exp.description}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {exp.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-800 text-cyan-400 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
