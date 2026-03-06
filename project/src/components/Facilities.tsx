import {
  Bed,
  Sparkles,
  Users,
  GraduationCap,
  DollarSign,
  MapPin,
  Wind,
  CloudSun,
  Zap
} from 'lucide-react';

export default function Facilities() {
  const facilities = [
    {
      icon: Bed,
      title: 'Spacious Rooms',
      description: 'Well-furnished rooms with ample space for comfortable living',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50/80 to-blue-100/60'
    },
    {
      icon: Sparkles,
      title: 'Clean & Hygienic',
      description: 'Maintained to high standards of cleanliness and hygiene',
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'from-emerald-50/80 to-emerald-100/60'
    },
    {
      icon: Users,
      title: 'Friendly Atmosphere',
      description: 'Safe and welcoming environment for all residents',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50/80 to-purple-100/60'
    },
    {
      icon: GraduationCap,
      title: 'Student Suitable',
      description: 'Perfect for students with study-friendly environment',
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'from-indigo-50/80 to-indigo-100/60'
    },
    {
      icon: DollarSign,
      title: 'Affordable Rent',
      description: 'Budget-friendly pricing for students and professionals',
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50/80 to-green-100/60'
    },
    {
      icon: MapPin,
      title: 'Convenient Location',
      description: 'Located in Bapuji Nagar, easily accessible',
      color: 'from-red-500 to-red-600',
      bgColor: 'from-red-50/80 to-red-100/60'
    },
    {
      icon: Wind,
      title: 'Good Ventilation',
      description: 'Well-ventilated rooms with natural light and fresh air',
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'from-cyan-50/80 to-cyan-100/60'
    },
    {
      icon: CloudSun,
      title: 'Peaceful Environment',
      description: 'Quiet neighborhood ideal for studying and relaxation',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50/80 to-orange-100/60'
    },
  ];

  return (
    <section id="facilities" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-10 left-10 h-32 w-32 rounded-full bg-gradient-to-br from-sky-200/30 to-blue-300/20 blur-2xl animate-float" />
        <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-gradient-to-tr from-purple-200/30 to-indigo-300/20 blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center px-6 py-3 rounded-full backdrop-blur-xl bg-gradient-to-r from-white/80 to-sky-50/90 dark:from-slate-800/80 dark:to-slate-700/90 border border-white/30 dark:border-slate-600/30 shadow-lg mb-6">
            <Zap className="w-5 h-5 text-sky-500 mr-2" />
            <span className="text-slate-700 dark:text-slate-200 font-semibold">Our Facilities</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent mb-4">
            Premium Amenities
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            We provide all the essential amenities to ensure your comfortable and convenient stay
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/80 to-white/60 dark:from-slate-800/80 dark:to-slate-700/60 border border-white/30 dark:border-slate-600/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r ${facility.color} opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`} />
              
              {/* Content */}
              <div className="relative">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${facility.color} text-white mb-4 group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                  <facility.icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-slate-800 dark:group-hover:text-slate-100 transition-colors duration-300">
                  {facility.title}
                </h3>
                
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {facility.description}
                </p>
              </div>

              {/* Hover Background */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${facility.bgColor} dark:from-slate-700/50 dark:to-slate-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
