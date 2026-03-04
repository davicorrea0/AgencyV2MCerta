'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useTransform, Variants, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Zap, Shield, Monitor, ArrowDown } from 'lucide-react';
import TorricelliVisual from '../components/TorricelliVisual';
import SystemButton from '../components/SystemButton';
import { IconStrategy, IconDesign, IconDev, IconProcess } from '../components/AnimatedIcons';
import { useProjects } from '../lib/useProjects';
import { Phase } from '../types';
import { useLenis } from '../lib/LenisContext';
import TypeWriter from '../components/TypeWriter';


// --- MOTION COMPONENTS ---

const SpotlightCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
   const divRef = useRef<HTMLDivElement>(null);
   const [position, setPosition] = useState({ x: 0, y: 0 });
   const [opacity, setOpacity] = useState(0);

   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!divRef.current) return;
      const rect = divRef.current.getBoundingClientRect();
      setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
   };

   const handleMouseEnter = () => {
      setOpacity(1);
   };

   const handleMouseLeave = () => {
      setOpacity(0);
   };

   return (
      <motion.div
         ref={divRef}
         onMouseMove={handleMouseMove}
         onMouseEnter={handleMouseEnter}
         onMouseLeave={handleMouseLeave}
         initial={{ opacity: 0, y: 20 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, margin: "-100px" }}
         transition={{ duration: 0.5 }}
         whileHover={{ y: -5 }}
         className={`relative overflow-hidden ${className}`}
      >
         <div
            className="pointer-events-none absolute -inset-px transition duration-300 z-10"
            style={{
               opacity,
               background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(0, 240, 255, 0.15), transparent 40%)`,
            }}
         />
         {children}
      </motion.div>
   );
};

// --- VARIANTS ---
const containerVariants: Variants = {
   hidden: { opacity: 0 },
   visible: {
      opacity: 1,
      transition: {
         staggerChildren: 0.2,
         delayChildren: 0.3
      }
   }
};

const itemVariants: Variants = {
   hidden: { y: 20, opacity: 0 },
   visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const textRevealVariants: Variants = {
   hidden: { y: "100%", opacity: 0 },
   visible: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
};

const Home: React.FC = () => {
   const scrollRef = useRef<HTMLDivElement>(null);
   const router = useRouter();
   const [isStarting, setIsStarting] = useState(false);
   const lenis = useLenis();

   // High-performance mouse tracking (bypasses React state)
   const rotateX = useSpring(0, { stiffness: 50, damping: 20 });
   const rotateY = useSpring(0, { stiffness: 50, damping: 20 });

   useEffect(() => {
      const handleMouseMove = (e: MouseEvent) => {
         // Calculate rotation directly and set motion values
         const rX = (e.clientY - window.innerHeight / 2) * -0.02;
         const rY = (e.clientX - window.innerWidth / 2) * 0.02;
         rotateX.set(rX);
         rotateY.set(rY);
      };
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
   }, [rotateX, rotateY]);

   // --- METHODOLOGY STATE ---
   const [isSystemActive, setIsSystemActive] = useState(false);
   const [activePhase, setActivePhase] = useState(-1);
   const contentRef = useRef<HTMLDivElement>(null);

   const phases: Phase[] = [
      {
         number: "1",
         formula: "n¹",
         title: "Discovery",
         duration: "1-2 Weeks",
         description: "Deep immersion. We map the terrain, define variables, and calculate the most efficient route.",
         deliverables: ["Research Insights", "User Personas", "Sitemap Architecture"]
      },
      {
         number: "2",
         formula: "n²",
         title: "Design",
         duration: "3-4 Weeks",
         description: "Form follows function. We create atomic visual systems ensuring consistency and beauty at scale.",
         deliverables: ["Design System", "High-Fidelity UI", "Interactive Prototypes"]
      },
      {
         number: "3",
         formula: "n³",
         title: "Development",
         duration: "4-8 Weeks",
         description: "Precision engineering. Clean, componentized code optimized for maximum performance.",
         deliverables: ["React/Next.js", "API Integration", "Performance Audit"]
      },
      {
         number: "4",
         formula: "n⁴",
         title: "Optimization",
         duration: "Ongoing",
         description: "Autonomous optimization. We deploy AI agents to analyze flows and eliminate operational inefficiencies.",
         deliverables: ["Process Automation", "AI Agents", "Efficiency Reports"]
      }
   ];

   // Methodology Sequencer
   useEffect(() => {
      if (isSystemActive) {
         const startDelay = setTimeout(() => {
            const interval = setInterval(() => {
               setActivePhase((prev) => {
                  if (prev < phases.length - 1) {
                     return prev + 1;
                  } else {
                     clearInterval(interval);
                     return prev;
                  }
               });
            }, 600);

            return () => clearInterval(interval);
         }, 400);

         return () => clearTimeout(startDelay);
      }
   }, [isSystemActive, phases.length]);

   const handleInitiate = () => {
      setIsSystemActive(true);
      setTimeout(() => {
         const nextSection = document.getElementById('timeline-start');
         if (nextSection) {
            lenis?.scrollTo(nextSection, { offset: 0, duration: 0.8 });
         }
      }, 400);
   };
   // -----------------------

   // Fetch projects from CMS (with fallback to local data)
   const { projects } = useProjects();

   // Take only first 5 projects for home carousel
   const homeProjects = projects.slice(0, 4);

   const scroll = (direction: 'left' | 'right') => {
      if (scrollRef.current) {
         const scrollAmount = 400;
         scrollRef.current.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth'
         });
      }
   };

   const handleStartProject = () => {
      if (isStarting) return;
      setIsStarting(true);

      // Navigate after animation, then reset state
      setTimeout(() => {
         router.push('/contato');
         window.scrollTo({ top: 0 });
         lenis?.scrollTo(0, { immediate: true });
         // Reset after navigation so overlays clear if user comes back
         setTimeout(() => setIsStarting(false), 100);
      }, 1200);
   };

   return (
      <>
         {/* Hyper-Jump Transition Overlay - HIGHEST Z-INDEX */}
         <div
            className={`fixed inset-0 bg-white pointer-events-none transition-opacity duration-300 ease-out z-[99999] ${isStarting ? 'opacity-100 delay-[800ms]' : 'opacity-0'}`}
         ></div>

         {/* Teal Sweep Overlay */}
         <div
            className={`fixed inset-0 bg-teal pointer-events-none transition-transform duration-[800ms] ease-in-out z-[99998] ${isStarting ? 'translate-x-0' : '-translate-x-full'}`}
         ></div>

         {/* Animated Background */}


         {/* Hero Section Sticky Wrapper */}
         <div className="relative h-[200vh] z-10">
            <motion.section
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.8 }}
               className={`sticky top-0 relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black ${isStarting ? 'opacity-0 transition-opacity duration-1000' : ''}`}
            >

               {/* Layer 0: The Core Visual (Singularity) - Background Canvas */}
               <div className="absolute inset-0 z-0 opacity-70 mix-blend-screen">
                  <TorricelliVisual />
               </div>

               {/* Layer 1: 3D Infinite Grid System */}
               <div className="absolute inset-0 z-10 pointer-events-none" style={{ perspective: '1000px', overflow: 'hidden' }}>
                  <motion.div
                     className="absolute inset-0 w-full h-full transform-style-3d mask-horizon"
                     style={{ rotateX, rotateY }}
                  >
                     {/* CEILING PLANE */}
                     <div
                        className="absolute top-0 left-[-100%] w-[300%] h-[50%] bg-cyber-grid opacity-30 animate-grid-scroll-reverse"
                        style={{
                           transformOrigin: 'bottom center',
                           transform: 'rotateX(-60deg) scale(2.5) translateZ(0)',
                        }}
                     ></div>

                     {/* FLOOR PLANE */}
                     <div
                        className="absolute bottom-0 left-[-100%] w-[300%] h-[50%] bg-cyber-grid opacity-50 animate-grid-scroll"
                        style={{
                           transformOrigin: 'top center',
                           transform: 'rotateX(60deg) scale(2.5) translateZ(0)',
                        }}
                     ></div>
                     <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020202_70%)]"></div>
                     <div className="absolute top-1/2 left-0 w-full h-32 -mt-16 bg-black blur-xl opacity-80"></div>
                  </motion.div>
               </div>

               {/* Layer 3: Content */}
               <div className="container mx-auto px-4 relative z-30 flex flex-col items-center justify-center h-full">

                  <motion.div
                     initial="hidden"
                     animate="visible"
                     variants={containerVariants}
                     className="text-center mb-12 relative"
                  >
                     {/* The Main Title with Reveal */}
                     <div className="relative overflow-hidden">
                        <motion.h1
                           variants={textRevealVariants}
                           className="text-6xl md:text-8xl lg:text-[11rem] leading-[0.8] font-heading font-bold text-center tracking-tighter text-white mix-blend-normal relative z-10"
                        >
                           INFINITE
                        </motion.h1>

                        {/* Reflection */}
                        <motion.h1
                           variants={textRevealVariants}
                           className="text-6xl md:text-8xl lg:text-[11rem] leading-[0.8] font-heading font-bold text-center tracking-tighter text-white/10 absolute top-full left-0 right-0 scale-y-[-1] blur-sm origin-top bg-gradient-to-b from-white/20 to-transparent bg-clip-text text-transparent pointer-events-none select-none"
                        >
                           INFINITE
                        </motion.h1>
                     </div>

                     <motion.h1
                        variants={textRevealVariants}
                        className="text-6xl md:text-8xl lg:text-[11rem] leading-[0.8] font-heading font-bold text-center tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/0 mt-2"
                     >
                        SCALE
                     </motion.h1>
                  </motion.div>

                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 1, duration: 1 }}
                     className="max-w-xl text-center text-white/80 text-sm font-mono leading-relaxed mb-12 bg-black/40 border border-white/10 p-6 relative mx-auto backdrop-blur-md rounded-2xl"
                  >
                     <p className="mb-2">WE ENGINEER DIGITAL PRODUCTS THAT EXTEND BEYOND THE SCREEN.</p>
                     <div className="h-px w-full bg-gradient-to-r from-transparent via-teal/30 to-transparent my-4"></div>
                     <span className="text-teal glow-text tracking-widest">{`[ FINITE INPUTS. INFINITE OUTPUTS. ]`}</span>
                  </motion.div>

                  <motion.div
                     initial={{ opacity: 0, scale: 0.9 }}
                     animate={{ opacity: 1, scale: 1 }}
                     transition={{ delay: 1.2, duration: 0.5 }}
                     className="flex flex-col md:flex-row gap-6"
                  >
                     <SystemButton
                        onClick={handleStartProject}
                        className="px-12 py-5 min-w-[220px]"
                        isActive={isStarting}
                     >
                        Start Project
                     </SystemButton>
                  </motion.div>
               </div>

               {/* Scroll Indicator */}
               <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  transition={{ delay: 2, duration: 1 }}
                  className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-30 ${isStarting ? 'opacity-0' : ''}`}
               >
                  <span className="text-[10px] uppercase tracking-widest text-white/50 animate-pulse">Scroll to Enter</span>
                  <div className="w-[1px] h-16 bg-gradient-to-b from-teal to-transparent animate-pulse"></div>
               </motion.div>
            </motion.section>
         </div>

         {/* Divider: Hero → Torricelli */}
         <div className="relative z-30 bg-black border-t border-teal/20 -mt-2">
            <div className="container mx-auto px-4 flex flex-col items-center py-12">
               <div className="flex items-center justify-center gap-4 w-full opacity-50">
                  <div className="h-px bg-teal/50 flex-grow max-w-[400px]"></div>
                  <span className="font-mono text-[10px] text-teal tracking-[0.3em]">SEC//01</span>
                  <div className="h-px bg-teal/50 flex-grow max-w-[400px]"></div>
               </div>
            </div>
         </div>

         {/* The Philosophy */}
         <section id="studio" className="pt-24 pb-48 bg-black relative z-30 overflow-hidden">
            <div className="absolute inset-0 bg-blueprint bg-blueprint-size opacity-20 pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none"></div>

            <motion.div
               initial={{ rotate: 0 }}
               whileInView={{ rotate: 360 }}
               viewport={{ once: false, amount: 0.1 }}
               transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
               className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] border border-white/5 flex items-center justify-center pointer-events-none"
            >
               <div className="w-[600px] h-[600px] border border-dashed border-white/10 flex items-center justify-center">
                  <div className="w-[400px] h-[400px] border border-teal/10 rotate-45"></div>
               </div>
               <div className="absolute w-[1000px] h-[1px] bg-white/5"></div>
               <div className="absolute w-[1px] h-[1000px] bg-white/5"></div>
            </motion.div>

            <div className="container mx-auto px-4 relative z-10">
               <div className="flex flex-col lg:flex-row gap-20 items-end">
                  <motion.div
                     initial={{ opacity: 0, x: -50 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     transition={{ duration: 1 }}
                     viewport={{ once: true }}
                     className="lg:w-1/2"
                  >
                     <div className="inline-block px-4 py-1 bg-teal/10 border border-teal/50 text-teal text-xs font-mono uppercase tracking-widest mb-6 relative">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal"></div>
                        <TypeWriter text="> SYS.LOG // CORE_PHILOSOPHY" speed={40} />
                     </div>
                     <h2 className="text-5xl md:text-7xl font-heading font-bold leading-tight mb-8">
                        The <span className="text-teal drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]">Torricelli</span> <br /> Paradox.
                     </h2>
                     <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 100 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-1 bg-gradient-to-r from-teal to-transparent mb-8"
                     ></motion.div>
                     <p className="text-2xl text-white/80 font-light leading-relaxed">
                        In geometry, Torricelli's Trumpet is a figure with <span className="text-white font-medium border-b border-white/20">finite volume</span> but <span className="text-white font-medium border-b border-white/20">infinite surface area</span>.
                     </p>
                  </motion.div>
                  <motion.div
                     initial={{ opacity: 0, x: 50 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     transition={{ duration: 1, delay: 0.2 }}
                     viewport={{ once: true }}
                     className="lg:w-1/2 flex flex-col gap-8"
                  >
                     <p className="text-white/50 text-lg leading-relaxed">
                        This is our core philosophy. We take your defined budget and timeline (Finite Volume) and engineer a digital ecosystem capable of unlimited growth and market reach (Infinite Area).
                     </p>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-8 glass-morph hover:border-teal/50 transition-all relative group cursor-none">
                           <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-teal/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                           <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-teal/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                           <div className="text-5xl font-mono text-teal mb-2 group-hover:scale-110 transition-transform origin-left">n¹</div>
                           <div className="text-xs uppercase tracking-widest text-white/50">Base Foundation</div>
                        </div>
                        <div className="p-8 glass-morph hover:border-teal/50 transition-all relative group cursor-none">
                           <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-teal/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                           <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-teal/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                           <div className="text-5xl font-mono text-white mb-2 group-hover:scale-110 transition-transform origin-left">∞</div>
                           <div className="text-xs uppercase tracking-widest text-white/50">Market Reach</div>
                        </div>
                     </div>
                  </motion.div>
               </div>
            </div>
         </section>

         {/* Who We Are */}
         <section className="py-32 bg-black relative z-20 border-t border-white/5">
            <div className="container mx-auto px-4 relative z-10">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <motion.div
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     transition={{ duration: 1 }}
                     viewport={{ once: true }}
                  >
                     <span className="inline-block px-4 py-1 bg-teal/10 border border-teal/50 text-teal text-xs font-mono uppercase tracking-widest mb-6 relative">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal"></div>
                        <TypeWriter text="> MODULE_02 // IDENTITY" speed={40} />
                     </span>
                     <h2 className="text-4xl md:text-6xl font-heading font-bold leading-tight mb-8">
                        We are architects of <span className="text-white/40">digital dimensions.</span>
                     </h2>
                     <div className="space-y-6 text-white/60 text-lg font-light leading-relaxed">
                        <p>
                           V²M Studio is a vanguard design and engineering collective. We don't just build websites; we engineer scalable digital ecosystems designed to dominate markets and convert attention into revenue.
                        </p>
                        <p>
                           Born from the intersection of deep technical expertise and obsessive design precision, our team operates as an extension of your vision. We strip away the unnecessary, focusing purely on performance, aesthetics, and measurable growth.
                        </p>
                     </div>

                     <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-12">
                        <div>
                           <div className="text-4xl font-mono text-white mb-2">10+</div>
                           <div className="text-xs uppercase tracking-widest text-white/40">Years Combined Exp.</div>
                        </div>
                        <div>
                           <div className="text-4xl font-mono text-white mb-2">98%</div>
                           <div className="text-xs uppercase tracking-widest text-white/40">Client Retention</div>
                        </div>
                     </div>
                  </motion.div>

                  <motion.div
                     initial={{ opacity: 0, scale: 0.95 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     transition={{ duration: 1, delay: 0.2 }}
                     viewport={{ once: true }}
                     className="relative h-[600px] w-full bg-white/5 border border-white/10 overflow-hidden group"
                  >
                     <div className="absolute inset-0 bg-cyber-grid opacity-20 group-hover:scale-110 transition-transform duration-1000"></div>
                     <div className="absolute inset-0 bg-gradient-to-tr from-teal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                     <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                        alt="V2M Studio Team"
                        className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-700 mix-blend-luminosity"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                     />
                     <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/80 backdrop-blur-md border border-white/20 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                           <div className="w-2 h-2 bg-teal animate-pulse"></div>
                           <span className="text-xs font-mono uppercase tracking-widest text-white/80">GLOBAL_OPS // ACTIVE</span>
                        </div>
                        <span className="text-[10px] font-mono text-teal">SYS.ON</span>
                     </div>
                  </motion.div>
               </div>
            </div>
         </section>

         {/* TRANSITION MARQUEE 1 */}
         <div className="w-full overflow-hidden bg-black py-12 border-t border-white/5">
            <div className="animate-marquee flex whitespace-nowrap gap-16 items-center">
               {[...Array(6)].map((_, i) => (
                  <span key={i} className="text-6xl md:text-8xl font-heading font-black text-transparent opacity-20" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.8)' }}>
                     ENGINEERING
                  </span>
               ))}
            </div>
         </div>

         {/* Services Grid */}
         <section id="expertise" className="py-48 bg-black border-t border-white/5 relative">
            <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none"></div>
            <div className="absolute inset-0 bg-plus-pattern opacity-10 pointer-events-none mask-gradient-b"></div>

            <div className="container mx-auto px-4 relative z-10">
               <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex justify-between items-end mb-16"
               >
                  <div>
                     <span className="inline-block px-4 py-1 bg-teal/10 border border-teal/50 text-teal text-xs font-mono uppercase tracking-widest mb-4 relative"><div className="absolute left-0 top-0 bottom-0 w-1 bg-teal"></div><TypeWriter text="> MODULE_03 // TACTICAL_CAPABILITIES" speed={40} /></span>
                     <h2 className="text-4xl md:text-6xl font-heading font-bold mt-2">Our Expertise</h2>
                  </div>
               </motion.div>

               <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-4 h-auto md:h-[800px]"
               >
                  <SpotlightCard className="col-span-1 md:col-span-2 row-span-1 glass-card p-10 rounded-none relative overflow-hidden group border-white/5">
                     <div className="absolute top-4 right-4 text-xs font-mono text-white/30 z-20">01</div>
                     <div className="absolute inset-0 bg-grid-white/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                     <div className="absolute top-[-50px] right-[-50px] w-[300px] h-[300px] bg-teal/20 blur-[100px] group-hover:bg-teal/30 transition-colors"></div>

                     {/* ANIMATED ICON 1: STRATEGY */}
                     <div className="absolute top-10 right-10 p-4 border border-white/10 rounded-full z-20 bg-black/40 backdrop-blur-md group-hover:border-teal/50 transition-colors">
                        <IconStrategy className="w-10 h-10" />
                     </div>

                     <div className="relative z-20 h-full flex flex-col justify-end">
                        <h3 className="text-3xl font-heading font-bold mb-2">UX Strategy & Research</h3>
                        <p className="text-white/60 max-w-md text-pretty">Data-driven architecture for complex digital products. We map user behavior to business goals.</p>
                     </div>
                  </SpotlightCard>

                  <SpotlightCard className="col-span-1 row-span-1 md:row-span-2 glass-card p-10 rounded-none relative overflow-hidden group bg-white/5 border-white/5">
                     <div className="absolute top-4 right-4 text-xs font-mono text-white/30 z-20">02</div>
                     <div className="absolute inset-0 bg-gradient-to-b from-teal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                     {/* ANIMATED ICON 2: DEV */}
                     <div className="absolute top-10 right-10 p-4 border border-white/10 rounded-full z-20 bg-black/40 backdrop-blur-md group-hover:border-teal/50 transition-colors">
                        <IconDev className="w-10 h-10" />
                     </div>

                     <div className="relative z-20 h-full flex flex-col justify-end">
                        <h3 className="text-3xl font-heading font-bold mb-4">Front-End Engineering</h3>
                        <ul className="space-y-6 text-white/60 text-sm border-t border-white/10 pt-8">
                           <li className="flex justify-between items-center group-hover:text-white transition-colors">
                              <span>React / Next.js</span> <Zap size={14} className="text-teal" />
                           </li>
                           <li className="flex justify-between items-center group-hover:text-white transition-colors">
                              <span>WebGL / Three.js</span> <Monitor size={14} className="text-teal" />
                           </li>
                           <li className="flex justify-between items-center group-hover:text-white transition-colors">
                              <span>Security</span> <Shield size={14} className="text-teal" />
                           </li>
                        </ul>
                     </div>
                  </SpotlightCard>

                  <SpotlightCard className="col-span-1 row-span-1 glass-card p-10 rounded-none group border-white/5 relative overflow-hidden flex flex-col">
                     <div className="absolute top-4 right-4 text-xs font-mono text-white/30 z-20">03</div>

                     {/* ANIMATED ICON 3: DESIGN */}
                     <div className="mb-auto p-4 border border-white/10 bg-black/40 rounded-full relative z-20 w-fit group-hover:border-teal/50 transition-colors">
                        <IconDesign className="w-8 h-8" />
                     </div>

                     <div className="relative z-20 mt-8">
                        <h3 className="text-2xl font-heading font-bold mb-2">UI Design Systems</h3>
                        <p className="text-white/60 text-sm text-pretty">Atomic design principles for scalable consistency.</p>
                     </div>
                  </SpotlightCard>

                  <SpotlightCard className="col-span-1 row-span-1 glass-card p-10 rounded-none group border-white/5 relative overflow-hidden flex flex-col">
                     <div className="absolute top-4 right-4 text-xs font-mono text-white/30 z-20">04</div>

                     {/* ANIMATED ICON 4: PROCESS */}
                     <div className="mb-auto p-4 border border-white/10 bg-black/40 rounded-full relative z-20 w-fit group-hover:border-teal/50 transition-colors">
                        <IconProcess className="w-8 h-8" />
                     </div>

                     <div className="relative z-20 mt-8">
                        <h3 className="text-2xl font-heading font-bold mb-2">Process Optimization</h3>
                        <p className="text-white/60 text-sm text-pretty">Deploying AI agents to automate workflows and eliminate operational inefficiencies.</p>
                     </div>
                  </SpotlightCard>
               </motion.div>
            </div>
         </section>

         {/* TRANSITION MARQUEE 2 */}
         <div className="w-full overflow-hidden bg-black py-12 border-t border-white/5">
            <div className="animate-marquee-reverse flex whitespace-nowrap gap-16 items-center">
               {[...Array(6)].map((_, i) => (
                  <span key={i} className="text-6xl md:text-8xl font-heading font-black text-transparent opacity-20" style={{ WebkitTextStroke: '2px rgba(0,240,255,0.8)' }}>
                     DIGITAL ECOSYSTEMS
                  </span>
               ))}
            </div>
         </div>

         {/* Selected Work — Asymmetric Grid */}
         <section id="work" className="py-48 bg-black relative border-t border-white/5 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10">

               {/* Header */}
               <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="mb-16"
               >
                  <span className="inline-block px-4 py-1 bg-teal/10 border border-teal/50 text-teal text-xs font-mono uppercase tracking-widest mb-6 relative">
                     <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal"></div>
                     <TypeWriter text="> MODULE_04 // WORK_ECOSYSTEM" speed={40} />
                  </span>
                  <h2 className="text-5xl md:text-7xl font-heading font-bold text-white tracking-tight">
                     Selected <span className="text-white/40">Work</span>
                  </h2>
               </motion.div>

               {/* 2x2 Project Grid — Equal Size */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {homeProjects.map((project, index) => (
                     <Link
                        key={project.id}
                        href={`/cases/${project.id}`}
                        className="group relative block cursor-pointer"
                     >
                        <motion.div
                           initial={{ opacity: 0, y: 30 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true }}
                           transition={{ duration: 0.6, delay: index * 0.1 }}
                           className="relative h-[350px] md:h-[400px] overflow-hidden rounded-3xl border border-white/5 hover:border-teal/50 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(0,240,255,0.1)]"
                        >

                           {/* Image */}
                           <img
                              src={project.image}
                              alt={project.title}
                              className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                              loading="lazy"
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10 pointer-events-none"></div>

                           {/* Number */}
                           <div className="absolute top-4 right-4 text-[10px] font-mono text-teal bg-black/80 px-2 py-1 border border-teal/30 z-30 shadow-[0_0_10px_rgba(0,240,255,0.2)]">
                              OP.{String(index + 1).padStart(2, '0')}
                           </div>

                           {/* Content — Always visible: name + category */}
                           <div className="absolute inset-x-0 bottom-0 z-20 p-8 pointer-events-none">
                              <span className={`inline-block px-3 py-1 border text-[10px] uppercase tracking-widest font-mono bg-black/80 backdrop-blur-md mb-3 ${project.accent}`}>
                                 {project.category}
                              </span>
                              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white leading-tight group-hover:text-teal transition-colors">
                                 {project.title}
                              </h3>

                              {/* Hover-only: description + tags */}
                              <div className="max-h-0 overflow-hidden opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500 ease-out">
                                 <p className="text-white/60 text-sm mt-3 line-clamp-2">
                                    {project.description}
                                 </p>
                                 <div className="flex gap-3 mt-3">
                                    {project.tags.slice(0, 3).map(tag => (
                                       <span key={tag} className="text-[10px] font-mono text-white/40 uppercase">#{tag}</span>
                                    ))}
                                 </div>
                              </div>
                           </div>
                        </motion.div>
                     </Link>
                  ))}
               </div>

               <div className="text-center mt-16">
                  <Link href="/cases" className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 hover:text-teal transition-colors border-b border-transparent hover:border-teal pb-1">
                     View Full Archive
                  </Link>
               </div>
            </div>
         </section>

         {/* TRANSITION MARQUEE 3 */}
         <div className="w-full overflow-hidden bg-black py-12 border-t border-white/5">
            <div className="animate-marquee flex whitespace-nowrap gap-16 items-center" style={{ animationDuration: '22s' }}>
               {[...Array(6)].map((_, i) => (
                  <span key={i} className="text-6xl md:text-8xl font-heading font-black text-transparent opacity-20" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.8)' }}>
                     SCALABLE SYSTEMS
                  </span>
               ))}
            </div>
         </div>

         {/* --- INTEGRATED METHODOLOGY SECTION (PHYSICS ENHANCED) --- */}
         <section id="process" className="py-48 bg-black relative w-full overflow-hidden flex flex-col items-center border-t border-white/5">

            {/* Header for Context */}
            <div className="container mx-auto px-4 mb-20 text-center relative z-20">
               <span className="inline-block px-4 py-1 bg-teal/10 border border-teal/50 text-teal text-xs font-mono uppercase tracking-widest mb-6 relative mx-auto"><div className="absolute left-0 top-0 bottom-0 w-1 bg-teal"></div><TypeWriter text="> MODULE_05 // SYSTEM_PROTOCOL" speed={40} /></span>
               <h2 className="text-5xl md:text-7xl font-heading font-bold text-white tracking-tight">
                  Our <span className="text-white/40">Process</span>
               </h2>
            </div>

            {/* 1. THE CORE - The Origin Circle (Interactive Reactor) */}
            <div className={`flex flex-col items-center justify-center relative z-20 transition-all duration-1000 ease-in-out ${isSystemActive ? 'mb-20' : 'mb-32'}`}>

               <motion.button
                  onClick={handleInitiate}
                  disabled={isSystemActive}
                  whileHover={{ scale: isSystemActive ? 1 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative group cursor-pointer focus:outline-none transition-all duration-1000 ${isSystemActive ? 'scale-75 cursor-default' : ''}`}
                  aria-label="Initiate Process"
               >
                  {/* --- ORBITAL RINGS WITH PHYSICS --- */}

                  {/* Outer Ring */}
                  <motion.div
                     animate={{ rotate: isSystemActive ? 360 : 360 }}
                     transition={{ duration: isSystemActive ? 2 : 30, repeat: Infinity, ease: "linear" }}
                     className={`absolute inset-0 rounded-full border border-white/5 w-[500px] h-[500px] -m-[150px] pointer-events-none ${isSystemActive ? 'opacity-0 scale-150' : 'opacity-20'}`}
                  ></motion.div>

                  {/* Middle Dashed Ring */}
                  <motion.div
                     animate={{ rotate: isSystemActive ? -360 : -360, scale: isSystemActive ? 0.9 : 1 }}
                     transition={{ duration: isSystemActive ? 1.5 : 40, repeat: Infinity, ease: "linear" }}
                     className={`absolute inset-0 rounded-full border border-teal/20 border-dashed w-[340px] h-[340px] -m-[70px] pointer-events-none ${isSystemActive ? 'border-teal/50 opacity-100' : 'opacity-40'}`}
                  ></motion.div>

                  {/* Inner Pulse Ring */}
                  <motion.div
                     animate={{ scale: isSystemActive ? [1, 1.2, 1] : 1, opacity: isSystemActive ? 0 : [0.2, 0.5, 0.2] }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className={`absolute inset-0 rounded-full bg-teal/5 w-[240px] h-[240px] -m-[20px] blur-md pointer-events-none`}
                  ></motion.div>

                  {/* --- THE CORE BUTTON --- */}
                  <div className={`
                  w-[200px] h-[200px] rounded-full relative z-20 
                  flex flex-col items-center justify-center overflow-hidden
                  transition-all duration-700
                  border-2
                  ${isSystemActive
                        ? 'bg-black border-teal shadow-[0_0_100px_rgba(0,240,255,0.8),inset_0_0_50px_rgba(0,240,255,0.4)]'
                        : 'bg-black/80 border-white/10 shadow-[0_0_40px_rgba(0,240,255,0.1)] group-hover:border-teal group-hover:shadow-[0_0_80px_rgba(0,240,255,0.5)]'
                     }
              `}>
                     <motion.div
                        animate={{ rotate: isSystemActive ? 360 : 0, opacity: isSystemActive ? 1 : 0 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className={`absolute inset-0 bg-gradient-to-tr from-teal/20 via-transparent to-teal/20`}
                     ></motion.div>

                     {!isSystemActive && (
                        <>
                           <div className="absolute inset-0 border border-teal/30 rounded-full animate-ping opacity-20 [animation-duration:3s]"></div>
                           <div className="absolute inset-4 border border-teal/20 rounded-full animate-ping opacity-20 [animation-duration:3s] [animation-delay:0.5s]"></div>
                        </>
                     )}

                     <div className="relative z-30 flex flex-col items-center justify-center backdrop-blur-sm w-full h-full">
                        <motion.span
                           animate={{ opacity: isSystemActive ? [1, 0.5, 1] : 1 }}
                           transition={{ duration: 0.5, repeat: Infinity }}
                           className={`font-mono text-[10px] tracking-[0.4em] mb-2 ${isSystemActive ? 'text-teal' : 'text-white/40 group-hover:text-teal'}`}
                        >
                           {isSystemActive ? 'ONLINE' : 'INITIATE'}
                        </motion.span>

                        <h1 className={`text-7xl font-heading font-bold tracking-tighter transition-all duration-500 transform ${isSystemActive ? 'text-white drop-shadow-[0_0_20px_rgba(255,255,255,1)] scale-110' : 'text-white group-hover:text-teal group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]'}`}>
                           V²
                        </h1>
                     </div>
                  </div>

                  {/* Connecting beam starting (Only visible when active) */}
                  <motion.div
                     initial={{ height: 0, opacity: 0 }}
                     animate={{ height: isSystemActive ? 100 : 0, opacity: isSystemActive ? 1 : 0 }}
                     transition={{ duration: 1 }}
                     className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-teal via-white to-transparent shadow-[0_0_20px_rgba(0,240,255,1)]"
                  ></motion.div>
               </motion.button>

               <AnimatePresence>
                  {!isSystemActive && (
                     <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6, y: [0, 5, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ y: { duration: 2, repeat: Infinity } }}
                        className="mt-16 text-center"
                     >
                        <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-teal/80 mb-2">Initialize System to View Timeline</p>
                        <ArrowDown className="mx-auto text-teal" size={16} />
                     </motion.div>
                  )}
               </AnimatePresence>
            </div>

            {/* 2. THE EXPANSION - Revealed Content */}
            <motion.div
               ref={contentRef}
               id="timeline-start"
               initial={{ opacity: 0, height: 0 }}
               animate={{ opacity: isSystemActive ? 1 : 0, height: isSystemActive ? "auto" : 0 }}
               transition={{ duration: 1 }}
               className="w-full relative z-10"
            >
               {/* Timeline & Branches */}
               <div className="pb-40 container mx-auto px-4">
                  <div className="relative max-w-5xl mx-auto">

                     {/* --- CENTRAL POWER AXIS --- */}
                     <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2"></div>

                     {/* Energy Line (Fills up as phases active) */}
                     <motion.div
                        className="absolute left-4 md:left-1/2 top-0 w-px bg-gradient-to-b from-teal via-teal to-transparent md:-translate-x-1/2 shadow-[0_0_15px_rgba(0,240,255,0.8)]"
                        initial={{ height: "0%" }}
                        animate={{ height: activePhase === -1 ? '0%' : `${((activePhase + 1) / phases.length) * 100}%` }}
                        transition={{ duration: 1.2, ease: "linear" }}
                     ></motion.div>

                     <div className="space-y-32 relative pt-20">
                        {phases.map((phase, index) => {
                           const isEven = index % 2 !== 0; // Right side on desktop
                           const isActive = index <= activePhase;

                           return (
                              <motion.div
                                 key={index}
                                 className={`flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''} relative group`}
                              >

                                 {/* The Node (Central Circle on Line) */}
                                 <motion.div
                                    className={`absolute left-4 md:left-1/2 w-8 h-8 -ml-4 md:-ml-4 rounded-full z-20 flex items-center justify-center`}
                                    animate={{
                                       backgroundColor: isActive ? "#020202" : "#020202",
                                       borderColor: isActive ? "#00F0FF" : "rgba(255,255,255,0.1)",
                                       scale: isActive ? 1.2 : 1,
                                       boxShadow: isActive ? "0 0 20px rgba(0,240,255,0.8)" : "none"
                                    }}
                                    style={{ borderWidth: 1 }}
                                 >
                                    <motion.div
                                       className="w-2 h-2 rounded-full"
                                       animate={{ backgroundColor: isActive ? "#00F0FF" : "rgba(255,255,255,0.2)" }}
                                    ></motion.div>
                                 </motion.div>

                                 {/* Connector Line (Horizontal Branch) */}
                                 <motion.div
                                    className={`hidden md:block absolute top-1/2 h-px ${isEven ? 'left-1/2 origin-left' : 'right-1/2 origin-right'}`}
                                    initial={{ width: 0 }}
                                    animate={{
                                       width: isActive ? "10%" : 0,
                                       backgroundColor: isActive ? "#00F0FF" : "rgba(255,255,255,0.1)",
                                       boxShadow: isActive ? "0 0 10px rgba(0,240,255,0.5)" : "none"
                                    }}
                                    transition={{ duration: 1 }}
                                 ></motion.div>

                                 {/* Card Content */}
                                 <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? 'md:text-left md:pl-16' : 'md:text-right md:pr-16'}`}>
                                    <motion.div
                                       className={`relative p-8 rounded-none border backdrop-blur-md ${isEven ? 'mask-gradient-r' : 'mask-gradient-l'}`}
                                       initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                                       animate={{
                                          opacity: isActive ? 1 : 0.3,
                                          y: isActive ? 0 : 20,
                                          filter: isActive ? "blur(0px)" : "blur(1px)",
                                          borderColor: isActive ? "rgba(0, 240, 255, 0.5)" : "rgba(255, 255, 255, 0.05)",
                                          backgroundColor: isActive ? "rgba(0, 0, 0, 0.6)" : "rgba(0, 0, 0, 0.2)"
                                       }}
                                       transition={{ duration: 0.8 }}
                                    >
                                       {/* Corner Accents (Active only) */}
                                       <div className={`absolute top-0 w-2 h-2 border-t border-teal transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'} ${isEven ? 'left-0 border-l' : 'right-0 border-r'}`}></div>
                                       <div className={`absolute bottom-0 w-2 h-2 border-b border-teal transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'} ${isEven ? 'right-0 border-r' : 'left-0 border-l'}`}></div>

                                       <div className={`flex items-center gap-4 mb-4 ${isEven ? 'flex-row' : 'md:flex-row-reverse'}`}>
                                          <span className={`text-4xl font-mono font-bold transition-colors duration-500 ${isActive ? 'text-teal drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]' : 'text-white/10'}`}>
                                             {phase.formula}
                                          </span>
                                          <span className={`h-px w-12 transition-colors duration-500 ${isActive ? 'bg-teal' : 'bg-white/10'}`}></span>
                                          <span className={`text-xs font-mono uppercase tracking-widest px-2 py-1 rounded transition-colors duration-500 ${isActive ? 'text-teal bg-teal/10' : 'text-white/20 bg-transparent'}`}>
                                             {phase.duration}
                                          </span>
                                       </div>

                                       <h3 className={`text-3xl font-heading font-bold mb-4 transition-colors duration-500 ${isActive ? 'text-white' : 'text-white/40'}`}>
                                          {phase.title}
                                       </h3>
                                       <p className={`mb-8 leading-relaxed text-sm transition-colors duration-500 ${isActive ? 'text-white/80' : 'text-white/30'}`}>
                                          {phase.description}
                                       </p>

                                       <div className={`flex flex-wrap gap-2 ${isEven ? 'justify-start' : 'justify-start md:justify-end'}`}>
                                          {phase.deliverables.map((item, i) => (
                                             <motion.span
                                                key={i}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.8 }}
                                                transition={{ delay: isActive ? i * 0.1 : 0 }}
                                                className={`text-[10px] uppercase tracking-wider border px-3 py-1 rounded-full ${isActive ? 'text-teal border-teal/30 shadow-[0_0_10px_rgba(0,240,255,0.1)]' : 'text-white/20 border-white/5'}`}
                                             >
                                                {item}
                                             </motion.span>
                                          ))}
                                       </div>
                                    </motion.div>
                                 </div>

                              </motion.div>
                           );
                        })}
                     </div>
                  </div>
               </div>
            </motion.div>
         </section>
      </>
   );
};

export default Home;