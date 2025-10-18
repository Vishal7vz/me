export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "HTML/CSS"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Python", "C++", "Java", "SQL"],
    },
    {
      category: "Tools & Platforms",
      skills: ["Git", "GitHub", "VS Code", "Figma", "Adobe XD", "Netlify"],
    },
    {
      category: "Design & VFX",
      skills: ["UI/UX Design", "VFX", "Adobe Creative Suite", "Figma"],
    },
  ]

  return (
    <section className="space-y-8 animate-fade-in">
      <h2 className="text-4xl font-bold text-white">Skills</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-cyan-500 transition-all"
          >
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">{category.category}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-2 bg-slate-800 text-slate-200 rounded-lg text-sm hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
