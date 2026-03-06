import React from 'react';
import { motion } from 'motion/react';
import { PhoneCall, CalendarCheck, Home } from 'lucide-react';

const steps = [
  {
    num: "01",
    icon: PhoneCall,
    title: "Contact",
    description: "Our experts can answer any questions you have about the service."
  },
  {
    num: "02",
    icon: CalendarCheck,
    title: "Schedule",
    description: "Over 80% of our customers are serviced within 24 hours of contacting us."
  },
  {
    num: "03",
    icon: Home,
    title: "Service",
    description: "Relax at home while we perform the service. No need to leave."
  }
];

export default function Steps() {
  return (
    <section className="py-24 bg-brand-light relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-dark/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-tight">
            Need service today or tomorrow? It's easy. We'll set it up in minutes.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-brand-dark/10 z-0"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative z-10"
            >
              <div className="flex items-center mb-6">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-brand-light relative">
                  <span className="absolute -top-2 -left-2 w-10 h-10 bg-brand-dark text-white rounded-full flex items-center justify-center font-heading font-bold text-lg">
                    {step.num}
                  </span>
                  <step.icon className="w-10 h-10 text-brand-dark" strokeWidth={1.5} />
                </div>
              </div>
              <h3 className="text-3xl font-heading font-bold text-brand-dark mb-4">{step.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row gap-4">
          <a href="#contact" className="bg-transparent border-2 border-brand-dark text-brand-dark px-8 py-3.5 rounded-full font-heading font-bold text-lg text-center hover:bg-brand-dark hover:text-white transition-colors">
            Contact Us
          </a>
          <a href="#quote" className="bg-brand-dark border-2 border-brand-dark text-white px-8 py-3.5 rounded-full font-heading font-bold text-lg text-center hover:bg-opacity-90 transition-colors">
            Get Pricing
          </a>
        </div>
      </div>
    </section>
  );
}
