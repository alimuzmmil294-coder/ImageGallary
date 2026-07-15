import React, { useState } from "react";
import MyImage from "./assets/Images/muzammil pasport size.jpg";
import Bell from "./assets/Images/bell.png"; // Kept in imports in case you want to use it later
import Hassan from "./assets/Images/Hassan.png";

const ImageGallery = () => {
  const [hoveredMuzammil, setHoveredMuzammil] = useState(false);
  const [hoveredHassan, setHoveredHassan] = useState(false);

  // Data mapping to avoid repetitive JSX
  const muzammilImages = [MyImage, MyImage, MyImage];
  const hassanImages = [Hassan, Hassan, Hassan];

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 flex flex-col justify-between py-16 px-4 md:px-8 selection:bg-teal-500 selection:text-slate-950">
      <div className="max-w-4xl mx-auto w-full space-y-12 flex-grow flex flex-col justify-center">
        
        {/* Header Section */}
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-teal-400 font-semibold">Interactive Gallery</span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Dynamic Visual Showcase
          </h1>
          <p className="text-sm text-slate-400">
            Hover over the names below to reveal the respective galleries
          </p>
        </div>

        {/* Image Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-6">
          
          {/* Muzammil Gallery Container */}
          <div className="space-y-4 bg-slate-800/40 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
            <h3 className="text-sm font-semibold tracking-wide text-slate-400 text-center uppercase">Muzammil's Row</h3>
            <div className="flex justify-center gap-4">
              {muzammilImages.map((src, index) => (
                <div key={index} className="overflow-hidden rounded-xl bg-slate-800 aspect-square w-24 h-24 md:w-28 md:h-28 border border-slate-700 shadow-md">
                  <img
                    className={`w-full h-full object-cover transition-all duration-700 ease-out transform ${
                      hoveredMuzammil 
                        ? "opacity-100 scale-105 filter grayscale-0" 
                        : "opacity-20 scale-100 filter grayscale"
                    }`}
                    src={src}
                    alt="Muzammil"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Hassan Gallery Container */}
          <div className="space-y-4 bg-slate-800/40 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
            <h3 className="text-sm font-semibold tracking-wide text-slate-400 text-center uppercase">Hassan's Row</h3>
            <div className="flex justify-center gap-4">
              {hassanImages.map((src, index) => (
                <div key={index} className="overflow-hidden rounded-xl bg-slate-800 aspect-square w-24 h-24 md:w-28 md:h-28 border border-slate-700 shadow-md">
                  <img
                    className={`w-full h-full object-cover transition-all duration-700 ease-out transform ${
                      hoveredHassan 
                        ? "opacity-100 scale-105 filter grayscale-0" 
                        : "opacity-20 scale-100 filter grayscale"
                    }`}
                    src={src}
                    alt="Hassan"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Hover Controls (Interaction Panel) */}
        <div className="bg-slate-850 border border-slate-800 rounded-2xl p-8 max-w-md mx-auto w-full shadow-xl">
          <div className="flex flex-col gap-4">
            
            {/* Control Item: Muzammil */}
            <button
              onMouseEnter={() => setHoveredMuzammil(true)}
              onMouseLeave={() => setHoveredMuzammil(false)}
              className={`py-3 px-6 rounded-xl border text-center transition-all duration-300 font-medium ${
                hoveredMuzammil 
                  ? "bg-teal-500/10 border-teal-500 text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.1)]" 
                  : "bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-600"
              }`}
            >
              Muzammil Ali
            </button>

            {/* Control Item: Hassan */}
            <button
              onMouseEnter={() => setHoveredHassan(true)}
              onMouseLeave={() => setHoveredHassan(false)}
              className={`py-3 px-6 rounded-xl border text-center transition-all duration-300 font-medium ${
                hoveredHassan 
                  ? "bg-teal-500/10 border-teal-500 text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.1)]" 
                  : "bg-slate-800/50 border-slate-700 text-slate-300 hover:border-slate-600"
              }`}
            >
              Hassan Ali Khan
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ImageGallery;