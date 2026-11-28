import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import { IMG, heroFacts, profile } from '../data';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#internships' },
  { label: 'Contact', href: '#contact' },
];

function Facts({ items, align, delay }: { items: { label: string; value: string }[]; align: 'left' | 'right'; delay: number }) {
  return (
    <FadeIn
      delay={delay}
      x={align === 'left' ? -40 : 40}
      y={0}
      className={`grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-4 md:gap-y-6 ${align === 'right' ? 'md:text-right' : ''}`}
    >
      {items.map((f) => (
        <div key={f.label} className={`flex flex-col gap-0.5 border-[#D7E2EA]/15 ${align === 'right' ? 'md:border-r-2 md:pr-4' : 'md:border-l-2 md:pl-4'}`}>
          <span className="text-[#D7E2EA]/50 uppercase tracking-widest text-[10px] sm:text-xs">{f.label}</span>
          <span className="text-[#D7E2EA] font-medium leading-snug text-sm sm:text-base lg:text-lg">{f.value}</span>
        </div>
      ))}
    </FadeIn>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen md:h-screen flex flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn as="nav" immediate delay={0} y={-20} className="flex justify-between px-6 md:px-10 pt-6 md:pt-8 relative z-20">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
          >
            {l.label}
          </a>
        ))}
      </FadeIn>

      <div className="overflow-hidden">
        <FadeIn immediate delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[11.5vw] sm:text-[11vw] md:text-[12vw] lg:text-[12.5vw] mt-5 sm:mt-4 md:-mt-3">
            Hi, i&apos;m {profile.firstName}
          </h1>
        </FadeIn>
      </div>

      {/* Middle band: facts | 3D portrait | facts. Nothing overlaps the heading. */}
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-8 md:gap-10 lg:gap-16 px-6 md:px-10 py-6 md:py-2 relative z-10">
        <div className="order-2 md:order-1 md:justify-self-end md:max-w-[300px] w-full">
          <Facts items={heroFacts.left} align="left" delay={0.45} />
        </div>

        <div className="order-1 md:order-2 relative justify-self-center" style={{ width: 'clamp(190px, min(22vw, 34vh), 330px)' }}>
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(182, 0, 168, 0.38) 0%, rgba(118, 33, 176, 0.24) 32%, rgba(190, 76, 0, 0.12) 52%, rgba(12, 12, 12, 0) 70%)',
              filter: 'blur(20px)',
            }}
          />
          <div
            aria-hidden
            className="absolute left-1/2 -bottom-[6%] -translate-x-1/2 w-[70%] h-[8%] rounded-[50%] pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(6px)' }}
          />
          <FadeIn immediate delay={0.6} y={30}>
            <Magnet padding={120} strength={4} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
              <img
                src={IMG.portrait}
                alt={`${profile.fullName}, 3D portrait`}
                className="hero-float relative w-full h-auto block select-none"
                style={{ filter: 'drop-shadow(0 0 28px rgba(182, 0, 168, 0.35)) drop-shadow(0 24px 40px rgba(0, 0, 0, 0.6))' }}
                draggable={false}
                onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
              />
            </Magnet>
          </FadeIn>
        </div>

        <div className="order-3 md:justify-self-start md:max-w-[300px] w-full">
          <Facts items={heroFacts.right} align="right" delay={0.5} />
        </div>
      </div>

      <div className="flex justify-between items-end gap-4 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        <FadeIn delay={0.35} y={20}>
          <span
            className="inline-block mb-2 sm:mb-3 font-semibold tracking-wide"
            style={{
              fontSize: 'clamp(0.8rem, 1.3vw, 1.35rem)',
              background: 'linear-gradient(90deg, #B600A8 0%, #7621B0 50%, #BE4C00 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {profile.hashtag}
          </span>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[300px]"
            style={{ fontSize: 'clamp(0.75rem, 1.2vw, 1.3rem)' }}
          >
            {profile.tagline}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
