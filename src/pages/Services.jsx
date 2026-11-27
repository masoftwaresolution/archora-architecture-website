import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus, Check } from 'lucide-react';
import { IMG, SERVICES } from '../data';
import { Reveal, Photo, PageHero, CTA } from '../components/UI';

function Service({ s, i }) {
  const [open, setOpen] = useState(false);
  return (
    <section className={i % 2 ? 'bg-white' : 'bg-warm'}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:gap-20">
        <Photo src={s.img} pos={s.pos} alt={s.title} className={`aspect-[4/3] ${i % 2 ? 'lg:order-2' : ''}`} />
        <Reveal>
          <s.icon className="text-gold" size={32} strokeWidth={1.3} />
          <h2 className="mt-5 text-4xl text-ink md:text-5xl">{s.title}</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-slate">{s.text}</p>
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 text-sm font-semibold text-ink transition-colors hover:text-gold">
            {open ? <Minus size={16} /> : <Plus size={16} />} Learn More
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="space-y-3 pt-6">
                  {s.points.map((p) => <li key={p} className="flex items-center gap-3 text-ink"><Check size={16} className="text-gold" />{p}</li>)}
                </div>
              </motion.ul>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Design, from first sketch to final detail." text="Six connected disciplines, delivered by one studio." img={IMG.p1} pos="50% 35%" />
      {SERVICES.map((s, i) => <Service key={s.title} s={s} i={i} />)}
      <CTA title="Not sure which service you need?" text="Describe your project and we will recommend the right starting point." />
    </>
  );
}
