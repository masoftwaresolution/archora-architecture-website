import { Eye, Target, Compass } from 'lucide-react';
import { IMG, PROCESS, TEAM } from '../data';
import { Reveal, Photo, Title, PageHero, CTA } from '../components/UI';

const PILLARS = [
  [Eye, 'Our Vision', 'To be recognised internationally for architecture that is calm, confident and built to last.'],
  [Target, 'Our Mission', 'To deliver thoughtful, buildable designs through honest collaboration with every client.'],
  [Compass, 'Design Philosophy', 'Proportion before decoration. Light before ornament. Materials that age with grace.'],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="A studio devoted to timeless design." text="Archora brings together architects, interior designers and visualization artists in one studio." img={IMG.p2} pos="50% 25%" />

      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 lg:grid-cols-2">
        <Reveal>
          <Title eyebrow="About Archora" text="We believe a building should feel right the moment you step into it. That feeling comes from many small decisions: the angle of a roof, the height of a window, the texture of a wall. Our job is to make each of them deliberately.">Architecture with a point of view.</Title>
        </Reveal>
        <Photo src={IMG.p1} alt="Modern residence by Archora" className="aspect-[5/4]" />
      </section>

      <section className="bg-white py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-5">
          <Photo src={IMG.p2} pos="50% 70%" alt="Villa terrace detail" className="aspect-[4/5] lg:col-span-2" />
          <Reveal className="lg:col-span-3 lg:pl-8">
            <Title eyebrow="Our Story">From a single sketch to a full studio.</Title>
            <div className="mt-6 max-w-xl space-y-5 leading-relaxed text-slate">
              <p>Archora began with a simple conviction: that good architecture should be both beautiful and practical. What started as a small team designing private homes has grown into a multi-disciplinary studio.</p>
              <p>Today we work across residential, commercial and interior projects, bringing the same care to a family home as to a corporate headquarters.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-px bg-mist md:grid-cols-3">
          {PILLARS.map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="bg-warm p-10">
              <I className="text-gold" size={30} strokeWidth={1.4} />
              <h3 className="mt-6 text-3xl text-ink">{t}</h3>
              <p className="mt-3 leading-relaxed text-slate">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Title eyebrow="Our Approach" light text="A clear, collaborative process in six stages, from first conversation to handover.">How we work</Title>
          <ol className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 0.08} className="bg-ink p-9">
                <p className="font-serif text-4xl text-gold">{i + 1}</p>
                <h3 className="mt-4 text-2xl text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <Title eyebrow="Our Team" center text="Placeholder roles. Replace with your real team members and portraits.">The people behind the work</Title>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.n} delay={i * 0.08} className="group text-center">
              <div className="mx-auto grid aspect-[4/5] w-full place-items-center bg-mist transition-colors duration-500 group-hover:bg-charcoal">
                <img src={IMG.logo} alt="" className="w-2/3 opacity-60 transition-opacity group-hover:opacity-100" />
              </div>
              <h3 className="mt-5 text-2xl text-ink">{m.n}</h3>
              <p className="text-sm text-slate">{m.r}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
