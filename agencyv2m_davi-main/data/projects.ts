import { CaseStudy } from '../types';

export const projects: CaseStudy[] = [
  {
    id: "techcorp",
    client: "TechCorp",
    title: "Titanium SaaS",
    category: "B2B / Design System",
    year: "2024",
    role: ["UI/UX Design", "Design System", "Front-End"],
    description: "Reestruturação completa de interface para um SaaS corporativo. Reduzimos o tempo de treinamento em 60% através de padrões de UX consistentes.",
    challenge: "A TechCorp possuía um software legado com alta taxa de churn devido à complexidade. O tempo de on-boarding de novos usuários levava em média 4 semanas.",
    solution: "Desenvolvemos o 'Titanium', um Design System atômico que unificou a experiência. Implementamos navegação preditiva e dashboards modulares.",
    tags: ["React", "Figma", "Documentation"],
    accent: "text-teal border-teal/50 shadow-teal/20",
    image: "https://picsum.photos/1920/1080?grayscale&blur=2",
    gallery: [
        "https://picsum.photos/800/600?random=1",
        "https://picsum.photos/800/600?random=2",
        "https://picsum.photos/800/600?random=3"
    ],
    metrics: [
      { label: "Conversão", value: "+45%", description: "Aumento em conversão de trials" },
      { label: "Dev Time", value: "-60%", description: "Redução no tempo de UI dev" },
      { label: "Churn", value: "-15%", description: "Queda na taxa de cancelamento" }
    ]
  },
  {
    id: "finflow",
    client: "FinFlow",
    title: "Flow Mobile App",
    category: "Fintech / Mobile",
    year: "2023",
    role: ["Mobile App", "Interaction Design"],
    description: "Experiência nativa focada em retenção. Gamificação financeira que aumentou o LTV do usuário e simplificou investimentos.",
    challenge: "Usuários da Geração Z achavam o app de investimentos antigo intimidante e chato. O engajamento diário era baixo.",
    solution: "Criamos uma interface fluida com micro-interações táteis. Introduzimos 'Loops de Hábito' visuais para incentivar poupança recorrente.",
    tags: ["React Native", "Node.js", "Security"],
    accent: "text-purple-400 border-purple-500/50 shadow-purple-500/20",
    image: "https://picsum.photos/1920/1081?grayscale&blur=2",
    gallery: [
        "https://picsum.photos/800/600?random=4",
        "https://picsum.photos/800/600?random=5"
    ],
    metrics: [
      { label: "Retenção", value: "+22%", description: "Retenção D30" },
      { label: "NPS", value: "78", description: "Net Promoter Score" },
      { label: "DAU", value: "150k", description: "Usuários Ativos Diários" }
    ]
  },
  {
    id: "greenmarket",
    client: "GreenMarket",
    title: "Eco Commerce",
    category: "E-commerce / WebGL",
    year: "2024",
    role: ["Creative Dev", "3D Modeling"],
    description: "Plataforma imersiva com visualização 3D de produtos. Performance máxima com Three.js e Next.js.",
    challenge: "O cliente queria vender móveis de alto padrão online, mas fotos estáticas não passavam confiança sobre a qualidade e textura.",
    solution: "Implementamos um visualizador WebGL em tempo real que permite girar, dar zoom e ver texturas em 4K, mantendo o site leve.",
    tags: ["Next.js", "Three.js", "Shopify"],
    accent: "text-emerald-400 border-emerald-500/50 shadow-emerald-500/20",
    image: "https://picsum.photos/1920/1082?grayscale&blur=2",
    gallery: [
        "https://picsum.photos/800/600?random=6",
        "https://picsum.photos/800/600?random=7",
        "https://picsum.photos/800/600?random=8"
    ],
    metrics: [
      { label: "Vendas", value: "3.5x", description: "Aumento no ticket médio" },
      { label: "Checkout", value: "-15s", description: "Tempo médio de compra reduzido" }
    ]
  },
  {
    id: "neonbank",
    client: "NeonBank",
    title: "Future Banking",
    category: "Strategy / Branding",
    year: "2023",
    role: ["Branding", "Motion Design"],
    description: "Redefinição de marca para o banco digital da próxima geração. Identidade visual dinâmica e sistema de design.",
    challenge: "A marca antiga era genérica e se perdia no mar de fintechs azuis. Precisavam de algo elétrico.",
    solution: "Desenvolvemos uma identidade 'Living Brand' que reage a dados do mercado em tempo real nas peças digitais.",
    tags: ["Branding", "Strategy", "Motion"],
    accent: "text-blue-400 border-blue-500/50 shadow-blue-500/20",
    image: "https://picsum.photos/1920/1083?grayscale&blur=2",
    gallery: [
        "https://picsum.photos/800/600?random=9"
    ],
    metrics: [
      { label: "Brand", value: "+90%", description: "Recall de marca" },
      { label: "Leads", value: "15k", description: "Novas contas/mês" }
    ]
  },
  {
    id: "healthcore",
    client: "HealthCore",
    title: "MedLink Pro",
    category: "HealthTech / Dashboard",
    year: "2023",
    role: ["Data Viz", "UX Research"],
    description: "Dashboard analítico para profissionais de saúde. Visualização de dados complexos simplificada para tomada de decisão rápida.",
    challenge: "Médicos perdiam 20% do tempo de consulta navegando em tabelas complexas de histórico do paciente.",
    solution: "Criamos um painel 'Glance-first' usando D3.js para resumir vitais e histórico em gráficos intuitivos.",
    tags: ["D3.js", "Vue", "Analytics"],
    accent: "text-red-400 border-red-500/50 shadow-red-500/20",
    image: "https://picsum.photos/1920/1084?grayscale&blur=2",
    gallery: [
        "https://picsum.photos/800/600?random=10",
        "https://picsum.photos/800/600?random=11"
    ],
    metrics: [
      { label: "Eff", value: "+30%", description: "Eficiência clínica" },
      { label: "Data", value: "RT", description: "Processamento Real-Time" }
    ]
  },
  {
      id: "cybersec",
      client: "CyberSec",
      title: "Vault Zero",
      category: "Security / Web",
      year: "2024",
      role: ["Front-End", "Security"],
      description: "Website institucional com segurança nível militar e animações fluidas. Zero tracking, privacy-first.",
      challenge: "Comunicar segurança extrema sem parecer um site governamental chato e antiquado.",
      solution: "Estética Cyberpunk minimalista com animações de encriptação de texto e transições de página ultra-rápidas.",
      tags: ["GSAP", "Security", "SSR"],
      accent: "text-orange-400 border-orange-500/50 shadow-orange-500/20",
      image: "https://picsum.photos/1920/1085?grayscale&blur=2",
      gallery: [
        "https://picsum.photos/800/600?random=12"
      ],
      metrics: [
        { label: "Score", value: "A+", description: "Mozilla Observatory" },
        { label: "Load", value: "0.4s", description: "Time to Interactive" }
      ]
    }
];