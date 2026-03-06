import React from 'react';

export default function TrustStrip() {
  return (
    <div className="bg-brand-dark py-8 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 text-white font-heading font-bold text-xl">
            <span className="text-3xl">Inc.</span> 5000
          </div>
          <div className="flex items-center gap-2 text-white font-heading font-bold text-xl">
            PCT <span className="font-light">TOP 100</span>
          </div>
          <div className="flex items-center gap-2 text-white font-heading font-bold text-xl">
            <span className="border-2 border-white rounded-full w-10 h-10 flex items-center justify-center text-sm">ACE</span>
            Certified
          </div>
          <div className="flex items-center gap-2 text-white font-heading font-bold text-xl">
            Quality<span className="text-brand-accent">Pro</span>
          </div>
        </div>
      </div>
    </div>
  );
}
