import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Factory, 
  ArrowRight, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ChevronDown, 
  Menu, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Shield, 
  BookOpen, 
  Target, 
  Eye, 
  CheckCircle2, 
  Flame, 
  Check, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube 
} from 'lucide-react';

import { SERVICES, HOW_IT_WORKS_STEPS, STATS, SERVICES_DROPDOWN_ITEMS, SECTORS_DROPDOWN_ITEMS, IMAGES } from './data';
import BookNowModal from './components/BookNowModal';
import ProjectGallery from './components/ProjectGallery';
import BlogSection from './components/BlogSection';
import ContactForm from './components/ContactForm';
import FAQSection from './components/FAQSection';

export default function App() {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState<'services' | 'sectors' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'about' | 'mission' | 'vision'>('about');
  const [currentPage, setCurrentPage] = useState<string>('home');

  const showPage = (pageId: string) => {
    setCurrentPage(pageId);
    document.querySelectorAll('.page').forEach(function(p) {
      (p as HTMLElement).style.display = 'none';
    });
    var el = document.getElementById('page-' + pageId);
    if (el) { el.style.display = 'block'; }
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).showPage = showPage;
    }
  });

  // Sticky header support
  const [isSticky, setIsSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 120);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (elementId: string) => {
    showPage('home');
    setTimeout(() => {
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
      
      {/* 1. TOP BAR */}
      <div className="bg-navy-deep text-white/90 border-b border-white/10 text-xs py-2.5 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Left Info: Contact */}
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 items-center">
            <a href="tel:+17784804328" className="flex items-center gap-1.5 hover:text-orange-accent transition-colors">
              <Phone size={13} className="text-orange-accent" />
              <span className="font-semibold font-mono tracking-tight">+1 (778) 480-4328</span>
            </a>
            <span className="hidden sm:inline text-white/20">|</span>
            <a href="mailto:info@lakecountryhvac.com" className="flex items-center gap-1.5 hover:text-orange-accent transition-colors font-inter">
              <Mail size={13} className="text-orange-accent" />
              <span>info@lakecountryhvac.com</span>
            </a>
          </div>
          
          {/* Right Info: Operation Timing */}
          <div className="flex items-center gap-2 text-white/80 font-inter">
            <Clock size={13} className="text-orange-accent" />
            <span>Mon–Fri 8:00 AM – 5:00 PM</span>
            <span className="bg-orange-accent/20 text-orange-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ml-1">
              Active Dispatch
            </span>
          </div>
        </div>
      </div>

      {/* 2. HEADER / NAVIGATION BAR */}
      <nav 
        className={`w-full z-40 ${
          isSticky 
            ? 'fixed top-0 left-0 text-white shadow-xl py-3 border-b border-white/5 animate-fade-in' 
            : 'relative text-white border-b border-white/10 py-4'
        }`}
        style={{ backgroundColor: '#0c1f3d' }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          
          {/* Logo Brand Title */}
          <button 
            onClick={() => handleScrollTo('hero')}
            className="flex items-center gap-2 text-left cursor-pointer transition-transform hover:scale-101 shrink-0"
            id="logo-brand-btn"
          >
            <div className="p-2 rounded-lg flex items-center justify-center bg-orange-accent text-white">
              <Flame size={20} className="animate-pulse" />
            </div>
            <div>
              <span className="text-base md:text-lg font-bold block leading-none uppercase tracking-tight text-white">
                Lake Country
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#f47920] block font-inter mt-0.5">
                Heating & AC
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links (Centered) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <button 
              onClick={() => handleScrollTo('hero')}
              className="text-xs xl:text-sm font-semibold hover:text-[#f47920] transition-colors cursor-pointer text-slate-100"
              id="nav-link-home"
            >
              Home
            </button>
            <button 
              onClick={() => handleScrollTo('sectors')}
              className="text-xs xl:text-sm font-semibold hover:text-[#f47920] transition-colors cursor-pointer text-slate-100"
              id="nav-link-commercial"
            >
              Commercial
            </button>
            <button 
              onClick={() => handleScrollTo('sectors')}
              className="text-xs xl:text-sm font-semibold hover:text-[#f47920] transition-colors cursor-pointer text-slate-100"
              id="nav-link-industrial"
            >
              Industrial
            </button>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setDesktopDropdown('services')}
              onMouseLeave={() => setDesktopDropdown(null)}
            >
              <button 
                className="text-xs xl:text-sm font-semibold flex items-center gap-1 hover:text-[#f47920] transition-colors cursor-pointer text-slate-100"
                id="nav-dropdown-services"
              >
                Services
                <ChevronDown size={14} className={`transition-transform duration-200 ${desktopDropdown === 'services' ? 'rotate-180 text-orange-accent' : ''}`} />
              </button>
              
              {desktopDropdown === 'services' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden py-3 text-slate-800 animate-fade-in z-50">
                  <div className="px-4 pb-2 border-b border-slate-100 mb-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-inter">HVAC/R Core Disciplines</span>
                  </div>
                  {SERVICES_DROPDOWN_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleScrollTo('services')}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 flex flex-col text-slate-700 hover:text-navy-deep group cursor-pointer"
                      id={`dropdown-service-${item.id}`}
                    >
                      <span className="text-xs font-bold font-sans group-hover:text-orange-accent transition-colors">{item.name}</span>
                      <span className="text-[10px] text-slate-400 font-inter mt-0.5">{item.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sectors Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setDesktopDropdown('sectors')}
              onMouseLeave={() => setDesktopDropdown(null)}
            >
              <button 
                className="text-xs xl:text-sm font-semibold flex items-center gap-1 hover:text-[#f47920] transition-colors cursor-pointer text-slate-100"
                id="nav-dropdown-sectors"
              >
                Sectors We Serve
                <ChevronDown size={14} className={`transition-transform duration-200 ${desktopDropdown === 'sectors' ? 'rotate-180 text-orange-accent' : ''}`} />
              </button>

              {desktopDropdown === 'sectors' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden py-3 text-slate-800 animate-fade-in z-50">
                  <div className="px-4 pb-2 border-b border-slate-100 mb-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-inter">Industry Alignment</span>
                  </div>
                  {SECTORS_DROPDOWN_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleScrollTo('sectors')}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 flex flex-col text-slate-700 hover:text-navy-deep group cursor-pointer"
                      id={`dropdown-sector-${item.id}`}
                    >
                      <span className="text-xs font-bold font-sans group-hover:text-orange-accent transition-colors">{item.name}</span>
                      <span className="text-[10px] text-slate-400 font-inter mt-0.5">{item.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button 
              onClick={() => handleScrollTo('gallery')}
              className="text-xs xl:text-sm font-semibold hover:text-[#f47920] transition-colors cursor-pointer text-slate-100"
              id="nav-link-gallery"
            >
              Gallery
            </button>
            <button 
              onClick={() => handleScrollTo('contact')}
              className="text-xs xl:text-sm font-semibold hover:text-[#f47920] transition-colors cursor-pointer text-slate-100"
              id="nav-link-contact"
            >
              Contact
            </button>
          </div>

          {/* Book Now Button CTA & Hamburger menu */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => { showPage('contact'); window.scrollTo(0,0); }} 
              style={{
                background: '#e87722', 
                color: 'white', 
                padding: '10px 22px', 
                border: 'none', 
                borderRadius: '6px', 
                fontSize: '14px', 
                fontWeight: 700, 
                cursor: 'pointer', 
                textTransform: 'uppercase', 
                letterSpacing: '1px'
              }}
            >
              Book Now
            </button>

            {/* Mobile burger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg transition-colors cursor-pointer text-white hover:bg-white/10"
              aria-label="Toggle mobile menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>

        {/* Mobile slide-down menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white text-slate-800 border-b border-slate-200 shadow-2xl z-50 animate-fade-in-down py-4 font-inter text-sm">
            <div className="flex flex-col space-y-3.5 px-6">
              <button onClick={() => handleScrollTo('hero')} className="text-left font-semibold text-slate-800 hover:text-orange-accent">Home</button>
              <hr className="border-slate-100" />
              <button onClick={() => handleScrollTo('sectors')} className="text-left font-semibold text-slate-800 hover:text-orange-accent">Commercial & Industrial</button>
              <hr className="border-slate-100" />
              <a 
                onClick={() => { showPage('services'); window.scrollTo(0,0); }} 
                style={{
                  display: 'block', 
                  padding: '16px 0', 
                  fontSize: '16px', 
                  color: '#0c1f3d', 
                  fontWeight: 600, 
                  cursor: 'pointer', 
                  borderBottom: '1px solid #eee', 
                  textDecoration: 'none'
                }}
              >
                Our HVAC Services
              </a>
              <hr className="border-slate-100" />
              <button onClick={() => handleScrollTo('gallery')} className="text-left font-semibold text-slate-800 hover:text-orange-accent">Gallery</button>
              <hr className="border-slate-100" />
              <button onClick={() => handleScrollTo('contact')} className="text-left font-semibold text-slate-800 hover:text-orange-accent">Contact</button>
            </div>
          </div>
        )}
      </nav>

      {/* HOME PAGE VIEW */}
      <div id="page-home" className={`page ${currentPage === 'home' ? 'active' : ''}`} style={{ backgroundColor: '#ffffff' }}>

      {/* 3. HERO SECTION */}
      <section 
        id="hero" 
        className="relative bg-[#0a1f44] text-white py-14 lg:py-24 px-4 md:px-8 overflow-hidden"
        style={{ backgroundColor: '#0a1f44' }}
      >
        {/* Subtle mesh overlay for abstract corporate tech feel */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep to-slate-900 opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero details */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-white/15 text-orange-400 rounded-full border border-white/10 text-xs font-semibold tracking-wider font-inter">
              <Sparkles size={14} className="text-orange-accent" />
              Kelowna, Okanagan Facility Specialists
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-5xl font-extrabold tracking-tight leading-tight md:leading-none text-white font-sans">
              25 Years of Trusted <span className="text-[#f47920]">HVAC Solutions</span> for Commercial & Industrial Excellence
            </h1>
            
            <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-inter font-light leading-relaxed">
              We specialize in custom heating, ventilation, air conditioning, and process cooling designs built to optimize air quality and comply with modern BC building regulations. Maximize performance while trimming energy margins up to 40%.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => handleScrollTo('about')}
                className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider rounded-lg border border-white/25 hover:border-white/40 transition-all cursor-pointer"
                id="hero-about-btn"
              >
                Learn More About Us
              </button>
              <button
                onClick={() => handleScrollTo('gallery')}
                className="px-6 py-3 bg-[#f47920] hover:bg-orange-accent-hover text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-lg hover:shadow-orange-500/20 transition-all hover:scale-[1.02] cursor-pointer"
                id="hero-projects-btn"
              >
                Explore Our Projects
              </button>
            </div>

            {/* Live details tag list */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-3 md:gap-6 text-left">
              <div>
                <span className="text-xl md:text-2xl font-bold block text-orange-400">850+</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Completed Builds</span>
              </div>
              <div>
                <span className="text-xl md:text-2xl font-bold block text-orange-400">100%</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Satisfaction</span>
              </div>
              <div>
                <span className="text-xl md:text-2xl font-bold block text-orange-400">24/7</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Support Active</span>
              </div>
            </div>
          </div>

          {/* Hero Side Image - Our beautiful generated layout asset */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-[#f47920] rounded-2xl blur-lg opacity-30 animate-pulse" />
            <div className="relative bg-navy-deep rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src={IMAGES.hero} 
                alt="Expert technicians working on modern HVAC installations in Kelowna" 
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover max-h-[440px] transform hover:scale-101 transition-transform duration-500"
              />
              {/* Badge overlay on image */}
              <div className="absolute bottom-4 left-4 right-4 bg-navy-deep/90 backdrop-blur-sm p-4 rounded-xl border border-white/10 flex items-center gap-3">
                <div className="p-2 bg-orange-accent rounded-lg text-white">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">Fully Insured & Red Seal Certified</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Commercial Gas A & Refrigeration Contractors</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. "HOW WE CAN HELP YOU" SECTION */}
      <section 
        id="sectors" 
        className="py-14 lg:py-20 px-4 md:px-8 bg-white text-slate-800"
        style={{ backgroundColor: '#ffffff' }}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase font-extrabold text-[#f47920] tracking-widest block font-inter">Specialized Comfort Architecture</span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-navy-deep tracking-tight">How We Can Help You Succeed</h2>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xl mx-auto mt-2">
              We provide tailored air treatment diagnostics and full structural engineering execution for custom layouts. Select your primary organizational sector below.
            </p>
          </div>

          {/* Side by side Service cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Card 1: Commercial */}
            <div className="group bg-[#F8FAFC] rounded-2xl overflow-hidden border border-slate-200/50 shadow-sm hover:shadow-xl transition-[box-shadow] duration-300 flex flex-col justify-between" style={{ backgroundColor: '#f8fafc' }}>
              <div>
                {/* Visual Header Image */}
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80" 
                    alt="Commercial HVAC Systems" 
                    style={{ width: '100%', height: '250px', objectFit: 'cover', display: 'block', borderRadius: '10px 10px 0 0' }} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-5 left-6 text-white">
                    <span className="bg-[#f47920] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded mb-2 inline-block">
                      Enterprise Solutions
                    </span>
                    <h3 className="text-xl font-bold">{SERVICES[0].title}</h3>
                  </div>
                </div>

                {/* Inner Body text details */}
                <div className="p-6 md:p-8 space-y-4">
                  <h4 className="text-base font-extrabold text-orange-accent uppercase tracking-wide">
                    {SERVICES[0].subtitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 font-inter leading-relaxed">
                    {SERVICES[0].description}
                  </p>
                  
                  {/* Bullets */}
                  <ul className="space-y-2.5 text-xs text-slate-700">
                    {SERVICES[0].bullets.map((bullet, i) => (
                      <li key={i} className="flex gap-2 items-center font-inter">
                        <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action trigger button */}
              <div className="p-6 md:p-8 pt-0">
                <button
                  onClick={() => showPage('commercial')}
                  className="w-full py-3 bg-navy-deep hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-colors duration-300"
                  id="explore-commercial-hvac-btn"
                >
                  Explore Commercial HVAC
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Card 2: Industrial */}
            <div className="group bg-[#F8FAFC] rounded-2xl overflow-hidden border border-slate-200/50 shadow-sm hover:shadow-xl transition-[box-shadow] duration-300 flex flex-col justify-between" style={{ backgroundColor: '#f8fafc' }}>
              <div>
                {/* Visual Header Image */}
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <img 
                    src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80" 
                    alt="Industrial HVAC Systems" 
                    style={{ width: '100%', height: '250px', objectFit: 'cover', display: 'block', borderRadius: '10px 10px 0 0' }} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-5 left-6 text-white">
                    <span className="bg-[#f47920] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded mb-2 inline-block">
                      Heavy Industrial Performance
                    </span>
                    <h3 className="text-xl font-bold">{SERVICES[1].title}</h3>
                  </div>
                </div>

                {/* Inner Body text details */}
                <div className="p-6 md:p-8 space-y-4">
                  <h4 className="text-base font-extrabold text-orange-accent uppercase tracking-wide">
                    {SERVICES[1].subtitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 font-inter leading-relaxed">
                    {SERVICES[1].description}
                  </p>

                  {/* Bullets */}
                  <ul className="space-y-2.5 text-xs text-slate-700">
                    {SERVICES[1].bullets.map((bullet, i) => (
                      <li key={i} className="flex gap-2 items-center font-inter">
                        <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action trigger button */}
              <div className="p-6 md:p-8 pt-0">
                <button
                  onClick={() => showPage('industrial')}
                  className="w-full py-3 bg-navy-deep hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-colors duration-300"
                  id="explore-industrial-hvac-btn"
                >
                  Explore Industrial HVAC
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. HOW IT WORKS (4-STEP PROCESS) */}
      <section 
        className="py-14 lg:py-20 bg-navy-deep text-white px-4 md:px-8 relative overflow-hidden"
        style={{ backgroundColor: '#0a1f44' }}
      >
        {/* Background micro grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">
          
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase font-extrabold text-orange-400 tracking-widest block font-inter">Structured Engineering Execution</span>
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">Our 4-Step Operational Process</h2>
            <p className="text-xs md:text-sm text-slate-400 font-inter">
              We leverage an optimized workflow model to execute on timeframe demands while asserting continuous quality over climate matrices.
            </p>
          </div>

          {/* Stepper Grid Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            
            {/* Horizontal timeline connectors (Desktop only) */}
            <div className="hidden lg:block absolute top-16 left-12 right-12 h-1 bg-gradient-to-r from-orange-400 via-[#f47920] to-orange-600/30 z-0" />

            {HOW_IT_WORKS_STEPS.map((step) => (
              <div 
                key={step.number}
                className="relative bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col hover:bg-white/10 z-10 space-y-4"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
              >
                
                {/* Step indicator header */}
                <div className="flex justify-between items-center">
                  <div className="w-12 h-12 rounded-xl bg-orange-accent text-white flex items-center justify-center text-lg font-bold shadow-md shadow-orange-500/10 shrink-0">
                    {step.number}
                  </div>
                  <span className="text-6xl font-extrabold text-white/5 select-none font-mono">
                    0{step.number}
                  </span>
                </div>

                {/* Step contents */}
                <div className="space-y-1.5 flex-1">
                  <h4 className="text-base font-bold text-white tracking-wide">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-inter font-light">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}

          </div>

          {/* Prompt CTA booking link centered inside process flow */}
          <div className="text-center pt-4">
            <button 
              onClick={() => { showPage('contact'); window.scrollTo(0,0); }} 
              style={{
                background: '#e87722', 
                color: 'white', 
                padding: '14px 28px', 
                border: 'none', 
                borderRadius: '6px', 
                fontSize: '15px', 
                fontWeight: 700, 
                cursor: 'pointer', 
                textTransform: 'uppercase', 
                letterSpacing: '1px'
              }}
            >
              Consult a Mechanical Advisor
            </button>
          </div>

        </div>
      </section>

      {/* 6. ABOUT / STATS SECTION */}
      <section 
        id="about" 
        className="py-14 lg:py-20 px-4 md:px-8 bg-white text-slate-800"
        style={{ backgroundColor: '#ffffff' }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Description */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex px-3 py-1 bg-slate-100 rounded text-xs font-semibold text-navy-deep font-inter">
              About Lake Country Heating & AC
            </div>
            
            <h2 className="text-2xl md:text-3xl font-extrabold text-navy-deep tracking-tight">
              Trusted Commercial & Industrial HVAC/R Experts Since 1999
            </h2>

            <p className="text-sm font-inter text-slate-600 leading-relaxed">
              Lake Country Heating & AC has built an uncompromised reputation as the premier commercial climate mechanical contractor in Kelowna and the Okanagan Valley. For over 25 years, our Red Seal technicians and journeymen gasfitters have helped businesses sustain reliable environment conditions.
            </p>

            <p className="text-sm font-inter text-slate-600 leading-relaxed">
              We design, install, decommission, and maintain a high catalog frequency of critical systems. Our solutions guarantee strict compliance with safety codes, optimized decibel ratings, and energy footprint reduction structures.
            </p>

            {/* Vision and Mission subsections tab buttons */}
            <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="flex bg-slate-50 border-b border-slate-200">
                <button
                  onClick={() => setActiveTab('about')}
                  className={`flex-1 py-3 text-xs font-bold uppercase cursor-pointer transition-colors ${activeTab === 'about' ? 'bg-white text-orange-accent border-r border-slate-200' : 'text-slate-500 hover:text-navy-deep'}`}
                  id="tab-btn-about-why"
                >
                  Our Core Values
                </button>
                <button
                  onClick={() => setActiveTab('mission')}
                  className={`flex-1 py-3 text-xs font-bold uppercase cursor-pointer transition-colors ${activeTab === 'mission' ? 'bg-white text-orange-accent border-x border-slate-200' : 'text-slate-500 hover:text-navy-deep'}`}
                  id="tab-btn-mission"
                >
                  Our Mission
                </button>
                <button
                  onClick={() => setActiveTab('vision')}
                  className={`flex-1 py-3 text-xs font-bold uppercase cursor-pointer transition-colors ${activeTab === 'vision' ? 'bg-white text-orange-accent border-l border-slate-200' : 'text-slate-500 hover:text-navy-deep'}`}
                  id="tab-btn-vision"
                >
                  Our Vision
                </button>
              </div>
              
              <div className="p-5 min-h-[140px] flex items-center bg-white font-inter text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeTab === 'about' && (
                  <div className="space-y-2">
                    <p className="font-bold text-slate-800 text-sm flex items-center gap-1.5 mb-1 text-navy-deep">
                      <Shield size={16} className="text-orange-accent" /> Safety & Professional Integrity
                    </p>
                    <p>We mandate ongoing technical upgrades, rigorous diagnostic workflows, transparent itemized billing cycles, and complete licensing alignment across our entire mechanical staff.</p>
                  </div>
                )}
                {activeTab === 'mission' && (
                  <div className="space-y-2">
                    <p className="font-bold text-slate-800 text-sm flex items-center gap-1.5 mb-1 text-navy-deep">
                      <Target size={16} className="text-orange-accent" /> High Performance Energy Mission
                    </p>
                    <p>To deliver advanced commercial air solutions across Western Canada that enhance facility longevity, conserve power targets, and secure climate-driven comfort parameters.</p>
                  </div>
                )}
                {activeTab === 'vision' && (
                  <div className="space-y-2">
                    <p className="font-bold text-slate-800 text-sm flex items-center gap-1.5 mb-1 text-navy-deep">
                      <Sparkles size={16} className="text-orange-accent" /> The Carbon-Neutral Objective
                    </p>
                    <p>To lead the Okanagan Valley transition to highly optimized heat pumps and VRFs, helping facilities achieve net-zero regulatory steps while lowering recurring energy spends.</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Right Column Visual Stats block */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {STATS.map((stat, i) => (
              <div 
                key={i}
                className="bg-[#F8FAFC] border border-slate-200/50 rounded-2xl p-6 flex flex-col justify-between text-left space-y-4 hover:border-orange-accent transition-[border-color] duration-300"
                style={{ backgroundColor: '#f8fafc' }}
              >
                <div>
                  <span className="text-xs text-orange-accent uppercase tracking-wider font-extrabold font-inter">
                    {stat.label}
                  </span>
                  <div className="text-4xl md:text-5xl font-extrabold text-navy-deep mt-1">
                    {stat.value}
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-inter leading-relaxed pt-3 border-t border-slate-200/50">
                  {stat.sublabel}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* 7. PROJECT GALLERY SECTION */}
      <section 
        id="gallery" 
        className="py-14 lg:py-20 px-4 md:px-8 bg-white text-slate-800"
        style={{ backgroundColor: '#ffffff' }}
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase font-extrabold text-[#f47920] tracking-widest block font-inter">Quality Execution Portfolio</span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-navy-deep tracking-tight">Okanagan Projects Gallery</h2>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-inter">
              Browse previous engineering developments and custom HVAC solutions deployed across regional retail, storage structures, classrooms, and technology complexes.
            </p>
          </div>

          <ProjectGallery />
        </div>
      </section>

      {/* 8. BLOG / NEWS SECTION */}
      <section 
        className="py-14 lg:py-20 bg-slate-50 px-4 md:px-8 border-t border-slate-200/40"
        style={{ backgroundColor: '#f8fafc' }}
      >
        <div className="max-w-7xl mx-auto">
          <BlogSection />
        </div>
      </section>

      {/* FAQ SECTION */}
      <section 
        className="faq-section accordion-section py-14 lg:py-20 bg-white px-4 md:px-8"
        style={{ backgroundColor: '#ffffff' }}
      >
        <div className="max-w-7xl mx-auto">
          <FAQSection />
        </div>
      </section>

      {/* 9. CONTACT SECTION */}
      <section 
        id="contact" 
        className="py-14 lg:py-20 bg-slate-50 px-4 md:px-8 border-t border-slate-200/50"
        style={{ backgroundColor: '#f8fafc' }}
      >
        <div className="max-w-7xl mx-auto">
          <ContactForm />
        </div>
      </section>

      </div> {/* END OF page-home */}

      {/* COMMERCIAL PAGE VIEW */}
      <div id="page-commercial" className={`page commercial-page commercial-section ${currentPage === 'commercial' ? 'active' : ''}`} style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-4xl mx-auto space-y-12 py-16 px-4 md:px-8">
          {/* Header Banner - Separate Dark Navy Container */}
          <div className="hvac-heading" style={{ background: '#ffffff', backgroundColor: '#ffffff', padding: '20px' }}>
            <h2 style={{
              color: '#0c1f3d',
              fontSize: '28px',
              fontWeight: 900,
              lineHeight: 1.2,
              marginBottom: '10px',
              padding: 0,
              background: 'none',
              WebkitTextFillColor: '#0c1f3d',
              opacity: 1,
              visibility: 'visible',
              display: 'block'
            }}>
              HVAC Solutions for Commercial Sectors
            </h2>
            <p>
              Custom climate control systems engineered for efficiency,
              comfort, and large-scale performance.
            </p>
          </div>

          {/* Connected Content Section (Under the Navy Banner) */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-slate-200/80 space-y-6">
            <p className="text-sm md:text-base text-slate-700 font-inter leading-relaxed max-w-2xl mx-auto text-center">
              We deliver custom climate systems designed to maximize workplace comfort, ensure optimal indoor air quality (IAQ), and significantly reduce your commercial building operations costs. Our systems comply with modern BC building regulations and maximize performance.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 justify-center">
              <button 
                onClick={() => { showPage('contact'); window.scrollTo(0,0); }} 
                style={{
                  background: '#e87722', 
                  color: 'white', 
                  padding: '14px 28px', 
                  border: 'none', 
                  borderRadius: '6px', 
                  fontSize: '15px', 
                  fontWeight: 700, 
                  cursor: 'pointer', 
                  textTransform: 'uppercase', 
                  letterSpacing: '1px', 
                  width: '100%'
                }}
              >
                Schedule Commercial Audit
              </button>
              <button
                onClick={() => showPage('home')}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
              >
                Back to Homepage
              </button>
            </div>
          </div>

          {/* Details / Bullets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-navy-deep flex items-center gap-2">
                <Building2 className="text-orange-accent" size={18} />
                Core Capabilities & Installations
              </h3>
              <p className="text-xs text-slate-500 font-inter leading-relaxed">
                We specialize in dynamic engineering layouts for commercial retail stores, executive office blocks, educational structures, and hospitality sectors. Our teams deploy quiet, optimized units that align perfectly with regional comfort standards.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex gap-2.5 items-start text-xs text-slate-700 font-inter">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Multi-Zone VRF Systems</span>
                    Variable refrigerant flow systems designed to balance customized micro-climates across complex high-density layouts.
                  </div>
                </li>
                <li className="flex gap-2.5 items-start text-xs text-slate-700 font-inter">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Smart Commercial Automation</span>
                    Direct Digital Controls (DDC) with cloud portal alignment, enabling remote zone metrics and utility savings tracking.
                  </div>
                </li>
                <li className="flex gap-2.5 items-start text-xs text-slate-700 font-inter">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Preventative Maintenance Packages</span>
                    Regular bi-annual air quality, airflow, belt, and compression diagnostics to extend unit longevity and minimize down-time.
                  </div>
                </li>
                <li className="flex gap-2.5 items-start text-xs text-slate-700 font-inter">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Rooftops & Split Installations</span>
                    High-durability packaged rooftop units (RTU) designed for structural layout constraints and optimized acoustic envelopes.
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-navy-deep">Why Kelowna Businesses Choose Us</h3>
                <div className="space-y-3.5 text-xs text-slate-600 font-inter">
                  <p>
                    For over 25 years, Lake Country Heating & AC has stood as the Okanagan Valley's premier choice for enterprise facility managers, developers, and local businesses alike.
                  </p>
                  <p>
                    <strong>Red Seal Technicians:</strong> Every technician performing onsite commissioning holds active Canadian Interprovincial Red Seal accreditation.
                  </p>
                  <p>
                    <strong>BC Step Code Compliance:</strong> We build real-world HVAC engineering profiles that exceed standard building codes to qualify you for up to $20,000 in FortisBC trade allies rebates and energy grants.
                  </p>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-inter block mb-1">Commercial Hotline</span>
                <span className="text-sm font-bold text-slate-800 font-mono block">+1 (778) 480-4328</span>
                <span className="text-[10px] text-slate-500 block leading-tight font-inter">Call for immediate diagnostic bookings or preventative contract estimates.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* INDUSTRIAL PAGE VIEW */}
      <div id="page-industrial" className={`page industrial-page industrial-section ${currentPage === 'industrial' ? 'active' : ''}`} style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-4xl mx-auto space-y-12 py-16 px-4 md:px-8">
          {/* Header Banner - Separate Dark Navy Container */}
          <div className="hvac-heading" style={{ background: '#ffffff', backgroundColor: '#ffffff', padding: '20px' }}>
            <h2 style={{
              color: '#0c1f3d',
              fontSize: '28px',
              fontWeight: 900,
              lineHeight: 1.2,
              marginBottom: '10px',
              padding: 0,
              background: 'none',
              WebkitTextFillColor: '#0c1f3d',
              opacity: 1,
              visibility: 'visible',
              display: 'block'
            }}>
              HVAC Solutions for Industrial Sectors
            </h2>
            <p>
              Custom climate control systems engineered for efficiency,
              comfort, and large-scale performance.
            </p>
          </div>

          {/* Connected Content Section (Under the Navy Banner) */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-slate-200/80 space-y-6">
            <p className="text-sm md:text-base text-slate-700 font-inter leading-relaxed max-w-2xl mx-auto text-center">
              Our industrial team excels at building environmental control systems designed for strict thermal tolerances, heavy ventilation, complex cleanrooms, and chemical processes. We ensure robust stability across demanding manufacturing environments.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 justify-center">
              <button 
                onClick={() => { showPage('contact'); window.scrollTo(0,0); }} 
                style={{
                  background: '#e87722', 
                  color: 'white', 
                  padding: '14px 28px', 
                  border: 'none', 
                  borderRadius: '6px', 
                  fontSize: '15px', 
                  fontWeight: 700, 
                  cursor: 'pointer', 
                  textTransform: 'uppercase', 
                  letterSpacing: '1px', 
                  width: '100%'
                }}
              >
                Schedule Industrial Consultation
              </button>
              <button
                onClick={() => showPage('home')}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
              >
                Back to Homepage
              </button>
            </div>
          </div>

          {/* Details / Bullets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-navy-deep flex items-center gap-2">
                <Factory className="text-orange-accent" size={18} />
                Heavy Industrial Applications
              </h3>
              <p className="text-xs text-slate-500 font-inter leading-relaxed">
                From cold storage facilities to winery processing and packaging structures, we install robust air-delivery machinery that manages massive airflow volumes, exhaust particulates, and ambient relative humidity with flawless uptime.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex gap-2.5 items-start text-xs text-slate-700 font-inter">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Precision Process Chillers & Boilers</span>
                    Custom engineered water-cooled or air-cooled chiller arrays built for heavy thermal load handling and chemical process loops.
                  </div>
                </li>
                <li className="flex gap-2.5 items-start text-xs text-slate-700 font-inter">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Exhaust & Particulate Filtration Networks</span>
                    High-velocity extractors, baghouses, and specialized media filtration designed to catch industrial fine dusts and maintain clean air standard compliance.
                  </div>
                </li>
                <li className="flex gap-2.5 items-start text-xs text-slate-700 font-inter">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Cleanroom Systems (Positive/Negative Pressure)</span>
                    Perfect pressure stabilization to secure clean environments, pharmaceutical packaging labs, and high-tech electronic manufacturing.
                  </div>
                </li>
                <li className="flex gap-2.5 items-start text-xs text-slate-700 font-inter">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Make-Up Air (MUA) Ventilation</span>
                    Heavy ventilation units that restore fresh supply air rates in environments with intense exhaust demands like automotive/welding.
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-navy-deep">Our Professional Certification Standards</h3>
                <div className="space-y-3.5 text-xs text-slate-600 font-inter">
                  <p>
                    Industrial environments present extreme mechanical layouts and strict regulatory guidelines. Lake Country Heating & AC guarantees:
                  </p>
                  <p>
                    <strong>Gas A Contractor Licensing:</strong> Our team features fully licensed Gas A and B contractors capable of designing and maintaining unlimited thermal BTU systems.
                  </p>
                  <p>
                    <strong>Corrosion-resistant material coatings:</strong> We specify custom marine-grade epoxy coatings for heat exchanger arrays, resisting high ambient acids or chemical vapors.
                  </p>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-inter block mb-1">Industrial Hotline</span>
                <span className="text-sm font-bold text-slate-800 font-mono block">+1 (778) 480-4328</span>
                <span className="text-[10px] text-slate-500 block leading-tight font-inter">Contact for specialized process-cooling and plant engineering consultations.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SERVICES PAGE VIEW */}
      <div id="page-services" className={`page ${currentPage === 'services' ? 'active' : ''}`} style={{ display: currentPage === 'services' ? 'block' : 'none', padding: '60px 20px', backgroundColor: '#ffffff' }}>
        <div className="max-w-4xl mx-auto">
          <h1 style={{ color: '#0c1f3d', fontWeight: 900, fontSize: '32px', marginBottom: '20px' }}>Our HVAC Services</h1>
          <p style={{ fontSize: '15px', color: '#4a5568', lineHeight: 1.8 }}>We offer a full range of HVAC services including installation, repair, maintenance, ventilation, heating, and cooling for residential, commercial and industrial properties in Kelowna and the Okanagan.</p>
          <br />
          <button onClick={() => { showPage('contact'); window.scrollTo(0,0); }} style={{ background: '#e87722', color: 'white', padding: '14px 28px', border: 'none', borderRadius: '6px', fontSize: '15px', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase' }}>Book a Service</button>
        </div>
      </div>

      {/* CONTACT PAGE VIEW */}
      <div 
        id="page-contact" 
        className={`page ${currentPage === 'contact' ? 'active' : ''}`} 
        style={{ display: currentPage === 'contact' ? 'block' : 'none', backgroundColor: '#f8fafc' }}
      >
        <div className="max-w-7xl mx-auto py-16 px-4 md:px-8">
          <ContactForm />
        </div>
      </div>

      {/* 10. FOOTER */}
      <footer className="bg-navy-deep text-slate-300 py-12 px-4 md:px-8 border-t border-white/5 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f44] to-slate-950 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10 shrink-0 text-xs sm:text-sm">
          
          {/* Column 1: Info and description */}
          <div className="space-y-4">
            {/* Logo brand signature */}
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded bg-[#f47920] text-white">
                <Flame size={18} />
              </div>
              <span className="text-base font-bold text-white uppercase tracking-tight">
                Lake Country HVAC
              </span>
            </div>
            
            <p className="text-slate-400 font-inter text-xs leading-relaxed font-light">
              Premium commercial, industrial, and specialty cooling Solutions in Kelowna & Lake Country. Trusted Red Seal certification and client carbon reduction since 1999.
            </p>

            {/* Social channels icons */}
            <div className="flex gap-3.5 pt-2">
              <a href="#" className="p-2 bg-white/5 hover:bg-orange-accent hover:text-white rounded-lg transition-colors text-slate-400 hover:scale-105" title="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-orange-accent hover:text-white rounded-lg transition-colors text-slate-400 hover:scale-105" title="LinkedIn">
                <Linkedin size={16} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-orange-accent hover:text-white rounded-lg transition-colors text-slate-400 hover:scale-105" title="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-orange-accent hover:text-white rounded-lg transition-colors text-slate-400 hover:scale-105" title="YouTube">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Service Locations */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-orange-400">Locations Served</h4>
            <ul className="space-y-2 text-slate-400 font-inter text-xs font-light">
              <li className="flex items-center gap-2">
                <MapPin size={12} className="text-orange-accent" /> Kelowna & Lower Mission, BC
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={12} className="text-orange-accent" /> Lake Country & Winfield, BC
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={12} className="text-orange-accent" /> West Kelowna & Peachland, BC
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={12} className="text-orange-accent" /> Vernon & Okanagan Valley, BC
              </li>
            </ul>
          </div>

          {/* Column 3: Useful Nav Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-orange-400">Useful Quicklinks</h4>
            <ul className="space-y-2 text-slate-400 font-inter text-xs font-light">
              <li>
                <button onClick={() => handleScrollTo('hero')} className="hover:text-white hover:underline transition-colors block text-left">
                  Top of Page / Home
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('sectors')} className="hover:text-white hover:underline transition-colors block text-left">
                  Commercial Sectors
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('sectors')} className="hover:text-white hover:underline transition-colors block text-left">
                  Industrial Solutions
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollTo('gallery')} className="hover:text-white hover:underline transition-colors block text-left">
                  Client Project Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Central Dispatch info */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-orange-400">Kelowna Head Office</h4>
            <div className="space-y-2 text-slate-400 font-inter text-xs">
              <p className="font-semibold text-white">Lake Country Heating & AC Ltd.</p>
              <p className="font-light">720 Commonwealth Rd #73</p>
              <p className="font-light">Kelowna, BC V4V 1R7, Canada</p>
              
              <div className="pt-2">
                <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wide">Dispatch Phone:</span>
                <a href="tel:+17784804328" className="text-orange-400 font-mono font-bold hover:underline">
                  +1 (778) 480-4328
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Separator & copyright footer strip */}
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 text-[11px] font-inter relative z-10">
          <p>
            &copy; {new Date().getFullYear()} Lake Country Heating & AC. All Rights Reserved. Fully Licensed, Bonded, Red Seal Gasfitters and Journeymen.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <span>•</span>
            <span className="text-slate-400 font-bold">Kelowna & Winfield HVAC</span>
          </div>
        </div>
      </footer>

      {/* 11. MODAL BOOKING DIALOG COMPONENT */}
      <BookNowModal 
        isOpen={isBookModalOpen} 
        onClose={() => setIsBookModalOpen(false)} 
      />

    </div>
  );
}
