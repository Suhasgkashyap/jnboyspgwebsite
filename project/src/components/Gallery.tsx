import { useState } from 'react';
import { Camera, X, ZoomIn } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    {
      url: '/images/jn-boys-pg-signboard.jpeg',
      title: 'J.N Hostel for Boys - Main Signboard',
    },
    {
      url: '/images/jn-boys-pg-room-interior-1.jpeg',
      title: 'Room Interior with Bunk Beds',
    },
    {
      url: '/images/jn-boys-pg-room-interior-2.jpeg',
      title: 'Spacious Room with Storage',
    },
    {
      url: '/images/jn-boys-pg-bathroom.jpeg',
      title: 'Clean Bathroom Facilities',
    },
    {
      url: '/images/jn-boys-pg-entrance-gate.jpeg',
      title: 'Main Entrance Gate',
    },
    {
      url: '/images/jn-boys-pg-corridor-view.jpeg',
      title: 'Room Corridor',
    },
    {
      url: '/images/jn-boys-pg-courtyard-view.jpeg',
      title: 'Courtyard Area',
    },
    {
      url: '/images/jn-boys-pg-side-corridor.jpeg',
      title: 'Side Corridor with Rooms',
    },
    {
      url: '/images/jn-boys-pg-building-exterior.jpeg',
      title: 'Building Exterior View',
    },
  ];

  return (
    <section id="gallery" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-20 left-20 h-36 w-36 rounded-full bg-gradient-to-br from-pink-200/30 to-rose-300/20 blur-2xl animate-float" />
        <div className="absolute bottom-20 right-20 h-44 w-44 rounded-full bg-gradient-to-tr from-violet-200/30 to-purple-300/20 blur-2xl animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center px-6 py-3 rounded-full backdrop-blur-xl bg-gradient-to-r from-white/80 to-purple-50/90 dark:from-slate-800/80 dark:to-slate-700/90 border border-white/30 dark:border-slate-600/30 shadow-lg mb-6">
            <Camera className="w-5 h-5 text-purple-500 mr-2" />
            <span className="text-slate-700 dark:text-slate-200 font-semibold">Photo Gallery</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent mb-4">
            Virtual Tour
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Take a virtual tour of our facilities and rooms to see what makes us special
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedImage(image.url)}
            >
              {/* Glass Container */}
              <div className="relative p-2 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/60 to-white/40 border border-white/30 shadow-lg group-hover:shadow-2xl transition-all duration-300">
                {/* Glow Effect */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-300/20 via-pink-300/15 to-blue-300/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      console.log('Gallery image failed to load:', e.currentTarget.src);
                      // Fallback to a placeholder if the real image fails
                      const fallbacks = [
                        'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600',
                        'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=600',
                        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=600',
                        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600'
                      ];
                      e.currentTarget.src = fallbacks[index % fallbacks.length];
                    }}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {/* Zoom Icon */}
                    <div className="absolute top-4 right-4">
                      <div className="p-2 rounded-full backdrop-blur-xl bg-white/20 border border-white/30">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    
                    {/* Title */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="text-white font-semibold text-lg drop-shadow-lg">
                        {image.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full">
              {/* Close Button */}
              <button
                className="absolute -top-12 right-0 p-2 rounded-full backdrop-blur-xl bg-white/20 border border-white/30 text-white hover:bg-white/30 transition-all duration-300 z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(null);
                }}
              >
                <X className="w-6 h-6" />
              </button>
              
              {/* Image Container */}
              <div className="relative p-2 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/20 to-white/10 border border-white/30 shadow-2xl">
                <img
                  src={selectedImage}
                  alt="Full size"
                  className="w-full h-auto rounded-2xl"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
