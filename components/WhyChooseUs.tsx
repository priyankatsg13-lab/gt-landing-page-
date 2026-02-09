
import React from 'react';

const WhyChooseUs: React.FC = () => {
  const items = [
    { title: "25+ Yrs Legacy", val: "Trust", icon: "fa-award" },
    { title: "5 Service Hubs", val: "Network", icon: "fa-map-marked-alt" },
    { title: "Express Deliver", val: "Speed", icon: "fa-shipping-fast" },
    { title: "VIP Financing", val: "Finance", icon: "fa-coins" }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <h3 className="text-4xl md:text-5xl font-black mb-8 uppercase tracking-tighter leading-none">
          THE GALAXY <br/><span className="text-toyota-red">ADVANTAGE</span>
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {items.map((it, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-[2rem] p-6 hover:bg-white/10 transition-colors">
              <i className={`fas ${it.icon} text-toyota-red mb-4 text-xl`}></i>
              <p className="text-white text-lg font-black leading-tight mb-1">{it.title}</p>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">{it.val}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative">
        <div className="bg-white rounded-[3rem] p-8 md:p-12 text-slate-900 shadow-2xl">
          <h4 className="text-2xl font-black mb-6 uppercase tracking-tighter">Quick Connect</h4>
          <p className="text-slate-500 font-medium text-sm mb-8">Need instant help? Talk to our relationship manager at Lajpat Nagar now.</p>
          <a href="tel:+919582940202" className="flex items-center justify-between bg-slate-100 p-5 rounded-2xl hover:bg-toyota-red hover:text-white transition-all group">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-toyota-red group-hover:scale-110 transition-transform">
                <i className="fas fa-phone-alt"></i>
              </div>
              <span className="font-black text-lg">+91 9582940202</span>
            </div>
            <i className="fas fa-arrow-right opacity-0 group-hover:opacity-100 transition-opacity"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
