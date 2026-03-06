import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Frank Molnar",
    text: "A bit pricey than others but the 2 gentlemen that have come do a good job. Professional and a lot less bugs. Definitely cut down drastically on wasps in summer.",
    initial: "F"
  },
  {
    name: "David Medina",
    text: "Excellent service as usual. Always very professional, easy to work with.",
    initial: "D"
  },
  {
    name: "Kathryn Halasi",
    text: "CJ was polite and thorough. Appreciate the service! Saela does a great job keeping the bugs out thank you!",
    initial: "K"
  },
  {
    name: "Robin Deterding",
    text: "Very respectful, knowledgeable and flexible. Also Dean went above and beyond to meet my home's needs!",
    initial: "R"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark">
          Enjoy priority customer service.
        </h2>
      </div>

      {/* Horizontal scrolling container */}
      <div className="relative w-full overflow-hidden pb-12 pt-4">
        <div className="flex w-max animate-marquee gap-6 px-4">
          {[...reviews, ...reviews, ...reviews, ...reviews].map((review, idx) => (
            <div key={idx} className="w-[320px] md:w-[350px] bg-brand-light p-8 rounded-2xl flex-shrink-0 border border-brand-dark/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-brand-dark rounded-full flex items-center justify-center text-white font-heading font-bold text-xl">
                  {review.initial}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg text-brand-dark">{review.name}</h4>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} className="w-4 h-4 fill-brand-orange text-brand-orange" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">"{review.text}"</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-8">
        <a href="#reviews" className="inline-block bg-brand-orange text-white px-8 py-3.5 rounded-full font-heading font-bold text-lg hover:bg-opacity-90 transition-colors shadow-lg shadow-brand-orange/30">
          See all reviews
        </a>
      </div>
    </section>
  );
}
