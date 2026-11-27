import { motion } from 'framer-motion';
import { ArrowRight, Compass, Layers, Gem, ShieldCheck, Clock, Users, PenTool, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMG, PROJECTS, SERVICES, TESTIMONIALS } from '../data';
import { Reveal, Photo, Title, Btn, CTA, ProjectCard } from '../components/UI';

const ease = [0.22, 1, 0.36, 1];
const FEATURES = [
  [Compass, 'Architecture', 'Site-responsive buildings with a clear concept and precise detail.'],
  [Layers, 'Interiors', 'Interiors that continue the architecture: light, material and craft.'],
  [Gem, 'Visualization', 'Photorealistic 3D so you can approve every decision before it is built.'],
];
const WHY = [
  [PenTool, 'Design-led', 'Every project starts with a concept, never a template.'],
  [ShieldCheck, 'Precise documentation', 'Complete drawings that contractors can build from with confidence.'],
  [Clock, 'Clear timelines', 'Defined milestones so you always know what happens next.'],
  [Users, 'Close collaboration', 'You work directly with the architects designing your project.'],
];

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden bg-ink">
        <motion.img src={IMG.hero} alt="Contemporary luxury villa at dusk" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }}
          className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-40 pt-32">
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease }} className="text-6xl leading-[1.02] text-white md:text-8xl">
            Designing Spaces.<br />Creating Legacies.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.8, ease }} className="mt-8 max-w-lg text-lg leading-relaxed text-white/80">
            Where architectural vision meets timeless design. We create spaces that inspire, connect, and endure.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-10 flex flex-wrap gap-4">
            <Btn to="/projects">Explore Projects <ArrowRight size={16} /></Btn>
            <Btn to="/about" variant="outline">Discover Our Studio</Btn>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-28 max-w-7xl px-6">
        <div className="grid gap-px bg-mist shadow-2xl shadow-black/20 md:grid-cols-3">
          {FEATURES.map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="bg-white p-10">
              <I className="text-gold" size={30} strokeWidth={1.4} />
              <h3 className="mt-6 text-3xl text-ink">{t}</h3>
              <p className="mt-3 leading-relaxed text-slate">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Title eyebrow="Featured Projects">Buildings shaped by light, material and place.</Title>
          <Btn to="/projects" variant="line">All Projects</Btn>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {PROJECTS.slice(0, 3).map((p, i) => <Reveal key={p.slug} delay={i * 0.1} className={i === 1 ? 'md:mt-16' : ''}><ProjectCard p={p} tall /></Reveal>)}
        </div>
      </section>

      <section className="bg-white py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <Photo src={IMG.p1} alt="Modern residence" className="aspect-[4/5]" />
          <Reveal>
            <Title eyebrow="About Archora" text="Archora is an architecture and interior design studio. We combine clear thinking with careful craft, so each building responds to its site, its climate and the people who will live or work inside it.">A studio built on restraint and precision.</Title>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-mist pt-8">
              {[['Studio-led', 'Concept to handover'], ['Multi-disciplinary', 'Architecture and interiors'], ['Global outlook', 'Local detail']].map(([a, b]) => (
                <div key={a}><p className="font-serif text-xl text-ink">{a}</p><p className="mt-1 text-sm text-slate">{b}</p></div>
              ))}
            </div>
            <Btn to="/about" variant="dark" className="mt-10">Our Story</Btn>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <Title eyebrow="Services" center text="Six disciplines under one roof, working as a single team.">What we do</Title>
        <div className="mt-14 grid gap-px bg-mist sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08} className="group bg-warm p-9 transition-colors hover:bg-white">
              <s.icon className="text-gold" size={28} strokeWidth={1.4} />
              <h3 className="mt-5 text-2xl text-ink">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">{s.text}</p>
              <Link to="/services" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-gold">Learn more <ArrowRight size={14} /></Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-32">
        <img src={IMG.p2} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_20%] opacity-25" />
        <Reveal className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="mb-6 text-sm font-medium text-gold">Architectural Philosophy</p>
          <p className="font-serif text-3xl leading-snug text-white md:text-5xl">Architecture is not what we add to a site. It is what we reveal in it: light, proportion, and the quiet pleasure of a space that feels right.</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <Title eyebrow="Why Choose Archora">A calm process and a considered result.</Title>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="border-t border-gold pt-6">
              <I className="text-gold" size={26} strokeWidth={1.4} />
              <h3 className="mt-4 text-2xl text-ink">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mist py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Title eyebrow="Client Testimonials" center>Words from the people we build for.</Title>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={i * 0.1} className="bg-white p-9">
                <Quote className="text-gold" size={28} strokeWidth={1.4} />
                <p className="mt-5 font-serif text-xl leading-relaxed text-ink">{t.q}</p>
                <p className="mt-6 text-sm text-slate">{t.n}, {t.r}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate">Sample testimonials. Replace with real client feedback before launch.</p>
        </div>
      </section>
      <CTA />
    </>
  );
}
