
import React, { useState } from 'react';
import { EnquiryFormData, PurchaseTimeline } from '../types';
import { CAR_MODELS } from '../constants';

const EnquiryForm: React.FC = () => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    email: '',
    mobile: '',
    model: '',
    location: 'Lajpatnagar Showroom',
    finance_required: '',
    exchange_required: '',
    buying_timeline: '',
    agreed: true
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-200">
          <i className="fas fa-check text-2xl text-white"></i>
        </div>
        <h3 className="text-xl font-black text-slate-900 mb-2">Success!</h3>
        <p className="text-slate-500 text-sm">Our expert will call you shortly.</p>
        <button onClick={() => setIsSuccess(false)} className="mt-4 text-xs font-black uppercase tracking-widest text-toyota-red">Go Back</button>
      </div>
    );
  }

  const inputStyle = "w-full px-6 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-toyota-red/10 focus:border-toyota-red outline-none transition-all text-sm font-medium placeholder:text-slate-300";
  const labelStyle = "block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelStyle}>Name</label>
          <input type="text" name="name" required placeholder="Full Name" className={inputStyle} value={formData.name} onChange={handleChange} />
        </div>
        <div>
          <label className={labelStyle}>Phone</label>
          <input type="tel" name="mobile" pattern="[0-9]{10}" required placeholder="10-digit number" className={inputStyle} value={formData.mobile} onChange={handleChange} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelStyle}>Select Car</label>
          <select name="model" required className={inputStyle} value={formData.model} onChange={handleChange}>
            <option value="">Choose Model</option>
            {CAR_MODELS.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
          </select>
        </div>
        <div>
          <label className={labelStyle}>Timeline</label>
          <select name="buying_timeline" required className={inputStyle} value={formData.buying_timeline} onChange={handleChange}>
            <option value="">How soon?</option>
            {Object.values(PurchaseTimeline).map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full bg-toyota-red hover:bg-red-700 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2"
      >
        {isSubmitting ? <i className="fas fa-circle-notch fa-spin"></i> : <span>Send Enquiry</span>}
      </button>

      <div className="flex items-center space-x-2 px-2">
        <input type="checkbox" name="agreed" checked={formData.agreed} onChange={handleChange} className="accent-toyota-red" required />
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">I agree to the terms and privacy policy of Galaxy Toyota.</span>
      </div>
    </form>
  );
};

export default EnquiryForm;
