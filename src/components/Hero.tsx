import React from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-24 pb-12 md:pt-32 md:pb-24 lg:pt-40 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop" 
          alt="Pest control professional at work" 
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-white"
          >
            <div className="inline-block bg-brand-orange/20 border border-brand-orange/50 text-brand-accent px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase mb-6">
              Pest-Free Guaranteed
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[1.1] mb-6 tracking-tight">
              Rodent problem? <br/>
              <span className="text-brand-light">Get expert pest control within 24 hours.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl font-light">
              We'll text you back in minutes. Protect your home with our award-winning service.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#quote" className="bg-brand-accent text-brand-dark px-8 py-4 rounded-full font-heading font-bold text-lg text-center hover:bg-yellow-400 transition-colors shadow-[0_0_20px_rgba(254,217,0,0.3)]">
                FREE Rodent Inspection Today
              </a>
              <a href="tel:877-237-0828" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-heading font-bold text-lg text-center hover:bg-white/20 transition-colors">
                Call 877-237-0828
              </a>
            </div>
          </motion.div>

          {/* Social Proof Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-start lg:justify-end"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl max-w-sm w-full shadow-2xl">
              <h3 className="text-white font-heading text-2xl font-semibold mb-4">Over 3 million serviced</h3>
              <div className="flex gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-8 h-8 fill-brand-accent text-brand-accent" />
                ))}
              </div>
              <p className="text-gray-300 text-lg font-medium">41,000+ total reviews</p>
              
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">100% Satisfaction</p>
                    <p className="text-gray-400 text-sm">Or we'll re-treat for free</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
