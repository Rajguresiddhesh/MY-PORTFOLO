import { Briefcase } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { internships } from '../data';

export default function InternshipsSection() {
  return (
    <section id="internships" className="px-5 sm:px-8 md:px-10 pt-10 pb-24 sm:pb-32 md:pb-40" style={{ background: '#0C0C0C' }}>
      <FadeIn y={40}>
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-12 sm:mb-16 md:mb-20" style={{ fontSize: 'clamp(2.6rem, 10vw, 140px)' }}>
          Internships
        </h2>
      </FadeIn>
      <div className="max-w-5xl mx-auto flex flex-col gap-4">
        {internships.map((job, i) => (
          <FadeIn key={job.company} delay={i * 0.1} className="rounded-[32px] sm:rounded-[44px] border-2 border-[#D7E2EA] p-6 sm:p-10 md:p-12">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
              <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                <div
                  className="w-14 h-14 sm:w-20 sm:h-20 rounded-full flex items-center justify-center flex-none"
                  style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)' }}
                >
                  <Briefcase className="text-white w-7 h-7 sm:w-9 sm:h-9" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[#D7E2EA] font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1.2rem, 2.6vw, 2.2rem)' }}>
                    {job.role}
                  </h3>
                  <p className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm">{job.company}</p>
                </div>
              </div>
              <span className="rounded-full border border-[#D7E2EA]/40 text-[#D7E2EA] px-4 py-1.5 text-xs sm:text-sm uppercase tracking-widest whitespace-nowrap">
                {job.period}
              </span>
            </div>
            <ul className="mt-8 flex flex-col gap-3 text-[#D7E2EA]/80 font-light leading-relaxed" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.15rem)' }}>
              {job.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="text-[#B600A8] mt-[0.1em]">●</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">
              {job.stack.map((t) => (
                <span key={t} className="rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA] px-3 py-1 text-[10px] sm:text-xs uppercase tracking-wider">
                  {t}
                </span>
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
