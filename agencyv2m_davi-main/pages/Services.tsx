'use client';

import React from 'react';
import Link from 'next/link';
import { IconStrategy, IconDesign, IconDev, IconProcess } from '../components/AnimatedIcons';

const Services: React.FC = () => {
  const servicesList = [
    {
      id: '01',
      title: "Strategy & Research",
      description: "We don't guess. We excavate truth through rigorous user research and data analysis.",
      icon: IconStrategy,
      details: ["User Personas", "Market Analysis", "Information Architecture", "User Journey Maps"]
    },
    {
      id: '02',
      title: "Visual Design",
      description: "Crafting distinct visual languages that separate your brand from the noise.",
      icon: IconDesign,
      details: ["Design Systems", "UI Design", "Motion Design", "3D Assets"]
    },
    {
      id: '03',
      title: "Development",
      description: "Pixel-perfect engineering using the modern stack. Performance is a feature.",
      icon: IconDev,
      details: ["React / Next.js", "TypeScript", "WebGL", "Headless CMS"]
    },
    {
      id: '04',
      title: "Process Optimization",
      description: "We engineer efficiency. Using AI to automate repetitive tasks and optimize complex operational flows.",
      icon: IconProcess,
      details: ["Workflow Automation", "Custom AI Agents", "Operational Audits", "Bottleneck Removal"]
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 bg-black relative">
      {/* Technical Background */}
      <div className="absolute inset-0 bg-blueprint bg-blueprint-size opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="mb-24 border-b border-white/10 pb-12 flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <div className="text-teal font-mono text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-teal"></div> Technical Capabilities
            </div>
            <h1 className="text-6xl md:text-8xl font-heading font-bold">Expertise.</h1>
          </div>
          <p className="text-xl text-white/50 max-w-lg font-light pb-2">
            A holistic approach to digital product creation. From the first pixel to the final commit.
          </p>
        </div>

        <div className="space-y-0">
          {servicesList.map((service) => (
            <div key={service.id} className="group border-b border-white/10 hover:border-teal/50 transition-colors duration-500 py-16 relative">
              {/* Hover Reveal Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="flex flex-col md:flex-row md:items-start gap-12 relative z-10">
                <div className="w-24">
                  <div className="text-sm font-mono text-white/30 pt-2 group-hover:text-teal transition-colors border-l-2 border-transparent group-hover:border-teal pl-4">
                    /{service.id}
                  </div>
                </div>

                <div className="flex-1">
                  <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 group-hover:translate-x-4 transition-transform duration-500">
                    {service.title}
                  </h2>
                  <p className="text-white/60 text-lg max-w-xl mb-10 group-hover:text-white transition-colors">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                    {service.details.map((detail, i) => (
                      <div key={i} className="text-xs text-teal font-mono uppercase tracking-wider flex items-center gap-2 border border-white/10 p-2 rounded bg-black">
                        <div className="w-1 h-1 bg-teal rounded-full"></div> {detail}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:w-1/4 flex justify-end items-start">
                  <div className="p-6 border border-white/10 rounded-full group-hover:border-teal/50 group-hover:bg-teal/10 transition-all duration-500 bg-black/40 backdrop-blur-sm">
                    <service.icon className="w-12 h-12" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 p-16 border border-white/10 bg-gradient-to-br from-white/5 to-transparent text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal/10 blur-[80px] rounded-full group-hover:bg-teal/20 transition-colors"></div>
          <div className="relative z-10">
            <h3 className="text-4xl font-heading font-bold mb-8">Ready to upgrade your stack?</h3>
            <Link href="/contato" className="inline-block bg-white text-black border border-white px-10 py-4 rounded-full hover:bg-teal hover:border-teal hover:text-black transition-all uppercase text-sm tracking-widest font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Get a Proposal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;