export default function Hero() {
  return (
    <section className="space-y-6 animate-fade-in">
      <div className="space-y-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Vishal</span>
        </h1>
        <p className="text-xl text-slate-400">18, Delhi | Full Stack Developer</p>
        <p className="text-lg text-slate-300 max-w-2xl">
          I'm a Full Stack Developer crafting beautiful web applications and exploring modern technologies. From
          responsive interfaces to scalable backends, I turn ideas into functional digital experiences.
        </p>
      </div>

      <div className="flex gap-4 pt-4">
        <a
          href="https://github.com/Vishal7vz"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-cyan-500 text-slate-950 rounded-lg font-semibold hover:bg-cyan-400 transition-colors"
        >
          View GitHub
        </a>
        <a
          href="mailto:your-email@example.com"
          className="px-6 py-3 border border-cyan-500 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-500/10 transition-colors"
        >
          Get In Touch
        </a>
      </div>
    </section>
  )
}
