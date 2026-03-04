'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Phone, Mail, MapPin, Clock, Star, ChevronDown, Check, 
  Briefcase, Home, Settings, Eye, ArrowRight, Facebook, 
  Instagram, Twitter, Sparkles, Shield, ThumbsUp
} from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useGSAP(() => {
    if (!isMounted) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Make elements visible before animating
    gsap.set('.hero-title, .hero-sub, .hero-cta, .section-heading, .about-left, .about-right, .service-card, .gallery-item, .testimonial-card, .cta-block', { visibility: 'visible' });

    if (!prefersReducedMotion) {
      // 1. Hero entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-title', { opacity: 0, y: 60, duration: 1 })
        .from('.hero-sub', { opacity: 0, y: 40, duration: 0.8 }, '-=0.5')
        .from('.hero-cta', { opacity: 0, scale: 0.9, duration: 0.6 }, '-=0.4');

      // 6. Parallax on hero background
      gsap.to('.hero-bg', { 
        yPercent: 30, 
        ease: 'none', 
        scrollTrigger: { 
          trigger: '#home', 
          start: 'top top', 
          end: 'bottom top', 
          scrub: true 
        } 
      });

      // 2. Fade-in on scroll for section headings
      const headings = gsap.utils.toArray('.section-heading');
      headings.forEach((heading: any) => {
        gsap.from(heading, {
          opacity: 0, 
          y: 50, 
          duration: 1, 
          ease: 'power3.out',
          scrollTrigger: { 
            trigger: heading, 
            start: 'top 85%', 
            toggleActions: 'play none none reverse' 
          },
        });
      });

      // 4. Slide-in from sides for About section
      gsap.from('.about-left', { 
        opacity: 0, 
        x: -80, 
        duration: 1, 
        ease: 'power3.out', 
        scrollTrigger: { trigger: '#about', start: 'top 70%' } 
      });
      gsap.from('.about-right', { 
        opacity: 0, 
        x: 80, 
        duration: 1, 
        ease: 'power3.out', 
        scrollTrigger: { trigger: '#about', start: 'top 70%' } 
      });

      // 5. Counter animations
      const counters = gsap.utils.toArray<HTMLElement>('.stat-number');
      counters.forEach((el) => {
        const target = Number(el.dataset.target);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target, 
          duration: 2.5, 
          ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.round(obj.val).toLocaleString() + (el.dataset.suffix || ''); },
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });

      // 3. Staggered cards (Services)
      ScrollTrigger.batch('.service-card', {
        onEnter: (elements) => gsap.from(elements, { opacity: 0, y: 50, stagger: 0.15, duration: 0.8, ease: 'power2.out', overwrite: true }),
        start: 'top 85%',
      });

      // 3. Staggered cards (Gallery)
      ScrollTrigger.batch('.gallery-item', {
        onEnter: (elements) => gsap.from(elements, { opacity: 0, scale: 0.9, stagger: 0.1, duration: 0.6, ease: 'back.out(1.2)', overwrite: true }),
        start: 'top 85%',
      });

      // 3. Staggered cards (Testimonials)
      ScrollTrigger.batch('.testimonial-card', {
        onEnter: (elements) => gsap.from(elements, { opacity: 0, y: 40, stagger: 0.2, duration: 0.8, ease: 'power3.out', overwrite: true }),
        start: 'top 85%',
      });

      // 7. Scale-up CTA section
      gsap.from('.cta-block', { 
        opacity: 0, 
        scale: 0.9, 
        duration: 1.2, 
        ease: 'back.out(1.4)', 
        scrollTrigger: { trigger: '.cta-block', start: 'top 80%' } 
      });
    }
  }, { scope: containerRef, dependencies: [isMounted] });

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const services = [
    { icon: Home, title: "Residential Cleaning", desc: "Comprehensive home cleaning services tailored to your family's schedule and specific needs. We treat your home with respect." },
    { icon: Sparkles, title: "Deep Spring Cleaning", desc: "A meticulous top-to-bottom clean that reaches the hidden dirt and grime standard cleaning misses. Perfect for seasonal refreshes." },
    { icon: Briefcase, title: "Office & Commercial", desc: "Maintain a professional, hygienic workspace that boosts employee morale and leaves a lasting impression on your clients." },
    { icon: ArrowRight, title: "Move-In / Move-Out", desc: "Ensure you leave your old space spotless or step into a perfectly sanitized new home with our specialized transition cleaning." },
    { icon: Settings, title: "Post-Construction", desc: "We remove the stubborn dust, debris, and residues left behind after renovations, making your new space ready to enjoy." },
    { icon: Eye, title: "Window Washing", desc: "Crystal clear, streak-free window cleaning for both interior and exterior glass, letting the beautiful Thohoyandou sunshine in." }
  ];

  const faqs = [
    { q: "Do I need to provide cleaning supplies or equipment?", a: "No, you don't need to worry about a thing. Mandla's Cleaning Co brings all our own professional-grade, eco-friendly cleaning supplies and state-of-the-art equipment to every job." },
    { q: "Are your cleaning staff vetted and insured?", a: "Absolutely. Security and trust are our top priorities. Every member of our team undergoes rigorous background checks, extensive training, and our company is fully insured." },
    { q: "How do you determine your pricing?", a: "Our pricing is transparent and based on the square footage of your property and the specific type of service required (e.g., standard vs. deep clean). Contact us for a free, no-obligation custom quote." },
    { q: "Do you offer recurring cleaning services?", a: "Yes, we do! We offer flexible scheduling including weekly, bi-weekly, and monthly cleaning plans. Recurring clients also benefit from discounted rates." },
    { q: "What if I am not satisfied with the cleaning?", a: "We stand by our work with a 100% Satisfaction Guarantee. If you are unhappy with any area we cleaned, let us know within 24 hours and we will return to re-clean it at no additional charge." }
  ];

  return (
    <>
      {/* NAVIGATION - Moved outside the overflow-hidden wrapper to prevent fixed positioning bugs */}
      <nav className="fixed top-0 w-full z-[100] bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <span className="font-heading font-bold text-2xl text-dark tracking-tight">Mandla's<span className="text-primary">.</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Home</a>
            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">About</a>
            <a href="#services" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Services</a>
            <a href="#gallery" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Gallery</a>
            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Contact</a>
          </div>
          <a href="#contact" className="hidden md:inline-flex bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50">
            Book Now
          </a>
        </div>
      </nav>

      <div ref={containerRef} className="relative w-full overflow-hidden">
        
        {/* 1. HERO SECTION */}
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="hero-bg absolute inset-0 w-full h-[130%] -top-[15%] will-change-transform">
              <Image 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1920&q=80"
                alt="Professional cleaning service"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-dark/60 bg-gradient-to-r from-dark/80 to-transparent"></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl">
              <div className="hero-title">
                <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary-light text-sm font-semibold tracking-wider mb-6 border border-primary/30">
                  THOHOYANDOU'S PREMIER CLEANERS
                </span>
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-6">
                  Spotless Spaces,<br />
                  <span className="text-primary-light">Peace of Mind.</span>
                </h1>
              </div>
              <p className="hero-sub text-lg md:text-xl text-gray-200 mb-10 max-w-2xl font-light leading-relaxed">
                Professional, reliable, and eco-friendly cleaning services tailored for your home and office. Experience the highest standard of cleanliness with Mandla's Cleaning Co.
              </p>
              <div className="hero-cta flex flex-wrap gap-4">
                <a href="#contact" className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-xl shadow-primary/30 hover:shadow-primary/50 flex items-center gap-2 group">
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#services" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-semibold text-lg transition-all">
                  Our Services
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT SECTION */}
        <section id="about" className="py-24 md:py-32 bg-white relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              
              <div className="about-left space-y-8">
                <div className="space-y-4">
                  <h2 className="text-primary font-semibold tracking-wide uppercase text-sm">About Us</h2>
                  <h3 className="text-4xl md:text-5xl font-heading font-bold text-dark leading-tight">
                    We Don't Just Clean,<br />We <span className="text-secondary">Care</span>.
                  </h3>
                </div>
                
                <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                  <p>
                    Founded in the heart of Thohoyandou, Mandla's Cleaning Co was built on a simple premise: everyone deserves a clean, healthy environment to live and work in. We are more than just a cleaning service; we are your partners in maintaining a harmonious space.
                  </p>
                  <p>
                    Our mission is to deliver unparalleled cleaning solutions using eco-friendly products that are safe for your family, pets, and the environment. Our team of rigorously vetted professionals brings years of experience and a meticulous eye for detail to every job.
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100">
                  <div>
                    <div className="text-3xl font-heading font-bold text-dark mb-1">
                      <span className="stat-number" data-target="10" data-suffix="+">0</span>
                    </div>
                    <p className="text-sm text-gray-500 font-medium">Years Experience</p>
                  </div>
                  <div>
                    <div className="text-3xl font-heading font-bold text-dark mb-1">
                      <span className="stat-number" data-target="500" data-suffix="+">0</span>
                    </div>
                    <p className="text-sm text-gray-500 font-medium">Happy Clients</p>
                  </div>
                  <div>
                    <div className="text-3xl font-heading font-bold text-dark mb-1">
                      <span className="stat-number" data-target="100" data-suffix="%">0</span>
                    </div>
                    <p className="text-sm text-gray-500 font-medium">Satisfaction</p>
                  </div>
                </div>
              </div>

              <div className="about-right relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] group">
                  <Image 
                    src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1280&q=80"
                    alt="Our cleaning team at work"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent"></div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-50 max-w-[240px] hidden md:block">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-dark">Fully Insured</h4>
                      <p className="text-xs text-gray-500">& Bonded Team</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 3. SERVICES SECTION */}
        <section id="services" className="py-24 md:py-32 bg-light relative">
          <div className="absolute inset-0 bg-pattern-dots opacity-50"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="text-center max-w-3xl mx-auto mb-20 section-heading">
              <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Our Services</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-6">Cleaning Solutions for Every Need</h3>
              <p className="text-gray-600 text-lg">We offer a comprehensive suite of cleaning services tailored to both residential and commercial properties in Thohoyandou.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                const isHighlighted = service.title === "Deep Spring Cleaning" || service.title === "Post-Construction";

                return (
                  <div key={index} className="service-card bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:-translate-y-2 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                    <div className="w-16 h-16 bg-light rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300 relative z-10">
                      <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    {/* Fixed text contrast dynamically for required cards */}
                    <h4 className={`text-xl font-heading font-bold mb-4 relative z-10 ${isHighlighted ? 'text-gray-900' : 'text-dark'}`}>{service.title}</h4>
                    <p className={`leading-relaxed relative z-10 ${isHighlighted ? 'text-gray-800' : 'text-gray-600'}`}>{service.desc}</p>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* 4. GALLERY SECTION */}
        <section id="gallery" className="py-24 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 section-heading">
              <div className="max-w-2xl">
                <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Showcase</h2>
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-dark">Our Work Speaks for Itself</h3>
              </div>
              <p className="text-gray-600 mt-6 md:mt-0 max-w-sm">Take a look at some of the pristine spaces we've had the pleasure of transforming.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1628177142898-93e46e48dd3b?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1585909695284-32d2985ac9c0?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80"
              ].map((imgUrl, i) => (
                <div key={i} className="gallery-item relative aspect-square rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300">
                  <Image 
                    src={imgUrl}
                    alt={`Cleaning showcase ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-dark/20 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 5. TESTIMONIALS SECTION */}
        <section className="py-24 md:py-32 bg-dark relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1920&q=80')] opacity-5 bg-cover bg-center mix-blend-overlay"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-20 section-heading">
              <h2 className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">Testimonials</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Loved by Thohoyandou</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Sipho Ndlovu", role: "Local Business Owner", quote: "Mandla's team transformed our office. Professional, punctual, and incredibly thorough. The attention to detail is unmatched in this area." },
                { name: "Anika van der Merwe", role: "Homeowner", quote: "The deep cleaning service before we moved into our new house was an absolute lifesaver. They left no stone unturned. Highly recommend!" },
                { name: "Lerato Mokoena", role: "Working Professional", quote: "Reliable and trustworthy. It's so incredibly nice coming home to a flawlessly spotless house after a long, exhausting week at work." }
              ].map((testimonial, i) => (
                <div key={i} className="testimonial-card bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl relative">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-secondary text-secondary" />)}
                  </div>
                  <p className="text-gray-300 italic text-lg leading-relaxed mb-8">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center border border-primary/30">
                      <span className="text-white font-bold font-heading">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FAQ SECTION */}
        <section className="py-24 md:py-32 bg-light">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center mb-16 section-heading">
              <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Common Questions</h2>
              <h3 className="text-4xl font-heading font-bold text-dark">Frequently Asked Questions</h3>
            </div>

            <div className="space-y-4 section-heading">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={`bg-white border rounded-xl overflow-hidden transition-all duration-300 ${openFaq === index ? 'border-primary shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <button 
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-semibold text-lg text-dark pr-8">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ${openFaq === index ? 'rotate-180 text-primary' : ''}`} />
                  </button>
                  <div 
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 7. CONTACT SECTION */}
        <section id="contact" className="py-24 md:py-32 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="cta-block bg-white rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                
                {/* Contact Info (Left Side) */}
                <div className="lg:col-span-2 bg-dark p-10 lg:p-12 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-30 -translate-y-1/2 translate-x-1/2"></div>
                  
                  <h3 className="text-3xl font-heading font-bold mb-2 relative z-10">Get in Touch</h3>
                  <p className="text-gray-400 mb-10 relative z-10">Ready for a spotless space? Contact us today for a free quote or to schedule your service.</p>
                  
                  <div className="space-y-8 relative z-10">
                    <a href="tel:+27881065332" className="flex items-start gap-4 hover:text-primary-light transition-colors group">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <Phone className="w-5 h-5 text-primary-light" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 mb-1">Call Us</p>
                        <p className="font-semibold text-lg">+27 88 106 5332</p>
                      </div>
                    </a>
                    
                    <a href="mailto:zinhle.mokoena29@example.co.za" className="flex items-start gap-4 hover:text-primary-light transition-colors group">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <Mail className="w-5 h-5 text-primary-light" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 mb-1">Email Us</p>
                        <p className="font-semibold break-all">zinhle.mokoena29@example.co.za</p>
                      </div>
                    </a>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary-light" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 mb-1">Location</p>
                        <p className="font-semibold">Thohoyandou, Limpopo<br/>South Africa</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-primary-light" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 mb-1">Business Hours</p>
                        <p className="font-semibold">Mon - Sat: 08:00 - 17:00<br/>Sun: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form & Map (Right Side) */}
                <div className="lg:col-span-3 p-10 lg:p-12">
                  <form className="space-y-6 mb-12" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input type="text" id="name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-light" placeholder="John Doe" />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <input type="tel" id="phone" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-light" placeholder="+27 XX XXX XXXX" />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-light" placeholder="john@example.com" />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">How can we help?</label>
                      <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-light resize-none" placeholder="Tell us about your cleaning needs..."></textarea>
                    </div>

                    <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center justify-center gap-2">
                      Send Message
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>

                  {/* Map Placeholder */}
                  <div className="w-full h-48 bg-gray-100 rounded-2xl overflow-hidden relative flex items-center justify-center border border-gray-200 group">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80')] opacity-10 bg-cover bg-center grayscale"></div>
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center mb-2 group-hover:-translate-y-1 transition-transform">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-gray-600 bg-white/80 px-3 py-1 rounded-full backdrop-blur-sm">Serving Thohoyandou & Surrounds</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 8. FOOTER */}
        <footer className="bg-dark text-white pt-20 pb-10 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
              
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <Sparkles className="text-white w-5 h-5" />
                  </div>
                  <span className="font-heading font-bold text-2xl tracking-tight">Mandla's<span className="text-primary">.</span></span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Professional, reliable, and eco-friendly cleaning services in Thohoyandou. We make your space spotless so you can focus on what matters.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-gray-400">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-gray-400">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-gray-400">
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
                  <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                  <li><a href="#services" className="hover:text-primary transition-colors">Our Services</a></li>
                  <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
                  <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-heading font-semibold text-lg mb-6">Services</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li>Residential Cleaning</li>
                  <li>Deep Spring Cleaning</li>
                  <li>Office & Commercial</li>
                  <li>Move-In / Move-Out</li>
                  <li>Post-Construction</li>
                </ul>
              </div>

              <div>
                <h4 className="font-heading font-semibold text-lg mb-6">Newsletter</h4>
                <p className="text-gray-400 text-sm mb-4">Subscribe for cleaning tips and special offers.</p>
                <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                  <input type="email" placeholder="Your email" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full text-sm outline-none focus:border-primary transition-colors" />
                  <button type="submit" className="bg-primary hover:bg-primary-dark px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                    Subscribe
                  </button>
                </form>
              </div>

            </div>

            <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Mandla's Cleaning Co. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-gray-500">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}
