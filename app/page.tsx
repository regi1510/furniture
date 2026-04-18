'use client';

import React, { useEffect, useState, useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { PhoneCall, AudioLines, Compass, ArrowUpRight, Leaf, Sun, Droplets, Mountain, Flower2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// UTILITY & WIDGETS
// ==========================================

const CustomCursorGlow = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const moveCursor = (e: MouseEvent) => {
        gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0, ease: 'none' });
        gsap.to(glowRef.current, { x: e.clientX, y: e.clientY, duration: 1.2, ease: 'power3.out' });
      };

      const handleHover = () => {
        gsap.to(cursorRef.current, { scale: 3, backgroundColor: 'rgba(201, 168, 76, 0.4)', duration: 0.3 });
        gsap.to(glowRef.current, { scale: 1.5, background: 'radial-gradient(circle, rgba(201,168,76,0.2) 0%, rgba(0,0,0,0) 50%)', duration: 0.5 });
      };

      const handleUnhover = () => {
        gsap.to(cursorRef.current, { scale: 1, backgroundColor: '#FAF8F5', duration: 0.3 });
        gsap.to(glowRef.current, { scale: 1, background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, rgba(0,0,0,0) 60%)', duration: 0.5 });
      };

      window.addEventListener('mousemove', moveCursor);

      const refreshInteractive = () => {
        const interactiveElements = document.querySelectorAll('a, button, .interactive, .magnetic-wrap');
        interactiveElements.forEach((el) => {
          el.removeEventListener('mouseenter', handleHover);
          el.removeEventListener('mouseleave', handleUnhover);
          el.addEventListener('mouseenter', handleHover);
          el.addEventListener('mouseleave', handleUnhover);
        });
      };

      refreshInteractive();
      window.addEventListener('scroll', refreshInteractive);

      return () => {
        window.removeEventListener('mousemove', moveCursor);
        window.removeEventListener('scroll', refreshInteractive);
      };
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div ref={glowRef} className="pointer-events-none fixed top-0 left-0 z-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform hidden md:block mix-blend-screen" style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, rgba(0,0,0,0) 60%)', filter: 'blur(40px)' }} />
      <div ref={cursorRef} className="pointer-events-none fixed top-0 left-0 z-[100] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ivory mix-blend-difference will-change-transform hidden md:block" />
    </>
  );
};

const Magnetic3D = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = el.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      const rotateX = (y / (height / 2)) * -20;
      const rotateY = (x / (width / 2)) * 20;
      gsap.to(el, { x: x * 0.15, y: y * 0.15, rotateX, rotateY, duration: 1, ease: 'power3.out' });
    };

    const handleMouseLeave = () => {
      gsap.to(el, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 1, ease: 'elastic.out(1, 0.3)' });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={ref} className={`magnetic-wrap perspective-1000 transform-3d ${className}`}>
      {children}
    </div>
  );
};

const TextReveal = ({ children, className = '' }: { children: string, className?: string }) => {
  const textRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.reveal-word', {
        color: '#FAF8F5',
        stagger: 0.15,
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 85%',
          end: 'bottom 40%',
          scrub: 1,
        }
      });
    }, textRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={textRef} className={className}>
      {children.split(' ').map((word, i) => (
        <span key={i} className="reveal-word text-ivory/20 transition-colors mr-[0.3em] inline-block">{word}</span>
      ))}
    </div>
  );
};

const GlobalWidgets = () => {
  const [time, setTime] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const compassRef = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      const sfTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', hour12: false
      }).format(d);
      setTime(sfTime);
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = window.scrollY / totalScroll;
      if(scrollRef.current) gsap.to(scrollRef.current, { scaleY: progress, duration: 0.1 });
      if(compassRef.current) gsap.to(compassRef.current, { rotation: progress * 360, duration: 0.5 });
      if(chapterRef.current) {
        const chapter = Math.max(1, Math.ceil(progress * 6));
        chapterRef.current.innerText = `0${chapter}`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => { clearInterval(timer); window.removeEventListener('scroll', handleScroll); };
  }, []);

  return (
    <>
      <div className="shutter-blink" />
      <Magnetic3D className="fixed top-4 right-4 md:right-32 z-50 pointer-events-auto">
        <div className="flex items-center gap-2 backdrop-blur-md bg-white/5 border border-white/10 px-2 md:px-4 py-1.5 md:py-2 rounded-full font-data text-[6px] md:text-[10px] tracking-widest text-ivory/80 scale-75 origin-top-right md:scale-100 float-slow transform-3d interactive">
          <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-emerald-400 animate-pulse tz-10" />
          <span className="tz-30">SF • 72°F • {time}</span>
        </div>
      </Magnetic3D>

      <div className="fixed right-2 md:right-6 top-1/2 -translate-y-1/2 z-50 h-[30vh] md:h-[40vh] w-[1px] md:w-[2px] bg-white/10 mix-blend-difference flex flex-col justify-between items-center pointer-events-none">
        <div ref={chapterRef} className="absolute -top-4 md:-top-8 font-data text-[6px] md:text-[10px] text-ivory">01</div>
        <div ref={scrollRef} className="absolute top-0 w-full bg-champagne origin-top" style={{ transform: 'scaleY(0)' }} />
        <div className="absolute -bottom-4 md:-bottom-8 font-data text-[6px] md:text-[10px] text-ivory/40">06</div>
      </div>

      <div className="fixed bottom-4 right-4 z-50 pointer-events-none opacity-40 mix-blend-difference hidden md:block">
        <div ref={compassRef} className="w-12 h-12 rounded-full border border-ivory/50 flex items-center justify-center relative">
          <div className="w-1 h-3 bg-champagne absolute top-1 rounded-full" />
          <div className="w-1 h-1 rounded-full bg-ivory" />
          <Compass className="absolute inset-0 w-full h-full text-ivory/20" />
        </div>
      </div>

      <Magnetic3D className="fixed bottom-6 left-6 z-50 interactive cursor-none hidden md:block">
        <div className="flex items-center gap-4 backdrop-blur-md bg-white/5 border border-white/10 px-4 py-3 rounded-full hover:bg-white/10 transition-colors transform-3d">
          <AudioLines className="text-emerald-400 w-4 h-4 group-hover:animate-pulse tz-10" />
          <span className="font-data text-[10px] tracking-widest text-ivory/60 group-hover:text-ivory tz-20">NATURE SOUNDS</span>
        </div>
      </Magnetic3D>
    </>
  );
};

// ==========================================
// SECTIONS
// ==========================================

function CallButton({ children, className = '', primary = false, large = false }: { children: React.ReactNode, className?: string, primary?: boolean, large?: boolean }) {
  return (
    <Magnetic3D>
      <a href="tel:+14155551234" className={`group relative overflow-hidden rounded-full font-sans uppercase tracking-[1px] font-bold transition-all duration-300 hover:scale-[1.05] inline-flex interactive text-[10px] md:text-[13px] ${primary ? 'bg-champagne text-obsidian shadow-[0_0_30px_rgba(201,168,76,0.3)]' : 'bg-white/10 text-ivory border border-white/10 border-t-white/30 backdrop-blur-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.5)] hover:bg-white/20 hover:border-t-white/40 hover:shadow-[0_8px_32px_rgba(255,255,255,0.05)]'} ${large ? 'px-8 py-4 md:px-12 md:py-6 text-[12px] md:text-[18px]' : 'px-6 py-[12px] md:px-8 md:py-[16px]'} ${className}`}>
        <span className="relative z-10 flex items-center justify-center gap-2 tz-20">
          {children}
          <PhoneCall size={large ? 18 : 14} className="group-hover:animate-bounce" />
        </span>
        <div className={`absolute inset-0 z-0 scale-y-0 rounded-full transition-transform duration-500 origin-bottom group-hover:scale-y-100 tz-0 ${primary ? 'bg-ivory' : 'bg-champagne'}`} />
      </a>
    </Magnetic3D>
  );
}

const Navbar = () => {
  return (
    <nav className="absolute top-0 z-40 w-full px-4 md:px-6 py-4 md:py-6 mix-blend-difference pointer-events-none">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between pointer-events-auto">
        <div className="font-sans text-[16px] md:text-[24px] font-bold tracking-[2px] text-champagne interactive cursor-none border-b border-champagne/30 pb-1">TERRA NOVA</div>
        <div className="hidden md:flex items-center gap-8">
          {['Projects', 'Services', 'About', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="font-data text-[10px] uppercase tracking-widest text-ivory/60 hover:text-champagne transition-colors interactive">
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

// ======== HERO - LANDSCAPING ========
const Hero = () => {
  const container = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const leftShapeRef = useRef<HTMLDivElement>(null);
  const rightShapeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-enter', {
        y: 40, opacity: 0, duration: 2, stagger: 0.1, ease: 'power4.out', delay: 0.2
      });

      gsap.to('.float-slow', { y: -15, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.float-fast', { y: 15, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.float-delay', { y: -10, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1 });

      const handleMouseMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        gsap.to(bgRef.current, { x: x * -10, y: y * -10, duration: 2, ease: 'power2.out' });
        gsap.to(fgRef.current, { x: x * 15, y: y * 15, duration: 2, ease: 'power2.out' });
        gsap.to(leftShapeRef.current, { x: x * 30, y: y * 30, duration: 2.5, ease: 'power2.out' });
        gsap.to(rightShapeRef.current, { x: x * -20, y: y * -20, duration: 2.5, ease: 'power2.out' });
      };

      window.addEventListener('mousemove', handleMouseMove);

      gsap.to(container.current, {
        opacity: 0, scale: 0.9, y: -100,
        scrollTrigger: { trigger: container.current, start: 'top top', end: 'bottom top', scrub: true }
      });

      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative flex h-[100svh] w-full flex-col justify-center items-center overflow-hidden bg-obsidian">
      <div ref={bgRef} className="absolute inset-[-5%] w-[110%] h-[110%] z-0 pointer-events-none">
        <Image src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1920&q=80" alt="Lush garden landscape" fill className="object-cover blur-[10px] opacity-[0.2] scale-[1.1]" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/90 via-obsidian/20 to-obsidian" />
      </div>

      <div className="hero-enter float-slow absolute left-[4vw] top-[25vh] z-20 flex flex-col items-start hidden sm:flex opacity-70">
        <div className="font-data text-[8px] tracking-[4px] text-emerald-400 mb-4 rotate-180" style={{ writingMode: 'vertical-rl' }}>CHAPTER I // ORIGIN</div>
        <p className="font-sans text-[10px] max-w-[12vw] leading-relaxed text-ivory/60 mt-4 border-t border-ivory/10 pt-4">Where vision meets earth. We craft landscapes that breathe, inspire, and endure through generations.</p>
      </div>

      <div ref={leftShapeRef} className="hero-enter float-delay absolute left-[2vw] md:left-[10vw] top-[15vh] md:top-[20vh] z-10 w-[22vw] h-[35vh] md:w-[15vw] md:h-[40vh] arch-shape overflow-hidden border border-white/5 opacity-80 mix-blend-screen perspective-1000 transform-3d interactive cursor-none">
        <Image src="https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80" alt="Modern landscape architecture" fill className="object-cover tz-0" priority />
        <div className="absolute top-2 left-2 backdrop-blur-md bg-black/40 border border-white/10 px-2 py-1 rounded-full text-[6px] md:text-[8px] font-data text-emerald-400 font-bold flex items-center gap-1 tz-40">
          <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" /> GROWTH: OPTIMAL
        </div>
        <div className="absolute bottom-2 right-2 backdrop-blur-md bg-black/40 px-2 py-1 rounded-sm text-[5px] text-white/50 tz-20 font-data">UPDATED: LIVE</div>
      </div>

      <div ref={rightShapeRef} className="hero-enter float-fast absolute right-[2vw] md:right-[10vw] bottom-[15vh] md:bottom-[20vh] z-20 w-[20vw] h-[25vh] md:w-[12vw] md:h-[30vh] arch-shape overflow-hidden border border-champagne/20 opacity-90 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform-3d interactive">
        <Image src="https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80" alt="Water feature detail" fill className="object-cover" priority />
        <div className="absolute bottom-2 left-2 right-2 backdrop-blur-md bg-black/50 border border-champagne/30 p-1.5 rounded-xl text-[6px] md:text-[8px] font-data text-champagne text-center tracking-widest tz-40">
          STUDIO // SAN FRANCISCO
        </div>
      </div>

      <div ref={fgRef} className="hero-enter absolute z-10 w-[60vw] h-[50vh] md:w-[35vw] md:h-[75vh] overflow-hidden arch-shape float-slow">
        <div className="absolute inset-[-10%] w-[120%] h-[120%] pointer-events-none">
          <Image src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1200&q=80" alt="Sculptural landscape" fill className="object-cover scale-[1.1]" priority />
          <div className="absolute inset-0 bg-obsidian/10 mix-blend-overlay" />
          <div className="absolute inset-4 md:inset-6 rounded-[inherit] border border-emerald-400/30 arch-shape" />
        </div>
      </div>

      <div className="absolute bottom-[6vh] md:bottom-[8vh] z-30 flex flex-col items-center text-center mix-blend-difference pointer-events-none w-full px-4">
        <h2 className="hero-enter font-data text-ivory tracking-[6px] md:tracking-[16px] text-[8px] md:text-[14px] mb-2 md:mb-6 uppercase text-ghost tz-40 transform-3d">LANDSCAPE ARCHITECTURE</h2>

        <div className="flex flex-col items-center justify-center w-full transform-3d perspective-1000 mb-6 md:mb-8">
          <h1 className="hero-enter tz-50 font-sans font-bold text-[14vw] md:text-[110px] text-ivory leading-[0.85] tracking-tight">TERRA NOVA</h1>
        </div>

        <div className="pointer-events-auto">
          <div className="hero-enter flex items-center justify-center pb-8 tz-30">
            <CallButton primary large className="mix-blend-normal transform-3d hover:scale-[1.08] hover:-translate-y-2 !shadow-[0_0_40px_rgba(201,168,76,0.3)]">Book Consultation</CallButton>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 w-full h-[30vh] bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent z-15 pointer-events-none" />
    </section>
  );
};

// ======== PROJECTS - TERANOVA STYLE GALLERY ========
const Projects = () => {
  const container = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 100, opacity: 0, rotationX: 5,
        duration: 1.2, stagger: 0.15, ease: 'expo.out',
        scrollTrigger: { trigger: container.current, start: 'top 70%' }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  const projects = [
    { id: 1, name: "SAHARA MARA", location: "Dubai, UAE", type: "Desert Oasis", year: "2024", img: "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=1200&q=80", stat: "12,000 sqft", architect: "Eames & Co" },
    { id: 2, name: "NORA DACOTA", location: "Carmel, California", type: "Coastal Retreat", year: "2023", img: "https://images.unsplash.com/photo-1584738766473-61c083514bf2?w=1200&q=80", stat: "8,500 sqft", architect: "Sarah Chen" },
    { id: 3, name: "TERA NOVA", location: "Malibu Hills", type: "Modern Estate", year: "2024", img: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200&q=80", stat: "15,000 sqft", architect: "Marcus Webb" },
    { id: 4, name: "ALPINE HAVEN", location: "Aspen, Colorado", type: "Mountain Sanctuary", year: "2023", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80", stat: "22,000 sqft", architect: "Nord Design" },
  ];

  return (
    <section id="projects" ref={container} className="relative w-full bg-obsidian py-32 px-4 md:px-12 overflow-hidden border-b border-white/5">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-16 md:mb-24">
          <div className="text-[12vw] md:text-[180px] font-sans font-bold tracking-tighter text-ivory/5 leading-none">TERANOVA</div>
          <div className="flex flex-col md:flex-row md:items-end gap-8 -mt-8 md:-mt-16">
            <div className="flex-1">
              <h2 className="font-drama italic text-[32px] md:text-[64px] text-ivory leading-[1.1]">Selected<br/>Works</h2>
            </div>
            <p className="font-sans text-[14px] text-ivory/60 max-w-md">Our team of talented designers, strategists, and craftsmen work seamlessly together, pushing boundaries and challenging conventions to create memorable outdoor experiences.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <Magnetic3D key={project.id} className={`project-card ${i === 0 || i === 3 ? 'md:col-span-1' : ''}`}>
              <div className="group relative aspect-[4/5] md:aspect-[3/4] rounded-[24px] overflow-hidden border border-white/10 bg-slate cursor-pointer">
                <Image src={project.img} alt={project.name} fill className="object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Project Info Card */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-champagne text-obsidian rounded-[16px] p-4 md:p-6 transform translate-y-2 opacity-90 group-hover:translate-y-0 transition-transform">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-obsidian flex items-center justify-center shrink-0">
                        <Leaf className="w-5 h-5 text-champagne" />
                      </div>
                      <div className="flex-1">
                        <div className="font-data text-[10px] text-obsidian/60 uppercase tracking-wider mb-1">{project.location}</div>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-[11px] md:text-[12px]">
                          <span className="text-obsidian/60">built/typ:</span>
                          <span className="font-medium text-obsidian">{project.type}</span>
                          <span className="text-obsidian/60">year:</span>
                          <span className="font-medium text-obsidian">{project.year}</span>
                          <span className="text-obsidian/60">area:</span>
                          <span className="font-medium text-obsidian">{project.stat}</span>
                          <span className="text-obsidian/60">lead arch:</span>
                          <span className="font-medium text-obsidian">{project.architect}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Name Overlay */}
                <div className="absolute top-6 left-6 z-10">
                  <h3 className="font-sans font-bold text-[28px] md:text-[48px] text-ivory leading-none tracking-tight mix-blend-difference">{project.name}</h3>
                </div>

                <div className="absolute top-6 right-6 w-12 h-12 rounded-full border border-ivory/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-5 h-5 text-ivory" />
                </div>
              </div>
            </Magnetic3D>
          ))}
        </div>
      </div>
    </section>
  );
};

// ======== SERVICES ========
const Services = () => {
  const container = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-item', {
        x: -50, opacity: 0,
        duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: container.current, start: 'top 70%' }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  const services = [
    { icon: Leaf, title: "Garden Design", desc: "Custom botanical landscapes tailored to your vision and climate" },
    { icon: Mountain, title: "Hardscaping", desc: "Stone pathways, terraces, and architectural features" },
    { icon: Droplets, title: "Water Features", desc: "Fountains, ponds, and cascading water installations" },
    { icon: Sun, title: "Outdoor Living", desc: "Kitchens, fire pits, and entertainment spaces" },
    { icon: Flower2, title: "Sustainable Design", desc: "Eco-conscious solutions with native plants" },
  ];

  return (
    <section id="services" ref={container} className="relative w-full bg-[#08080C] py-32 px-4 md:px-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          <div>
            <div className="font-data text-[10px] uppercase tracking-widest text-emerald-400 mb-4">What We Do</div>
            <h2 className="font-drama italic text-[40px] md:text-[72px] leading-[1] text-ivory mb-8">Redefining<br/>possibilities</h2>
            <p className="font-sans text-[14px] md:text-[16px] text-ivory/70 leading-relaxed max-w-md">
              Our team of talented designers, strategists, writers, developers work seamlessly together, pushing boundaries and challenging conventions to create memorable experiences.
            </p>

            <div className="mt-12 flex items-center gap-4">
              <div className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center group hover:border-champagne/50 transition-colors cursor-pointer">
                <span className="font-data text-[10px] text-center text-ivory/60 group-hover:text-champagne">View<br/>Projects</span>
              </div>
              <div className="flex -space-x-3">
                {[1,2,3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-obsidian bg-slate overflow-hidden">
                    <Image src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Team" width={40} height={40} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-0">
            {services.map((service, i) => (
              <div key={i} className="service-item group border-t border-white/10 py-8 flex items-start gap-6 cursor-pointer hover:bg-white/5 transition-colors px-4 -mx-4">
                <service.icon className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-sans text-[18px] md:text-[24px] text-ivory font-medium mb-2 group-hover:text-champagne transition-colors">{service.title}</h3>
                  <p className="font-sans text-[13px] text-ivory/50">{service.desc}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-ivory/30 group-hover:text-champagne group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
            ))}
            <div className="border-t border-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

// ======== ABOUT / WHO WE ARE ========
const About = () => {
  const container = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-text', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: container.current, start: 'top 60%' }});
      gsap.fromTo('.about-image', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.2, scrollTrigger: { trigger: container.current, start: 'top 60%' }});
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={container} className="relative w-full bg-obsidian py-32 md:py-48 px-4 md:px-12 overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[60vw] md:w-[40vw] h-[60vw] md:h-[40vw] bg-emerald-500/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 flex w-full max-w-[1400px] flex-col md:flex-row items-center gap-16 md:gap-24 mx-auto">
        <div className="about-text flex-1 flex flex-col items-start">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-8 md:w-12 md:h-12 border border-emerald-400/40 rounded-full flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
            </div>
            <span className="font-data text-[10px] md:text-[12px] text-emerald-400 tracking-[4px] uppercase">About Us</span>
          </div>

          <h2 className="font-drama italic text-[48px] md:text-[72px] lg:text-[90px] leading-[0.9] text-ivory tracking-tight mb-10">
            Terra<br/>Nova
          </h2>

          <TextReveal className="font-sans text-[14px] md:text-[18px] text-ivory/80 leading-[1.8] max-w-xl border-l-2 border-champagne/30 pl-6">
            We are a collective of landscape architects, horticulturists, and artists dedicated to transforming outdoor spaces into living masterpieces. With over two decades of experience, we've cultivated gardens that transcend mere aesthetics to become immersive experiences.
          </TextReveal>

          <div className="mt-12 grid grid-cols-3 gap-8">
            {[{ num: "20+", label: "Years" }, { num: "150+", label: "Projects" }, { num: "12", label: "Awards" }].map((stat, i) => (
              <div key={i}>
                <div className="font-sans text-[32px] md:text-[48px] font-bold text-champagne">{stat.num}</div>
                <div className="font-data text-[10px] text-ivory/50 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-image flex-1 relative w-full h-[50vh] md:h-[70vh]">
          <Magnetic3D className="relative w-full h-full">
            <div className="absolute inset-0 rounded-[32px] overflow-hidden border border-white/10">
              <Image src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1200&q=80" alt="Landscape architecture" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
            </div>
          </Magnetic3D>

          <Magnetic3D className="absolute -bottom-6 -left-6 z-20">
            <div className="bg-champagne text-obsidian px-6 py-4 rounded-[16px] shadow-[0_20px_60px_rgba(201,168,76,0.3)]">
              <div className="font-data text-[10px] uppercase tracking-wider mb-1">Est. 2004</div>
              <div className="font-sans text-[14px] font-bold">San Francisco</div>
            </div>
          </Magnetic3D>
        </div>
      </div>
    </section>
  );
};

// ======== GALLERY ========
const Gallery = () => {
  const container = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-item', {
        y: 60, opacity: 0, scale: 0.95,
        duration: 1, stagger: 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: container.current, start: 'top 70%' }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  const images = [
    { id: 1, src: "https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80", title: "Zen Garden" },
    { id: 2, src: "https://images.unsplash.com/photo-1584738766473-61c083514bf2?w=800&q=80", title: "Coastal View" },
    { id: 3, src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80", title: "Modern Pool" },
    { id: 4, src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Alpine Path" },
    { id: 5, src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80", title: "Tropical Oasis" },
    { id: 6, src: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&q=80", title: "Succulent Wall" },
  ];

  return (
    <section ref={container} className="py-24 md:py-32 px-4 md:px-6 bg-[#08080C] border-t border-white/5">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end gap-6">
          <h2 className="font-drama italic text-[40px] md:text-[64px] text-ivory">Confidence</h2>
          <p className="font-sans text-[14px] text-ivory/60 max-w-md md:mb-4">Our team of talented designers, developers work seamlessly together, pushing boundaries and challenging conventions.</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <div key={img.id} className={`gallery-item relative group overflow-hidden rounded-[16px] ${i === 0 || i === 3 ? 'aspect-[4/5]' : i === 2 ? 'aspect-square' : 'aspect-[3/4]'}`}>
              <Image src={img.src} alt={img.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                <div className="font-sans text-[14px] text-ivory font-medium">{img.title}</div>
                <div className="font-data text-[10px] text-champagne">View More</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ======== CTA ========
const CTA = () => {
  const container = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-content', {
        scale: 1.2, opacity: 0, filter: 'blur(20px)',
        duration: 1.5, ease: 'power3.out',
        scrollTrigger: { trigger: container.current, start: 'top 70%' }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative min-h-[70vh] w-full flex items-center justify-center overflow-hidden bg-obsidian py-32 border-t border-white/5">
      <div className="absolute inset-0">
        <Image src="https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1920&q=80" alt="Landscape" fill className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian" />
      </div>

      <div className="cta-content relative z-10 text-center px-4">
        <h2 className="font-drama italic text-[48px] md:text-[120px] text-ivory leading-none mb-4">Ready to transform?</h2>
        <p className="font-sans text-[16px] md:text-[20px] text-ivory/60 max-w-xl mx-auto mb-12">Let's create something extraordinary together. Your vision, our expertise.</p>
        <CallButton primary large>Start Your Project</CallButton>
      </div>
    </section>
  );
};

// ======== FOOTER ========
const Footer = () => {
  return (
    <footer id="contact" className="w-full bg-[#040406] px-6 py-16 md:py-24 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="font-sans text-[48px] md:text-[72px] font-bold text-ivory mb-4 tracking-tight">TERRA NOVA</h2>
            <p className="font-sans text-[14px] text-ivory/50 max-w-sm">Creating extraordinary outdoor environments since 2004. Where nature meets design.</p>
          </div>

          <div>
            <div className="font-data text-[10px] uppercase tracking-widest text-champagne mb-6">Navigation</div>
            <div className="space-y-3">
              {['Projects', 'Services', 'About', 'Careers'].map((item) => (
                <a key={item} href="#" className="block font-sans text-[14px] text-ivory/60 hover:text-ivory transition-colors">{item}</a>
              ))}
            </div>
          </div>

          <div>
            <div className="font-data text-[10px] uppercase tracking-widest text-champagne mb-6">Connect</div>
            <div className="space-y-3">
              <a href="tel:+14155551234" className="block font-sans text-[14px] text-ivory/60 hover:text-ivory transition-colors">+1 (415) 555-1234</a>
              <a href="mailto:hello@terranova.com" className="block font-sans text-[14px] text-ivory/60 hover:text-ivory transition-colors">hello@terranova.com</a>
              <p className="font-sans text-[14px] text-ivory/60">1234 Garden Lane<br/>San Francisco, CA 94102</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-data text-[10px] text-ivory/40">© 2024 TERRA NOVA LANDSCAPING. All rights reserved.</div>
          <div className="flex gap-6">
            {['Instagram', 'LinkedIn', 'Pinterest'].map((social) => (
              <a key={social} href="#" className="font-data text-[10px] text-ivory/40 hover:text-champagne transition-colors uppercase tracking-wider">{social}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Terra Nova Landscaping',
    description: 'Premium landscape architecture and design services. Creating extraordinary outdoor environments since 2004.',
    url: 'https://terranovalandscaping.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1234 Garden Lane',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94102',
      addressCountry: 'US'
    },
    telephone: '+14155551234',
    priceRange: '$$$',
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '37.7749',
      longitude: '-122.4194'
    }
  };

  return (
    <div className="bg-obsidian min-h-screen text-ivory relative selection:bg-champagne/30 selection:text-white flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CustomCursorGlow />
      <GlobalWidgets />
      <Navbar />
      <Hero />
      <Projects />
      <Services />
      <About />
      <Gallery />
      <CTA />
      <Footer />
    </div>
  );
}
