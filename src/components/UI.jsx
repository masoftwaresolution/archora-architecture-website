import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, className = '', y = 24 }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease }}>
    {children}
  </motion.div>
);

export const Photo = ({ src, pos = 'center', className = '', alt = '' }) => (
  <div className={`group overflow-hidden bg-mist ${className}`}>
    <div className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105">
      <motion.img src={src} alt={alt} loading="lazy" initial={{ scale: 1.12, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 1.2, ease }} className="h-full w-full object-cover" style={{ objectPosition: pos }} />
    </div>
  </div>
);

export const Title = ({ eyebrow, children, text, center, light, className = '' }) => (
  <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
    {eyebrow && <p className={`mb-4 flex items-center gap-3 text-sm font-medium text-gold ${center ? 'justify-center' : ''}`}>{!center && <span className="h-px w-10 bg-gold" />}{eyebrow}</p>}
    <h2 className={`text-4xl leading-[1.1] md:text-5xl ${light ? 'text-white' : 'text-ink'}`}>{children}</h2>
    {text && <p className={`mt-5 leading-relaxed ${light ? 'text-white/70' : 'text-slate'}`}>{text}</p>}
  </div>
);

export const Btn = ({ to, children, variant = 'gold', className = '', ...p }) => {
  const v = {
    gold: 'bg-gold text-ink hover:bg-white',
    outline: 'border border-white/50 text-white hover:border-gold hover:text-gold',
    dark: 'bg-ink text-white hover:bg-gold hover:text-ink',
    line: 'border border-ink/30 text-ink hover:border-gold hover:text-gold',
  }[variant];
  const cls = `inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold transition-colors duration-300 ${v} ${className}`;
  return to ? <Link to={to} className={cls} {...p}>{children}</Link> : <button className={cls} {...p}>{children}</button>;
};

export const PageHero = ({ eyebrow, title, text, img, pos = 'center' }) => (
  <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-ink pt-32">
    <motion.img src={img} alt="" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }}
      className="absolute inset-0 h-full w-full object-cover opacity-60" style={{ objectPosition: pos }} />
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/60" />
    <div className="relative mx-auto w-full max-w-7xl px-6 pb-20">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-4 text-sm font-medium text-gold">{eyebrow}</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9, ease }} className="max-w-3xl text-5xl leading-[1.05] text-white md:text-7xl">{title}</motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{text}</motion.p>
    </div>
  </section>
);

export const CTA = ({ title = 'Let’s design something that lasts.', text = 'Tell us about your site, your ideas and your timeline. We will respond with how we would approach it.' }) => (
  <section className="bg-ink py-24">
    <Reveal className="mx-auto max-w-3xl px-6 text-center">
      <h2 className="text-4xl text-white md:text-6xl">{title}</h2>
      <p className="mx-auto mt-6 max-w-xl text-white/70">{text}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Btn to="/contact">Start a Project <ArrowRight size={16} /></Btn>
        <Btn to="/projects" variant="outline">View Our Work</Btn>
      </div>
    </Reveal>
  </section>
);

export const ProjectCard = ({ p, tall = false }) => (
  <Link to={`/projects/${p.slug}`} className="group block">
    <Photo src={p.img} pos={p.pos} alt={`${p.title}, ${p.label}`} className={tall ? 'aspect-[4/5]' : p.ratio} />
    <div className="flex items-start justify-between gap-4 pt-5">
      <div>
        <h3 className="text-2xl text-ink transition-colors group-hover:text-gold">{p.title}</h3>
        <p className="mt-1 text-sm text-slate">{p.label} • {p.loc} • {p.year}</p>
      </div>
      <ArrowUpRight className="mt-1 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" size={22} />
    </div>
  </Link>
);
