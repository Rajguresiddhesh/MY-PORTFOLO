import { Award } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { leadership } from '../data';

export default function LeadershipSection() {
  return (
    <section id="leadership" className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 mt-10">
      <FadeIn y={40}>
        <h2 className="text-[#0C0C0C] font-black uppercase text-center leading-[0.95] tracking-tight mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(2.4rem, 9vw, 130px)' }}>
          Extracurriculars
          <br />& Leadership
        </h2>
      </FadeIn>
      <div className="max-w-5xl mx-auto">
        {leadership.map((a, i) => (
          <FadeIn
            key={i}
            delay={i * 0.1}
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 sm:gap-10 py-8 sm:py-10"
            style={{ borderTop: '1px solid rgba(12, 12, 12, 0.15)', borderBottom: i === leadership.length - 1 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined }}
          >
            <div
              className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)' }}
            >
              <Award className="text-white w-7 h-7 sm:w-10 sm:h-10" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col gap-2 text-[#0C0C0C]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                  {a.role} <span className="opacity-50">· {a.org}</span>
                </h3>
                <span className="uppercase tracking-widest text-xs sm:text-sm opacity-60">{a.period}</span>
              </div>
              <p className="font-light leading-relaxed max-w-2xl opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>
                {a.description}
              </p>
              {a.placeholder && (
                <span className="self-start rounded-full border border-dashed border-[#B600A8] text-[#B600A8] px-3 py-0.5 text-[10px] sm:text-xs uppercase tracking-widest">
                  Placeholder
                </span>
              )}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
