
import { Translation } from './types';

export const translations: Record<'en' | 'es', Translation> = {
  en: {
    nav: {
      howWeWork: "How We Work",
      services: "Services",
      results: "Results",
      about: "About",
      pricing: "Pricing",
      faq: "FAQ",
      contact: "Contact",
      cta: "Let's Talk"
    },
    hero: {
      headlineParts: ["We Engineer", "Predictable", "Revenue Ecosystems"],
      subheadline: "Stop relying on luck. We build the full-stack infrastructure—High-Performance Ads, CRM Automation, and Data Strategy—required to scale aggressively.",
      supportingLine: "Meta Ads · CRM Automation · Conversion Optimization",
      primaryCTA: "Book Strategy Call",
      secondaryCTA: "View The System",
      trustBadge: "Deploying Capital for 50+ Market Leaders"
    },
    problem: {
      headline: "Does this sound familiar?",
      cards: [
        { title: "Marketing without system", text: "You run campaigns but don't really know what works" },
        { title: "Lack of clarity", text: "No clear visibility of ROI or control over investment" },
        { title: "Leads without follow-up", text: "You generate contacts that get lost due to lack of processes" }
      ],
      transition: "That's how most operate. We work differently."
    },
    approach: {
      badges: ["STRATEGY FIRST", "ALWAYS INTEGRATED", "BUILT TO SCALE"],
      headline: "We don't execute campaigns. We design growth systems.",
      subheadline: "Each component feeds data back to strategy, creating a self-optimizing system that improves over time.",
      steps: [
        {
          title: "STRATEGY",
          items: ["Audience analysis", "Customer journey mapping", "KPI definition"]
        },
        {
          title: "PAID MEDIA",
          items: ["Meta Ads campaigns", "Creative optimization", "Budget management"]
        },
        {
          title: "AUTOMATION",
          items: ["CRM integration", "WhatsApp flows", "Email sequences"]
        },
        {
          title: "SALES",
          items: ["Predictable growth", "Scalable results"]
        }
      ],
      stats: ["$2M+ Managed Spend", "50+ Systems Built", "Self-Optimizing"],
      cta: "Discover Our Process"
    },
    methodology: {
      headline: "Our process: 4 pillars of the system",
      pillars: [
        { title: "Strategy before execution", text: "Nothing launches without context. We define the plan, objectives, and path before spending a dollar on ads." },
        { title: "Intelligent simplicity", text: "We create clear funnels that convert. Reports that are understood. Efficient systems, not decorative processes." },
        { title: "Real automation", text: "CRM, WhatsApp, email. Everything connected and automated so no lead is lost and follow-up is constant." },
        { title: "Discipline and consistency", text: "Growth is a process, not an event. We optimize constantly for sustainable results." }
      ]
    },
    comparison: {
      headlineParts: ["Traditional agencies vs", "Area 23 Digital"],
      aspects: [
        { label: "What they sell", others: "Isolated services", we: "Integrated systems" },
        { label: "Focus", others: "Execution", we: "Strategy + Execution" },
        { label: "Metrics", others: "Likes, reach", we: "Sales, ROI, control" },
        { label: "Automation", others: "Low or none", we: "High" },
        { label: "Relationship", others: "Vendor", we: "Strategic partner" },
        { label: "Results", others: "Uncertain", we: "Predictable" }
      ],
      anchor: "We build stable growth, not temporary campaigns."
    },
    services: {
      headlineParts: ["The components of your", "growth system"],
      subheadline: "Each element works integrated with the others to generate sustainable results",
      cards: [
        { title: "Strategic Paid Media", description: "Campaigns designed to sell, not just generate traffic. Strategic management on Facebook and Instagram.", benefit: "Qualified leads & sales, not just reach", cta: "Learn More →" },
        { title: "Growth Strategy", description: "The strategic plan that gives direction to marketing investment. We define the path before execution.", benefit: "Total clarity on what to do and what not to do", cta: "Learn More →" },
        { title: "Automation & Systems", description: "Implementation of systems that organize, follow up, and convert leads automatically. GoHighLevel, WhatsApp flows.", benefit: "No lost leads due to lack of follow-up", cta: "Learn More →" },
        { title: "Web & CRO", description: "Development and optimization of digital assets designed to convert. Landing pages built for Shopify and ActiveCampaign.", benefit: "More conversions with the same traffic", cta: "Learn More →" }
      ],
      note: "We don't sell these services in isolation. The power is in the integration."
    },
    stats: {
      headlineParts: ["We drive your business", "beyond limits"],
      items: [
        { value: "$2M+", label: "Ad Spend Managed" },
        { value: "50+", label: "Businesses Scaled" },
        { value: "5+", label: "Years Building Systems" },
        { value: "15+", label: "Industries Served" },
        { value: "10K+", label: "Qualified Leads" },
        { value: "3x", label: "Average Cost Efficiency" }
      ]
    },
    testimonials: {
      headlineParts: ["Success stories", "from our growth partners"],
      items: [
        { quote: "Area 23 Digital didn't just run ads; they built a sales machine. Our lead quality increased by 40% in the first month using their automation flows.", name: "Marcus Thorne", position: "CEO at NexaRetail" },
        { quote: "The integration between Meta Ads and our CRM changed everything. We finally have a predictable way to scale our dealership's inventory turnover.", name: "Elena Rodriguez", position: "Marketing Director at AutoElite" },
        { quote: "Their strategic approach to Paid Media is unlike anything we've seen. They think about the system, not just the clicks. ROI is up 3.5x.", name: "John Chen", position: "Founder of Solas SaaS" },
        { quote: "The clarity they provided through data mapping allowed us to double our investment with total confidence. A true strategic partner for growth.", name: "Sarah Williams", position: "Operations Manager at Bloom Home" }
      ]
    },
    idealClient: {
      headline: "Is Area 23 Digital right for you?",
      workWithTitle: "We work with businesses that:",
      notForTitle: "We're not for:",
      workWith: [
        "Seek growth with clarity and control",
        "Value processes and systems over quick shortcuts",
        "Are willing to commit minimum 3 months",
        "Want sustainable results, not 30-day miracles",
        "Have budget to invest (min $3K/month total)"
      ],
      notFor: [
        "Those seeking guaranteed results or unrealistic promises",
        "Those who only want 'likes' or visibility without sales",
        "Those unwilling to follow processes",
        "Very limited budgets (<$2,500/month total)"
      ],
      industries: "Car dealers | Local service businesses | Ecommerce | Professional services",
      cta: "Do you identify? Let's talk."
    },
    pricing: {
      headlineParts: ["Investment in", "growth systems"],
      subheadline: "Complete systems designed for where your business is today.",
      packages: [
        { 
          name: "Foundation System", 
          badge: "For businesses starting out", 
          setup: "$2,000", 
          monthly: "$1,800", 
          includes: [
            "Base strategy & onboarding",
            "Meta Ads management (1 platform)",
            "Simple conversion funnel",
            "Basic CRM + WhatsApp automation",
            "Landing page (1 page)",
            "Weekly reports",
            "Email/WhatsApp support"
          ], 
          budget: "$2,000 - $3,000/month",
          cta: "Get Started" 
        },
        { 
          name: "Growth System", 
          badge: "Most Popular - Intermediate", 
          setup: "$3,500", 
          monthly: "$2,800", 
          includes: [
            "Advanced strategy & consulting",
            "Full Meta Ads management",
            "Multi-stage funnels",
            "Advanced CRM + Complete automation",
            "Landing pages (up to 3 pages)",
            "Shopify integration",
            "Email marketing automation",
            "Weekly reports + Monthly call",
            "Priority support"
          ], 
          budget: "$4,000 - $6,000/month",
          cta: "Most Popular", 
          highlighted: true 
        },
        { 
          name: "Scale System", 
          badge: "For heavy investors", 
          setup: "$5,000", 
          monthly: "$4,500", 
          includes: [
            "Deep strategy & quarterly planning",
            "Full Meta Ads + Advanced optimization",
            "Multiple optimized funnels",
            "Enterprise CRM + AI automation",
            "Unlimited landing pages",
            "Continuous CRO optimization",
            "Advanced email + SMS marketing",
            "Weekly reports + Bi-weekly calls",
            "Dedicated 24/7 support",
            "Assigned strategic consultant"
          ], 
          budget: "$8,000+/month",
          cta: "Scale Now" 
        }
      ],
      customPlan: {
        title: "Need something different?",
        description: "We design custom systems tailored to your specific needs. Tell us your goals and we'll create a proposal just for you.",
        idealForTitle: "Ideal for:",
        idealFor: [
          "Businesses with specific requirements",
          "Large-scale projects",
          "Multiple locations or franchises",
          "Specialized industries"
        ],
        cta: "Schedule Consultation →"
      },
      note: "Minimum 3-month commitment. Ad budget NOT included in monthly fees."
    },
    faq: {
      headlineParts: ["Got questions? We've", "got answers"],
      subheadline: "Transforming challenges into opportunities for growth.",
      items: [
        { q: "How do you approach business growth?", a: "We start with strategy, not execution. We audit your current situation, design the growth system, then implement the components (ads, automation, optimization) in an integrated way." },
        { q: "Can you guarantee results?", a: "We guarantee professional strategy, disciplined execution, and constant optimization. Results depend on multiple factors including offer, budget, and market. We don't make unrealistic promises—we build sustainable systems." },
        { q: "Do you offer a trial period?", a: "We require a minimum 3-month commitment. Systems need time to gather data, optimize, and show measurable results. No work with 30-day tests." }
      ]
    },
    finalCta: {
      headlineParts: ["Ready for", "stable, controlled growth", "?"],
      subheadline: "No improvisation. No empty promises. Just clear systems that generate real sales.",
      primary: "Schedule Your Strategy Call",
      trust: ["We'll respond within 12 hours", "No commitment required", "30-minute strategy session"]
    },
    footer: {
      tagline: "We build growth, not campaigns.",
      links: {
        quick: "Quick Links",
        services: "Services",
        contact: "Contact"
      },
      copyright: "© 2025 Area 23 Digital. All rights reserved."
    }
  },
  es: {
    nav: {
      howWeWork: "Cómo Trabajamos",
      services: "Servicios",
      results: "Resultados",
      about: "Nosotros",
      pricing: "Precios",
      faq: "FAQ",
      contact: "Contacto",
      cta: "Hablemos"
    },
    hero: {
      headlineParts: ["Diseñamos", "Ecosistemas de", "Ingresos Predecibles"],
      subheadline: "Deja de depender de la suerte. Construimos la infraestructura completa—Ads de Alto Rendimiento, Automatización CRM y Estrategia de Datos—para escalar agresivamente.",
      supportingLine: "Meta Ads · Automatización CRM · Optimización de Conversión",
      primaryCTA: "Agendar Llamada Estratégica",
      secondaryCTA: "Ver El Sistema",
      trustBadge: "Desplegando Capital para 50+ Líderes de Mercado"
    },
    problem: {
      headline: "¿Te suena familiar?",
      cards: [
        { title: "Marketing sin sistema", text: "Ejecutas campañas pero no sabes realmente qué funciona" },
        { title: "Falta de claridad", text: "Sin visibilidad clara de ROI ni control sobre la inversión" },
        { title: "Leads sin seguimiento", text: "Generas contactos que se pierden por falta de procesos" }
      ],
      transition: "Así opera la mayoría. Nosotros trabajamos diferente."
    },
    approach: {
      badges: ["ESTRATEGIA PRIMERO", "SIEMPRE INTEGRADO", "CONSTRUIDO PARA ESCALAR"],
      headline: "No ejecutamos campañas. Diseñamos sistemas de crecimiento.",
      subheadline: "Cada componente retroalimenta datos a la estrategia, creando un sistema auto-optimizable que mejora con el tiempo.",
      steps: [
        {
          title: "ESTRATEGIA",
          items: ["Análisis de audiencia", "Mapeo de customer journey", "Definición de KPIs"]
        },
        {
          title: "PAID MEDIA",
          items: ["Campañas de Meta Ads", "Optimización de creativos", "Gestión de presupuesto"]
        },
        {
          title: "AUTOMATIZACIÓN",
          items: ["Integración de CRM", "Flujos de WhatsApp", "Secuencias de email"]
        },
        {
          title: "VENTAS",
          items: ["Crecimiento predecible", "Resultados escalables"]
        }
      ],
      stats: ["$2M+ Inversión Gestionada", "50+ Sistemas Construidos", "Auto-Optimizable"],
      cta: "Descubre Nuestro Proceso"
    },
    methodology: {
      headline: "Nuestro proceso: 4 pilares del sistema",
      pillars: [
        { title: "Estrategia antes de ejecutar", text: "Nada se lanza sin contexto. Definimos el plan, los objetivos y el camino antes de gastar un dólar en ads." },
        { title: "Simplicidad inteligente", text: "Creamos funnels claros que convierten. Reportes que se entienden. Sistemas eficientes, no procesos decorativos." },
        { title: "Automatización real", text: "GoHighLevel, WhatsApp, email. Todo conectado y automatizado para que ningún lead se pierda y el seguimiento sea constante." },
        { title: "Disciplina y consistencia", text: "El crecimiento es un proceso, no un evento. Optimizamos constantemente para resultados sostenibles." }
      ]
    },
    comparison: {
      headlineParts: ["Agencias tradicionales vs", "Area 23 Digital"],
      aspects: [
        { label: "Aspecto", others: "Otros", we: "Area 23 Digital" },
        { label: "Qué venden", others: "Servicios aislados", we: "Sistemas integrados" },
        { label: "Enfoque", others: "Ejecución", we: "Estrategia + Ejecución" },
        { label: "Métricas", others: "Likes, alcance", we: "Ventas, ROI, control" },
        { label: "Automatización", others: "Baja o ninguna", we: "Alta" },
        { label: "Relación", others: "Proveedor", we: "Socio estratégico" },
        { label: "Resultados", others: "Inciertos", we: "Predecibles" }
      ],
      anchor: "Construimos crecimiento estable, no campañas temporales."
    },
    services: {
      headlineParts: ["Los componentes de tu", "sistema de crecimiento"],
      subheadline: "Cada elemento trabaja integrado con los demás para generar resultados sostenibles",
      cards: [
        { title: "Paid Media Estratégico", description: "Campañas diseñadas para vender, no solo generar tráfico. Gestión estratégica en Facebook e Instagram.", benefit: "Leads y ventas calificados, no solo alcance", cta: "Conoce Más →" },
        { title: "Estrategia de Crecimiento", description: "El plan estratégico que da dirección a la inversión en marketing. Definimos el camino antes de ejecutar.", benefit: "Claridad total sobre qué hacer y qué no hacer", cta: "Conoce Más →" },
        { title: "Automatización & Sistemas", description: "Implementación de sistemas que ordenan, dan seguimiento y convierten leads automáticamente. GoHighLevel, flujos de WhatsApp.", benefit: "Cero leads perdidos por falta de seguimiento", cta: "Conoce Más →" },
        { title: "Web & Optimización", description: "Desarrollo y optimización de activos digitales diseñados para convertir. Landing pages para Shopify y ActiveCampaign.", benefit: "Más conversiones con el mismo tráfico", cta: "Conoce Más →" }
      ],
      note: "No vendemos estos servicios de forma aislada. El poder está en la integración."
    },
    stats: {
      headlineParts: ["Llevamos tu negocio", "más allá de los límites"],
      items: [
        { value: "$2M+", label: "Inversión en Ads Gestionada" },
        { value: "50+", label: "Negocios Escalados" },
        { value: "5+", label: "Años Construyendo Sistemas" },
        { value: "15+", label: "Industrias Atendidas" },
        { value: "10K+", label: "Leads Calificados" },
        { value: "3x", label: "Eficiencia de Costos Promedio" }
      ]
    },
    testimonials: {
      headlineParts: ["Historias de éxito", "de nuestros socios de crecimiento"],
      items: [
        { quote: "Area 23 Digital no solo lanzó anuncios; construyeron una máquina de ventas. La calidad de nuestros leads aumentó un 40% en el primer mes usando sus flujos de automatización.", name: "Marcus Thorne", position: "CEO en NexaRetail" },
        { quote: "La integración entre Meta Ads y nuestro CRM cambió todo. Finalmente tenemos una forma predecible de escalar la rotación de inventario de nuestro concesionario.", name: "Elena Rodriguez", position: "Directora de Marketing en AutoElite" },
        { quote: "Su enfoque estratégico en Paid Media no se parece a nada que hayamos visto. Piensan en el sistema, no solo en los clics. El ROI ha subido 3.5x.", name: "John Chen", position: "Fundador de Solas SaaS" },
        { quote: "La claridad que brindaron a través del mapeo de datos nos permitió duplicar nuestra inversión con total confianza. Un verdadero socio estratégico para el crecimiento.", name: "Sarah Williams", position: "Gerente de Operaciones en Bloom Home" }
      ]
    },
    idealClient: {
      headline: "¿Es Area 23 Digital adecuado para ti?",
      workWithTitle: "Trabajamos con negocios que:",
      notForTitle: "No somos para:",
      workWith: [
        "Buscan crecimiento con claridad y control",
        "Valoran procesos y sistemas sobre atajos rápidos",
        "Están dispuestos a comprometerse mínimo 3 meses",
        "Quieren resultados sostenibles, no milagros de 30 días",
        "Tienen presupuesto para invertir (mín $3K/mes total)"
      ],
      notFor: [
        "Quienes buscan resultados garantizados o promesas irreales",
        "Quienes solo quieren 'likes' o visibilidad sin ventas",
        "Quienes no están dispuestos a seguir procesos",
        "Presupuestos muy limitados (<$2,500/mes total)"
      ],
      industries: "Car dealers | Negocios de servicios locales | Ecommerce | Servicios profesionales",
      cta: "¿Te identificas? Hablemos."
    },
    pricing: {
      headlineParts: ["Inversión en", "sistemas de crecimiento"],
      subheadline: "Sistemas completos diseñados para donde está tu negocio hoy.",
      packages: [
        { 
          name: "Sistema Foundation", 
          badge: "Para negocios iniciando", 
          setup: "$2,000", 
          monthly: "$1,800", 
          includes: [
            "Estrategia base y onboarding",
            "Gestión de Meta Ads (1 plataforma)",
            "Funnel simple de conversión",
            "CRM básico + Automatización WhatsApp",
            "Landing page (1 página)",
            "Reportes semanales",
            "Soporte por email/WhatsApp"
          ], 
          budget: "$2,000 - $3,000/mes",
          cta: "Comenzar" 
        },
        { 
          name: "Sistema Growth", 
          badge: "Más Popular - Intermedio", 
          setup: "$3,500", 
          monthly: "$2,800", 
          includes: [
            "Estrategia avanzada y consultoría",
            "Gestión completa de Meta Ads",
            "Funnels multi-etapa",
            "CRM avanzado + Automatización completa",
            "Landing pages (hasta 3 páginas)",
            "Integración con Shopify",
            "Automatización de email marketing",
            "Reportes semanales + Llamada mensual",
            "Soporte prioritario"
          ], 
          budget: "$4,000 - $6,000/mes",
          cta: "Más Popular", 
          highlighted: true 
        },
        { 
          name: "Sistema Scale", 
          badge: "Para inversores fuertes", 
          setup: "$5,000", 
          monthly: "$4,500", 
          includes: [
            "Estrategia profunda y planning trimestral",
            "Meta Ads completo + Optimización avanzada",
            "Múltiples funnels optimizados",
            "CRM enterprise + Automatización con IA",
            "Landing pages ilimitadas",
            "Optimización CRO continua",
            "Email + SMS marketing avanzado",
            "Reportes semanales + Llamadas quincenales",
            "Soporte dedicado 24/7",
            "Consultor estratégico asignado"
          ], 
          budget: "$8,000+/mes",
          cta: "Escalar Ahora" 
        }
      ],
      customPlan: {
        title: "¿Necesitas algo diferente?",
        description: "Diseñamos sistemas personalizados adaptados a tus necesidades específicas. Cuéntanos tus objetivos y creamos una propuesta a tu medida.",
        idealForTitle: "Ideal para:",
        idealFor: [
          "Negocios con requerimientos específicos",
          "Proyectos de gran escala",
          "Múltiples ubicaciones o franquicias",
          "Industrias especializadas"
        ],
        cta: "Agendar Consulta →"
      },
      note: "Compromiso mínimo: 3 meses. Presupuesto de ads NO incluido en fees mensuales."
    },
    faq: {
      headlineParts: ["¿Tienes preguntas? Tenemos", "respuestas"],
      subheadline: "Transformando desafíos en oportunidades de crecimiento.",
      items: [
        { q: "¿Cómo abordan el crecimiento empresarial?", a: "Comenzamos con estrategia, no con ejecución. Auditamos tu situación actual, diseñamos el sistema de crecimiento y luego implementamos los componentes (ads, automatización, optimización) de forma integrada." },
        { q: "¿Pueden garantizar resultados?", a: "Garantizamos estrategia profesional, ejecución disciplinada y optimización constante. Los resultados dependen de múltiples factores: oferta, presupuesto, mercado. No hacemos promesas irreales—construimos sistemas sostenibles." },
        { q: "¿Ofrecen período de prueba?", a: "Requerimos un compromiso mínimo de 3 meses. Los sistemas necesitan tiempo para recopilar datos, optimizar y mostrar resultados medibles. No trabajamos con pruebas de 30 días." }
      ]
    },
    finalCta: {
      headlineParts: ["¿Listo para un", "crecimiento estable y controlado", "?"],
      subheadline: "Sin improvisación. Sin promesas vacías. Solo sistemas claros que generan ventas reales.",
      primary: "Agenda tu Llamada Estratégica",
      trust: ["Responderemos en 12 horas", "Sin compromiso requerido", "Sesión estratégica de 30 minutos"]
    },
    footer: {
      tagline: "Construimos crecimiento, no campañas.",
      links: {
        quick: "Enlaces Rápidos",
        services: "Servicios",
        contact: "Contacto"
      },
      copyright: "© 2025 Area 23 Digital. Todos los derechos reservados."
    }
  }
};
