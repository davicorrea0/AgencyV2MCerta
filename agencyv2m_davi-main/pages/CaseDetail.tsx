'use client';

import React, { useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ExternalLink, Activity, Layers, Cpu } from 'lucide-react';
import { useProjects } from '../lib/useProjects';
import SystemButton from '../components/SystemButton';
import { useLenis } from '../lib/LenisContext';

const CaseDetail: React.FC = () => {
    const { id } = useParams();
    const router = useRouter();
    const { projects, loading } = useProjects();
    const project = projects.find(p => p.id === id);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const lenis = useLenis();

    // Scroll to top on mount
    useEffect(() => {
        lenis?.scrollTo(0, { immediate: true });
    }, [id, lenis]);

    if (!project) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-black text-white">
                <h1 className="text-4xl font-heading mb-4">404: DATA NOT FOUND</h1>
                <button onClick={() => router.push('/cases')} className="text-teal hover:underline font-mono">
                    Return to Archives
                </button>
            </div>
        );
    }

    // Find next project for navigation
    const currentIndex = projects.findIndex(p => p.id === id);
    const nextProject = projects[(currentIndex + 1) % projects.length];

    return (
        <div className="min-h-screen bg-black text-white relative">

            {/* Background Ambience */}
            <div className="fixed inset-0 bg-cyber-grid opacity-10 pointer-events-none z-0"></div>

            {/* --- HERO SECTION --- */}
            <section className="relative h-[85vh] w-full overflow-hidden flex flex-col justify-end pb-20">
                {/* Background Image with Parallax-like feel (fixed) */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover opacity-40 grayscale scale-105"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                    <div className="absolute inset-0 bg-noise opacity-20"></div>
                </div>

                {/* Content */}
                <div className="container mx-auto px-4 md:px-6 relative z-10 animate-slide-up">
                    <Link href="/cases" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/50 hover:text-teal transition-colors mb-8">
                        <ArrowLeft size={14} /> Back to Archives
                    </Link>

                    <div className="flex flex-col md:flex-row items-end justify-between gap-8 border-b border-white/10 pb-12">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className={`px-3 py-1 border rounded-full text-[10px] uppercase tracking-widest font-mono bg-black/50 backdrop-blur-md ${project.accent}`}>
                                    {project.category}
                                </span>
                                <span className="text-white/40 text-xs font-mono">//{project.year}</span>
                            </div>
                            <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-bold leading-[0.9] tracking-tighter text-white mb-2">
                                {project.title}
                            </h1>
                            <p className="text-xl md:text-2xl text-teal font-mono mt-4">
                                Client: {project.client}
                            </p>
                        </div>

                        <div className="hidden md:block">
                            <div className="w-32 h-32 border border-white/10 rounded-full flex items-center justify-center animate-slow-spin relative">
                                <div className="absolute inset-0 border-t border-teal rounded-full"></div>
                                <ArrowRight className="text-white/50 -rotate-45" size={32} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- THE EQUATION (CONTENT) --- */}
            <section className="py-32 relative">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                        {/* Sidebar Info */}
                        <div className="lg:col-span-4 space-y-12">
                            <div>
                                <h3 className="text-xs font-mono uppercase tracking-widest text-teal mb-6 flex items-center gap-2">
                                    <Cpu size={14} /> Tech Stack
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="border border-white/10 px-3 py-1 rounded text-xs text-white/60 font-mono hover:text-white hover:border-white/30 transition-colors">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xs font-mono uppercase tracking-widest text-teal mb-6 flex items-center gap-2">
                                    <Layers size={14} /> Scope of Work
                                </h3>
                                <ul className="space-y-2">
                                    {project.role.map((role, i) => (
                                        <li key={i} className="text-white/70 border-l border-white/10 pl-4 py-1 text-sm">
                                            {role}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <SystemButton className="w-full py-4 mt-8">
                                Launch Live Project <ExternalLink size={14} className="ml-2 inline" />
                            </SystemButton>
                        </div>

                        {/* Narrative */}
                        <div className="lg:col-span-8 space-y-20">
                            <div>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="text-4xl text-teal font-heading font-bold">01.</div>
                                    <h2 className="text-3xl font-heading font-bold">The Variable (Challenge)</h2>
                                </div>
                                <p className="text-xl text-white/70 leading-relaxed font-light pl-12 border-l border-white/5">
                                    {project.challenge}
                                </p>
                            </div>

                            <div>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="text-4xl text-teal font-heading font-bold">02.</div>
                                    <h2 className="text-3xl font-heading font-bold">The Function (Solution)</h2>
                                </div>
                                <p className="text-xl text-white/70 leading-relaxed font-light pl-12 border-l border-white/5">
                                    {project.solution}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- VISUAL OUTPUT (GALLERY) --- */}
            <section className="py-20 bg-black relative">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="mb-16">
                        <span className="text-xs font-mono uppercase tracking-widest text-white/30 block mb-2">Visual Data</span>
                        <h2 className="text-4xl font-heading font-bold">System Output</h2>
                    </div>

                    <div className="space-y-12">
                        {project.gallery?.map((img, i) => (
                            <div key={i} className="group relative w-full overflow-hidden border border-white/10 bg-white/5">
                                {/* Image */}
                                <img
                                    src={img}
                                    alt={`${project.title} - Gallery ${i + 1}`}
                                    className="w-full h-auto object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                                    loading="lazy"
                                />

                                {/* Overlay UI Elements for 'Tech' feel */}
                                <div className="absolute top-4 left-4 text-[10px] font-mono text-teal bg-black/80 px-2 py-1">
                                    FIG.{i + 1} // RENDER_OUTPUT
                                </div>
                                <div className="absolute inset-0 border-2 border-transparent group-hover:border-teal/30 pointer-events-none transition-colors duration-500"></div>

                                {/* Corner Markers */}
                                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/30 group-hover:border-teal transition-colors"></div>
                                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/30 group-hover:border-teal transition-colors"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- NEXT PROJECT NAVIGATOR --- */}
            <Link href={`/cases/${nextProject.id}`} className="group block relative h-[40vh] w-full overflow-hidden border-t border-white/10">
                <div className="absolute inset-0 bg-black z-10 opacity-80 group-hover:opacity-40 transition-opacity duration-500"></div>
                <img
                    src={nextProject.image}
                    alt={nextProject.title}
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 transform scale-100 group-hover:scale-105 transition-transform duration-1000"
                    loading="lazy"
                />

                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-4">
                    <span className="text-xs font-mono uppercase tracking-[0.3em] text-teal mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        Next Calculation
                    </span>
                    <h2 className="text-5xl md:text-8xl font-heading font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-b group-hover:from-white group-hover:to-white/50 transition-all">
                        {nextProject.client}
                    </h2>
                    <div className="w-16 h-1 bg-teal transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100"></div>
                </div>
            </Link>

        </div>
    );
};

export default CaseDetail;