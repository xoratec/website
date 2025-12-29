import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="brand-font text-3xl md:text-4xl font-bold mb-6">
              <span className="text-purple-500">WHO</span> WE ARE
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Xoratec empowers businesses to transform ideas into reality through cutting-edge digital solutions. We aren't just developers; we are architects of the digital future.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              We build bespoke websites, scalable web apps, intuitive mobile apps, captivating animation videos, immersive games, and high-performance e-commerce platforms. Our multidisciplinary approach ensures your brand resonates across every channel.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Futuristic Design', 'Scalable Architecture', 'Cross-Platform', 'Immersive Gaming'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-purple-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10 opacity-60"></div>
              <img 
                src="https://picsum.photos/800/600?random=10" 
                alt="Team collaborating on code" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Decorative blob behind image */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600 rounded-full mix-blend-screen blur-3xl opacity-30 animate-pulse"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;