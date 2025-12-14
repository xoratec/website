import React from 'react';
import { ArrowUp, Cpu } from 'lucide-react';
import { NAV_LINKS } from '../constants';

interface FooterProps {
  onNavigate: (view: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate('home');
    setTimeout(() => {
        const element = document.querySelector(href);
        if(element) element.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => onNavigate('home')}>
              <Cpu className="w-6 h-6 text-purple-500" />
              <span className="brand-font text-xl font-bold text-white">XORATEC</span>
            </div>
            <p className="text-slate-400 max-w-sm">
              Transforming your innovation through premium software development, animation, and digital commerce.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-slate-400 hover:text-purple-400 transition-colors text-sm cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate('privacy')}
                  className="text-slate-400 hover:text-purple-400 transition-colors text-sm hover:underline"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('terms')}
                  className="text-slate-400 hover:text-purple-400 transition-colors text-sm hover:underline"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('cookies')}
                  className="text-slate-400 hover:text-purple-400 transition-colors text-sm hover:underline"
                >
                  Cookie Policy
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Xoratec. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-slate-400 hover:text-purple-400 transition-colors text-sm cursor-pointer"
            aria-label="Back to top"
          >
            Back to Top
            <span className="p-2 bg-slate-900 rounded-full group-hover:bg-purple-900/20 transition-colors border border-slate-800 group-hover:border-purple-500/30">
              <ArrowUp className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;