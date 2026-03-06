import React from 'react';
import { motion } from 'motion/react';

export default function Certifications() {
  return (
    <section className="py-24 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-center mb-20">
          We work hard to make your service one of the best in the country.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="w-48 h-48 border-4 border-brand-accent rounded-full flex flex-col items-center justify-center mb-8 p-4">
              <span className="font-heading font-bold text-4xl mb-1">Inc.</span>
              <span className="font-heading font-black text-5xl text-brand-accent leading-none">5000</span>
              <span className="font-heading font-bold text-sm tracking-widest mt-2 uppercase">Honor Roll</span>
            </div>
            <p className="text-lg text-gray-300 max-w-xs mx-auto">Part of the 5000 fastest growing companies in the nation</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <div className="w-48 h-48 flex flex-col items-center justify-center mb-8">
              <span className="font-heading font-black text-7xl tracking-tighter leading-none mb-2">PCT</span>
              <span className="font-heading font-bold text-3xl tracking-widest border-t-4 border-white pt-2 w-full text-center">TOP 100</span>
            </div>
            <p className="text-lg text-gray-300 max-w-xs mx-auto">Part of the largest 100 pest control companies in the country</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center"
          >
            <div className="w-48 h-48 border-4 border-white rounded-full flex flex-col items-center justify-center mb-8 relative">
              <div className="absolute -top-6 bg-brand-dark px-4">
                <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
              </div>
              <span className="font-heading font-black text-5xl tracking-widest mb-2">ACE</span>
              <span className="font-heading text-xs uppercase tracking-widest text-center px-4">Associate Certified Entomologist</span>
            </div>
            <p className="text-lg text-gray-300 max-w-xs mx-auto">Pests adapt, but we have experienced entomologists on staff who know how to get rid of them.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
