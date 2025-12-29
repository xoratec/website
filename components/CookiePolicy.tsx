import React from 'react';
import { motion } from 'framer-motion';
import { Cookie, Settings, Info } from 'lucide-react';

const CookiePolicy: React.FC = () => {
  return (
    <section className="pt-32 pb-24 bg-slate-950 min-h-screen relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Cookie className="w-8 h-8 text-yellow-500" />
            <h1 className="brand-font text-3xl md:text-5xl font-bold text-white">Cookie Policy</h1>
          </div>
          <p className="text-slate-400 mb-8">Last updated: December 15, 2025</p>

          <div className="prose prose-invert prose-lg max-w-none text-slate-300">
            <p className="lead text-xl text-slate-200 mb-8">
              This Cookie Policy explains what cookies are and how we use them. You should read this policy so you can understand what type of cookies we use, or the information we collect using cookies and how that information is used.
            </p>

            <h3 className="text-white text-xl font-bold mt-8 mb-4">What Are Cookies?</h3>
            <p className="mb-4">
              Cookies are small text files that are sent to or accessed from your web browser or your device’s memory. A cookie typically contains the name of the domain (internet location) from which the cookie originated, the “lifetime” of the cookie (i.e., when it expires) and a randomly generated unique number or similar identifier. A cookie also may contain information about your device, such as user settings, browsing history, and activities conducted while using our services.
            </p>

            <h3 className="text-white text-xl font-bold mt-8 mb-4">How We Use Cookies</h3>
            <p className="mb-4">
              We use cookies for a variety of reasons detailed below. Unfortunately, in most cases, there are no industry standard options for disabling cookies without completely disabling the functionality and features they add to this site.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
              <div className="bg-slate-900 p-6 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 mb-3">
                  <Settings className="w-5 h-5 text-purple-400" />
                  <h4 className="font-bold text-white">Essential Cookies</h4>
                </div>
                <p className="text-sm text-slate-400">
                  Necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you.
                </p>
              </div>
              
              <div className="bg-slate-900 p-6 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-5 h-5 text-blue-400" />
                  <h4 className="font-bold text-white">Analytics Cookies</h4>
                </div>
                <p className="text-sm text-slate-400">
                  Allow us to count visits and traffic sources so we can measure and improve the performance of our site.
                </p>
              </div>
            </div>

            <h3 className="text-white text-xl font-bold mt-8 mb-4">Disabling Cookies</h3>
            <p className="mb-4">
              You can prevent the setting of cookies by adjusting the settings on your browser (see your browser Help for how to do this). Be aware that disabling cookies will affect the functionality of this and many other websites that you visit. Disabling cookies will usually result in also disabling certain functionality and features of this site.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CookiePolicy;