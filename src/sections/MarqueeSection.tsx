import { useEffect, useRef, useState } from 'react';
import { marqueeImages } from '../data';

const row1 = marqueeImages.slice(0, 11);
const row2 = marqueeImages.slice(11);

function Row({ images, transform }: { images: string[]; transform: string }) {
  const tripled = [...images, ...images, ...images];
  return (
    <div className="flex gap-3 w-max" style={{ transform, willChange: 'transform' }}>
      {tripled.map((src, i) => (
        <img key={i} src={src} alt="" loading="lazy" className="w-[420px] h-[270px] rounded-2xl object-cover flex-none" style={{ background: i % 2 ? 'linear-gradient(135deg, #18011F, #7621B0)' : 'linear-gradient(135deg, #1B1D22, #3A3F4A)' }} />
      ))}
    </div>
  );
}

export default function MarqueeSection() {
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
    <section ref={ref} className="pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden" style={{ background: '#0C0C0C' }}>
      <div className="flex flex-col gap-3">
        <Row images={row1} transform={`translateX(${offset - 200}px)`} />
        <Row images={row2} transform={`translateX(${-(offset - 200)}px)`} />
      </div>
    </section>
  );
}
