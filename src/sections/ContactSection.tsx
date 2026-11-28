import { Code2, Github, Linkedin, Mail, FileText } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import { profile } from '../data';

export default function ContactSection() {
  const links = [
    { icon: Github, label: 'GitHub', value: 'Rajguresiddhesh', href: profile.github },
    { icon: Mail, label: 'Email', value: profile.email || 'Add your email', href: profile.email ? `mailto:${profile.email}` : undefined },
    { icon: Code2, label: 'LeetCode', value: 'siddheshcoder', href: profile.leetcode },
    { icon: Linkedin, label: 'LinkedIn', value: profile.linkedin ? 'Connect' : 'Add your LinkedIn', href: profile.linkedin || undefined },
    { icon: FileText, label: 'Resume', value: profile.resume ? 'View PDF' : 'Add your resume', href: profile.resume || undefined },
  ];
  return (
    <section
      id="contact"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-10"
      style={{ background: '#0C0C0C' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-12 sm:gap-16">
        <FadeIn y={40}>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
            Let&apos;s talk
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-[#D7E2EA] font-light text-center max-w-xl leading-relaxed" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}>
            Open to internships, hackathon teams and freelance builds. Reach out and let&apos;s make something that matters.
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 w-full">
          {links.map(({ icon: Icon, label, value, href }, i) => {
            const inner = (
              <>
                <Icon className="text-[#D7E2EA]" size={26} strokeWidth={1.5} />
                <span className="text-[#D7E2EA]/50 uppercase tracking-widest text-xs">{label}</span>
                <span className="text-[#D7E2EA] font-medium break-all">{value}</span>
              </>
            );
            const cls = `rounded-[28px] border border-[#D7E2EA]/20 p-6 flex flex-col gap-2 h-full ${href ? 'hover:border-[#D7E2EA]/60 transition-colors' : 'border-dashed opacity-70'}`;
            return (
              <FadeIn key={label} delay={i * 0.08}>
                {href ? (
                  <a href={href} target="_blank" rel="noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </FadeIn>
            );
          })}
        </div>
        <ContactButton href={profile.email ? `mailto:${profile.email}` : profile.github} label="Say hello" />
        <FadeIn y={30} className="pt-10 w-full overflow-hidden">
          <p className="hero-heading font-black text-center leading-none tracking-tight whitespace-nowrap" style={{ fontSize: 'clamp(2.2rem, 9vw, 150px)' }}>
            {profile.hashtag}
          </p>
        </FadeIn>
        <p className="text-[#D7E2EA]/40 text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} {profile.fullName}
        </p>
      </div>
    </section>
  );
}
