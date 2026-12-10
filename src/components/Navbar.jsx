import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenDemo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isLightPage = ['/privacy', '/terms', '/cookies'].includes(location.pathname);
  const useDarkText = scrolled || isLightPage;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHowItWorks = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#how-it-works');
    }
  };

  const navLinks = [
    { name: 'Platform', to: '/platform' },
    { name: 'Solutions', to: '/solutions' },
    { name: 'How It Works', to: '/#how-it-works', onClick: handleHowItWorks },
    { name: 'About', to: '/about' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        useDarkText
          ? 'bg-brand-cream/95 backdrop-blur-md shadow-sm border-b border-brand-travertine/40 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo - STRICTLY PRESERVED AS-IS */}
        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 group">
          <div className="relative h-11 w-11 md:h-12 md:w-12 rounded-full overflow-hidden shadow-sm flex items-center justify-center bg-transparent">
            <img
              src="/assets/logo/salesmuse-logo.png"
              alt="SalesMuse"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-editorial text-2xl md:text-3xl font-bold tracking-tight transition-colors ${
                useDarkText ? 'text-brand-forest' : 'text-brand-cream'
              }`}
            >
              SalesMuse
            </span>
            <span
              className={`text-[9px] tracking-[0.24em] uppercase font-sans font-semibold -mt-1 transition-colors ${
                useDarkText ? 'text-brand-emerald' : 'text-brand-travertine'
              }`}
            >
              Haute Visual Proposals
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
          {navLinks.map((link) =>
            link.onClick ? (
              <a
                key={link.name}
                href={link.to}
                onClick={link.onClick}
                className={`text-sm font-medium tracking-wide transition-all hover:text-brand-pink relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-brand-pink hover:after:w-full after:transition-all ${
                  useDarkText ? 'text-brand-forest' : 'text-brand-cream'
                }`}
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.to}
                className={`text-sm font-medium tracking-wide transition-all hover:text-brand-pink relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-brand-pink hover:after:w-full after:transition-all ${
                  location.pathname === link.to
                    ? 'text-brand-pink after:w-full'
                    : useDarkText
                    ? 'text-brand-forest'
                    : 'text-brand-cream'
                }`}
              >
                {link.name}
              </Link>
            )
          )}
          <Link
            to="/demos/hotel"
            className={`text-sm font-medium tracking-wide transition-all hover:text-brand-pink relative py-1 ${
              location.pathname.startsWith('/demos')
                ? 'text-brand-pink'
                : useDarkText
                ? 'text-brand-forest'
                : 'text-brand-cream'
            }`}
          >
            Demos
          </Link>
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/studio"
            className={`text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-full border transition-colors ${
              useDarkText
                ? 'border-brand-emerald/30 text-brand-emerald hover:border-brand-pink hover:text-brand-pink'
                : 'border-brand-travertine/35 text-brand-cream/95 hover:text-white hover:border-white'
            }`}
          >
            Studio
          </Link>
          <button
            onClick={onOpenDemo}
            className="group relative inline-flex items-center gap-2 bg-brand-pink text-white text-xs uppercase tracking-widest font-semibold px-5 py-2.5 rounded-full overflow-hidden shadow-glow-pink hover:bg-opacity-95 transition-all transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
            <span>Get a Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile & Tablet Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            useDarkText
              ? 'text-brand-forest hover:bg-brand-travertine/30'
              : 'text-brand-cream bg-brand-forest/60 border border-brand-travertine/30 backdrop-blur-md'
          }`}
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFF1E3] border-b border-brand-travertine px-6 py-6 space-y-4 shadow-2xl">
          {navLinks.map((link) =>
            link.onClick ? (
              <a
                key={link.name}
                href={link.to}
                onClick={link.onClick}
                className="block text-brand-forest font-editorial text-2xl hover:text-brand-pink transition-colors"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-brand-forest font-editorial text-2xl hover:text-brand-pink transition-colors"
              >
                {link.name}
              </Link>
            )
          )}
          <Link
            to="/demos/hotel"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-brand-forest font-editorial text-2xl hover:text-brand-pink transition-colors"
          >
            Live Sample Demos
          </Link>
          <Link
            to="/studio"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-brand-emerald font-editorial text-2xl font-bold hover:text-brand-pink transition-colors"
          >
            SalesMuse Studio
          </Link>
          <div className="pt-4 border-t border-brand-travertine/60 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full flex items-center justify-center gap-2 bg-brand-pink text-white font-semibold text-sm uppercase tracking-wider py-3 rounded-full shadow-glow-pink"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get a Demo</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
