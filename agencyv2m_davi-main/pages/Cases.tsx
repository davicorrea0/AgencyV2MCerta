'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useProjects } from '../lib/useProjects';
import TypeWriter from '../components/TypeWriter';

const Cases: React.FC = () => {
   const { projects, loading } = useProjects();

   return (
      <div className="min-h-screen pt-32 pb-24 bg-black relative overflow-hidden">
         <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none"></div>

         <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="mb-16">
               <span className="text-teal font-mono text-sm tracking-widest uppercase mb-4 block"><TypeWriter text="Selected Work" speed={50} /></span>
               <h1 className="text-5xl md:text-7xl font-heading font-bold text-white">Case Studies</h1>
            </div>

            {loading ? (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map(i => (
                     <div key={i} className="aspect-[4/3] bg-white/5 animate-pulse border border-white/10" />
                  ))}
               </div>
            ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {projects.map((project) => (
                     <Link href={`/cases/${project.id}`} key={project.id} className="group block relative aspect-[4/3] overflow-hidden border border-white/10 hover:border-teal/30 transition-colors cursor-pointer">
                        <div className="absolute inset-0 z-0">
                           <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                              loading="lazy"
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent z-10 opacity-90 group-hover:opacity-80 transition-opacity"></div>
                        </div>
                        <div className="relative z-20 flex flex-col justify-end h-full p-8">
                           <span className="text-teal text-xs font-mono uppercase tracking-wider mb-2">{project.category}</span>
                           <h3 className="text-3xl font-heading font-bold text-white mb-2">{project.title}</h3>
                           <p className="text-white/50 text-sm line-clamp-2 mb-4">{project.description}</p>
                           <div className="flex flex-wrap gap-2">
                              {project.tags.map(tag => (
                                 <span key={tag} className="text-[10px] font-mono px-3 py-1 border border-white/10 text-white/40 uppercase tracking-wider">{tag}</span>
                              ))}
                           </div>
                        </div>
                     </Link>
                  ))}
               </div>
            )}

            <div className="mt-24 text-center">
               <p className="text-white/30 text-sm font-mono mb-4">Want to be our next case study?</p>
               <Link href="/contato" className="inline-flex items-center gap-2 text-white border-b border-white hover:text-teal hover:border-teal transition-colors pb-2 cursor-pointer">
                  Start a conversation <ArrowUpRight size={16} />
               </Link>
            </div>
         </div>
      </div>
   );
};

export default Cases;