import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, MapPin, Star, Waves, Menu, ShieldCheck, 
  CheckCircle2, Droplet, Layers, Wrench, Filter, ZoomIn, 
  X, Quote, Award, Clock, ArrowUpRight, ArrowRight,
  HardHat, ClipboardCheck, Sparkles
} from 'lucide-react';
import bgVideo from './assets/Luxury_villa_on_cliffside_sunset_202606201527.mp4';
import imgModern from './assets/Modern_luxury_infinity_pool_at_202606202116.jpeg';
import imgSleek from './assets/Sleek_geometric_swimming_pool_with_202606202117.jpeg';
import imgUltra from './assets/Ultra-luxury_resort-style_pool_with_submerged_202606202116.jpeg';

const FadeIn = ({ children, delay = 0, className = "" }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const RevealText = ({ text, delay = 0, className = "" }: any) => {
  const words = text.split(" ");
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        visible: { transition: { staggerChildren: 0.05, delayChildren: delay } },
        hidden: {}
      }}
      className={className}
    >
      {words.map((word: string, i: number) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span
            variants={{
              visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
              hidden: { y: "100%", opacity: 0 }
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-white overflow-hidden selection:bg-brand-primary selection:text-white">

      {/* Premium Navigation */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex justify-between items-center">
            <div className="flex items-center cursor-pointer group" onClick={() => window.scrollTo(0,0)}>
              <div className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center mr-4 group-hover:bg-brand-secondary transition-colors shadow-lg">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className={`font-heading font-extrabold text-2xl tracking-tight leading-none ${scrolled ? 'text-gray-900' : 'text-white drop-shadow-md'}`}>TVA</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-secondary font-bold mt-1">Pool Services</span>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-10 items-center">
              {['Services', 'Process', 'Portfolio', 'Testimonials'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm font-bold transition-colors relative group ${scrolled ? 'text-gray-700 hover:text-brand-primary' : 'text-white hover:text-brand-secondary drop-shadow-sm'}`}>
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-secondary transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
              
              <div className={`pl-6 border-l ${scrolled ? 'border-gray-300' : 'border-white/30'}`}>
                <a href="tel:+919606260638" className="btn-premium px-6 py-2.5 rounded-full font-bold text-sm flex items-center shadow-lg text-white bg-brand-primary hover:bg-brand-secondary transition-colors border-none">
                  <Phone className="w-4 h-4 mr-2" />
                  +91-9606260638
                </a>
              </div>
            </nav>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-brand-primary bg-gray-100' : 'text-white bg-black/20 backdrop-blur-sm'}`}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl"
            >
              <div className="px-6 py-8 space-y-4">
                {['Services', 'Process', 'Portfolio', 'Testimonials'].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="block text-xl font-heading font-bold text-gray-900 hover:text-brand-primary">
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section with Dark Overlay over Pool to fix empty white space */}
      <section className="relative min-h-[100svh] flex items-center pt-20 z-10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video src={bgVideo} autoPlay loop muted playsInline className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-8 pt-10 lg:pt-0">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
                className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md shadow-md border border-white/20 text-xs uppercase tracking-widest text-cyan-300 font-bold mb-8"
              >
                <Star className="w-3 h-3 mr-2 fill-current" /> JD Trust Verified • 5.0 Rating
              </motion.div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-[5.5rem] font-heading font-extrabold leading-[1.05] tracking-tight mb-8 text-white">
                <RevealText text="Crystal Clear" />
                <div className="text-brand-secondary drop-shadow-lg">Aquatic Perfection.</div>
              </h1>
              
              <FadeIn delay={0.2}>
                <p className="text-lg md:text-xl text-gray-200 font-body leading-relaxed max-w-2xl mb-10 font-medium bg-black/20 backdrop-blur-sm p-5 rounded-xl border border-white/10 shadow-lg">
                  Bangalore's premier contractor for luxury pools, advanced filtration systems, and bespoke aquatic environments. Bringing 6 years of refreshing excellence to your home.
                </p>
              </FadeIn>
              
              <FadeIn delay={0.4} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <a href="tel:+919606260638" className="btn-premium px-8 py-4 rounded-full font-bold text-base flex items-center justify-center group shadow-xl bg-brand-primary text-white hover:bg-brand-secondary transition-all">
                  Request Consultation <ArrowUpRight className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
                <a href="#portfolio" className="px-8 py-4 rounded-full font-bold text-base flex items-center justify-center text-white bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 transition-colors shadow-md">
                  View Our Portfolio
                </a>
              </FadeIn>
            </div>
            
          </div>
        </div>
      </section>

      {/* Infinite Trust Strip with Bold Pool Background */}
      <div className="py-8 relative z-20 flex overflow-hidden border-y border-white/10 shadow-lg bg-brand-primary">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1576013551627-1cc001f808c1?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Pool texture" />
          <div className="absolute inset-0 bg-brand-primary/90 backdrop-blur-sm"></div>
        </div>
        
        <div className="flex w-[200%] animate-marquee relative z-10">
          {[1, 2].map((group) => (
            <div key={group} className="flex w-1/2 justify-around items-center">
              {['Concrete Construction', 'Readymade Fibreglass', 'Filtration Systems', 'AMC Maintenance', 'Waterproofing'].map((text) => (
                <div key={text} className="flex items-center space-x-3 px-8">
                  <CheckCircle2 className="w-6 h-6 text-cyan-300" />
                  <span className="text-white font-heading tracking-wider uppercase text-sm font-bold">{text}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Premium Services section with full-width pool image behind it */}
      <section id="services" className="py-32 relative z-10">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop" alt="Pool background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-white/95 backdrop-blur-[2px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-20">
          <div className="mb-20 text-center">
            <h2 className="text-brand-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center justify-center">
              <span className="w-8 h-[2px] bg-brand-primary mr-4"></span> Core Competencies <span className="w-8 h-[2px] bg-brand-primary ml-4"></span>
            </h2>
            <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-gray-900 mb-6 drop-shadow-sm">Expertise You Can Dive Into.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <FadeIn className="lg:col-span-2 group rounded-3xl overflow-hidden relative min-h-[450px] shadow-2xl border border-gray-200/50">
              <img src={imgModern} alt="Custom Pool Construction" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
              <div className="relative h-full p-10 flex flex-col justify-end">
                <div className="w-16 h-16 rounded-2xl bg-brand-primary text-white flex items-center justify-center mb-6 shadow-lg">
                  <Layers className="w-8 h-8" />
                </div>
                <h4 className="text-4xl font-heading font-extrabold text-white mb-4">Custom Pool Construction</h4>
                <p className="text-gray-200 text-lg max-w-xl leading-relaxed font-medium">
                  Bespoke concrete and luxury readymade swimming pools engineered to architectural perfection. We manage the entire lifecycle from excavation to final premium tiling.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="group rounded-3xl overflow-hidden relative min-h-[450px] shadow-2xl border border-gray-200/50">
              <img src="https://images.unsplash.com/photo-1499591934245-40b55745b905?q=80&w=800&auto=format&fit=crop" alt="Filtration Systems" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/80 to-transparent"></div>
              <div className="relative h-full p-10 flex flex-col justify-end">
                <div className="w-14 h-14 rounded-2xl bg-white text-brand-primary flex items-center justify-center mb-6 shadow-lg">
                  <Filter className="w-7 h-7" />
                </div>
                <h4 className="text-3xl font-heading font-extrabold text-white mb-3">Filtration Systems</h4>
                <p className="text-blue-50 leading-relaxed font-medium">
                  Industrial-grade sand filters and purification systems ensuring crystalline water clarity and perfect chemical balance.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="group rounded-3xl overflow-hidden relative min-h-[400px] shadow-2xl border border-gray-200/50">
              <img src="https://images.unsplash.com/photo-1560624052-449f5ddf0c31?q=80&w=800&auto=format&fit=crop" alt="Annual Maintenance" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
              <div className="relative h-full p-10 flex flex-col justify-end">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary text-white flex items-center justify-center mb-6 shadow-lg">
                  <Droplet className="w-7 h-7" />
                </div>
                <h4 className="text-3xl font-heading font-extrabold text-white mb-3">Annual Maintenance</h4>
                <p className="text-gray-200 leading-relaxed font-medium">
                  Comprehensive AMC contracts providing meticulous cleaning, pH balancing, and preventive equipment servicing.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3} className="lg:col-span-2 group rounded-3xl overflow-hidden relative min-h-[400px] shadow-2xl border border-gray-200/50">
              <img src={imgUltra} alt="Diagnostics and Repair" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/60 to-transparent"></div>
              <div className="relative h-full p-10 flex flex-col justify-end max-w-2xl">
                <div className="w-14 h-14 rounded-2xl bg-white text-brand-primary flex items-center justify-center mb-6 shadow-lg">
                  <Wrench className="w-7 h-7" />
                </div>
                <h4 className="text-3xl font-heading font-extrabold text-white mb-4">Diagnostics & Repair</h4>
                <p className="text-blue-50 text-lg leading-relaxed font-medium">
                  Expert structural crack injection, leak detection, motor rewinding, and comprehensive mechanical troubleshooting to restore your pool to pristine condition.
                </p>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* ADDED PROCESS SECTION - With Full Pool Background */}
      <section id="process" className="py-32 relative z-10">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1622397333309-3056849bc70b?q=80&w=2000&auto=format&fit=crop" alt="Clear pool water texture" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-primary/95 backdrop-blur-[2px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-20">
          <div className="mb-20 text-center">
            <h2 className="text-cyan-300 font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center justify-center">
              <span className="w-8 h-[2px] bg-cyan-300 mr-4"></span> How We Work <span className="w-8 h-[2px] bg-cyan-300 ml-4"></span>
            </h2>
            <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-6 drop-shadow-md">The Construction Process.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: "01", icon: ClipboardCheck, title: "Consultation", desc: "Site visit and structural requirement gathering." },
              { num: "02", icon: HardHat, title: "Excavation", desc: "Precision digging and structural foundation." },
              { num: "03", icon: Filter, title: "Plumbing", desc: "Installation of advanced filtration piping." },
              { num: "04", icon: Sparkles, title: "Finishing", desc: "Waterproofing and luxury mosaic tiling." }
            ].map((step, i) => (
              <FadeIn key={i} delay={i * 0.1} className="relative">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 hover:bg-white/20 transition-all h-full shadow-xl">
                  <div className="text-5xl font-heading font-black text-white/20 mb-6">{step.num}</div>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 shadow-md">
                    <step.icon className="w-6 h-6 text-brand-primary" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">{step.title}</h4>
                  <p className="text-blue-100 font-medium">{step.desc}</p>
                </div>
                {i !== 3 && <div className="hidden md:block absolute top-1/2 -right-4 text-white/30 transform -translate-y-1/2"><ArrowRight className="w-8 h-8" /></div>}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section with subtle pool background */}
      <section id="portfolio" className="py-32 relative z-10">
        <div className="absolute inset-0 z-0">
          <img src={imgSleek} alt="Luxury pool layout background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gray-50/95 backdrop-blur-[2px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-brand-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center">
                <span className="w-8 h-[2px] bg-brand-primary mr-4"></span> The Gallery
              </h2>
              <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-gray-900 drop-shadow-sm">Selected Works.</h3>
            </div>
            <p className="text-gray-600 font-bold max-w-sm text-right mt-6 md:mt-0 bg-white/50 p-4 rounded-xl border border-gray-200/50">
              A curated selection of our finest aquatic installations and pristine water surfaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { src: imgModern, title: "Modern Infinity Pool", label: "Pristine Clarity" },
              { src: imgSleek, title: "Sleek Geometric Design", label: "Stainless Steel Finishes" },
              { src: imgUltra, title: "Ultra-Luxury Resort Style", label: "Complete Build" },
              { src: "https://images.unsplash.com/photo-1576013551627-1cc001f808c1?q=80&w=1200&auto=format&fit=crop", title: "Architectural Edges", label: "Concrete Construction" }
            ].map((img, i) => (
              <FadeIn key={i} delay={i * 0.1} className="relative group rounded-3xl overflow-hidden cursor-pointer aspect-[4/3] shadow-2xl border border-gray-200/50">
                <div onClick={() => setLightboxImg(img.src)} className="w-full h-full">
                  <img src={img.src} alt={img.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <p className="text-brand-secondary text-sm font-bold tracking-wider uppercase mb-2">{img.label}</p>
                    <h4 className="text-3xl font-heading font-extrabold text-white">{img.title}</h4>
                  </div>
                  
                  <div className="absolute top-8 right-8 w-14 h-14 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-2xl opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
                    <ZoomIn className="w-6 h-6" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-gray-900/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setLightboxImg(null)}
          >
            <button className="absolute top-8 right-8 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-colors shadow-lg">
              <X className="w-6 h-6" />
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={lightboxImg} alt="Enlarged pool photo" 
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl border border-white/20" 
              onClick={(e) => e.stopPropagation()} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* The Difference / Proof Section with Bold Pool BG */}
      <section id="testimonials" className="py-32 relative z-10 border-t border-white/10">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1562683838-8e67a988d5e8?q=80&w=2000&auto=format&fit=crop" alt="Deep blue pool water background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-primary/80 backdrop-blur-sm"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <FadeIn>
              <h2 className="text-brand-secondary font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center">
                <span className="w-8 h-[2px] bg-brand-secondary mr-4"></span> The TVA Standard
              </h2>
              <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-10 drop-shadow-md">Verified Excellence.</h3>
              
              <div className="space-y-8">
                {[
                  { icon: Award, title: "6+ Years of Authority", desc: "Establishing the benchmark for aquatic engineering in Bangalore since inception." },
                  { icon: ShieldCheck, title: "JD Trust Verified", desc: "Rigorous background checks ensuring 100% authentic business operations and financial security." },
                  { icon: MapPin, title: "Based in Devanahalli", desc: "Strategic location allowing rapid deployment across Bangalore and surrounding premium estates." }
                ].map((point, i) => (
                  <div key={i} className="flex items-start group bg-gray-900/40 backdrop-blur-md p-6 rounded-3xl border border-white/10 hover:bg-gray-900/60 transition-all shadow-xl">
                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center flex-shrink-0 mr-6 shadow-lg">
                      <point.icon className="w-6 h-6 text-brand-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-heading font-extrabold text-white mb-2">{point.title}</h4>
                      <p className="text-blue-100 leading-relaxed font-medium">{point.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-white rounded-[2.5rem] p-10 md:p-14 relative z-10 shadow-2xl border border-gray-100">
                <Quote className="w-12 h-12 text-brand-primary mb-8" />
                <div className="flex space-x-1 mb-8">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-2xl md:text-3xl font-heading font-bold text-gray-900 leading-tight mb-10">
                  "TVA Swimming Pool Services exceeded my expectations with their cost-efficient and quick service! Their flexible appointment options made scheduling a breeze."
                </p>
                <div className="flex items-center justify-between border-t border-gray-200 pt-8 mt-auto">
                  <div>
                    <p className="font-extrabold text-gray-900 text-lg">Verified Client</p>
                    <p className="text-sm text-brand-primary font-bold">Via Justdial Platform</p>
                  </div>
                  <div className="flex items-center bg-brand-primary text-white px-5 py-2.5 rounded-full shadow-md">
                    <span className="font-extrabold mr-2">5.0</span>
                    <span className="text-xs uppercase tracking-wider font-bold opacity-90">Rating</span>
                  </div>
                </div>
              </div>
            </FadeIn>
            
          </div>
        </div>
      </section>

      {/* CTA Footer Section with Bold Pool BG */}
      <footer className="relative pt-24 pb-12 overflow-hidden border-t border-white/20">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2000&auto=format&fit=crop" alt="Swimming pool texture" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gray-900/95 backdrop-blur-[1px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-8 tracking-tight drop-shadow-md">Initiate Your<br/><span className="text-brand-secondary">Project.</span></h2>
              <a href="tel:+919606260638" className="inline-flex items-center space-x-4 group bg-white/5 p-4 rounded-full border border-white/10 hover:bg-white/10 transition-all backdrop-blur-md pr-8">
                <div className="w-14 h-14 rounded-full bg-brand-primary flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-brand-secondary uppercase tracking-widest font-bold mb-1">Direct Line</p>
                  <p className="text-2xl font-body font-bold text-white">+91 9606260638</p>
                </div>
              </a>
            </div>
            
            <div className="flex flex-col justify-end md:items-end">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 max-w-sm w-full shadow-2xl">
                <div className="flex items-start mb-6">
                  <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0 mr-4 shadow-md">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-gray-200 text-sm leading-relaxed font-medium mt-1">
                    2, Shankar Enclave, Near Suradhenapura Bus Stop, Doddaballapur Main Road, Suradhenupura, Bangalore – 562157, Karnataka
                  </p>
                </div>
                <div className="flex items-center pt-6 border-t border-white/20">
                  <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0 mr-4 shadow-md">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-gray-200 text-sm font-medium">Mon - Sat: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/20">
            <div className="flex items-center mb-4 md:mb-0">
              <Waves className="w-6 h-6 text-brand-secondary mr-2" />
              <span className="font-heading font-extrabold text-2xl text-white tracking-tight">TVA</span>
            </div>
            <p className="text-gray-400 text-sm font-medium">© {new Date().getFullYear()} TVA Swimming Pool Services. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
