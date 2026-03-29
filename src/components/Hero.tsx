import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Flame } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-[85vh] flex items-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=2072" 
          alt="Flame Grilled Burger" 
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-[#121212]/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center space-x-2 mb-6">
            <div className="bg-[#D62300] p-1.5 rounded-lg">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <span className="text-[#FFB612] font-bold tracking-widest text-sm uppercase">FLAME GRILLED SINCE 1954</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tighter">
            THE <span className="text-[#D62300]">KING</span> OF <br />
            <span className="text-[#FFB612]">BURGERS</span>
          </h1>
          
          <p className="text-xl text-white/80 mb-10 max-w-lg leading-relaxed">
            Experience the legendary taste of our flame-grilled patties, fresh ingredients, and signature sauces.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/menu" 
              className="group bg-[#D62300] hover:bg-[#B51D00] text-white px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 flex items-center justify-center"
            >
              ORDER NOW
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/offers" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-10 py-5 rounded-2xl font-black text-lg transition-all border border-white/10 text-center"
            >
              VIEW OFFERS
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Floating Badge */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-20 hidden lg:block"
      >
        <div className="bg-[#FFB612] text-[#121212] p-8 rounded-full w-40 h-40 flex flex-col items-center justify-center text-center rotate-12 shadow-2xl border-4 border-[#121212]">
          <span className="text-xs font-bold uppercase">Starting at</span>
          <span className="text-4xl font-black">₹199</span>
          <span className="text-[10px] font-bold uppercase">Limited Time</span>
        </div>
      </motion.div>
    </div>
  );
};
