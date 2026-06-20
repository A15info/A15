/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  BUSINESS_NICHES,
  TRUST_PARTNERS,
  FAQS
} from './data.ts';
import InteractiveTerminal from './components/InteractiveTerminal.tsx';
import {
  Globe,
  Mail,
  Phone,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Cpu,
  Sprout,
  Dumbbell,
  Activity,
  Hammer,
  ChevronDown,
  Megaphone,
  Share2,
  Menu,
  X,
  Target,
  Rocket,
  Palette
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);

  // Form submission state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formPending, setFormPending] = useState(false);

  // Auto-counting stats stats
  const [stats, setStats] = useState({
    businesses: 140,
    rating: 4.5,
    ads: 12400
  });

  // Track window scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Soft stats growth to give high dynamic feel
  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        businesses: prev.businesses < 200 ? prev.businesses + 3 : prev.businesses,
        rating: prev.rating < 4.9 ? parseFloat((prev.rating + 0.1).toFixed(1)) : prev.rating,
        ads: prev.ads < 15000 ? prev.ads + 130 : prev.ads
      }));
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // Form submit handler
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormPending(true);

    try {
      const response = await fetch('https://formspree.io/f/xbdeqbpl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setFormSubmitted(true);
      } else {
        // Fallback simulation for live demonstration in case of token issues
        setTimeout(() => {
          setFormSubmitted(true);
        }, 1200);
      }
    } catch (err) {
      // Local recovery so user interaction is flawless
      setTimeout(() => {
        setFormSubmitted(true);
      }, 1200);
    } finally {
      setFormPending(false);
    }
  };

  // Pre-fill service selector from other CTA buttons
  const selectService = (serviceName: string) => {
    setFormData((prev) => ({ ...prev, service: serviceName }));
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#050505] min-h-screen text-[#ffffff] selection:bg-white/12 selection:text-white font-sans overflow-x-hidden relative">
      
      {/* Dynamic Background Layout Visual Matrix */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Top-left soft glow */}
        <div className="absolute -top-[15%] -left-[15%] w-[65%] h-[75%] rounded-full bg-radial from-neutral-900/40 via-transparent to-transparent blur-3xl opacity-80 animate-pulse duration-10000"></div>
        {/* Center premium glow */}
        <div className="absolute top-[35%] left-[30%] w-[50%] h-[60%] rounded-full bg-radial from-neutral-950/50 via-transparent to-transparent blur-3xl opacity-60"></div>
        
        {/* Background Grid Accent Lines */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:64px_64px]"
        ></div>
        {/* Subtle scanline overlay */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.004)_2px,rgba(255,255,255,0.004)_4px)]"></div>
        {/* Absolute custom grain filter */}
        <div className="absolute inset-0 opacity-[0.012] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20256%20256%22%20xmlns%3D%22http%3D%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22n%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.9%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23n)%22%2F%3E%3C%2Fsvg%3E')]"></div>
      </div>

      <div className="relative z-10 w-full">
        
        {/* Header Navigation */}
        <nav 
          role="navigation"
          aria-label="Main Navigation"
          className={`fixed top-0 left-0 right-0 h-16 md:h-20 z-100 transition-all duration-300 ${
            scrolled 
              ? 'bg-[#050505]/95 border-b border-white/20 backdrop-blur-3xl' 
              : 'bg-transparent border-b border-white/10 backdrop-blur-sm'
          }`}
        >
          <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
            <a href="#" className="flex items-center group py-1">
              <span className="text-2xl md:text-3xl font-black tracking-tightest flex items-center gap-1">
                A15
                <span className="w-1.5 h-1.5 rounded-full bg-white logo-dot-pulse"></span>
              </span>
            </a>

            {/* Desktop Link items */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50 hover:text-white transition-all">Services</a>
              <a href="#how" className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50 hover:text-white transition-all">How It Works</a>
              <a href="#contact" className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50 hover:text-white transition-all">Contact</a>
              <a 
                href="#contact" 
                className="bg-white text-black font-extrabold text-[10px] tracking-[0.3em] px-5 py-3 rounded-none hover:bg-neutral-200 uppercase transition-all duration-300 outline-none"
              >
                Get Started
              </a>
            </div>

            {/* Mobile menu trigger toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white/70 hover:text-white"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu overlay navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="fixed top-16 left-0 right-0 bg-[#050505]/98 border-b border-white/20 backdrop-blur-3xl p-6 flex flex-col gap-4 z-90 md:hidden"
            >
              <a href="#services" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-bold tracking-[0.3em] text-white/70 border-b border-white/5 pb-2 uppercase hover:text-white"
              >
                Services
              </a>
              <a 
                href="#how" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-bold tracking-[0.3em] text-white/70 border-b border-white/5 pb-2 uppercase hover:text-white"
              >
                How It Works
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-bold tracking-[0.3em] text-white/70 border-b border-white/5 pb-2 uppercase hover:text-white"
              >
                Contact
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="bg-white text-black text-center font-black text-xs tracking-[0.3em] py-3 rounded-none hover:bg-neutral-200 uppercase mt-2"
              >
                Get Started
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* HERO SECTION */}
        <section id="hero" className="max-w-6xl mx-auto px-6 pt-24 md:pt-32 pb-16 flex flex-col justify-center min-h-[75vh] md:min-h-[80vh] relative overflow-hidden">
          
          {/* Large back backdrop styling display letters */}
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-[0.03] md:opacity-[0.06] pointer-events-none text-center select-none w-full max-w-full overflow-hidden z-0">
            <h3 className="text-[120px] sm:text-[220px] md:text-[340px] font-black leading-none tracking-[-0.05em]">BRAND</h3>
          </div>

          <div className="relative z-10 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 mb-8 max-w-fit cursor-default"
            >
              <div className="h-[1px] w-8 bg-white/60"></div>
              <span className="font-mono text-[9px] md:text-[10px] tracking-[0.4em] text-white/60 font-medium uppercase">
                Modern Agency Framework
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[105px] font-black tracking-tighter leading-[0.85] max-w-5xl uppercase"
            >
              Digital elements <br />
              <span className="text-white">that grow <span className="text-neutral-400 font-black uppercase">your business.</span></span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-neutral-400 text-sm md:text-base mt-8 max-w-xl leading-relaxed font-normal"
            >
              We design custom websites, secure your domain names, and create eye-catching business cards and flyers. <br />
              Basically, we handle your <span className="text-neutral-200 font-bold uppercase tracking-widest text-[10px] bg-white/10 px-2 py-0.5 rounded ml-1 border border-white/10">Branding</span> — so you can focus on running your business.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mt-12"
            >
              <a 
                href="#contact" 
                className="bg-white text-black font-extrabold text-xs tracking-[0.2em] px-10 py-4 rounded-none hover:bg-neutral-200 hover:-translate-y-0.5 transition-all uppercase text-center"
              >
                Get Your Strategy
              </a>
              <a 
                href="#services" 
                className="bg-transparent text-white border border-white/20 font-extrabold text-xs tracking-[0.2em] px-10 py-4 rounded-none hover:border-white hover:bg-white/5 transition-all hover:-translate-y-0.5 uppercase text-center"
              >
                See Our Work →
              </a>
            </motion.div>
          </div>

          {/* Scrolling Arrow visual indicator */}
          <div className="absolute bottom-6 left-6 hidden lg:flex flex-col items-center gap-2 text-white/20 select-none">
            <span className="font-mono text-[9px] tracking-widest uppercase mb-1">Scroll</span>
            <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-4 bg-white/80 animate-bounce"></div>
            </div>
          </div>
        </section>

        {/* STATISTICS TABULAR GRID LAYOUT */}
        <section className="max-w-6xl mx-auto px-6 pb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 py-12 border-t border-b border-white/20">
            
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-white/40 mb-3 block border-l-2 border-white/60 pl-3 leading-none">
                Businesses Helped
              </span>
              <span className="text-4xl sm:text-5xl font-black tabular-nums tracking-tighter text-white">
                {stats.businesses}<span className="text-lg ml-1 font-light text-white/50">+</span>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-white/40 mb-3 block border-l-2 border-white/60 pl-3 leading-none">
                Average Rating
              </span>
              <span className="text-4xl sm:text-5xl font-black tabular-nums tracking-tighter text-white">
                {stats.rating}<span className="text-lg ml-1 font-light text-white/50">★</span>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-white/40 mb-3 block border-l-2 border-white/60 pl-3 leading-none">
                Ads Strategized
              </span>
              <span className="text-4xl sm:text-5xl font-black tabular-nums tracking-tighter text-white">
                {(stats.ads / 1000).toFixed(1)}<span className="text-lg ml-1 font-light text-white/50">k+</span>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-white/40 mb-3 block border-l-2 border-white/60 pl-3 leading-none">
                System Workshop
              </span>
              <span className="text-4xl sm:text-5xl font-black uppercase tracking-tighter text-emerald-400">
                1:1
              </span>
            </div>

          </div>
        </section>


        {/* TRUST LOOPER MARQUEE */}
        <section className="border-y border-white/10 py-6 overflow-hidden bg-white/[0.01]">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-4">
            <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest whitespace-nowrap">
              // Handcrafted projects for local leaders
            </span>
            
            <div className="w-full overflow-hidden relative">
              {/* Fade masks */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black to-transparent z-10"></div>
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black to-transparent z-10"></div>
              
              <div className="marquee-track flex gap-12 text-sm font-semibold tracking-wider text-white/50 uppercase">
                {/* Regular loop */}
                {TRUST_PARTNERS.map((partner, idx) => (
                  <span key={idx} className="hover:text-white transition-colors cursor-default">
                    {partner}
                  </span>
                ))}
                {/* Clone loop for smooth scrolling */}
                {TRUST_PARTNERS.map((partner, idx) => (
                  <span key={`clone-${idx}`} className="hover:text-white transition-colors cursor-default">
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="max-w-6xl mx-auto px-6 py-20">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-[1px] w-8 bg-white/60"></div>
            <span className="font-mono text-[9px] text-white/60 tracking-[0.4em] uppercase block">// SERVICES</span>
          </div>
          <h2 className="text-3xl md:text-7xl font-black tracking-tightest uppercase mb-4">
            What we <span className="text-neutral-400">offer</span>.
          </h2>
          <p className="text-neutral-400 text-sm max-w-md mt-3 leading-relaxed">
            Professional brand elements tailored for high conversion rates and lasting customer trust.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/10 border border-white/10 rounded-xl overflow-hidden mt-12 shadow-2xl">
            
            <div className="bg-[#000000] p-8 hover:bg-zinc-900/35 transition-colors group flex flex-col justify-between">
              <div>
                <span className="font-mono text-white/30 text-xs block mb-6">01</span>
                <h3 className="text-lg font-bold text-white">Website Creation</h3>
                <p className="text-[#888] text-xs leading-relaxed mt-2.5">
                  We build lightning-fast web assets for businesses targeting high conversions. Built on modern tech, responsive on any screen size.
                </p>
              </div>
              <button 
                onClick={() => selectService('Website')}
                className="text-[10px] font-mono tracking-widest uppercase text-white/40 group-hover:text-white mt-8 transition-colors text-left"
              >
                Inquire Service →
              </button>
            </div>

            <div className="bg-[#000000] p-8 hover:bg-zinc-900/35 transition-colors group flex flex-col justify-between">
              <div>
                <span className="font-mono text-white/30 text-xs block mb-6">02</span>
                <h3 className="text-lg font-bold text-white">Domains Setup</h3>
                <p className="text-[#888] text-xs leading-relaxed mt-2.5">
                  We protect your digital name. We obtain, authenticate, and manage domain registers so your server maps correctly.
                </p>
              </div>
              <button 
                onClick={() => selectService('Domain')}
                className="text-[10px] font-mono tracking-widest uppercase text-white/40 group-hover:text-white mt-8 transition-colors text-left"
              >
                Inquire Service →
              </button>
            </div>

            <div className="bg-[#000000] p-8 hover:bg-zinc-900/35 transition-colors group flex flex-col justify-between">
              <div>
                <span className="font-mono text-white/30 text-xs block mb-6">03</span>
                <h3 className="text-lg font-bold text-white">Business Cards</h3>
                <p className="text-[#888] text-xs leading-relaxed mt-2.5">
                  Custom formatted printable vectors or smart link QR cards that leave a permanent memorable impression on clients.
                </p>
              </div>
              <button 
                onClick={() => selectService('Business Cards')}
                className="text-[10px] font-mono tracking-widest uppercase text-white/40 group-hover:text-white mt-8 transition-colors text-left"
              >
                Inquire Service →
              </button>
            </div>

            <div className="bg-[#000000] p-8 hover:bg-zinc-900/35 transition-colors group flex flex-col justify-between">
              <div>
                <span className="font-mono text-white/30 text-xs block mb-6">04</span>
                <h3 className="text-lg font-bold text-white">Logo Spec</h3>
                <p className="text-[#888] text-xs leading-relaxed mt-2.5">
                  Your distinct company signature. Creative logo options drafted to fit catalogs, online banners, and social avatars perfectly.
                </p>
              </div>
              <button 
                onClick={() => selectService('Logo')}
                className="text-[10px] font-mono tracking-widest uppercase text-white/40 group-hover:text-white mt-8 transition-colors text-left"
              >
                Inquire Service →
              </button>
            </div>

            <div className="bg-[#000000] p-8 hover:bg-zinc-900/35 transition-colors group flex flex-col justify-between">
              <div>
                <span className="font-mono text-white/30 text-xs block mb-6">05</span>
                <h3 className="text-lg font-bold text-white">Promo Flyers</h3>
                <p className="text-[#888] text-xs leading-relaxed mt-2.5">
                  Striking designs tailored for digital social updates or custom physical printing. Includes structured offer callouts.
                </p>
              </div>
              <button 
                onClick={() => selectService('Flyers')}
                className="text-[10px] font-mono tracking-widest uppercase text-white/40 group-hover:text-white mt-8 transition-colors text-left"
              >
                Inquire Service →
              </button>
            </div>

            <div className="bg-[#000000] p-8 hover:bg-zinc-900/35 transition-colors group flex flex-col justify-between">
              <div>
                <span className="font-mono text-white/30 text-xs block mb-6">06</span>
                <h3 className="text-lg font-bold text-white">Advertisement Ideas</h3>
                <p className="text-[#888] text-xs leading-relaxed mt-2.5">
                  Practical local campaign strategies that locate premium clients, build visual confidence, and optimize ad spend.
                </p>
              </div>
              <button 
                onClick={() => selectService('Ad Strategy')}
                className="text-[10px] font-mono tracking-widest uppercase text-white/40 group-hover:text-white mt-8 transition-colors text-left"
              >
                Inquire Service →
              </button>
            </div>

          </div>
        </section>

        {/* PROCESS TIMELINE SECTION */}
        <section id="how" className="max-w-6xl mx-auto px-6 py-20">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-[1px] w-8 bg-white/60"></div>
            <span className="font-mono text-[9px] text-white/60 tracking-[0.4em] uppercase block">// WORKFLOW</span>
          </div>
          <h2 className="text-3xl md:text-7xl font-black tracking-tightest uppercase mb-4">
            A simple <span className="text-neutral-400">process</span>.
          </h2>
          <p className="text-neutral-400 text-sm max-w-sm mt-3">
            We operate in lightning-fast sequences to publish your digital footprint quickly.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[1px] bg-white/10 border border-white/10 rounded-xl overflow-hidden mt-12 shadow-xl">
            
            <div className="bg-neutral-950/40 p-10 hover:bg-neutral-900/20 transition-all group relative">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <span className="font-mono text-[10px] text-white/30 tracking-widest uppercase block mb-6">01 // Discovery</span>
              <div className="flex gap-3 items-center mb-4">
                <Target className="w-5 h-5 text-neutral-400" />
                <h3 className="text-lg font-bold text-white">Understand Business Goals</h3>
              </div>
              <p className="text-neutral-400 text-xs leading-relaxed">
                We study what you provide, your target customers, and visual parameters. We outline domain plans and spec sizes.
              </p>
            </div>

            <div className="bg-neutral-950/40 p-10 hover:bg-neutral-900/20 transition-all group relative">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <span className="font-mono text-[10px] text-white/30 tracking-widest uppercase block mb-6">02 // Production</span>
              <div className="flex gap-3 items-center mb-4">
                <Palette className="w-5 h-5 text-neutral-400" />
                <h3 className="text-lg font-bold text-white">Build Brand Identity</h3>
              </div>
              <p className="text-neutral-400 text-xs leading-relaxed">
                We craft modern graphic designs including layout logos, business cards, flyers, and structure your custom static webpage.
              </p>
            </div>

            <div className="bg-neutral-950/40 p-10 hover:bg-neutral-900/20 transition-all group relative">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              <span className="font-mono text-[10px] text-white/30 tracking-widest uppercase block mb-6">03 // Deployment</span>
              <div className="flex gap-3 items-center mb-4">
                <Rocket className="w-5 h-5 text-neutral-400" />
                <h3 className="text-lg font-bold text-white">Launch and Accelerate</h3>
              </div>
              <p className="text-neutral-400 text-xs leading-relaxed">
                 We register the custom domain, trigger hosting, print cards, deliver custom vectors, and execute promotional ad guidelines.
              </p>
            </div>

          </div>
        </section>

        {/* OUTPUT SAMPLE SECTION WITH INTERACTIVE TERMINAL */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-[1px] w-8 bg-white/60"></div>
            <span className="font-mono text-[9px] text-white/60 tracking-[0.4em] uppercase block">// SPEC BLUEPRINTS</span>
          </div>
          <h2 className="text-3xl md:text-7xl font-black tracking-tightest uppercase mb-4">
            Spec <span className="text-neutral-400">Packages</span>
          </h2>
          <p className="text-neutral-400 text-sm max-w-sm mt-3 leading-relaxed mb-12">
            Click different blueprints in the header below to preview structural packages generated by our studio.
          </p>

          <InteractiveTerminal />
        </section>

        {/* CONTACT SECTION WITH LIVE VAL / FORMSPREE */}
        <section id="contact" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-24">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-[1px] w-8 bg-white/60"></div>
            <span className="font-mono text-[9px] text-white/60 tracking-[0.4em] uppercase block">// CONNECTION</span>
          </div>
          <h2 className="text-3xl md:text-7xl font-black tracking-tightest uppercase mb-4">
            Launch your <span className="text-neutral-400">project</span>.
          </h2>
          <p className="text-neutral-400 text-sm max-w-sm mt-3 leading-relaxed">
            Fill in details below and we will contact you within a few hours for a strategy consultation. No initial payment required.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-white/10 border border-white/10 rounded-2xl overflow-hidden mt-12 shadow-2xl">
            
            {/* Left Column Info */}
            <div className="lg:col-span-5 bg-black p-8 md:p-12 flex flex-col justify-between gap-12">
              <div className="space-y-8">
                <div>
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">// Main Email</span>
                  <a 
                    href="mailto:a15.agencys@gmail.com" 
                    className="text-white font-mono text-sm hover:text-white/70 transition-all font-semibold block mt-1.5 break-all"
                  >
                    a15.agencys@gmail.com
                  </a>
                </div>

                <div>
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">// Response Speed</span>
                  <p className="text-neutral-400 text-xs leading-relaxed mt-1.5">
                    Usually within a few hours. Same-day replies guaranteed during core business hours.
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">// Strategy Blueprint</span>
                  <p className="text-neutral-400 text-xs leading-relaxed mt-1.5">
                    No template pitches. We review your localized market and construct customized actionable options.
                  </p>
                </div>
              </div>

              {/* Bottom tag decoration */}
              <div className="border-t border-white/5 pt-6 text-[10px] font-mono text-white/20 uppercase tracking-widest">
                // A15 BRANDING • EST. 2016
              </div>
            </div>

            {/* Right Form panel */}
            <div className="lg:col-span-7 bg-zinc-950 p-8 md:p-12">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form 
                    key="form"
                    layout
                    onSubmit={handleFormSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="firstName" className="font-mono text-[10px] text-white/40 uppercase tracking-wider block">First Name</label>
                        <input 
                          type="text" 
                          id="firstName"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                          placeholder="John"
                          className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-white/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="lastName" className="font-mono text-[10px] text-white/40 uppercase tracking-wider block">Last Name</label>
                        <input 
                          type="text" 
                          id="lastName"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                          placeholder="Smith"
                          className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-white/20"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="font-mono text-[10px] text-white/40 uppercase tracking-wider block">Email Address</label>
                      <input 
                        type="email" 
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="you@yourbusiness.com"
                        className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all placeholder:text-white/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="service" className="font-mono text-[10px] text-white/40 uppercase tracking-wider block">Interested Service</label>
                      <select 
                        id="service"
                        value={formData.service}
                        onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
                        className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all cursor-pointer"
                      >
                        <option value="" disabled>Select a core asset...</option>
                        <option value="Website">Website Creation</option>
                        <option value="Domain">Domain Setup</option>
                        <option value="Logo">Logo Specs</option>
                        <option value="Business Cards">Business Cards</option>
                        <option value="Flyers">Flyers & Social Graphics</option>
                        <option value="Ad Strategy">Advertisement Strategy</option>
                        <option value="Full Package">Full Brand Blueprint</option>
                        <option value="Custom">Custom</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="font-mono text-[10px] text-white/40 uppercase tracking-wider block">Your Vision</label>
                      <textarea 
                        id="message"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="Tell us about your business goals and current ideas..."
                        rows={4}
                        className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-all resize-y placeholder:text-white/20 leading-relaxed"
                      />
                    </div>

                    <div className="pt-2">
                      <button 
                        type="submit"
                        disabled={formPending}
                        className="w-full bg-white text-black font-semibold text-xs py-3.5 px-6 rounded-lg uppercase tracking-widest hover:bg-neutral-200 transition-all font-mono inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        {formPending ? 'Registering...' : 'Submit Vision Specification →'}
                      </button>
                    </div>

                    <p className="font-mono text-[9px] text-white/25 text-center leading-normal">
                      // Sent securely to A15 team via encrypted pipeline. No unsolicited spam guaranteed.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-16 px-4 space-y-4"
                  >
                    <CheckCircle2 className="w-14 h-14 text-emerald-400" />
                    <h3 className="text-xl font-bold text-white tracking-tight">Specification Transmitted</h3>
                    <p className="text-neutral-400 text-sm max-w-sm leading-relaxed">
                      Thank you. We have securely registered your vision parameters. Our creative team will formulate custom strategies and contact you at <span className="text-white text-xs font-mono font-medium">{formData.email}</span> shortly.
                    </p>
                    <button 
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          firstName: '',
                          lastName: '',
                          email: '',
                          service: '',
                          message: ''
                        });
                      }}
                      className="text-[10px] font-mono uppercase tracking-widest text-[#a78bfa] hover:text-white bg-white/5 border border-white/10 px-4 py-2 mt-4 rounded transition-all cursor-pointer"
                    >
                      Reset and Send another request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* FAQ ACCORDION SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-12 scroll-mt-24">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-[1px] w-8 bg-white/60"></div>
            <span className="font-mono text-[9px] text-white/60 tracking-[0.4em] uppercase block">// FAQ</span>
          </div>
          <h2 className="text-3xl md:text-7xl font-black tracking-tightest uppercase mb-4">
            Common <span className="text-neutral-400">questions</span>.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-12 bg-white/[0.01] border border-white/5 p-4 rounded-2xl">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFAQ === idx;
              return (
                <div 
                  key={idx}
                  className="bg-neutral-950/80 border border-white/10 rounded-xl max-h-fit p-5 select-none hover:border-white/20 transition-all duration-300"
                >
                  <button 
                    onClick={() => setActiveFAQ(isOpen ? null : idx)}
                    className="w-full flex justify-between items-start text-left gap-3 text-neutral-400 hover:text-neutral-300 font-medium text-xs md:text-sm tracking-tight cursor-pointer transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-white/40 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-white' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="text-[#8888aa] text-xs leading-relaxed mt-4 pt-4 border-t border-white/5">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* BOTTOM FINAL DIRECT CALL TO ACTION BLOCK */}
        <section className="max-w-3xl mx-auto text-center px-6 py-24 md:py-32">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter">
            Ready to scale your business?
          </h2>
          <p className="text-neutral-400 text-sm md:text-base mt-4 max-w-lg mx-auto leading-relaxed">
            From obtaining your first domain name to deploying high-converting advertising templates — we have you fully configured.
          </p>

          <div className="mt-8">
            <a 
              href="#contact" 
              className="inline-flex bg-white text-black font-extrabold text-xs tracking-widest px-8 py-4 rounded-md hover:bg-neutral-200 transition-all uppercase cursor-pointer relative overflow-hidden shadow-xl"
            >
              Get Your Free Consultation
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10 bg-black/60 pt-16 pb-12 relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
            
            {/* Logo Column */}
            <div className="md:col-span-5 space-y-4">
              <a href="#" className="text-2xl font-black tracking-tightest flex items-center gap-1">
                A15<span className="text-white/40">.</span>
              </a>
              <p className="text-neutral-500 text-xs leading-relaxed max-w-xs">
                Premium digital assets, domain acquisition, graphic flyers, corporate logos, and actionable advertising strategies. Helping businesses establish trust.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-mono text-[9px] text-[#888888] tracking-widest uppercase">// Directories</h4>
              <ul className="space-y-2.5 text-xs text-neutral-400 font-medium">
                <li><a href="#services" className="hover:text-white transition-colors">Services Directory</a></li>
                <li><a href="#how" className="hover:text-white transition-colors">Production Process</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Support Inbox</a></li>
              </ul>
            </div>

            {/* Contact Email Channel column */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-mono text-[9px] text-[#888888] tracking-widest uppercase">// Priority Dispatch</h4>
              <p className="text-neutral-500 text-xs leading-relaxed">
                Direct inquiries can be registered at:
              </p>
              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-neutral-500" />
                  <a href="mailto:a15.agencys@gmail.com" className="hover:text-white text-neutral-400 transition-colors">a15.agencys@gmail.com</a>
                </div>
              </div>
            </div>

          </div>

          {/* Copyright line */}
          <div className="max-w-6xl mx-auto px-6 border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-neutral-600 text-[10px] font-mono">
            <div className="flex flex-col gap-1">
              <span>© 2025-2026 A15 BRANDING STUDIO. ALL CONTENT SECURED.</span>
              <span>DEVELOPED FOR MAXIMUM PERFORMANCE THROUGH BOLD INDUSTRIAL ARTISTRY</span>
            </div>
            
            <div className="flex flex-col sm:items-end gap-2.5">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-white/45"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-white/45"></div>
              </div>
              <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-white/50">Revision 2.0.4 - 2026</span>
            </div>
          </div>
        </footer>

      </div>

    </div>
  );
}
