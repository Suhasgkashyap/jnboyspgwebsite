import { MapPin, Phone, Eye, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-20 md:pt-24 overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-20 top-10 h-60 w-60 rounded-full bg-gradient-to-r from-sky-200/60 to-blue-300/40 blur-3xl animate-float" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-gradient-to-l from-indigo-200/50 to-purple-300/30 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-gradient-to-br from-emerald-200/30 to-teal-300/20 blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up space-y-8">
            {/* Rating Badge */}
            <div className="inline-flex items-center px-6 py-3 rounded-full backdrop-blur-xl bg-gradient-to-r from-white/80 to-sky-50/90 dark:from-slate-800/80 dark:to-slate-700/90 border border-white/30 dark:border-slate-600/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="flex items-center space-x-2">
                <span className="text-yellow-400 text-lg">⭐⭐⭐⭐⭐</span>
                <span className="text-slate-700 dark:text-slate-200 font-semibold">5.0 Rating</span>
                <Sparkles className="w-4 h-4 text-sky-500 ml-1" />
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-white dark:via-slate-100 dark:to-white bg-clip-text text-transparent">
                  J N Boys PG
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl font-medium bg-gradient-to-r from-slate-700 to-slate-600 dark:from-slate-300 dark:to-slate-200 bg-clip-text text-transparent">
                Comfortable and Affordable PG for Students in Shivamogga
              </p>
            </div>

            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Your home away from home. Safe, clean, and budget-friendly accommodation for students and working
              professionals with modern amenities.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#gallery"
                className="group inline-flex items-center px-8 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 border border-white/20"
              >
                <Eye className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                View Rooms
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center px-8 py-4 rounded-2xl backdrop-blur-xl bg-white/80 dark:bg-slate-800/80 border border-white/30 dark:border-slate-600/30 text-slate-700 dark:text-slate-200 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              >
                <Phone className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                Contact Us
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=WHPH+CW+Shivamogga+Karnataka"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center px-8 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-emerald-50/80 to-teal-50/80 dark:from-emerald-900/50 dark:to-teal-900/50 border border-white/30 dark:border-slate-600/30 text-slate-700 dark:text-slate-200 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              >
                <MapPin className="w-5 h-5 mr-2 group-hover:bounce transition-transform duration-300" />
                Get Directions
              </a>
            </div>
          </div>

          {/* Enhanced Image Section */}
          <div className="animate-scale-in">
            <div className="relative max-w-xl mx-auto">
              {/* Floating Glass Card */}
              <div className="relative p-2 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/60 to-white/40 border border-white/30 shadow-2xl animate-float">
                {/* Glow Effect */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-300/30 via-blue-300/20 to-indigo-300/30 blur-xl opacity-60" />
                
                {/* Image Container */}
                <div className="relative rounded-3xl overflow-hidden">
                  <img
                    src="/images/jn-boys-pg-signboard.jpeg"
                    alt="J N Boys PG - Main Signboard"
                    className="w-full h-[400px] object-cover"
                    onError={(e) => {
                      console.log('Image failed to load:', e.currentTarget.src);
                      e.currentTarget.src = 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800';
                    }}
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/10" />
                  
                  {/* Floating Info Badge */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="backdrop-blur-xl bg-white/90 dark:bg-slate-800/90 rounded-2xl p-4 border border-white/30 dark:border-slate-600/30 shadow-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">J.N Hostel for Boys</p>
                          <p className="text-xs text-slate-600 dark:text-slate-300">Near Banashankari Temple</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span className="text-yellow-400">⭐</span>
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">5.0</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
