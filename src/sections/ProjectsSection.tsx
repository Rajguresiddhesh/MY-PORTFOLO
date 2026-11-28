import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef, useState } from 'react';
import { Blocks, Github, Hand, Leaf, Scale, ArrowUpRight } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { featuredProjects, moreProjects, profile, type Featured } from '../data';

const icons = {
  scale: Scale,
  leaf: Leaf,
  hand: Hand,
  blocks: Blocks,
};

const radius = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

function Card({ project, index, total, progress }: { project: Featured; index: number; total: number; progress: MotionValue<number> }) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const Icon = icons[project.icon];

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32">
      <motion.article
        style={{ scale, top: `${index * 28}px`, background: '#0C0C0C', transformOrigin: 'top center' }}
        className={`relative w-full max-w-6xl border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8 ${radius}`}
      >
        {/* Top row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6 px-2 sm:px-4">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
            <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(3rem, 8vw, 110px)' }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <p className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm">{project.category}</p>
              <h3 className="text-[#D7E2EA] font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1.1rem, 2.6vw, 2.3rem)' }}>
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton href={project.live ?? project.repo} label={project.live ? 'Live Project' : project.repo.includes('/Rajguresiddhesh/') ? 'View Code' : 'Team Repo'} />
        </div>

        {/* Bottom row: two-column grid */}
        <div className="flex gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:gap-4" style={{ width: '40%' }}>
            <div
              className={`${radius} flex flex-col justify-end p-5 sm:p-7 md:p-9 text-white overflow-hidden`}
              style={{ height: 'clamp(130px, 16vw, 230px)', background: project.gradient }}
            >
              <span className="font-black leading-none" style={{ fontSize: 'clamp(2rem, 5.5vw, 5rem)' }}>
                {project.stat.value}
              </span>
              <span className="uppercase tracking-wider font-light text-[10px] sm:text-xs md:text-sm opacity-90">{project.stat.label}</span>
            </div>
            <div
              className={`${radius} bg-[#16171A] border border-white/10 p-5 sm:p-7 md:p-9 flex flex-col gap-3 overflow-hidden`}
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            >
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {project.stack.map((t) => (
                  <span key={t} className="rounded-full border border-[#D7E2EA]/40 text-[#D7E2EA] px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs uppercase tracking-wider">
                    {t}
                  </span>
                ))}
              </div>
              <ul className="hidden sm:flex flex-col gap-1.5 mt-auto text-[#D7E2EA]/75 font-light text-xs md:text-sm lg:text-base">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-[#B600A8]">●</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div
            className={`${radius} relative overflow-hidden flex flex-col justify-between p-5 sm:p-8 md:p-10`}
            style={{ width: '60%', background: 'radial-gradient(120% 90% at 85% 10%, #2A1236 0%, #121214 55%, #0C0C0C 100%)', border: '1px solid rgba(215,226,234,0.12)' }}
          >
            <Icon className="absolute -right-6 -bottom-6 text-white/[0.06]" style={{ width: '70%', height: '70%' }} strokeWidth={1} />
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center" style={{ background: project.gradient }}>
              <Icon className="text-white w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" strokeWidth={1.6} />
            </div>
            <p className="relative text-[#D7E2EA] font-light leading-relaxed text-xs sm:text-sm md:text-base lg:text-lg max-w-xl">{project.summary}</p>
            <a href={project.repo} target="_blank" rel="noreferrer" className="relative inline-flex items-center gap-2 text-[#D7E2EA] uppercase tracking-widest text-[10px] sm:text-xs md:text-sm hover:opacity-70 transition-opacity">
              <Github size={16} /> Source on GitHub
            </a>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? moreProjects : moreProjects.slice(0, 6);

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-10"
      style={{ background: '#0C0C0C' }}
    >
      <FadeIn y={40}>
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-10 sm:mb-14 md:mb-20" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          Projects
        </h2>
      </FadeIn>

      <div ref={ref}>
        {featuredProjects.map((p, i) => (
          <Card key={p.name} project={p} index={i} total={featuredProjects.length} progress={scrollYProgress} />
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-16 sm:mt-24">
        <FadeIn className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h3 className="text-[#D7E2EA] font-medium uppercase" style={{ fontSize: 'clamp(1.4rem, 3vw, 2.6rem)' }}>
            More on GitHub
          </h3>
          <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#D7E2EA] uppercase tracking-widest text-sm hover:opacity-70">
            All repositories <ArrowUpRight size={16} />
          </a>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {visible.map((r, i) => (
            <FadeIn key={r.name} delay={(i % 3) * 0.08} className="rounded-[28px] border border-[#D7E2EA]/20 p-6 flex flex-col gap-3 hover:border-[#D7E2EA]/60 transition-colors">
              <div className="flex items-center justify-between gap-3">
                <h4 className="text-[#D7E2EA] font-medium uppercase tracking-wide text-base sm:text-lg">{r.name}</h4>
                <span className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/50 flex-none">{r.language}</span>
              </div>
              <p className="text-[#D7E2EA]/65 font-light text-sm leading-relaxed">{r.description}</p>
              <div className="mt-auto flex gap-4 pt-2 text-xs uppercase tracking-widest">
                <a href={r.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#D7E2EA] hover:opacity-70">
                  <Github size={14} /> Code
                </a>
                {r.live && (
                  <a href={r.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[#D7E2EA] hover:opacity-70">
                    <ArrowUpRight size={14} /> Live
                  </a>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
        {moreProjects.length > 6 && (
          <div className="flex justify-center mt-8">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] px-8 py-3 text-sm uppercase tracking-widest transition-colors hover:bg-[#D7E2EA]/10"
            >
              {showAll ? 'Show fewer' : `Show all ${moreProjects.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
