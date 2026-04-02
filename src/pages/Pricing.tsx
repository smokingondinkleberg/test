import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const webPlans = [
    {
      title: "custom website",
      price: "599",
      originalPrice: "799",
      description: "A high-performance, custom-built website designed to convert visitors into customers.",
      features: [
        "Custom UI/UX Design",
        "Responsive Development",
        "SEO Ready Structure",
        "Performance Optimization",
        "Contact Form Integration"
      ],
      cta: "get started",
      highlight: true
    },
    {
      title: "managed hosting",
      price: "79",
      period: "/mo",
      description: "Premium hosting, security, and maintenance so you never have to worry about your site.",
      features: [
        "Ultra-fast Cloud Hosting",
        "SSL Certificate Included",
        "Daily Backups",
        "Security Monitoring",
        "Priority Support"
      ],
      cta: "add to site"
    }
  ];

  const aiGrowthPlans = [
    {
      title: "seo package",
      price: "299",
      description: "A comprehensive SEO strategy that combines automation with precision targeting.",
      features: [
        "Automated Niche Blogging",
        "Metadata Management",
        "Programmatic SEO Setup",
        "Keyword Strategy",
        "Technical SEO Audit"
      ],
      cta: "boost visibility"
    },
    {
      title: "social media mgmt",
      price: "149",
      originalPrice: "199",
      description: "Automated social presence that keeps your brand active and engaging 24/7.",
      features: [
        "Automated Content Scheduling",
        "Niche-Specific Posts",
        "Engagement Monitoring",
        "Brand Consistency",
        "Multi-Platform Support"
      ],
      cta: "automate growth"
    },
    {
      title: "custom ai chatbots",
      price: "79",
      description: "24/7 customer support trained on your business using psychological conversion techniques.",
      features: [
        "Trained on Your Data",
        "Conversion Optimized",
        "24/7 Availability",
        "Lead Capture Integration",
        "Seamless Handover"
      ],
      cta: "deploy bot"
    },
    {
      title: "smart analytics",
      price: "29",
      originalPrice: "49",
      description: "Digestible monthly reports with actionable advice pulled directly from your data.",
      features: [
        "Google Analytics Integration",
        "Actionable Advice Included",
        "Digestible Format",
        "Monthly Performance Review",
        "Growth Tracking"
      ],
      cta: "get insights"
    }
  ];

  return (
    <div className="pt-40 pb-32 px-6 md:px-16 bg-aesthetic">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 text-[10px] font-bold text-muted lowercase tracking-[0.3em]"
          >
            pricing with intent
          </motion.div>
          <h1 className="text-4xl md:text-7xl font-bold lowercase tracking-tight mb-8">
            clear pricing for <span className="italic text-muted font-light">sharp results</span>.
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            no hidden fees. no complex tiers. just the services you need to sharpen your digital presence and drive conversion.
          </p>
        </div>

        {/* Web Services */}
        <div className="mb-32">
          <h2 className="text-2xl font-bold lowercase mb-12 border-b border-brand-border pb-4">web services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {webPlans.map((plan, index) => (
              <div 
                key={index} 
                className={`p-12 border border-brand-border flex flex-col h-full transition-all duration-500 ${plan.highlight ? 'bg-bone text-charcoal' : 'bg-charcoal text-bone hover:bg-white/[0.01]'}`}
              >
                <div className="flex justify-between items-start mb-8">
                  <h3 className="text-2xl font-bold lowercase">{plan.title}</h3>
                  <div className="text-right">
                    {plan.originalPrice && (
                      <span className={`text-sm line-through opacity-40 block mb-1`}>£{plan.originalPrice}</span>
                    )}
                    <span className="text-4xl font-bold tracking-tighter">£{plan.price}</span>
                    {plan.period && <span className="text-sm opacity-60">{plan.period}</span>}
                  </div>
                </div>
                <p className={`mb-10 text-sm leading-relaxed flex-grow ${plan.highlight ? 'text-charcoal/70' : 'text-muted'}`}>
                  {plan.description}
                </p>
                <ul className="space-y-4 mb-12">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest">
                      <Check size={14} className={plan.highlight ? 'text-charcoal/40' : 'text-bone/40'} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact" 
                  className={`w-full py-5 text-center text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${plan.highlight ? 'bg-charcoal text-bone hover:opacity-90' : 'bg-bone text-charcoal hover:bg-bone/90'}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* AI & Growth Services */}
        <div>
          <h2 className="text-2xl font-bold lowercase mb-12 border-b border-brand-border pb-4">ai & growth systems</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-border border border-brand-border">
            {aiGrowthPlans.map((plan, index) => (
              <div 
                key={index} 
                className="bg-charcoal p-10 flex flex-col h-full hover:bg-white/[0.01] transition-colors duration-500"
              >
                <div className="mb-8">
                  {plan.originalPrice && (
                    <span className="text-[10px] line-through text-muted block mb-1">£{plan.originalPrice}</span>
                  )}
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold tracking-tighter">£{plan.price}</span>
                  </div>
                  <h3 className="text-lg font-bold lowercase mt-4">{plan.title}</h3>
                </div>
                <p className="text-muted mb-10 text-xs leading-relaxed flex-grow">
                  {plan.description}
                </p>
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3 text-[9px] font-bold uppercase tracking-widest text-muted">
                      <div className="w-1 h-1 bg-bone/30 rounded-full mt-1.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact" 
                  className="text-[10px] font-bold uppercase tracking-widest text-bone border-b border-bone/10 pb-1 hover:border-bone transition-all inline-flex items-center gap-2"
                >
                  {plan.cta} <ArrowRight size={10} />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Solutions */}
        <div className="mt-32 p-16 bg-bone text-charcoal text-center">
          <h2 className="text-3xl font-bold lowercase mb-6">need a custom solution?</h2>
          <p className="text-charcoal/60 mb-10 max-w-xl mx-auto">
            if your business has unique requirements or needs a combination of services, let's talk. we build bespoke systems tailored to your specific goals.
          </p>
          <Link to="/contact" className="btn-primary-minimal bg-charcoal text-bone px-12 py-5 inline-block">
            request custom quote
          </Link>
        </div>
      </div>
    </div>
  );
}
