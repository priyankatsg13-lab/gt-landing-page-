
import React from 'react';

interface HeroProps {
  onEnquireClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onEnquireClick }) => {
  return (
    <div className="relative px-4 pt-4 pb-12 overflow-hidden">
      <div className="container mx-auto">
        <div className="relative bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-white">
          {/* Header Text Area */}
          <div className="relative z-20 p-8 md:p-16 flex flex-col items-center text-center">
             <div className="flex items-center space-x-2 bg-slate-100 px-4 py-1 rounded-full mb-6">
               <span className="w-2 h-2 rounded-full bg-toyota-red animate-pulse"></span>
               <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-500">Live Offers At Lajpat Nagar</span>
             </div>
             
             <h1 className="text-4xl md:text-7xl font-[900] text-slate-900 mb-6 leading-none tracking-tighter uppercase">
               THE COMPLETE <br/>
               <span className="text-toyota-red">TOYOTA LEGACY</span>
             </h1>
             
             <p className="max-w-xl text-slate-500 font-medium text-sm md:text-base mb-10">
               From the legendary Fortuner to the innovative Hycross. Explore the full range of perfection at South Delhi's premier hub.
             </p>

             <div className="flex flex-col sm:flex-row gap-4 mb-12">
               <button 
                onClick={onEnquireClick}
                className="bg-slate-900 text-white px-10 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-toyota-red transition-all shadow-xl hover:-translate-y-1"
               >
                 Enquire Now
               </button>
               <a 
                href="#models"
                className="bg-white border border-slate-200 text-slate-900 px-10 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-all shadow-md"
               >
                 Browse Models
               </a>
             </div>
          </div>

          {/* Banner Image - Mimicking the user provided car lineup image */}
          <div className="relative w-full aspect-[21/9] md:aspect-[3/1] px-4 pb-8 overflow-hidden flex items-end justify-center">
             <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white to-transparent z-10"></div>
             <img 
               src="https://www.galaxytoyota.in/public/storage/468/Mobile-Innova-Banner.png" // Using a lineup-style banner
               alt="Toyota Lineup" 
               className="w-full h-full object-contain relative z-0 transform hover:scale-[1.02] transition-transform duration-700"
               onError={(e) => {
                 (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1616422285623-13ff0167c958?auto=format&fit=crop&q=80&w=2000";
               }}
             />
          </div>
          
          {/* Floating Features Card (Compact) */}
          <div className="absolute bottom-8 right-8 hidden md:flex items-center space-x-4 bg-white/90 backdrop-blur border border-white/50 p-4 rounded-[2rem] shadow-xl z-20">
             <div className="flex -space-x-3">
               {[1,2,3].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                   <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                 </div>
               ))}
             </div>
             <div>
               <p className="text-[10px] font-black uppercase text-slate-400 leading-none mb-1">Customer Reviews</p>
               <div className="flex items-center text-yellow-400 text-xs">
                 <i className="fas fa-star"></i>
                 <i className="fas fa-star"></i>
                 <i className="fas fa-star"></i>
                 <i className="fas fa-star"></i>
                 <i className="fas fa-star"></i>
                 <span className="text-slate-900 font-bold ml-2">4.9/5</span>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
