import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0A0A] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-3xl font-black tracking-tighter text-[#D62300] italic uppercase mb-6 block">
              Flame<span className="text-[#FFB612]">Grill</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              The original flame-grilled burger experience. Quality ingredients, legendary taste, and royal service since 1954.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-[#D62300] transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-[#D62300] transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-[#D62300] transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-[#D62300] transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/menu" className="hover:text-[#FFB612] transition-colors">Full Menu</Link></li>
              <li><Link to="/offers" className="hover:text-[#FFB612] transition-colors">Special Offers</Link></li>
              <li><Link to="/locations" className="hover:text-[#FFB612] transition-colors">Store Locator</Link></li>
              <li><Link to="/nutrition" className="hover:text-[#FFB612] transition-colors">Nutrition Info</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/contact" className="hover:text-[#FFB612] transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-[#FFB612] transition-colors">FAQs</Link></li>
              <li><Link to="/privacy" className="hover:text-[#FFB612] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#FFB612] transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-6">Download App</h4>
            <div className="space-y-4">
              <button className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center hover:bg-white/10 transition-colors">
                <div className="mr-3">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-8" />
                </div>
              </button>
              <button className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center hover:bg-white/10 transition-colors">
                <div className="mr-3">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" className="h-8" />
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-white/30 text-[10px] font-bold uppercase tracking-widest">
          <p>© 2026 FlameGrill Corporation. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0">FlameGrill is a registered trademark of FlameGrill Corp.</p>
        </div>
      </div>
    </footer>
  );
};
