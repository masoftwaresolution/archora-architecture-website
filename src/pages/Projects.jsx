import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IMG, PROJECTS } from '../data';
import { PageHero, ProjectCard, CTA } from '../components/UI';

const CATS = ['All', 'Residential', 'Commercial', 'Interior'];

export default function Projects() {
  const [cat, setCat] = useState('All');
  const list = PROJECTS.filter((p) => cat === 'All' || p.cat === cat);
  return (
    <>
      <PageHero eyebrow="Projects" title="Selected work." text="Residences, workplaces and interiors designed by Archora." img={IMG.p2} pos="50% 20%" />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter projects">
          {CATS.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`px-6 py-2.5 text-sm font-medium transition-colors ${cat === c ? 'bg-ink text-white' : 'border border-mist text-slate hover:border-gold hover:text-gold'}`}>{c}</button>
          ))}
        </div>
        <motion.div layout className="mt-12 columns-1 gap-10 md:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div layout key={p.slug} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }} className="mb-12 break-inside-avoid">
                <ProjectCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="py-20 text-center text-slate">No projects in this category yet.</p>}
      </section>
      <CTA />
    </>
  );
}
