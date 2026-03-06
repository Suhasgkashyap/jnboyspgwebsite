import { Home, MapPin, Phone, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative backdrop-blur-2xl bg-gradient-to-br from-slate-900/95 to-slate-800/98 border-t border-white/10 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-10 left-10 h-32 w-32 rounded-full bg-gradient-to-br from-sky-400/20 to-blue-500/10 blur-2xl" />
        <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-gradient-to-tr from-purple-400/20 to-indigo-500/10 blur-2xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 shadow-lg">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent tracking-tight">
                J N Boys PG
              </span>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Comfortable and affordable PG accommodation for students and professionals in Shivamogga with modern amenities and a homely atmosphere.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center text-slate-300 hover:text-sky-400 transition-all duration-300"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-red-400 to-orange-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="text-slate-300 text-sm leading-relaxed">
                  Near Banashankari Temple, Bapuji Nagar, Shivamogga, Karnataka - 577201
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <a 
                  href="tel:+919900510460" 
                  className="text-slate-300 hover:text-green-400 transition-colors duration-300"
                >
                  +91 99005 10460
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Location</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10">
                <p className="text-slate-300 mb-2 text-sm">Google Maps Code:</p>
                <p className="font-mono text-sky-400 text-sm bg-slate-800/50 px-3 py-2 rounded-lg">
                  WHPH+CW Shivamogga, Karnataka
                </p>
              </div>
              
              <a
                href="https://www.google.com/maps/search/?api=1&query=WHPH+CW+Shivamogga+Karnataka"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center px-6 py-3 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-red-500/80 to-orange-600/80 border border-white/20 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm"
              >
                <MapPin className="w-4 h-4 mr-2 group-hover:bounce transition-transform duration-300" />
                View on Google Maps
                <ExternalLink className="w-4 h-4 ml-2 opacity-70" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm">
              © {currentYear} J N Boys PG | Shivamogga. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-slate-400">
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
