import React from 'react';
import { Linkedin } from 'lucide-react';
import TypeWriter from '../components/TypeWriter';

const About: React.FC = () => {
  const team = [
    {
      name: "João Vitor",
      role: "Co-Founder & UX Director",
      bio: "Especialista em transformar dados complexos em interfaces intuitivas. Obsessão por pesquisa.",
      image: "https://picsum.photos/300/300?grayscale"
    },
    {
      name: "Davi Mattos",
      role: "Co-Founder & Tech Lead",
      bio: "Arquiteto de software focado em performance e escalabilidade. O código é sua poesia.",
      image: "https://picsum.photos/301/301?grayscale"
    },
    {
      name: "Vitor",
      role: "Co-Founder & Design Director",
      bio: "Mestre em sistemas de design e identidade visual. Garante que a beleza encontre a função.",
      image: "https://picsum.photos/302/302?grayscale"
    }
  ];

  return (
    <div className="min-h-screen pt-12">
      <section className="py-24 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <span className="text-teal font-mono text-sm tracking-widest uppercase mb-4 block"><TypeWriter text="About Us" speed={60} /></span>
            <h1 className="text-4xl md:text-7xl font-heading font-bold text-white mb-8">Somos V²M Studio</h1>
            <p className="text-xl text-white/70 leading-relaxed font-light">
              Onde matemática encontra criatividade, e código encontra design.
              Nascemos da convicção de que o design digital deve ser <span className="text-teal">mensurável</span>, <span className="text-teal">escalável</span> e <span className="text-teal">exponencial</span>.
              O <strong>²</strong> em nosso nome não é apenas estético — é uma declaração de que não somamos valor, multiplicamos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            {team.map((member, idx) => (
              <div key={idx} className="glass-panel p-8 rounded-2xl flex flex-col items-center text-center group hover:border-teal/30 transition-colors">
                <div className="w-40 h-40 rounded-full overflow-hidden mb-6 border-2 border-white/10 group-hover:border-teal transition-colors relative">
                  <div className="absolute inset-0 bg-teal/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay"></div>
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover filter grayscale group-hover:contrast-125 transition-all duration-500" loading="lazy" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-white">{member.name}</h3>
                <div className="text-teal text-sm font-mono mb-4">{member.role}</div>
                <p className="text-white/50 mb-6 text-sm leading-relaxed">{member.bio}</p>
                <a href="#" className="text-white/30 hover:text-teal transition-colors p-2 border border-transparent hover:border-teal/30 rounded-full">
                  <Linkedin size={20} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-8 text-white">Nossos Valores</h2>
              <div className="space-y-8">
                {[
                  { title: "Eficiência via IA", desc: "Criamos sistemas autônomos que otimizam processos e eliminam trabalho manual." },
                  { title: "Precisão Matemática", desc: "Cada decisão é fundamentada em dados e ciência." },
                  { title: "Colaboração Genuína", desc: "Trabalhamos como extensão do seu time." }
                ].map((val, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-1 h-full min-h-[50px] bg-white/10 group-hover:bg-teal transition-colors rounded-full"></div>
                    <div>
                      <h4 className="font-bold text-lg text-white group-hover:text-teal transition-colors mb-2">{val.title}</h4>
                      <p className="text-white/50 text-sm leading-relaxed">{val.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="h-full glass-panel rounded-3xl p-12 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal/10 blur-[60px] rounded-full group-hover:bg-teal/20 transition-colors"></div>
              <div className="text-center relative z-10">
                <div className="text-7xl font-bold text-white mb-2 font-heading tracking-tighter">3+</div>
                <div className="text-teal font-mono uppercase tracking-widest text-sm">Anos de Experiência</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;