
import React from 'react';

interface NavbarProps {
  scrolled: boolean;
  onEnquireClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled, onEnquireClick }) => {
  return (
    <nav className={`fixed top-4 left-0 w-full z-50 transition-all duration-500`}>
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-xl border border-white/50' : 'bg-white/10 backdrop-blur-sm border border-white/20'}`}>
          <div className="flex items-center space-x-8">
            <a href="#" className="flex-shrink-0">
              <img 
                src="https://www.galaxytoyota.in/public/storage/546/logo1.png" 
                alt="Galaxy" 
                className="h-6 md:h-8" 
              />
            </a>
            <div className="hidden lg:flex items-center space-x-6">
              {['Models', 'Experience', 'Location'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-black uppercase tracking-widest text-slate-900/60 hover:text-toyota-red transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <a href="tel:+919582940202" className="hidden sm:flex items-center space-x-2 text-slate-900">
               <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px]">
                 <i className="fas fa-phone-alt"></i>
               </div>
               <span className="text-[10px] font-black uppercase tracking-widest">Helpdesk</span>
            </a>
            <button 
              onClick={onEnquireClick}
              className="bg-toyota-red text-white px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-lg shadow-red-200 hover:scale-105 active:scale-95 transition-all"
            >
              Contact VIP
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
