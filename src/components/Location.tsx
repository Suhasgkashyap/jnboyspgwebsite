import { MapPin, Navigation, Map } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-10 left-10 h-32 w-32 rounded-full bg-gradient-to-br from-red-200/30 to-pink-300/20 blur-2xl animate-float" />
        <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-gradient-to-tr from-orange-200/30 to-yellow-300/20 blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center px-6 py-3 rounded-full backdrop-blur-xl bg-gradient-to-r from-white/80 to-red-50/90 dark:from-slate-800/80 dark:to-slate-700/90 border border-white/30 dark:border-slate-600/30 shadow-lg mb-6">
            <Map className="w-5 h-5 text-red-500 mr-2" />
            <span className="text-slate-700 dark:text-slate-200 font-semibold">Our Location</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent mb-4">
            Find Us Here
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-400 to-orange-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Conveniently located in the heart of Shivamogga with easy access to colleges and amenities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Address Card */}
          <div className="p-8 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/80 to-white/60 dark:from-slate-800/80 dark:to-slate-700/60 border border-white/30 dark:border-slate-600/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up">
            <div className="flex items-start space-x-6 mb-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-lg">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Address</h3>
                <div className="space-y-2 text-slate-700 dark:text-slate-300 leading-relaxed">
                  <p className="font-semibold text-lg">J.N Hostel for Boys</p>
                  <p>Near Banashankari Temple</p>
                  <p>Bapuji Nagar, Shivamogga - 577201</p>
                  <p>Karnataka, India</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/30 dark:border-slate-600/30 pt-6">
              <div className="mb-6">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">Google Maps Code:</p>
                <p className="text-lg font-mono bg-slate-100/80 dark:bg-slate-700/80 px-4 py-2 rounded-xl border border-slate-200/50 dark:border-slate-600/50 text-slate-900 dark:text-slate-100">
                  WHPH+CW Shivamogga, Karnataka
                </p>
              </div>
              
              <a
                href="https://www.google.com/maps/search/?api=1&query=WHPH+CW+Shivamogga+Karnataka"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center px-8 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-red-500 to-orange-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 border border-white/20"
              >
                <Navigation className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                Get Directions
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </div>
          </div>

          {/* Map Container */}
          <div className="relative animate-scale-in">
            <div className="relative p-2 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/60 to-white/40 border border-white/30 shadow-2xl">
              {/* Glow Effect */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-red-300/20 via-orange-300/15 to-yellow-300/20 blur-xl opacity-50" />
              
              <div className="relative rounded-3xl overflow-hidden h-[400px] bg-slate-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3868.8441234567!2d75.579!3d13.929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDU1JzQ0LjQiTiA3NcKwMzQnNDQuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="J N Boys PG Location"
                  className="rounded-2xl"
                ></iframe>
                
                {/* Map Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-white/5 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
