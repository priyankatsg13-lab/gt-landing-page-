
import React, { useState, useRef, useEffect } from 'react';

interface ThreeSixtyViewerProps {
  images: string[];
  carName: string;
}

const ThreeSixtyViewer: React.FC<ThreeSixtyViewerProps> = ({ images, carName }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const sensitivity = 15; // Pixels of drag per frame change

  const handleStart = (clientX: number) => {
    setIsDragging(true);
    startX.current = clientX;
  };

  const handleMove = (clientX: number) => {
    if (!isDragging) return;
    const diff = clientX - startX.current;
    if (Math.abs(diff) > sensitivity) {
      const direction = diff > 0 ? -1 : 1;
      setCurrentIndex((prev) => (prev + direction + images.length) % images.length);
      startX.current = clientX;
    }
  };

  const handleEnd = () => setIsDragging(false);

  useEffect(() => {
    const onGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', onGlobalMouseUp);
    return () => window.removeEventListener('mouseup', onGlobalMouseUp);
  }, []);

  return (
    <div className="flex flex-col items-center p-4">
      <div 
        className="relative w-full aspect-[16/9] bg-slate-50 rounded-[2.5rem] overflow-hidden cursor-grab active:cursor-grabbing border border-slate-100 shadow-inner group"
        onMouseDown={(e) => handleStart(e.clientX)}
        onMouseMove={(e) => handleMove(e.clientX)}
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={handleEnd}
      >
        <img 
          src={images[currentIndex]} 
          alt={`${carName} 360 view`} 
          className="w-full h-full object-contain pointer-events-none select-none"
        />
        
        {/* Interaction overlay */}
        <div className="absolute inset-x-0 bottom-6 flex flex-col items-center pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200 shadow-sm">
            <i className="fas fa-hand-pointer text-toyota-red animate-bounce-x"></i>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Drag to Rotate</span>
          </div>
        </div>

        {/* Progress dots */}
        <div className="absolute top-6 right-6 flex space-x-1">
          {images.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-4 bg-toyota-red' : 'w-1 bg-slate-200'}`}></div>
          ))}
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{carName}</h3>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">360° Interactive Experience</p>
      </div>

      <style>{`
        @keyframes bounce-x {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(10px); }
        }
        .animate-bounce-x {
          animation: bounce-x 1.5s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default ThreeSixtyViewer;
