import { useState } from 'react';
import { Phone, MessageCircle, Send, User, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', phone: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-10 right-10 h-40 w-40 rounded-full bg-gradient-to-br from-green-200/30 to-emerald-300/20 blur-2xl animate-float" />
        <div className="absolute bottom-10 left-10 h-36 w-36 rounded-full bg-gradient-to-tr from-blue-200/30 to-sky-300/20 blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center px-6 py-3 rounded-full backdrop-blur-xl bg-gradient-to-r from-white/80 to-green-50/90 dark:from-slate-800/80 dark:to-slate-700/90 border border-white/30 dark:border-slate-600/30 shadow-lg mb-6">
            <MessageSquare className="w-5 h-5 text-green-500 mr-2" />
            <span className="text-slate-700 dark:text-slate-200 font-semibold">Get In Touch</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent mb-4">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-emerald-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6 animate-slide-up">
            <div className="p-8 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/80 to-white/60 dark:from-slate-800/80 dark:to-slate-700/60 border border-white/30 dark:border-slate-600/30 shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Contact Information</h3>

              <div className="space-y-6">
                {/* Owner Info */}
                <div className="group p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/60 to-slate-50/80 dark:from-slate-700/60 dark:to-slate-600/80 border border-white/40 dark:border-slate-600/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-sky-300 font-bold text-lg">PR</span>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 font-semibold">Owner</p>
                      <p className="font-bold text-slate-900 dark:text-white text-lg">Praveen</p>
                      <p className="text-slate-600 dark:text-slate-300 font-medium">+91 99005 10460</p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href="tel:+919900510460"
                  className="group flex items-center space-x-4 p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-sky-50/80 to-blue-50/60 border border-white/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:rotate-12 transition-transform duration-300">
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-sky-700 font-semibold">Call Us</p>
                    <p className="font-bold text-slate-900 text-lg">+91 99005 10460</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919900510460"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center space-x-4 p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-emerald-50/80 to-green-50/60 border border-white/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:rotate-12 transition-transform duration-300">
                    <MessageCircle className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-emerald-700 font-semibold">WhatsApp</p>
                    <p className="font-bold text-emerald-900 text-lg">Chat with us</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/80 to-white/60 dark:from-slate-800/80 dark:to-slate-700/60 border border-white/30 dark:border-slate-600/30 shadow-xl animate-scale-in">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Send a Message</h3>

            {submitted && (
              <div className="mb-6 p-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-emerald-50/90 to-green-50/80 dark:from-emerald-900/50 dark:to-green-900/40 border border-emerald-200/50 dark:border-emerald-700/50 shadow-lg">
                <p className="text-emerald-800 dark:text-emerald-200 font-semibold">
                  ✓ Thank you! We'll get back to you soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                  <User className="w-4 h-4 inline mr-2" />
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-white/90 to-slate-50/80 dark:from-slate-700/90 dark:to-slate-600/80 border border-white/40 dark:border-slate-600/40 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-sky-500/50 focus:border-sky-300 outline-none transition-all duration-300 shadow-lg hover:shadow-xl"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-white/90 to-slate-50/80 dark:from-slate-700/90 dark:to-slate-600/80 border border-white/40 dark:border-slate-600/40 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-sky-500/50 focus:border-sky-300 outline-none transition-all duration-300 shadow-lg hover:shadow-xl"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                  <MessageSquare className="w-4 h-4 inline mr-2" />
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-6 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-white/90 to-slate-50/80 dark:from-slate-700/90 dark:to-slate-600/80 border border-white/40 dark:border-slate-600/40 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-sky-500/50 focus:border-sky-300 outline-none transition-all duration-300 resize-none shadow-lg hover:shadow-xl"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center px-8 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 border border-white/20"
              >
                <Send className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                Send Message
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
