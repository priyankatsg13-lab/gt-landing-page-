
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EnquiryForm from './components/EnquiryForm';
import ModelGrid from './components/ModelGrid';
import WhyChooseUs from './components/WhyChooseUs';
import ExperienceSection from './components/ExperienceSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';
import Modal from './components/Modal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openEnquiry = () => setIsModalOpen(true);
  const closeEnquiry = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F3F5] text-slate-900 selection:bg-toyota-red selection:text-white">
      <Navbar scrolled={scrolled} onEnquireClick={openEnquiry} />
      
      <main className="flex-grow pt-4">
        <Hero onEnquireClick={openEnquiry} />
        
        <section id="models" className="py-12">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-white">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div className="max-w-xl">
                  <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter uppercase leading-none">
                    Lajpat Nagar <br/> <span className="text-toyota-red">Exclusive Fleet</span>
                  </h2>
                  <p className="text-slate-500 font-medium text-sm">
                    Premium inventory updated daily. Visit us for a personalized walk-through of these masterpieces.
                  </p>
                </div>
                <div className="flex space-x-2">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100">
                    <i className="fas fa-filter text-slate-400 text-sm"></i>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100">
                    <i className="fas fa-sort text-slate-400 text-sm"></i>
                  </div>
                </div>
              </div>
              <ModelGrid onActionClick={openEnquiry} />
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-toyota-red rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
              <WhyChooseUs />
            </div>
          </div>
        </section>

        <ExperienceSection />

        <section id="enquire" className="py-12">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl border border-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-toyota-red"></div>
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
                <div className="lg:col-span-2">
                  <span className="text-toyota-red font-black text-xs uppercase tracking-[0.3em] block mb-4">Lead The Way</span>
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 uppercase leading-none tracking-tighter">
                    Ready to <br/><span className="text-outline text-transparent">Start Your</span> <br/> Journey?
                  </h2>
                  <p className="text-slate-500 mb-8 font-medium">
                    Our luxury consultants are here to guide you through the seamless Toyota acquisition process.
                  </p>
                  <div className="space-y-4">
                    {["Instant Finance Approval", "Paperless Documentation", "Hassle-free Exchange"].map((text, i) => (
                      <div key={i} className="flex items-center space-x-3">
                         <div className="w-6 h-6 rounded-full bg-toyota-red/10 flex items-center justify-center">
                            <i className="fas fa-check text-toyota-red text-[10px]"></i>
                         </div>
                         <span className="text-sm font-bold text-slate-700">{text}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-3">
                   <div className="bg-slate-50 p-6 md:p-10 rounded-[2.5rem] border border-slate-100">
                     <EnquiryForm />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <LocationSection />
      </main>

      <Footer />
      <StickyCTA onEnquireClick={openEnquiry} />

      <Modal isOpen={isModalOpen} onClose={closeEnquiry}>
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black mb-2 text-slate-900 uppercase tracking-tighter">VIP Enquiry</h2>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Galaxy Toyota Lajpat Nagar</p>
          </div>
          <EnquiryForm />
        </div>
      </Modal>
    </div>
  );
};

export default App;
