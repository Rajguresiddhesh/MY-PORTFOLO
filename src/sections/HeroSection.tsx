import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import { IMG, profile } from '../data';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#internships' },
  { label: 'Contact', href: '#contact' },
];

export default function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn as="nav" delay={0} y={-20} className="flex justify-between px-6 md:px-10 pt-6 md:pt-8 relative z-20">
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
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[10.5vw] sm:text-[11vw] md:text-[12vw] lg:text-[13vw] mt-6 sm:mt-4 md:-mt-3">
            Hi, i&apos;m {profile.firstName}
          </h1>
        </FadeIn>
      </div>

      <div className="mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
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
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {profile.tagline}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      <div className="absolute left-1/2 top-[54%] sm:top-[56%] -translate-x-1/2 -translate-y-1/2 z-10 w-[230px] sm:w-[290px] md:w-[350px] lg:w-[410px]">
        {/* Glow in the site's accent gradient so the render sits in the scene */}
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
        <FadeIn delay={0.6} y={30}>
          <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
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
    </section>
  );
}
