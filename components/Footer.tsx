
import React from 'react';
import { Translation } from '../types';

interface FooterProps {
  t: Translation['footer'];
}

const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-32">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
          <div className="col-span-1 md:col-span-1">
            <div className="text-3xl font-black text-white mb-8 tracking-tighter">
              Area 23 <span className="text-primary italic font-serif">Digital</span>
            </div>
            <p className="text-secondary font-serif italic mb-10 text-xl opacity-70">
              "{t.tagline}"
            </p>
            <div className="flex space-x-5">
              {['ln', 'ig', 'fb', 'x'].map(social => (
                <div key={social} className="group relative w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-300 hover:border-primary hover:-translate-y-2 cursor-pointer overflow-hidden">
                  {/* Rotating social border */}
                  <div className="absolute inset-[-4px] rounded-full bg-[conic-gradient(var(--tw-gradient-stops))] from-primary via-pinkHover to-primary opacity-0 group-hover:opacity-100 transition-opacity animate-[spin_3s_linear_infinite]"></div>
                  <div className="absolute inset-[1px] rounded-full bg-[#050505] z-0"></div>
                  <span className="relative z-10 text-[0.65rem] uppercase font-black tracking-widest group-hover:text-primary transition-colors">{social}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black mb-10 uppercase tracking-[0.2em] text-[0.65rem] opacity-50">{t.links.quick}</h4>
            <ul className="space-y-5 text-secondary text-sm font-bold">
              {['Home', 'Services', 'How We Work', 'Results', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="group flex items-center hover:text-white transition-all hover:translate-x-2">
                    <span className="w-0 h-0.5 bg-primary mr-0 group-hover:w-4 group-hover:mr-3 transition-all"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-10 uppercase tracking-[0.2em] text-[0.65rem] opacity-50">{t.links.services}</h4>
            <ul className="space-y-5 text-secondary text-sm font-bold">
              {['Paid Media', 'Growth Strategy', 'Automation & Systems', 'Web & CRO'].map(service => (
                <li key={service}>
                  <a href="#" className="group flex items-center hover:text-white transition-all hover:translate-x-2">
                    <span className="w-0 h-0.5 bg-primary mr-0 group-hover:w-4 group-hover:mr-3 transition-all"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-10 uppercase tracking-[0.2em] text-[0.65rem] opacity-50">{t.links.contact}</h4>
            <ul className="space-y-6 text-secondary text-sm font-bold">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_#ff0045]"></span>
                <a href="mailto:Area23digital@gmail.com?subject=Strategy%20Call&body=Hi%20Area%2023%20Digital%2C%20I%20would%20like%20to%20schedule%20a%20strategy%20call.%20Here%20is%20a%20little%20bit%20about%20my%20business%3A%20" className="hover:text-primary transition-colors break-all">
                  Area23digital@gmail.com
                </a>
              </li>
              <li>+1 (555) AREA-23-D</li>
              <li>Mon-Fri 9:00 AM - 6:00 PM EST</li>
              <li className="pt-6 border-t border-white/5 text-white font-black tracking-tight flex flex-col gap-2">
                <span className="text-[0.65rem] uppercase tracking-widest text-secondary/60">Global Coverage</span>
                United States | Latin America
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-secondary/60 text-[0.65rem] font-black uppercase tracking-widest">{t.copyright}</div>
          <div className="flex space-x-10 text-secondary/60 text-[0.65rem] font-black uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
