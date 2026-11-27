import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, CheckCircle2, Send } from 'lucide-react';
import { IMG } from '../data';
import { SOCIALS } from '../components/Layout';
import { Reveal, PageHero, Btn } from '../components/UI';

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' };
const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.';
  if (v.phone && !/^[+()\d\s-]{7,20}$/.test(v.phone)) e.phone = 'Enter a valid phone number.';
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject.';
  if (v.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).';
  return e;
};

export default function Contact() {
  const [v, setV] = useState(EMPTY);
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (ev) => { setV({ ...v, [k]: ev.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }); };
  const submit = (ev) => {
    ev.preventDefault();
    const e = validate(v); setErr(e);
    // Connect this to your backend, Formspree or EmailJS to receive messages.
    if (!Object.keys(e).length) { setSent(true); setV(EMPTY); }
  };
  const Field = ({ k, label, type = 'text', area }) => {
    const cls = `w-full border bg-white px-4 py-3.5 text-ink outline-none transition-colors focus:border-gold ${err[k] ? 'border-red-500' : 'border-mist'}`;
    return (
      <div className={area ? 'sm:col-span-2' : ''}>
        <label htmlFor={k} className="mb-2 block text-sm font-medium text-ink">{label}</label>
        {area ? <textarea id={k} rows={5} value={v[k]} onChange={set(k)} className={cls} aria-invalid={!!err[k]} /> : <input id={k} type={type} value={v[k]} onChange={set(k)} className={cls} aria-invalid={!!err[k]} />}
        {err[k] && <p role="alert" className="mt-1.5 text-sm text-red-600">{err[k]}</p>}
      </div>
    );
  };
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let’s talk about your project." text="Share a few details and we will get back to you to arrange a first conversation." img={IMG.p1} pos="50% 40%" />
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} role="status" className="border border-gold/50 bg-white p-12 text-center">
                <CheckCircle2 className="mx-auto text-gold" size={48} strokeWidth={1.3} />
                <h2 className="mt-5 text-4xl text-ink">Message sent</h2>
                <p className="mt-3 text-slate">Thank you. We will reply as soon as we can.</p>
                <Btn variant="dark" onClick={() => setSent(false)} className="mt-8">Send another message</Btn>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="grid gap-6 sm:grid-cols-2">
                {Field({k:'name', label:'Name'})}{Field({k:'email', label:'Email', type:'email'})}
                {Field({k:'phone', label:'Phone (optional)', type:'tel'})}{Field({k:'subject', label:'Subject'})}
                {Field({k:'message', label:'Message', area:true})}
                <div className="sm:col-span-2"><Btn type="submit" variant="dark">Send Message <Send size={16} /></Btn></div>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
        <Reveal delay={0.1} className="space-y-8 lg:col-span-2">
          {[[Mail, 'Email', 'hello@yourdomain.com'], [Phone, 'Phone', '+00 000 000 0000'], [MapPin, 'Studio', 'Office address placeholder']].map(([I, t, d]) => (
            <div key={t} className="flex gap-4"><I className="mt-1 shrink-0 text-gold" size={22} strokeWidth={1.4} /><div><p className="font-serif text-2xl text-ink">{t}</p><p className="text-slate">{d}</p></div></div>
          ))}
          <div className="flex gap-3 pt-2">{SOCIALS.map(([I, l]) => <a key={l} href="#" aria-label={l} className="grid h-11 w-11 place-items-center border border-mist text-ink transition-colors hover:border-gold hover:text-gold"><I size={18} /></a>)}</div>
        </Reveal>
      </section> 
    </>
  );
}
