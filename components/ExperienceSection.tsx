
import React from 'react';

const ExperienceSection: React.FC = () => {
  const images = [
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1621236304191-030f80782353?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <section id="experience" className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/3 bg-white rounded-[3rem] p-10 flex flex-col justify-center border border-white shadow-sm">
             <span className="text-toyota-red font-black text-xs uppercase tracking-widest mb-4">Inside Galaxy</span>
             <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-none tracking-tighter uppercase">
               PREMIUM <br/><span className="text-slate-400">TOUCH</span>
             </h2>
             <p className="text-slate-500 font-medium text-sm mb-8 leading-relaxed">
               More than just a showroom. It's a luxury lounge where your automotive dreams take shape with precision.
             </p>
             <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 mb-8">
               <div className="flex items-center space-x-4">
                 <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-toyota-red shadow-sm">
                   <i className="fas fa-mug-hot"></i>
                 </div>
                 <div>
                   <p className="font-black text-slate-900 text-sm uppercase">VIP Lounge</p>
                   <p className="text-[10px] text-slate-400 font-bold">Premium Coffee & Snacks</p>
                 </div>
               </div>
             </div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-white relative group">
              <img src={images[0]} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Detail" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent p-10 flex flex-col justify-end text-white">
                <h4 className="font-black text-2xl uppercase tracking-tighter">Precision Craft</h4>
                <p className="text-xs font-bold text-white/70 uppercase">Japanese Engineering</p>
              </div>
            </div>
            <div className="flex flex-col gap-6">
               <div className="h-1/2 bg-toyota-red rounded-[3rem] p-10 text-white flex flex-col justify-between overflow-hidden relative">
                 <i className="fas fa-bolt text-9xl absolute -bottom-10 -right-10 opacity-10"></i>
                 <h4 className="text-3xl font-black uppercase leading-none tracking-tighter">HYBRID <br/>FUTURE</h4>
                 <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest">Self-Charging Gen 5</span>
                 </div>
               </div>
               <div className="h-1/2 bg-slate-900 rounded-[3rem] overflow-hidden relative group">
                 <img src={images[2]} className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" alt="SUV" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-slate-900 shadow-2xl">
                       <i className="fas fa-play ml-1"></i>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
