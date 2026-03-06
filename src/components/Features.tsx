import React from 'react';
import { motion } from 'motion/react';
import { Clock, ShieldCheck, GraduationCap, RefreshCw, BadgeCheck, Bug, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: "Response Time",
    description: "We know how inconvenient pests are, so we respond quickly and service within 24 hours.",
    linkText: "More on Same-Day Service"
  },
  {
    icon: ShieldCheck,
    title: "Product Quality",
    description: "Quality comes first. We only use the most effective products and equipment available. Our quality will always be a leader in the industry.",
    linkText: "More on Our Product"
  },
  {
    icon: GraduationCap,
    title: "Knowledge & Training",
    description: "Pests adapt, and our entomologists are actively improving our service and evolving our elite training program to keep our staff one step ahead.",
    linkText: "More on our Training"
  },
  {
    icon: RefreshCw,
    title: "Consistency",
    description: "Sometimes companies put on a good show only for the first service. We provide the same high-quality service from the first to the hundredth service.",
    linkText: "More on consistency"
  },
  {
    icon: BadgeCheck,
    title: "Saela Warranty",
    description: "We guarantee our work with free re-services. If pest activity returns between your scheduled services, we will come back for free.",
    linkText: "More on free re-services"
  },
  {
    icon: Bug,
    title: "More pests covered",
    description: "Our protection program keeps more than just your 'easy' pests away. 29 of the most common household pests are covered in our program.",
    linkText: "More on what is included"
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-tight">
            Our pest control protection program works long-term.
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Many companies offer lower-quality services to attract people to buy. We care more about protecting you from pests long-term and will always provide a high-quality service at a great value that we back up with our warranty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-light rounded-2xl p-8 flex flex-col h-full border border-transparent hover:border-brand-dark/10 transition-colors group"
            >
              <div className="w-16 h-16 bg-brand-dark rounded-xl flex items-center justify-center mb-8 text-white group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-heading font-bold text-brand-dark mb-4">{feature.title}</h3>
              <p className="text-gray-600 mb-8 flex-grow leading-relaxed">{feature.description}</p>
              
              <a href="#" className="inline-flex items-center gap-2 text-brand-orange font-semibold hover:text-brand-dark transition-colors mt-auto">
                {feature.linkText}
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
