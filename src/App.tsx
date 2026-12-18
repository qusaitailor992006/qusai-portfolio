import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Mail, MapPin, Phone, Terminal, X } from 'lucide-react';

import Galaxy from './components/reactbits/Galaxy';
import { FolderCard } from './components/reactbits/InteractiveUI';
import { CountUp, DecryptedText, RotatingText, ScrollReveal } from './components/reactbits/TextFX';
import {
  KPI_METRICS,
  PROFILE,
  PROJECTS,
  ProjectFolderItem,
  STACK_GROUPS,
} from './data/portfolioData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectFolderItem | null>(null);
  const [contactMsg, setContactMsg] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMsg.name.trim() || !contactMsg.email.trim() || !contactMsg.message.trim()) return;
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 4500);
    setContactMsg({ name: '', email: '', message: '' });
  };

  return (
    <div className="relative min-h-screen text-zinc-100">
      {/* WebGL Galaxy background with exact configured parameters */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <Galaxy
          density={1}
          glowIntensity={0.3}
          flareIntensity={1}
          starSpeed={0.5}
          mouseRepulsion
          clickWarp
          starColors={[]}
          hueShift={140}
          saturation={0}
          starSize={1}
          twinkleIntensity={0.3}
          speed={1}
          rotationSpeed={0.1}
          layers={4}
          direction="forward"
          repulsionStrength={2}
          mouseInteraction
          intro
          lightMode={false}
        />
      </div>

      {/* Quiet hairline top navigation */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#09090b]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="font-display font-medium text-base tracking-tight text-zinc-50">
            Qusai Tailor
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
            <a href="#systems" className="hover:text-zinc-100 transition-colors">
              Systems
            </a>
            <a href="#stack" className="hover:text-zinc-100 transition-colors">
              Stack
            </a>
            <a href="#education" className="hover:text-zinc-100 transition-colors">
              Education
            </a>
            <a href="#contact" className="hover:text-zinc-100 transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              <Github className="w-4 h-4" strokeWidth={1.5} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-block text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-lg bg-zinc-50 hover:bg-zinc-200 text-zinc-950 text-sm font-medium transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-6 pb-20">
        {/* Asymmetric Split Hero (No circle / no cursor-tracking Three.js) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-12 lg:py-20 min-h-[72vh]">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-xs text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <DecryptedText text="Pune, India · Open to Applied AI roles" />
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-zinc-50 leading-[1.08]">
                {PROFILE.name}
              </h1>
              <div className="font-display text-xl sm:text-2xl font-normal text-zinc-300">
                <RotatingText
                  words={[
                    'Applied AI Engineer',
                    'Forward-Deployed Agentic Systems',
                    'Enterprise Automation Architect',
                  ]}
                />
              </div>
            </div>

            <p className="text-zinc-400 text-base leading-relaxed max-w-xl">
              I build deterministic multi-agent systems, Model Context Protocol (MCP) tool firewalls, and
              automated evaluation pipelines that turn business and compliance rules into reliable production
              software.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#systems"
                className="px-5 py-2.5 rounded-lg bg-zinc-50 hover:bg-zinc-200 text-zinc-950 text-sm font-medium transition-colors"
              >
                Inspect systems
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-lg border border-white/[0.1] hover:border-white/[0.22] text-sm font-medium text-zinc-200 inline-flex items-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-lg border border-white/[0.1] hover:border-white/[0.22] text-sm font-medium text-zinc-200 inline-flex items-center gap-2 transition-colors"
              >
                <span>{PROFILE.linkedinDisplay}</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Right Hero: Static Production Verification Console Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-white/[0.08] bg-[#111114]/90 backdrop-blur-md p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
                  <Terminal className="w-3.5 h-3.5 text-zinc-400" strokeWidth={1.5} />
                  <span>Verified runtime suites</span>
                </div>
                <span className="font-mono text-[11px] text-emerald-400">44 / 44 passing</span>
              </div>

              <div className="space-y-2.5">
                {PROJECTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProject(p)}
                    className="w-full text-left rounded-lg border border-white/[0.06] bg-[#18181c]/80 hover:border-white/[0.16] px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-medium text-zinc-100">{p.name}</div>
                      <div className="text-xs text-zinc-400 truncate">{p.role}</div>
                    </div>
                    <span className="font-mono text-xs text-sky-400 tabular-nums whitespace-nowrap">
                      {p.metrics[0].value}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Verified Benchmarks Strip */}
        <ScrollReveal>
          <section className="grid grid-cols-2 lg:grid-cols-4 border-y border-white/[0.08] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
            {KPI_METRICS.map((kpi) => (
              <div key={kpi.label} className="py-6 px-4 text-center">
                <div className="font-display text-3xl font-medium text-zinc-50 tabular-nums">
                  <CountUp target={kpi.value} suffix={kpi.suffix} />
                </div>
                <div className="text-xs text-zinc-400 mt-1.5">{kpi.label}</div>
              </div>
            ))}
          </section>
        </ScrollReveal>

        {/* Production Systems (Interactive Folders) */}
        <section id="systems" className="scroll-mt-20 py-16 space-y-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-zinc-50 tracking-tight">
                  Production architectures
                </h2>
                <p className="text-sm text-zinc-400">
                  Four built and tested Python/FastAPI multi-agent systems. Hover a folder to preview its layers or click to view benchmark logs.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 0.05}>
                <FolderCard project={project} onInspect={setSelectedProject} />
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Engineering Stack & Languages */}
        <section id="stack" className="scroll-mt-20 py-12 space-y-6">
          <ScrollReveal>
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-zinc-50 tracking-tight">
                Engineering stack
              </h2>
              <p className="text-sm text-zinc-400">
                Core languages, agentic governance protocols, and backend infrastructure used across these systems.
              </p>
            </div>
          </ScrollReveal>

          <div className="rounded-xl border border-white/[0.08] bg-[#111114]/95 divide-y divide-white/[0.06]">
            {STACK_GROUPS.map((row) => (
              <div key={row.group} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline">
                <div className="md:col-span-4 text-sm font-medium text-zinc-200">{row.group}</div>
                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md border border-white/[0.08] bg-[#18181c] font-mono text-xs text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Domain Moat */}
        <section id="education" className="scroll-mt-20 py-12">
          <ScrollReveal>
            <div className="rounded-xl border border-white/[0.08] bg-[#111114]/95 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-xs font-mono text-zinc-400">Education &amp; domain advantage</div>
                <h3 className="font-display text-xl font-medium text-zinc-50">{PROFILE.education.school}</h3>
                <p className="text-sm text-zinc-300">
                  {PROFILE.education.degree} · {PROFILE.education.graduation} · {PROFILE.location}
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed pt-1">{PROFILE.education.moat}</p>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Direct Contact */}
        <section id="contact" className="scroll-mt-20 py-12">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 rounded-xl border border-white/[0.08] bg-[#111114]/95 p-6 sm:p-8">
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1.5">
                  <h2 className="font-display text-2xl font-medium text-zinc-50">Direct contact</h2>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Based in Pune and open to Applied AI, Forward-Deployed Engineering, and Python/FastAPI backend roles.
                  </p>
                </div>

                <div className="space-y-3 text-sm">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 text-zinc-300 hover:text-zinc-50 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                    <span className="font-mono text-xs">{PROFILE.email}</span>
                  </a>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 text-zinc-300 hover:text-zinc-50 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                    <span className="font-mono text-xs">{PROFILE.phone}</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-zinc-300 hover:text-zinc-50 transition-colors"
                  >
                    <Github className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                    <span className="font-mono text-xs">{PROFILE.githubDisplay}</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-zinc-300 hover:text-zinc-50 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                    <span className="font-mono text-xs">{PROFILE.linkedinDisplay}</span>
                  </a>
                  <div className="flex items-center gap-3 text-zinc-400">
                    <MapPin className="w-4 h-4 text-zinc-500" strokeWidth={1.5} />
                    <span className="text-xs">{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleContactSubmit} className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Name or company"
                    value={contactMsg.name}
                    onChange={(e) => setContactMsg((s) => ({ ...s, name: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#18181c] border border-white/[0.08] text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-sky-400/60"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work email"
                    value={contactMsg.email}
                    onChange={(e) => setContactMsg((s) => ({ ...s, email: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#18181c] border border-white/[0.08] text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-sky-400/60"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  placeholder="Role details or technical walkthrough request"
                  value={contactMsg.message}
                  onChange={(e) => setContactMsg((s) => ({ ...s, message: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#18181c] border border-white/[0.08] text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-sky-400/60"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-zinc-50 hover:bg-zinc-200 text-zinc-950 font-medium text-sm transition-colors"
                  >
                    Send message
                  </button>
                  {sentNotice && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
                      Recorded locally. Email {PROFILE.email} directly for fastest reply.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </ScrollReveal>
        </section>
      </main>

      {/* Project Architecture & Benchmark Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.name}
              className="w-full max-w-2xl rounded-xl border border-white/[0.1] bg-[#111114] p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-xs text-sky-400">{selectedProject.role}</div>
                  <h3 className="font-display text-2xl font-medium text-zinc-50 mt-0.5">
                    {selectedProject.name}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">{selectedProject.subtitle}</p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-lg border border-white/[0.08] bg-[#18181c] hover:border-white/[0.18] text-zinc-400 hover:text-zinc-100"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {selectedProject.metrics.map((m) => (
                  <div key={m.label} className="rounded-lg border border-white/[0.08] bg-[#18181c] p-3">
                    <div className="text-[11px] text-zinc-400">{m.label}</div>
                    <div className="font-mono font-medium text-sm text-zinc-100 mt-0.5 tabular-nums">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedProject.cards.map((c) => (
                  <div key={c.title} className="rounded-lg border border-white/[0.08] bg-[#18181c] p-3.5">
                    <div className="font-mono text-xs font-medium text-zinc-200">{c.title}</div>
                    <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{c.summary}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-white/[0.08] bg-[#09090b] p-4 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                  <Terminal className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Verified benchmark run output</span>
                </div>
                <pre className="font-mono text-[11px] text-zinc-300 overflow-x-auto leading-relaxed">
                  {selectedProject.sampleEvalLog.join('\n')}
                </pre>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#18181c] border border-white/[0.08] font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-50 hover:bg-zinc-200 text-zinc-950 text-xs font-medium transition-colors"
                >
                  <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>View repository</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
