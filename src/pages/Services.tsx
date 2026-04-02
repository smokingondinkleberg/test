import { motion } from 'motion/react';
import { Globe, Cpu, Layers, BarChart, MessageSquare, Share2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const allServices = [
    {
      icon: <Globe className="w-8 h-8 text-bone" />,
      title: "web design & development",
      description: "High-performance websites that don't just look premium—they perform. We focus on clarity, trust, and conversion.",
      features: ["Custom UI/UX Design", "Responsive Development", "Performance Optimization", "SEO-Ready Architecture"]
    },
    {
      icon: <Cpu className="w-8 h-8 text-bone" />,
      title: "ai systems & automation",
      description: "Intentional AI that removes friction from your business. No hype. No gimmicks. Just workflows that work.",
      features: ["LLM Workflows", "Process Automation", "Strategic Implementation", "Custom AI Training"]
    },
    {
      icon: <Layers className="w-8 h-8 text-bone" />,
      title: "brand positioning",
      description: "We clarify what makes you different and make sure the right people feel it immediately.",
      features: ["Visual Identity", "Brand Strategy", "Market Resonance", "Content Direction"]
    },
    {
      icon: <Search className="w-8 h-8 text-bone" />,
      title: "seo optimization",
      description: "A comprehensive SEO strategy that combines automated niche blogging with metadata management and programmatic SEO.",
      features: ["Automated Blogging", "Metadata Management", "Programmatic SEO", "Keyword Strategy"]
    },
    {
      icon: <Share2 className="w-8 h-8 text-bone" />,
      title: "automated social media",
      description: "Keep your brand active and engaging 24/7 with automated content scheduling and niche-specific posts.",
      features: ["Content Scheduling", "Niche-Specific Posts", "Engagement Monitoring", "Multi-Platform Support"]
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-bone" />,
      title: "custom ai chatbots",
      description: "24/7 customer support trained on your business using psychological conversion techniques to increase trust.",
      features: ["Trained on Your Data", "Conversion Optimized", "24/7 Availability", "Lead Capture"]
    },
    {
      icon: <BarChart className="w-8 h-8 text-bone" />,
      title: "smart analytics",
      description: "Digestible monthly reports that pull Google Analytics data and summarize it into actionable advice.",
      features: ["Google Analytics Integration", "Actionable Advice", "Digestible Format", "Monthly Reviews"]
    },
    {
      icon: <Layers className="w-8 h-8 text-bone" />,
      title: "bespoke systems (wildcard)",
      description: "Have a unique problem that needs a sharp solution? We build custom digital tools tailored to your specific business friction.",
      features: ["Custom Logic", "API Integrations", "Bespoke Workflows", "Scalable Architecture"]
    }
  ];

  return (
    <div className="pt-40 pb-32 px-6 md:px-16 bg-aesthetic">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 text-[10px] font-bold text-muted lowercase tracking-[0.3em]"
          >
            our services
          </motion.div>
          <h1 className="text-4xl md:text-7xl font-bold lowercase tracking-tight mb-8 max-w-4xl">
            for businesses that value <span className="italic text-muted font-light">craft and performance</span>.
          </h1>
          <p className="text-lg text-muted max-w-2xl">
            we build the digital systems that make your business look sharper, communicate more clearly, and convert with less friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-brand-border border border-brand-border">
          {allServices.map((service, index) => (
            <div 
              key={index} 
              className="bg-charcoal p-16 flex flex-col h-full hover:bg-white/[0.01] transition-colors duration-500"
            >
              <div className="mb-12 opacity-40">
                {service.icon}
              </div>
              <h2 className="text-2xl font-bold lowercase mb-8">{service.title}</h2>
              <p className="text-muted mb-12 text-sm leading-relaxed flex-grow">
                {service.description}
              </p>
              <ul className="space-y-4 mb-12">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-muted">
                    <div className="w-1 h-1 bg-bone/30 rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link to="/pricing" className="text-[10px] font-bold uppercase tracking-widest text-bone border-b border-bone/10 pb-1 hover:border-bone transition-all inline-block w-fit">
                view pricing
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <h2 className="text-3xl font-bold lowercase mb-10">ready to sharpen your presence?</h2>
          <Link to="/contact" className="btn-primary-minimal px-16 py-5 inline-block">
            get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}
