import React from 'react';
import { ChevronRight, Phone, Tag, User, UserPlus } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#27463e] text-white pt-20 pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          
          {/* Left Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h2 className="font-sans font-bold text-[5rem] tracking-tighter leading-none mb-0">
                Saela
              </h2>
              <p className="font-sans font-semibold text-3xl tracking-wide">Pest Control</p>
            </div>
            
            <div className="flex gap-3 mb-10">
              <a href="tel:877-237-0828" className="bg-[#8cc63f] text-white px-5 py-2 rounded-md font-bold flex items-center gap-2 hover:bg-opacity-90 transition-colors">
                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                  <Phone className="w-3 h-3 text-[#8cc63f] fill-current" />
                </div>
                Call
              </a>
              <a href="#portal" className="bg-white text-[#27463e] px-5 py-2 rounded-md font-bold flex items-center gap-2 hover:bg-gray-100 transition-colors">
                <Tag className="w-4 h-4 fill-current" />
                Portal
              </a>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-4 mb-12">
              {[
                ['Customer Portal', '#'], ['Careers', '#'],
                ['Blog', '#'], ['FAQs', '#'],
                ['Product Labels', '#'], ['Data/Privacy Policy', '#'],
                ['Locations', '#'], ['Reviews', '#'],
                ['Get Pricing', '#'], ['Sitemap', '#']
              ].map(([text, link], idx) => (
                <a key={idx} href={link} className="flex items-center gap-2 text-gray-200 hover:text-white transition-colors text-sm md:text-base">
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                  {text}
                </a>
              ))}
            </div>

            <h3 className="font-sans font-bold text-xl mb-6 uppercase tracking-wider text-white">Our Services</h3>
            <div className="grid grid-cols-2 gap-y-4 gap-x-4">
              {[
                ['Termite Control Services', '#'], ['Ant Control Services', '#'],
                ['Rodent Control Services', '#'], ['Centipede Control Services', '#'],
                ['Mosquito Control Services', '#'], ['Mice Control Services', '#'],
                ['Scorpion Control Services', '#'], ['Cockroach Control Services', '#']
              ].map(([text, link], idx) => (
                <a key={idx} href={link} className="flex items-start gap-2 text-gray-200 hover:text-white transition-colors text-sm md:text-base">
                  <ChevronRight className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <span className="leading-tight">{text}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Middle Column - Watermark */}
          <div className="hidden lg:flex items-center justify-center relative">
            <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
              <svg viewBox="0 0 200 100" className="w-[150%] h-auto max-w-none fill-none stroke-[#4db8b3] stroke-[2px] -ml-20">
                {/* Simplified 'ae' ligature representation */}
                <path d="M 90 50 C 90 20, 50 20, 40 40 C 30 60, 40 80, 70 80 C 90 80, 100 50, 100 50 L 120 50 C 120 50, 130 80, 160 80 C 180 80, 190 60, 180 40 C 170 20, 130 20, 130 50 L 130 90" />
                <path d="M 30 50 L 180 50" />
              </svg>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 lg:pl-8">
            <h2 className="font-sans text-4xl mb-10 text-center lg:text-left font-light tracking-wide">Customer Service</h2>
            
            <div className="grid grid-cols-2 gap-8 mb-12">
              {/* Existing Service */}
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full border-2 border-[#4db8b3] flex items-center justify-center mb-4">
                  <User className="w-12 h-12 text-[#4db8b3]" />
                </div>
                <h3 className="font-sans font-bold text-3xl leading-none mb-1">Existing</h3>
                <p className="text-gray-300 font-light text-xl mb-6">Service</p>
                <a href="#contact-existing" className="bg-[#4db8b3] text-white px-6 py-2.5 rounded-md font-bold w-full hover:bg-opacity-90 transition-colors mb-6 text-lg">
                  Contact Us
                </a>
                <a href="tel:833-611-2401" className="font-bold text-lg mb-2 hover:text-[#4db8b3] transition-colors">833-611-2401</a>
                <p className="text-sm font-bold">Available 24/7</p>
              </div>

              {/* New Service */}
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full border-2 border-[#f28c28] flex items-center justify-center mb-4">
                  <UserPlus className="w-12 h-12 text-[#f28c28]" />
                </div>
                <h3 className="font-sans font-bold text-3xl leading-none mb-1">New</h3>
                <p className="text-gray-300 font-light text-xl mb-6">Service</p>
                <a href="#contact-new" className="bg-[#f28c28] text-white px-6 py-2.5 rounded-md font-bold w-full hover:bg-opacity-90 transition-colors mb-6 text-lg">
                  Contact Us
                </a>
                <a href="tel:877-237-0828" className="font-bold text-lg mb-2 hover:text-[#f28c28] transition-colors">877-237-0828</a>
                <p className="text-sm font-bold">Available 24/7</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 text-center text-base text-gray-300">
              <div>
                <p className="mb-1">Monday-Friday</p>
                <p className="text-gray-500 mb-4">7am-8pm MST</p>
                <p className="mb-1">Saturday</p>
                <p className="text-gray-500 mb-4">8am-4pm MST</p>
                <p>Closed Sunday</p>
              </div>
              <div>
                <p className="mb-1">Monday-Friday</p>
                <p className="text-gray-500 mb-4">7am-8pm MST</p>
                <p className="mb-1">Saturday</p>
                <p className="text-gray-500 mb-4">8am-4pm MST</p>
                <p>Closed Sunday</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
