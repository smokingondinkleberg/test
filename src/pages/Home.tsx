import { motion, useScroll, useTransform } from 'motion/react';
import { 
  ArrowRight, 
  Cpu, 
  Globe, 
  Layers
} from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

  const services = [
    {
      icon: <Globe className="w-5 h-5 text-bone" />,
      title: "web",
      description: "Websites that make your business look sharper, communicate more clearly, and convert with less friction.",
      features: ["Custom UI/UX", "Responsive Development", "Performance Optimization"]
    },
    {
      icon: <Cpu className="w-5 h-5 text-bone" />,
      title: "ai systems",
      description: "Intentional AI that removes friction from your business. No hype. No gimmicks. Just workflows that work.",
      features: ["LLM Workflows", "Process Automation", "Strategic Implementation"]
    },
    {
      icon: <Layers className="w-5 h-5 text-bone" />,
      title: "brand",
      description: "We clarify what makes you different and make sure the right people feel it immediately.",
      features: ["Visual Identity", "Brand Positioning", "SEO Optimization"]
    }
  ];

  const processSteps = [
    { title: "discovery", desc: "understanding the rough edges: what’s unclear, underperforming, or getting ignored." },
    { title: "shaping", desc: "defining the strategy, structure, and visual direction with intent." },
    { title: "refining", desc: "designing and developing the solution through skilled craftsmanship." },
    { title: "honing", desc: "polishing the details that improve trust, clarity, and conversion." }
  ];

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center pt-32 pb-20 px-6 md:px-16 bg-aesthetic">
        <motion.div 
          style={{ opacity, y }}
          className="max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-10 text-[10px] font-bold text-muted lowercase tracking-[0.3em]"
          >
            let's sharpen your digital presence
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-8xl font-bold leading-[1.05] mb-12 tracking-tight lowercase"
          >
            we take the rough<br />
            and make it <span className="text-muted italic font-light">sharp</span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg md:text-xl text-muted max-w-2xl mb-16 font-normal leading-relaxed"
          >
            honed helps businesses turn vague, generic online presence into 
            something clear, credible, and built to convert.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex gap-8 items-center"
          >
            <Link to="/contact" className="btn-primary-minimal flex items-center gap-3">
              get in touch <ArrowRight size={12} />
            </Link>
            <Link to="/services" className="text-[10px] font-bold text-muted hover:text-bone transition-colors lowercase tracking-widest border-b border-bone/10 hover:border-bone pb-1">
              view services
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding border-t border-brand-border bg-aesthetic-alt">
        <div className="max-w-7xl mx-auto">
          <div className="mb-32">
            <h2 className="text-3xl md:text-5xl font-bold lowercase tracking-tight mb-8">
              for businesses that care how they look and how they perform<span className="text-bone/20">.</span>
            </h2>
            <p className="text-lg text-muted max-w-xl">
              your website should make the decision easier. we ensure it does.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-brand-border border border-brand-border">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-charcoal p-12 flex flex-col h-full hover:bg-white/[0.01] transition-colors duration-500"
              >
                <div className="mb-10 opacity-40">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-6 lowercase">{service.title}</h3>
                <p className="text-muted mb-10 text-sm leading-relaxed flex-grow">
                  {service.description}
                </p>
                <ul className="space-y-4">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-muted">
                      <div className="w-1 h-1 bg-bone/30 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="section-padding bg-bone text-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-32 items-start">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold lowercase tracking-tight mb-12">
                the honing process<span className="text-charcoal/20">.</span>
              </h2>
              <p className="text-lg text-charcoal/60 mb-16 max-w-md leading-relaxed">
                we don’t overcomplicate it. we focus on what makes your brand clearer, sharper, and easier to trust online.
              </p>
              <Link to="/process" className="text-[10px] font-bold text-charcoal hover:opacity-70 transition-opacity lowercase tracking-widest border-b border-charcoal/20 pb-1">
                learn more about our process
              </Link>
            </div>
            
            <div className="space-y-20">
              {processSteps.map((item, index) => (
                <div key={index} className="flex gap-10 group">
                  <div className="text-charcoal/10 font-bold text-5xl group-hover:text-charcoal transition-colors duration-700">{index + 1}</div>
                  <div className="pt-3">
                    <h4 className="text-xl font-bold lowercase mb-4">{item.title}</h4>
                    <p className="text-charcoal/60 text-sm leading-relaxed max-w-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Section */}
      <section id="contact" className="section-padding bg-aesthetic border-t border-brand-border">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold lowercase tracking-tight mb-10">
            ready to sharpen your <span className="italic text-muted font-light">digital presence?</span>
          </h2>
          <p className="text-lg text-muted mb-20">
            let’s build something clear, credible, and built to convert.
          </p>
          
          <form className="space-y-16 text-left" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="space-y-4">
                <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted">name</label>
                <input type="text" className="w-full bg-transparent border-b border-brand-border py-4 focus:outline-none focus:border-bone transition-all text-sm" placeholder="your name" />
              </div>
              <div className="space-y-4">
                <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted">email</label>
                <input type="email" className="w-full bg-transparent border-b border-brand-border py-4 focus:outline-none focus:border-bone transition-all text-sm" placeholder="your@email.com" />
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted">message</label>
              <textarea className="w-full bg-transparent border-b border-brand-border py-4 h-32 focus:outline-none focus:border-bone transition-all text-sm resize-none" placeholder="tell us about the rough edges we can help hone..."></textarea>
            </div>
            <div className="flex justify-center pt-8">
              <button className="btn-primary-minimal px-16 py-5">
                send inquiry
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
