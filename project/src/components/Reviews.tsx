import { Star, User, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: 'Suhas G Kashyap',
      rating: 5,
      text: 'A good PG accommodation for boys in Shivamogga. The facilities are decent and the rooms are spacious. It is a suitable place for students and working professionals who need a peaceful place to stay.',
      date: 'Few months ago',
    },
    {
      name: 'Chandan TM',
      rating: 5,
      text: 'JN Boys PG is a very comfortable and affordable place for students. The rooms are clean and well maintained. The location in Bapuji Nagar is convenient and close to important areas in Shivamogga. The environment is friendly and safe for students.',
      date: 'Few months ago',
    },
  ];

  return (
    <section id="reviews" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 h-36 w-36 rounded-full bg-gradient-to-br from-yellow-200/40 to-amber-300/30 blur-2xl animate-float" />
        <div className="absolute bottom-20 left-20 h-32 w-32 rounded-full bg-gradient-to-tr from-orange-200/40 to-red-300/30 blur-2xl animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center px-6 py-3 rounded-full backdrop-blur-xl bg-gradient-to-r from-white/80 to-yellow-50/90 dark:from-slate-800/80 dark:to-slate-700/90 border border-white/30 dark:border-slate-600/30 shadow-lg mb-6">
            <Quote className="w-5 h-5 text-yellow-500 mr-2" />
            <span className="text-slate-700 dark:text-slate-200 font-semibold">Testimonials</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent mb-6">
            What Our Residents Say
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full mb-8"></div>
          
          {/* Rating Display */}
          <div className="inline-flex items-center space-x-4 px-8 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-white/80 to-yellow-50/80 dark:from-slate-800/80 dark:to-slate-700/80 border border-white/30 dark:border-slate-600/30 shadow-lg">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">5.0</span>
            <span className="text-slate-600 dark:text-slate-300 font-medium">(Based on 3 reviews)</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/80 to-white/60 dark:from-slate-800/80 dark:to-slate-700/60 border border-white/30 dark:border-slate-600/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Glow Effect */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-yellow-300/20 via-orange-300/15 to-amber-300/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <Quote className="w-12 h-12 text-yellow-500" />
              </div>
              
              <div className="relative">
                {/* User Info */}
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mr-4 shadow-lg group-hover:rotate-12 transition-transform duration-300">
                    <User className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-lg">{review.name}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">{review.date}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg italic">
                  "{review.text}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <a
            href="https://www.google.com/maps/search/?api=1&query=WHPH+CW+Shivamogga+Karnataka"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center px-8 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 border border-white/20"
          >
            <Star className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
            Read More Reviews on Google
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
