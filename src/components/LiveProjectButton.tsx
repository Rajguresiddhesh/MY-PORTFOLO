import { ArrowUpRight } from 'lucide-react';

export default function LiveProjectButton({ href, label = 'Live Project' }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 whitespace-nowrap"
    >
      {label}
      <ArrowUpRight size={18} />
    </a>
  );
}
