import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data';
import { Reveal, Photo, CTA, Btn } from '../components/UI';

export default function ProjectDetail() {
  const { slug } = useParams();
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  if (i < 0) return (
    <section className="grid min-h-[70vh] place-items-center bg-ink px-6 pt-24 text-center">
      <div><h1 className="text-5xl text-white">Project not found</h1><p className="mt-4 text-white/70">This project does not exist or has moved.</p><Btn to="/projects" className="mt-8">Back to Projects</Btn></div>
    </section>
  );
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const meta = [['Location', p.loc], ['Year', p.year], ['Category', p.label], ['Area', p.area], ['Status', p.status]];
  return (
    <>
      <section className="bg-ink pb-16 pt-36">
        <div className="mx-auto max-w-7xl px-6">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-gold"><ArrowLeft size={16} /> All projects</Link>
          <h1 className="mt-6 text-5xl text-white md:text-7xl">{p.title}</h1>
          <p className="mt-3 text-gold">{p.label}</p>
        </div>
      </section>
      <section className="bg-ink">
        <div className="mx-auto max-w-7xl px-6">
          <Photo src={p.img} pos={p.pos} alt={p.title} className="aspect-[4/3] max-h-[80vh] w-full md:aspect-[16/9]" />
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <h2 className="text-4xl text-ink">About this project</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">{p.text}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="divide-y divide-mist border-y border-mist">
            {meta.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-4"><dt className="text-sm text-slate">{k}</dt><dd className="text-right text-ink">{v}</dd></div>)}
          </dl>
        </Reveal>
      </section>
      <Link to={`/projects/${next.slug}`} className="group block bg-white py-14">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div><p className="text-sm text-slate">Next project</p><p className="mt-1 font-serif text-4xl text-ink transition-colors group-hover:text-gold">{next.title}</p></div>
          <ArrowRight className="text-gold transition-transform group-hover:translate-x-2" size={32} />
        </div>
      </Link>
      <CTA />
    </>
  );
}
