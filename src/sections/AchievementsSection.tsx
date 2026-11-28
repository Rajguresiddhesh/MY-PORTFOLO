import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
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

function Tile({ a, i, copy }: { a: Achievement; i: number; copy: boolean }) {
  const dark = i % 2 === 1;
  return (
    <div
      aria-hidden={copy || undefined}
      className="w-[300px] h-[200px] sm:w-[420px] sm:h-[270px] rounded-2xl flex-none p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative"
      style={{ background: backgrounds[i % backgrounds.length], border: dark ? '1px solid rgba(215,226,234,0.12)' : undefined }}
    >
      {a.photo ? (
        <>
          <img src={a.photo} alt={copy ? '' : a.alt ?? ''} loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: a.focus ?? 'center 25%' }} />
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

function Row({ items, offsetIndex, transform, animate }: { items: Achievement[]; offsetIndex: number; transform: string; animate: boolean }) {
  const tripled = [...items, ...items, ...items];
  return (
    <div className="flex gap-3 w-max" style={{ transform, willChange: 'transform', transition: animate ? 'transform 0.5s cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none' }}>
      {tripled.map((a, i) => (
        <Tile key={i} a={a} i={(i % items.length) + offsetIndex} copy={i >= items.length} />
      ))}
    </div>
  );
}

export default function AchievementsSection() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  // Manual offset from dragging, swiping, trackpad and the arrow buttons
  const [drag, setDrag] = useState(0);
  const [animate, setAnimate] = useState(false);
  const dragStart = useRef<{ x: number; base: number } | null>(null);
  const moved = useRef(false);
  const LIMIT = 1800;
  const STEP = 432;
  const clamp = (v: number) => Math.max(-LIMIT, Math.min(LIMIT, v));

  const nudge = (dir: 1 | -1) => {
    setAnimate(true);
    setDrag((d) => clamp(d + dir * STEP));
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragStart.current = { x: e.clientX, base: drag };
    moved.current = false;
    setAnimate(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    if (Math.abs(dx) > 4) moved.current = true;
    setDrag(clamp(dragStart.current.base + dx));
  };
  const onPointerUp = () => {
    dragStart.current = null;
  };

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

  const trackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // leave vertical page scroll alone
      e.preventDefault();
      setAnimate(false);
      setDrag((d) => clamp(d - e.deltaX));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="achievements" ref={ref} className="pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden" style={{ background: '#0C0C0C' }}>
      <FadeIn y={40}>
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-10 sm:mb-14" style={{ fontSize: 'clamp(2.6rem, 9vw, 130px)' }}>
          Achievements
        </h2>
      </FadeIn>
      <div
        ref={trackRef}
        className="flex flex-col gap-3 cursor-grab active:cursor-grabbing select-none"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDragStart={(e) => e.preventDefault()}
        role="region"
        aria-label="Achievements, drag or use the arrows to browse"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') nudge(1);
          if (e.key === 'ArrowRight') nudge(-1);
        }}
      >
        <Row items={row1} offsetIndex={0} animate={animate} transform={`translateX(${offset - 200 + drag}px)`} />
        <Row items={row2} offsetIndex={1} animate={animate} transform={`translateX(${-(offset - 200) + drag}px)`} />
      </div>
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Previous achievements"
          className="w-12 h-12 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] flex items-center justify-center transition-colors hover:bg-[#D7E2EA]/10"
        >
          <ChevronLeft size={22} />
        </button>
        <span className="text-[#D7E2EA]/50 uppercase tracking-widest text-xs">Drag or swipe</span>
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Next achievements"
          className="w-12 h-12 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] flex items-center justify-center transition-colors hover:bg-[#D7E2EA]/10"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}
