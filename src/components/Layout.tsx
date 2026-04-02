import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Instagram, 
  Twitter, 
  Linkedin,
  Menu,
  X
} from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'services', path: '/services' },
    { name: 'process', path: '/process' },
    { name: 'pricing', path: '/pricing' },
  ];

  return (
    <div className="relative overflow-x-hidden bg-charcoal selection:bg-bone selection:text-charcoal min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-16 flex justify-between items-center glass">
        <Link to="/" className="text-xl font-display font-black tracking-tight lowercase">
          honed<span className="text-bone/40">.</span>digital
        </Link>
        
        <div className="hidden md:flex gap-12 items-center text-[10px] font-bold lowercase tracking-[0.2em]">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`transition-colors ${location.pathname === link.path ? 'text-bone' : 'text-muted hover:text-bone'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary-minimal">inquire</Link>
        </div>

        <button 
          className="md:hidden text-bone"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-40 bg-charcoal pt-32 px-6 flex flex-col gap-8 text-2xl font-medium lowercase"
        >
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-bone font-bold">inquire</Link>
        </motion.div>
      )}

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-24 px-6 md:px-16 border-t border-brand-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div>
            <Link to="/" className="text-xl font-display font-black tracking-tight lowercase mb-6 block">
              honed<span className="text-bone/40">.</span>digital
            </Link>
            <p className="text-muted text-xs max-w-xs leading-relaxed">
              your website should be your hardest working asset. let's make it one.
            </p>
          </div>

          <div className="flex gap-12 text-muted">
            <a href="#" className="hover:text-bone transition-colors"><Instagram size={18} /></a>
            <a href="#" className="hover:text-bone transition-colors"><Twitter size={18} /></a>
            <a href="#" className="hover:text-bone transition-colors"><Linkedin size={18} /></a>
          </div>

          <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted">
            &copy; {new Date().getFullYear()} honed digital.
          </div>
        </div>
      </footer>
    </div>
  );
}
