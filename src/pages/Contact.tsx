import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="pt-40 pb-32 px-6 md:px-16 bg-aesthetic">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 text-[10px] font-bold text-muted lowercase tracking-[0.3em]"
          >
            get in touch
          </motion.div>
          <h1 className="text-4xl md:text-7xl font-bold lowercase tracking-tight mb-8">
            let's sharpen your <span className="italic text-muted font-light">digital presence</span>.
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            ready to build something clear, credible, and built to convert? inquire today to start shaping something more effective.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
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
      </div>
    </div>
  );
}
