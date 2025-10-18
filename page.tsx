"use client"

import { useState } from "react"
import Hero from "@/components/hero"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Skills from "@/components/skills"
import Contact from "@/components/contact"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Vishal
          </div>
          <div className="hidden md:flex gap-8">
            <button
              onClick={() => setActiveSection("about")}
              className={`text-sm transition-colors ${
                activeSection === "about" ? "text-cyan-400" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              About
            </button>
            <button
              onClick={() => setActiveSection("experience")}
              className={`text-sm transition-colors ${
                activeSection === "experience" ? "text-cyan-400" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Experience
            </button>
            <button
              onClick={() => setActiveSection("projects")}
              className={`text-sm transition-colors ${
                activeSection === "projects" ? "text-cyan-400" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Projects
            </button>
            <button
              onClick={() => setActiveSection("skills")}
              className={`text-sm transition-colors ${
                activeSection === "skills" ? "text-cyan-400" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Skills
            </button>
          </div>
        </nav>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-20">
        {/* Hero Section */}
        <Hero />

        {/* Content Sections */}
        <div className="mt-20 space-y-20">
          {activeSection === "about" && (
            <section className="space-y-6 animate-fade-in">
              <h2 className="text-4xl font-bold text-white">About</h2>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>
                  Hi, I'm Vishal, an 18-year-old enthusiastic and self-taught software developer with a strong
                  foundation in programming languages such as Python, JavaScript, C++, React, C, and Java.
                </p>
                <p>
                  I have developed several projects such as web applications and mobile games, and I also have a strong
                  hold on UI/UX design and VFX. My passion lies in creating beautiful, functional digital experiences
                  that solve real-world problems.
                </p>
                <p>
                  I'm constantly learning new technologies and best practices to stay at the forefront of web
                  development. I'm particularly interested in full-stack development and exploring new frameworks.
                </p>
              </div>
            </section>
          )}

          {activeSection === "experience" && <Experience />}
          {activeSection === "projects" && <Projects />}
          {activeSection === "skills" && <Skills />}
        </div>

        {/* Contact Section */}
        <Contact />
      </div>
    </main>
  )
}
