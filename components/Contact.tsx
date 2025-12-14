import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, ShieldCheck, AlertCircle } from 'lucide-react';
import { COMPANY_INFO, SOCIAL_LINKS } from '../constants';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  captcha?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Math Challenge State
  const [challenge, setChallenge] = useState({ a: 0, b: 0 });
  const [userAnswer, setUserAnswer] = useState('');
  
  // Validation State
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    generateChallenge();
  }, []);

  const generateChallenge = () => {
    setChallenge({
      a: Math.floor(Math.random() * 10) + 1,
      b: Math.floor(Math.random() * 10) + 1
    });
    setUserAnswer('');
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    } else if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
      isValid = false;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    // Message Validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
      isValid = false;
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
      isValid = false;
    }

    // Captcha Validation
    const correctAnswer = challenge.a + challenge.b;
    if (!userAnswer) {
      newErrors.captcha = 'Please solve the math problem';
      isValid = false;
    } else if (parseInt(userAnswer) !== correctAnswer) {
      newErrors.captcha = 'Incorrect answer, please try again';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
        generateChallenge(); // Reset challenge after success
        setUserAnswer('');
        setErrors({});
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear specific error when user types
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCaptchaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserAnswer(e.target.value);
    if (errors.captcha) {
      setErrors(prev => ({ ...prev, captcha: undefined }));
    }
  };

  const getInputClass = (hasError: boolean) => {
    return `w-full bg-slate-950 border rounded-lg px-4 py-3 text-white transition-all focus:outline-none focus:ring-1 ${
      hasError 
        ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500' 
        : 'border-slate-800 focus:border-purple-500 focus:ring-purple-500'
    }`;
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Abstract Shape */}
      <div className="absolute right-0 bottom-0 w-1/3 h-full bg-purple-900/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="brand-font text-4xl font-bold mb-6">
              LET'S <span className="text-purple-500">COLLABORATE</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Ready to transform your innovation? Reach out to us for a consultation. Whether it's a new app, a game, or an online store, we're here to build it.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-purple-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Email Us</h4>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-slate-400 hover:text-white transition-colors">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-purple-400">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Call Us</h4>
                  <p className="text-slate-400">{COMPANY_INFO.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-purple-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Visit Us</h4>
                  <p className="text-slate-400">{COMPANY_INFO.address}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  className="p-3 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:bg-purple-600 hover:border-purple-600 transition-all duration-300"
                  aria-label={social.platform}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={getInputClass(!!errors.name)}
                  placeholder="John Doe"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                <AnimatePresence mode="wait">
                  {errors.name && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-1 text-red-400 text-sm mt-2"
                      id="name-error"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.name}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={getInputClass(!!errors.email)}
                  placeholder="john@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                <AnimatePresence mode="wait">
                  {errors.email && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-1 text-red-400 text-sm mt-2"
                      id="email-error"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.email}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`${getInputClass(!!errors.message)} resize-none`}
                  placeholder="Tell us about your project..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                <AnimatePresence mode="wait">
                  {errors.message && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-1 text-red-400 text-sm mt-2"
                      id="message-error"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Human Check */}
              <div className={`p-4 rounded-xl border transition-colors ${errors.captcha ? 'bg-red-500/5 border-red-500/30' : 'bg-slate-900/50 border-slate-800'}`}>
                <div className="flex items-center gap-2 mb-2 text-purple-400">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-sm font-bold uppercase tracking-wider">Human Verification</span>
                </div>
                <label htmlFor="captcha" className="block text-sm text-slate-300 mb-2">
                  Please solve: <span className="text-white font-bold text-lg">{challenge.a} + {challenge.b} = ?</span>
                </label>
                <input
                  type="number"
                  id="captcha"
                  value={userAnswer}
                  onChange={handleCaptchaChange}
                  className={getInputClass(!!errors.captcha)}
                  placeholder="Enter the result"
                  aria-invalid={!!errors.captcha}
                  aria-describedby={errors.captcha ? "captcha-error" : undefined}
                />
                <AnimatePresence mode="wait">
                  {errors.captcha && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-1 text-red-400 text-sm mt-2"
                      id="captcha-error"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.captcha}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                {!isSubmitting && <Send className="w-5 h-5" />}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;