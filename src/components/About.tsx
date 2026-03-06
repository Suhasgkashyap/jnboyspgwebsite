import { Users, Shield, Home, Star } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-20 right-10 h-40 w-40 rounded-full bg-gradient-to-br from-blue-200/40 to-indigo-300/30 blur-2xl animate-float" />
        <div className="absolute bottom-20 left-10 h-32 w-32 rounded-full bg-gradient-to-tr from-emerald-200/40 to-teal-300/30 blur-2xl animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center px-6 py-3 rounded-full backdrop-blur-xl bg-gradient-to-r from-white/80 to-sky-50/90 dark:from-slate-800/80 dark:to-slate-700/90 border border-white/30 dark:border-slate-600/30 shadow-lg mb-6">
            <Star className="w-5 h-5 text-sky-500 mr-2" />
            <span className="text-slate-700 dark:text-slate-200 font-semibold">About Our PG</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent mb-4">
            About J N Boys PG
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="animate-slide-up">
            <div className="relative">
              {/* Glass Card Container */}
              <div className="relative p-2 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/60 to-white/40 border border-white/30 shadow-2xl">
                {/* Glow Effect */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-300/20 via-teal-300/15 to-sky-300/20 blur-xl opacity-50" />
                
                <div className="relative rounded-3xl overflow-hidden">
                  <img
                    src="/images/jn-boys-pg-entrance-gate.jpeg"
                    alt="J N Boys PG - Room Interior"
                    className="w-full h-[400px] object-cover"
                    onError={(e) => {
                      console.log('Image failed to load:', e.currentTarget.src);
                      e.currentTarget.src = 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800';
                    }}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/5" />
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-6">
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                J N Boys PG (J.N Hostel for Boys) is located near Banashankari Temple in Bapuji Nagar, Shivamogga. We provide comfortable and affordable accommodation with well-furnished rooms featuring bunk beds and individual storage facilities.
              </p>

              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Our hostel features spacious rooms with proper ventilation, clean bathroom facilities, and a peaceful environment perfect for students and working professionals. Each room is equipped with storage lockers and comfortable bedding.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              <div className="group p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/80 to-blue-50/60 dark:from-slate-800/80 dark:to-blue-900/30 border border-white/30 dark:border-slate-600/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white mb-4 group-hover:rotate-12 transition-transform duration-300">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Student Friendly</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">Perfect environment for focused studies</p>
              </div>

              <div className="group p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/80 to-emerald-50/60 dark:from-slate-800/80 dark:to-emerald-900/30 border border-white/30 dark:border-slate-600/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white mb-4 group-hover:rotate-12 transition-transform duration-300">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Safe & Secure</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">24/7 security and CCTV monitoring</p>
              </div>

              <div className="group p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/80 to-orange-50/60 dark:from-slate-800/80 dark:to-orange-900/30 border border-white/30 dark:border-slate-600/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white mb-4 group-hover:rotate-12 transition-transform duration-300">
                  <Home className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Homely Atmosphere</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">Comfortable and welcoming environment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
