
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <img src="https://www.galaxytoyota.in/public/storage/546/logo1.png" alt="Galaxy Toyota" className="h-12 brightness-0 invert" />
            <p className="text-slate-400 text-sm leading-relaxed">
              Leading authorized Toyota car dealers in Delhi & NCR since 1996. Committed to delivering perfection and customer delight in every interaction.
            </p>
            <div className="flex space-x-4">
              {['facebook-f', 'instagram', 'twitter', 'linkedin-in'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-toyota-red transition-all">
                  <i className={`fab fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase mb-8 tracking-widest">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#models" className="hover:text-toyota-red transition-colors">Car Models</a></li>
              <li><a href="#experience" className="hover:text-toyota-red transition-colors">Experience Center</a></li>
              <li><a href="#location" className="hover:text-toyota-red transition-colors">Our Showrooms</a></li>
              <li><a href="#enquire" className="hover:text-toyota-red transition-colors">Book Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase mb-8 tracking-widest">Support</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#" className="hover:text-toyota-red transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-toyota-red transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-toyota-red transition-colors">Disclaimer</a></li>
              <li><a href="#" className="hover:text-toyota-red transition-colors">Sitemap</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase mb-8 tracking-widest">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-slate-400">
                <i className="fas fa-phone-alt text-toyota-red"></i>
                <a href="tel:+919582940202" className="hover:text-white transition-colors">+91 9582940202</a>
              </div>
              <div className="flex items-center space-x-3 text-slate-400">
                <i className="fas fa-envelope text-toyota-red"></i>
                <a href="mailto:info@galaxytoyota.in" className="hover:text-white transition-colors">info@galaxytoyota.in</a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs font-bold uppercase tracking-widest gap-4">
          <p>&copy; 2025 Galaxy Toyota. All Rights Reserved.</p>
          <p>Powered by Galaxy Digital</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
