import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Facilities from './components/Facilities';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="min-h-screen relative overflow-hidden transition-colors duration-500">
        {/* Enhanced Background with Glassmorphism */}
        <div className="fixed inset-0 -z-20">
          {/* Base Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950 transition-colors duration-500" />
          
          {/* Animated Floating Orbs */}
          <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-gradient-to-r from-sky-200/60 to-blue-300/40 dark:from-sky-400/20 dark:to-blue-500/15 blur-3xl animate-float transition-colors duration-1000" />
          <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-gradient-to-l from-indigo-200/50 to-purple-300/30 dark:from-indigo-400/15 dark:to-purple-500/10 blur-3xl animate-float transition-colors duration-1000" style={{ animationDelay: '2s' }} />
          <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-gradient-to-tr from-emerald-200/40 to-teal-300/30 dark:from-emerald-400/15 dark:to-teal-500/10 blur-3xl animate-float transition-colors duration-1000" style={{ animationDelay: '4s' }} />
          <div className="absolute top-1/2 right-1/4 h-64 w-64 rounded-full bg-gradient-to-br from-pink-200/30 to-rose-300/20 dark:from-pink-400/10 dark:to-rose-500/8 blur-3xl animate-float transition-colors duration-1000" style={{ animationDelay: '6s' }} />
          <div className="absolute bottom-1/4 left-1/3 h-56 w-56 rounded-full bg-gradient-to-tl from-yellow-200/30 to-amber-300/20 dark:from-yellow-400/10 dark:to-amber-500/8 blur-3xl animate-float transition-colors duration-1000" style={{ animationDelay: '8s' }} />
          
          {/* Subtle Mesh Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-white/10 dark:from-slate-900/20 dark:via-transparent dark:to-slate-900/10 transition-colors duration-1000" />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <Navbar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
          <Hero />
          <About />
          <Facilities />
          <Gallery />
          <Location />
          <Reviews />
          <Contact />
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
