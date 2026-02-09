
import React from 'react';

interface StickyCTAProps {
  onEnquireClick: () => void;
}

const StickyCTA: React.FC<StickyCTAProps> = ({ onEnquireClick }) => {
  return (
    <div className="fixed bottom-0 left-0 w-full z-40 md:hidden bg-white shadow-[0_-4px_10px_rgba(0,0,0,0.1)]">
      <div className="flex items-stretch h-16">
        <a 
          href="https://api.whatsapp.com/send?phone=919643100263" 
          className="flex-1 flex flex-col items-center justify-center bg-green-500 text-white"
        >
          <i className="fab fa-whatsapp text-xl"></i>
          <span className="text-[10px] font-black uppercase tracking-wider mt-1">WhatsApp</span>
        </a>
        <button 
          onClick={onEnquireClick}
          className="flex-[1.5] flex flex-col items-center justify-center bg-toyota-red text-white border-x border-white/10"
        >
          <i className="fas fa-envelope text-xl"></i>
          <span className="text-[10px] font-black uppercase tracking-wider mt-1">Enquire Now</span>
        </button>
        <a 
          href="tel:+919582940202" 
          className="flex-1 flex flex-col items-center justify-center bg-slate-900 text-white"
        >
          <i className="fas fa-phone-alt text-xl"></i>
          <span className="text-[10px] font-black uppercase tracking-wider mt-1">Call</span>
        </a>
      </div>
    </div>
  );
};

export default StickyCTA;
