import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check local storage for existing consent
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      // Small delay for better UX on initial load
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
    // In a real app, you would initialize analytics scripts here
    console.log('Cookies accepted - Analytics enabled');
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
    console.log('Cookies declined - Analytics disabled');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 pointer-events-none"
        >
          <div className="max-w-6xl mx-auto pointer-events-auto">
            <div className="bg-slate-900/90 backdrop-blur-xl border border-purple-500/30 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.6)] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
              
              {/* Background Glow */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 opacity-50"></div>
              <div className="absolute -left-10 -top-10 w-40 h-40 bg-purple-600/20 rounded-full blur-[50px] pointer-events-none"></div>

              <div className="flex items-start gap-5 relative z-10">
                <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20 shrink-0 hidden sm:block">
                  <Cookie className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Cookie className="w-5 h-5 text-purple-400 sm:hidden" />
                    <h3 className="text-white font-bold text-lg brand-font">Cookie Preferences</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                    We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. 
                    By clicking "Accept", you consent to our use of cookies as described in our Cookie Policy.
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 w-full md:w-auto relative z-10">
                <button
                  onClick={handleDecline}
                  className="flex-1 md:flex-none px-6 py-3 rounded-full border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-all font-medium text-sm hover:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500"
                >
                  Decline
                </button>
                <button
                  onClick={handleAccept}
                  className="flex-1 md:flex-none px-8 py-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-900/20 transition-all transform hover:scale-105 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;