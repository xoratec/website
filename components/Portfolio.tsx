import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_ITEMS } from '../constants';
import { ExternalLink, Rocket } from 'lucide-react';

const Portfolio: React.FC = () => {
  const handleStartProject = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Focus the name field after a delay to allow scrolling
      setTimeout(() => {
        const nameInput = document.getElementById('name');
        if (nameInput) {
          nameInput.focus();
        }
      }, 800);
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <h2 className="brand-font text-3xl md:text-5xl font-bold mb-2">
              FEATURED <span className="text-purple-500">WORK</span>
            </h2>
            <p className="text-slate-400">Innovations we are bringing to life.</p>
          </motion.div>
          
          {PORTFOLIO_ITEMS.length > 0 && (
            <motion.button 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="mt-4 md:mt-0 px-6 py-2 border border-slate-700 rounded-full text-slate-300 hover:text-white hover:border-purple-500 transition-colors"
            >
              View All Projects
            </motion.button>
          )}
        </div>

        {PORTFOLIO_ITEMS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-6">
            {PORTFOLIO_ITEMS.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`relative group rounded-xl overflow-hidden cursor-pointer ${item.span}`}
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/70 transition-colors duration-300" />
                
                <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                  <span className="text-purple-400 text-xs font-bold tracking-widest uppercase mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                    View Case Study <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", duration: 0.8 }}
            className="flex flex-col items-center justify-center py-20 px-4 bg-slate-900/50 rounded-3xl border border-dashed border-slate-800 text-center relative overflow-hidden group"
          >
             {/* Background pulse effect */}
            <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

            <div className="relative mb-6">
              <div className="absolute inset-0 bg-purple-500 blur-2xl opacity-20 animate-pulse"></div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Rocket className="w-16 h-16 text-purple-500 relative z-10" />
              </motion.div>
            </div>
            <h3 className="brand-font text-2xl md:text-3xl font-bold text-white mb-4">Innovation in Progress</h3>
            <p className="text-slate-400 max-w-lg mx-auto mb-8 text-lg">
              Xoratec is just getting started! Our team is currently heads-down building groundbreaking digital experiences. Stay tuned for our first case studies.
            </p>
            <motion.a 
              href="#contact" 
              onClick={handleStartProject}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/50 hover:border-purple-400 rounded-full transition-all duration-300 shadow-[0_0_0_rgba(147,51,234,0)] hover:shadow-[0_0_25px_rgba(147,51,234,0.4)] cursor-pointer inline-block"
            >
              Start Your Project With Us
            </motion.a>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;