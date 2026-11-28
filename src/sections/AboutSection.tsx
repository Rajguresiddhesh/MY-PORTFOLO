import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import { Brain, Code2, Server, Smartphone } from 'lucide-react';
import { profile } from '../data';

const corners = [
  { Icon: Brain, label: 'AI / ML', pos: 'top-[8%] left-[4%] md:left-[8%]', x: -80, delay: 0.1 },
  { Icon: Code2, label: 'Full-stack', pos: 'top-[8%] right-[4%] md:right-[8%]', x: 80, delay: 0.15 },
  { Icon: Smartphone, label: 'Mobile', pos: 'bottom-[10%] left-[6%] md:left-[12%]', x: -80, delay: 0.25 },
  { Icon: Server, label: 'DevOps', pos: 'bottom-[10%] right-[6%] md:right-[12%]', x: 80, delay: 0.3 },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden">
      {/* Floating skill badges in the corners, in the site's accent gradient */}
      {corners.map(({ Icon, label, pos, x, delay }) => (
        <FadeIn key={label} delay={delay} x={x} y={0} duration={0.9} className={`absolute ${pos} hidden sm:block`}>
          <div className="relative flex flex-col items-center gap-3">
            <div
              aria-hidden
              className="absolute inset-0 -m-10 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.28) 0%, rgba(118,33,176,0.12) 45%, rgba(12,12,12,0) 70%)', filter: 'blur(12px)' }}
            />
            <div
              className="hero-float relative w-20 h-20 md:w-28 md:h-28 rounded-[28px] md:rounded-[36px] flex items-center justify-center"
              style={{
                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                animationDelay: `${delay * 4}s`,
              }}
            >
              <Icon className="text-white w-9 h-9 md:w-12 md:h-12" strokeWidth={1.4} />
            </div>
            <span className="relative text-[#D7E2EA]/70 uppercase tracking-widest text-[10px] md:text-xs">{label}</span>
          </div>
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
              About me
            </h2>
          </FadeIn>
          <AnimatedText
            text={profile.about}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>
        <ContactButton />
      </div>
    </section>
  );
}
