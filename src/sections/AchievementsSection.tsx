import { useEffect, useRef, useState } from 'react';
import { Trophy } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { achievements, type Achievement } from '../data';

const half = Math.ceil(achievements.length / 2);
const row1 = achievements.slice(0, half);
const row2 = achievements.slice(half);

const backgrounds = [
  'linear-gradient(135deg, #18011F 0%, #B600A8 55%, #BE4C00 100%)',
  'linear-gradient(135deg, #16171A 0%, #23252B 100%)',
  'linear-gradient(135deg, #0B1F4B 0%, #7621B0 100%)',
  'linear-gradient(135deg, #1B1D22 0%, #3A3F4A 100%)',
];

function Tile({ a, i }: { a: Achievement; i: number }) {
  const dark = i % 2 === 1;
  return (
    <div
      className="w-[300px] h-[200px] sm:w-[420px] sm:h-[270px] rounded-2xl flex-none p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative"
      style={{ background: backgrounds[i % backgrounds.length], border: dark ? '1px solid rgba(215,226,234,0.12)' : undefined }}
    >
      {a.photo ? (
        <>
          <img src={a.photo} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: a.focus ?? 'center 25%' }} />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(12,12,12,0.05) 0%, rgba(12,12,12,0.2) 35%, rgba(12,12,12,0.7) 65%, rgba(24,1,31,0.95) 100%)' }}
          />
        </>
      ) : (
        <Trophy className="absolute -right-4 -bottom-4 text-white/[0.06]" size={160} strokeWidth={1} />
      )}
      <span className="relative self-start rounded-full border border-white/30 backdrop-blur-sm text-white/80 px-3 py-0.5 text-[10px] sm:text-xs uppercase tracking-widest">{a.tag}</span>
      <div className="relative">
        <div className="font-black leading-none text-white" style={{ fontSize: 'clamp(2.6rem, 5vw, 4.2rem)' }}>
          {a.value}
        </div>
        <div className="text-white font-medium uppercase tracking-wide mt-2 text-sm sm:text-lg leading-tight">{a.title}</div>
        <p className="text-white/65 font-light text-xs sm:text-sm leading-snug mt-1 max-w-[340px]">{a.detail}</p>
      </div>
    </div>
  );
}

function Row({ items, offsetIndex, transform }: { items: Achievement[]; offsetIndex: number; transform: string }) {
  const tripled = [...items, ...items, ...items];
  return (
    <div className="flex gap-3 w-max" style={{ transform, willChange: 'transform' }}>
      {tripled.map((a, i) => (
        <Tile key={i} a={a} i={(i % items.length) + offsetIndex} />
      ))}
    </div>
  );
}

export default function AchievementsSection() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="achievements" ref={ref} className="pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden" style={{ background: '#0C0C0C' }}>
      <FadeIn y={40}>
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-10 sm:mb-14" style={{ fontSize: 'clamp(2.6rem, 9vw, 130px)' }}>
          Achievements
        </h2>
      </FadeIn>
      <div className="flex flex-col gap-3">
        <Row items={row1} offsetIndex={0} transform={`translateX(${offset - 200}px)`} />
        <Row items={row2} offsetIndex={1} transform={`translateX(${-(offset - 200)}px)`} />
      </div>
    </section>
  );
}
