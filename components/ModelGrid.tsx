
import React, { useState } from 'react';
import { CAR_MODELS } from '../constants';
import Modal from './Modal';
import ThreeSixtyViewer from './ThreeSixtyViewer';
import { CarModel } from '../types';

interface ModelGridProps {
  onActionClick: () => void;
}

const ModelGrid: React.FC<ModelGridProps> = ({ onActionClick }) => {
  const [selected360Car, setSelected360Car] = useState<CarModel | null>(null);

  const open360 = (car: CarModel) => {
    setSelected360Car(car);
  };

  const close360 = () => {
    setSelected360Car(null);
  };

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {CAR_MODELS.map((car) => (
          <div 
            key={car.id} 
            className="group relative bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
              <img 
                src={car.image} 
                alt={car.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              
              <div className="absolute top-3 right-3 flex flex-col items-end space-y-2">
                <span className="bg-slate-900/10 backdrop-blur px-2 py-1 rounded-lg text-[8px] font-black uppercase text-slate-900">
                  {car.category}
                </span>
                
                {car.threeSixtyImages && (
                  <button 
                    onClick={() => open360(car)}
                    className="bg-white/90 backdrop-blur-md p-2 rounded-full text-toyota-red shadow-lg hover:bg-toyota-red hover:text-white transition-all transform hover:rotate-12"
                    title="Interactive 360 View"
                  >
                    <i className="fas fa-arrows-spin text-sm"></i>
                  </button>
                )}
              </div>
            </div>
            
            <div className="p-4 md:p-6 flex-grow flex flex-col">
              <div className="mb-4">
                <h3 className="text-sm md:text-lg font-black text-slate-900 uppercase leading-none mb-1 tracking-tight group-hover:text-toyota-red transition-colors">
                  {car.name}
                </h3>
                <p className="text-toyota-red font-extrabold text-xs md:text-base">
                  {car.price}
                </p>
              </div>
              
              <div className="flex gap-2 mt-auto">
                <button 
                  onClick={onActionClick}
                  className="flex-1 bg-slate-50 text-slate-900 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-toyota-red hover:text-white transition-all transform active:scale-95"
                >
                  Learn More
                </button>
                <button 
                  onClick={() => open360(car)}
                  className="w-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center hover:bg-toyota-red transition-colors group-hover:shadow-lg shadow-red-200"
                  title="360 View"
                >
                  <i className="fas fa-vr-cardboard"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={!!selected360Car} onClose={close360}>
        {selected360Car && (
          <ThreeSixtyViewer 
            images={selected360Car.threeSixtyImages || []} 
            carName={selected360Car.name} 
          />
        )}
      </Modal>
    </>
  );
};

export default ModelGrid;
