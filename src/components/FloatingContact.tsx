import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <button className="w-14 h-14 bg-brand-dark text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform hover:bg-brand-orange">
        <MessageCircle className="w-7 h-7" />
      </button>
    </div>
  );
}
