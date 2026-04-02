import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Process() {
  const steps = [
    {
      title: "discovery",
      desc: "understanding the rough edges: what’s unclear, underperforming, or getting ignored.",
      details: "We start by analyzing your current digital presence. We look at your data, your competitors, and your goals to identify the friction points that are holding you back."
    },
    {
      title: "shaping",
      desc: "defining the strategy, structure, and visual direction with intent.",
      details: "Once we understand the problem, we shape the solution. This involves defining the user journey, the content strategy, and the visual identity that will make your brand stand out."
    },
    {
      title: "refining",
      desc: "designing and developing the solution through skilled craftsmanship.",
      details: "This is where the work happens. We build your website or AI system with precision, ensuring every detail is polished and every interaction is seamless."
    },
    {
      title: "honing",
      desc: "polishing the details that improve trust, clarity, and conversion.",
      details: "The final step is about sharpening the edge. We optimize for performance, ensure accessibility, and implement the conversion triggers that turn visitors into customers."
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
            our process
          </motion.div>
          <h1 className="text-4xl md:text-7xl font-bold lowercase tracking-tight mb-8 max-w-4xl">
            the honing <span className="italic text-muted font-light">process</span>.
          </h1>
          <p className="text-lg text-muted max-w-2xl">
            we don’t overcomplicate it. we focus on what makes your brand clearer, sharper, and easier to trust online.
          </p>
        </div>

        <div className="space-y-32">
          {steps.map((step, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start border-t border-brand-border pt-16">
              <div className="flex gap-10">
                <div className="text-muted/20 font-bold text-6xl md:text-8xl">{index + 1}</div>
                <div className="pt-4 md:pt-8">
                  <h2 className="text-3xl md:text-5xl font-bold lowercase mb-6">{step.title}</h2>
                  <p className="text-xl text-muted italic font-light max-w-sm">{step.desc}</p>
                </div>
              </div>
              <div className="pt-4 md:pt-8">
                <p className="text-muted text-lg leading-relaxed max-w-xl">
                  {step.details}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 p-16 bg-bone text-charcoal text-center">
          <h2 className="text-3xl font-bold lowercase mb-6">ready to start the process?</h2>
          <p className="text-charcoal/60 mb-10 max-w-xl mx-auto">
            let's discuss your project and see how we can sharpen your digital presence.
          </p>
          <Link to="/contact" className="btn-primary-minimal bg-charcoal text-bone px-12 py-5 inline-block">
            get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}
