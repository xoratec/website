import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckSquare, AlertCircle } from 'lucide-react';

const TermsOfService: React.FC = () => {
  return (
    <section className="pt-32 pb-24 bg-slate-950 min-h-screen relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-8 h-8 text-blue-500" />
            <h1 className="brand-font text-3xl md:text-5xl font-bold text-white">Terms of Service</h1>
          </div>
          <p className="text-slate-400 mb-8">Last updated: October 26, 2023</p>

          <div className="prose prose-invert prose-lg max-w-none text-slate-300">
            <p className="lead text-xl text-slate-200 mb-8">
              Welcome to Xoratec! These terms and conditions outline the rules and regulations for the use of Xoratec's Website.
            </p>

            <h3 className="text-white text-xl font-bold mt-8 mb-4">1. Acceptance of Terms</h3>
            <p className="mb-4">
              By accessing this website we assume you accept these terms and conditions. Do not continue to use Xoratec if you do not agree to take all of the terms and conditions stated on this page.
            </p>

            <h3 className="text-white text-xl font-bold mt-8 mb-4">2. Intellectual Property Rights</h3>
            <p className="mb-4">
              Other than the content you own, under these Terms, Xoratec and/or its licensors own all the intellectual property rights and materials contained in this Website. You are granted limited license only for purposes of viewing the material contained on this Website.
            </p>

            <h3 className="text-white text-xl font-bold mt-8 mb-4">3. Restrictions</h3>
            <p className="mb-4">
              You are specifically restricted from all of the following:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Publishing any Website material in any other media;</li>
              <li>Selling, sublicensing and/or otherwise commercializing any Website material;</li>
              <li>Publicly performing and/or showing any Website material;</li>
              <li>Using this Website in any way that is or may be damaging to this Website;</li>
              <li>Using this Website in any way that impacts user access to this Website;</li>
            </ul>

            <h3 className="text-white text-xl font-bold mt-8 mb-4">4. Limitation of Liability</h3>
            <p className="mb-4">
              In no event shall Xoratec, nor any of its officers, directors and employees, be held liable for anything arising out of or in any way connected with your use of this Website whether such liability is under contract. Xoratec, including its officers, directors and employees shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of this Website.
            </p>

            <h3 className="text-white text-xl font-bold mt-8 mb-4">5. Governing Law & Jurisdiction</h3>
            <p className="mb-4">
              These Terms will be governed by and interpreted in accordance with the laws of the State of California, and you submit to the non-exclusive jurisdiction of the state and federal courts located in California for the resolution of any disputes.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TermsOfService;