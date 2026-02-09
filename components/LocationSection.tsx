
import React from 'react';

const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-2/3 h-[400px] bg-white rounded-[3rem] overflow-hidden shadow-sm border border-white relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.1592343356588!2d77.23313567549832!3d28.564980775701695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce38154ef1f99%3A0x357454fac62137ce!2sGalaxy%20Toyota%20Showroom!5e0!3m2!1sen!2sin!4v1732255293053!5m2!1sen!2sin" 
              className="absolute inset-0 w-full h-full grayscale"
              loading="lazy"
            ></iframe>
          </div>
          <div className="lg:w-1/3 flex flex-col gap-6">
             <div className="bg-slate-900 rounded-[3rem] p-10 text-white flex-grow border border-slate-800 shadow-xl">
               <h3 className="text-3xl font-black uppercase tracking-tighter mb-8 leading-none">Find Your <br/><span className="text-toyota-red">Toyota Home</span></h3>
               <div className="space-y-6">
                 <div className="flex space-x-4">
                    <i className="fas fa-map-marker-alt text-toyota-red mt-1"></i>
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-500 mb-1">Location</p>
                      <p className="text-sm font-bold">E-1, Ring Rd, Block E, Lajpat Nagar III, New Delhi 110024</p>
                    </div>
                 </div>
                 <div className="flex space-x-4">
                    <i className="fas fa-clock text-toyota-red mt-1"></i>
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-500 mb-1">Open Today</p>
                      <p className="text-sm font-bold">10:00 AM — 07:30 PM</p>
                    </div>
                 </div>
               </div>
               <div className="mt-10">
                 <a href="https://maps.google.com" className="w-full bg-white text-slate-900 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-toyota-red hover:text-white transition-all">
                   <i className="fas fa-directions"></i>
                   <span>Get Directions</span>
                 </a>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
