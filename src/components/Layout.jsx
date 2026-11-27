import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { NAV, IMG } from '../data';
import { Btn } from './UI';

export const SOCIALS = [[Instagram, 'Instagram'], [Facebook, 'Facebook'], [Linkedin, 'LinkedIn'], [Twitter, 'X']];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 30);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  const link = ({ isActive }) => `relative py-2 text-sm transition-colors ${isActive ? 'text-gold' : 'text-white/80 hover:text-white'}`;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? 'bg-ink/95 backdrop-blur' : 'bg-ink/40 backdrop-blur-sm'}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" aria-label="Archora home" className="flex items-center">
          <img src={IMG.logo} alt="Archora" className="-my-2 h-24 w-auto" />
        </Link>
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
        </nav>
        <Btn to="/contact" className="hidden !py-3 lg:inline-flex">Let’s Talk</Btn>
        <button className="p-2 text-white lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-ink lg:hidden" aria-label="Mobile">
            <div className="flex flex-col gap-1 px-6 py-6">
              {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `py-3 font-serif text-2xl ${isActive ? 'text-gold' : 'text-white'}`}>{n.label}</NavLink>)}
              <Btn to="/contact" className="mt-4">Let’s Talk</Btn>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Footer = () => (
  <footer className="bg-ink text-white/70">
    <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4">
      <div className="md:col-span-2">
        <img src={IMG.logo} alt="Archora" className="-ml-6 h-28 w-auto" />
        <p className="mt-2 max-w-sm leading-relaxed">Architecture and interior design for people who want spaces that inspire, connect, and endure.</p>
        <div className="mt-6 flex gap-3">
          {SOCIALS.map(([I, l]) => <a key={l} href="#" aria-label={l} className="grid h-10 w-10 place-items-center border border-white/20 transition-colors hover:border-gold hover:text-gold"><I size={16} /></a>)}
        </div>
      </div>
      <div>
        <h4 className="mb-5 text-xl text-white">Explore</h4>
        <ul className="space-y-3 text-sm">{NAV.map((n) => <li key={n.to}><Link className="transition-colors hover:text-gold" to={n.to}>{n.label}</Link></li>)}</ul>
      </div>
      <div>
        <h4 className="mb-5 text-xl text-white">Studio</h4>
        <ul className="space-y-3 text-sm"><li>hello@yourdomain.com</li><li>+00 000 000 0000</li><li>Office address placeholder</li></ul>
      </div>
    </div>
    <div className="border-t border-white/10 py-6 text-center text-xs">© {new Date().getFullYear()} Archora. All rights reserved.</div>
  </footer>
);
