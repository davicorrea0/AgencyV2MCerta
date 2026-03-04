import React, { useState, useEffect, useRef } from 'react';
import { Phase } from '../types';
import { ArrowDown } from 'lucide-react';
import { useLenis } from '../lib/LenisContext';

const Methodology: React.FC = () => {
  const [isSystemActive, setIsSystemActive] = useState(false);
  const [activePhase, setActivePhase] = useState(-1); // -1: nenhum, 0: fase 1, 1: fase 2, etc.
  const contentRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const phases: Phase[] = [
    {
      number: "1",
      formula: "n¹",
      title: "Discovery",
      duration: "1-2 Semanas",
      description: "Imersão profunda. Mapeamos o terreno, definimos as variáveis e calculamos a rota mais eficiente.",
      deliverables: ["Research Insights", "User Personas", "Sitemap Architecture"]
    },
    {
      number: "2",
      formula: "n²",
      title: "Design",
      duration: "3-4 Semanas",
      description: "A forma segue a função. Criamos sistemas visuais atômicos que garantem consistência e beleza em escala.",
      deliverables: ["Design System", "High-Fidelity UI", "Interactive Prototypes"]
    },
    {
      number: "3",
      formula: "n³",
      title: "Development",
      duration: "4-8 Semanas",
      description: "Engenharia de precisão. Código limpo, componentizado e otimizado para performance máxima.",
      deliverables: ["React/Next.js", "API Integration", "Performance Audit"]
    },
    {
      number: "4",
      formula: "n⁴",
      title: "Optimization",
      duration: "Contínuo",
      description: "Otimização autônoma. Implementamos agentes de IA que analisam fluxos e eliminam ineficiências operacionais.",
      deliverables: ["Process Automation", "AI Agents", "Efficiency Reports"]
    }
  ];

  // Efeito de Sequenciamento de Energia
  useEffect(() => {
    if (isSystemActive) {
      // Começa a sequência após a animação inicial de abertura (aprox 800ms)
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
        }, 1200); // Tempo entre cada fase acender

        return () => clearInterval(interval);
      }, 1000);

      return () => clearTimeout(startDelay);
    }
  }, [isSystemActive, phases.length]);

  const handleInitiate = () => {
    setIsSystemActive(true);
    setTimeout(() => {
      const nextSection = document.getElementById('timeline-start');
      if (nextSection) {
        lenis?.scrollTo(nextSection, { offset: 0, duration: 1.2 });
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-black relative w-full overflow-hidden flex flex-col items-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none fixed"></div>
      <div className={`absolute top-0 left-0 w-full h-[50vh] pointer-events-none transition-all duration-1000 ${isSystemActive ? 'opacity-100 scale-110' : 'opacity-30 scale-100'}`} style={{ background: 'radial-gradient(ellipse at top, rgba(0,240,255,0.1) 0%, transparent 70%)' }}></div>

      {/* 1. THE CORE - The Origin Circle (Interactive Reactor) */}
      <section className={`flex flex-col items-center justify-center relative z-20 transition-all duration-1000 ease-in-out ${isSystemActive ? 'h-[50vh] pt-12' : 'h-[90vh]'}`}>

        <button
          onClick={handleInitiate}
          disabled={isSystemActive}
          className={`relative group cursor-pointer focus:outline-none transition-all duration-1000 ${isSystemActive ? 'scale-75 cursor-default' : 'hover:scale-105'}`}
          aria-label="Initiate Process"
        >
          {/* --- ORBITAL RINGS --- */}

          {/* Ring 1: Large Faint Orbit */}
          <div className={`absolute inset-0 rounded-full border border-white/5 w-[500px] h-[500px] -m-[150px] transition-all duration-[2000ms] ${isSystemActive ? 'opacity-0 scale-150' : 'opacity-20 animate-slow-spin'}`}></div>

          {/* Ring 2: Dashed Tech Ring */}
          <div className={`absolute inset-0 rounded-full border border-teal/20 border-dashed w-[340px] h-[340px] -m-[70px] transition-all duration-1000 ${isSystemActive ? 'animate-spin border-teal/50 opacity-100 rotate-90 scale-90' : 'animate-reverse-spin opacity-40'}`}></div>

          {/* Ring 3: The Energy Container (Pulse) */}
          <div className={`absolute inset-0 rounded-full bg-teal/5 w-[240px] h-[240px] -m-[20px] blur-md transition-all duration-500 ${isSystemActive ? 'opacity-0' : 'animate-pulse opacity-50 group-hover:bg-teal/10'}`}></div>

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
            {/* Plasma/Glow Effect Inside Core */}
            <div className={`absolute inset-0 bg-gradient-to-tr from-teal/20 via-transparent to-teal/20 transition-all duration-700 ${isSystemActive ? 'animate-spin opacity-100' : 'opacity-0 group-hover:opacity-60'}`}></div>

            {/* Concentric Ripples (Idle) */}
            {!isSystemActive && (
              <>
                <div className="absolute inset-0 border border-teal/30 rounded-full animate-ping opacity-20 [animation-duration:3s]"></div>
                <div className="absolute inset-4 border border-teal/20 rounded-full animate-ping opacity-20 [animation-duration:3s] [animation-delay:0.5s]"></div>
              </>
            )}

            {/* Content */}
            <div className="relative z-30 flex flex-col items-center justify-center backdrop-blur-sm w-full h-full">
              <span className={`font-mono text-[10px] tracking-[0.4em] mb-2 transition-all duration-300 ${isSystemActive ? 'text-teal animate-pulse' : 'text-white/40 group-hover:text-teal'}`}>
                {isSystemActive ? 'ONLINE' : 'INITIATE'}
              </span>

              <h1 className={`text-7xl font-heading font-bold tracking-tighter transition-all duration-500 transform ${isSystemActive ? 'text-white drop-shadow-[0_0_20px_rgba(255,255,255,1)] scale-110' : 'text-white group-hover:text-teal group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]'}`}>
                V²
              </h1>
            </div>
          </div>

          {/* Connecting beam starting (Only visible when active) */}
          <div className={`absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-teal via-white to-transparent transition-all duration-1000 ease-out ${isSystemActive ? 'h-[150px] opacity-100 shadow-[0_0_20px_rgba(0,240,255,1)]' : 'h-0 opacity-0'}`}></div>
        </button>

        {!isSystemActive && (
          <div className="mt-16 text-center animate-pulse opacity-60">
            <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-teal/80 mb-2">System Ready</p>
            <ArrowDown className="mx-auto text-teal" size={16} />
          </div>
        )}
      </section>

      {/* 2. THE EXPANSION - Revealed Content */}
      <div
        ref={contentRef}
        id="timeline-start"
        className={`w-full transition-all duration-1000 ease-in-out relative z-10 ${isSystemActive ? 'opacity-100 translate-y-0 max-h-[5000px]' : 'opacity-0 translate-y-20 max-h-0 overflow-hidden'}`}
      >
        {/* Timeline & Branches */}
        <section className="pb-40 container mx-auto px-4">
          <div className="relative max-w-5xl mx-auto">

            {/* --- CENTRAL POWER AXIS --- */}
            {/* Base Line (Dim) */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2"></div>

            {/* Energy Line (Fills up as phases active) */}
            <div
              className="absolute left-4 md:left-1/2 top-0 w-px bg-gradient-to-b from-teal via-teal to-transparent md:-translate-x-1/2 shadow-[0_0_15px_rgba(0,240,255,0.8)] transition-all duration-[1200ms] ease-linear"
              style={{
                height: activePhase === -1 ? '0%' : `${((activePhase + 1) / phases.length) * 100}%`,
                opacity: isSystemActive ? 1 : 0
              }}
            ></div>

            <div className="space-y-32 relative pt-20">
              {phases.map((phase, index) => {
                const isEven = index % 2 !== 0; // Right side on desktop
                const isActive = index <= activePhase;
                const isCurrent = index === activePhase;

                return (
                  <div
                    key={index}
                    className={`flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''} relative group`}
                  >

                    {/* The Node (Central Circle on Line) */}
                    <div className={`
                                absolute left-4 md:left-1/2 w-8 h-8 -ml-4 md:-ml-4 rounded-full z-20 
                                flex items-center justify-center transition-all duration-700
                                ${isActive
                        ? 'bg-black border border-teal shadow-[0_0_20px_rgba(0,240,255,0.8)] scale-110'
                        : 'bg-black border border-white/10 opacity-30 scale-100'
                      }
                            `}>
                      <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${isActive ? 'bg-teal animate-pulse' : 'bg-white/20'}`}></div>
                    </div>

                    {/* Connector Line (Horizontal Branch) */}
                    <div className={`
                                hidden md:block absolute top-1/2 h-px transition-all duration-1000 ease-out 
                                ${isEven ? 'left-1/2 origin-left' : 'right-1/2 origin-right'}
                                ${isActive ? 'w-[10%] bg-teal shadow-[0_0_10px_rgba(0,240,255,0.5)]' : 'w-0 bg-white/10'}
                            `}></div>

                    {/* Card Content */}
                    <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? 'md:text-left md:pl-16' : 'md:text-right md:pr-16'}`}>
                      <div className={`
                                  relative p-8 rounded-none border backdrop-blur-md 
                                  transition-all duration-1000 transform
                                  ${isEven ? 'mask-gradient-r' : 'mask-gradient-l'}
                                  ${isActive
                          ? 'border-teal/50 bg-black/60 shadow-[0_0_30px_rgba(0,240,255,0.1)] translate-y-0 opacity-100'
                          : 'border-white/5 bg-black/20 translate-y-8 opacity-30 grayscale blur-[1px]'
                        }
                               `}>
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
                            <span key={i} className={`text-[10px] uppercase tracking-wider border px-3 py-1 rounded-full transition-all duration-700 delay-${i * 100} ${isActive ? 'text-teal border-teal/30 shadow-[0_0_10px_rgba(0,240,255,0.1)]' : 'text-white/20 border-white/5'}`}>
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final Call To Action */}
        <section className={`py-24 text-center relative z-10 border-t border-white/5 bg-gradient-to-b from-black to-teal/5 transition-opacity duration-1000 ${activePhase === phases.length - 1 ? 'opacity-100' : 'opacity-30'}`}>
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Pronto para o <span className="text-teal">n⁵</span>?</h2>
            <p className="text-white/50 max-w-xl mx-auto mb-10">
              O próximo passo da fórmula é o seu projeto. Vamos calcular o crescimento juntos.
            </p>
            <a href="/contato" className="relative inline-flex items-center justify-center px-10 py-4 overflow-hidden font-mono font-medium tracking-tighter text-black bg-white rounded-full group hover:bg-teal transition-colors duration-300">
              <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-teal rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
              <span className="relative font-bold tracking-[0.2em] uppercase text-xs">Iniciar Protocolo</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Methodology;