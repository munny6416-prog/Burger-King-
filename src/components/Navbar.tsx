import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu as MenuIcon, X, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { useCart } from '../CartContext';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { user, isAdmin } = useAuth();
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#121212]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-black tracking-tighter text-[#D62300] italic uppercase">
              Flame<span className="text-[#FFB612]">Grill</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/menu" className="text-sm font-medium hover:text-[#FFB612] transition-colors">MENU</Link>
            <Link to="/offers" className="text-sm font-medium hover:text-[#FFB612] transition-colors">OFFERS</Link>
            <Link to="/locations" className="text-sm font-medium hover:text-[#FFB612] transition-colors">LOCATIONS</Link>
            
            <div className="h-6 w-px bg-white/10 mx-2" />

            <Link to="/cart" className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D62300] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#121212]">
                  {totalItems}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                {isAdmin && (
                  <Link to="/admin" className="p-2 hover:bg-white/5 rounded-full transition-colors text-[#FFB612]">
                    <Shield className="w-5 h-5" />
                  </Link>
                )}
                <button onClick={handleLogout} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link to="/auth" className="bg-[#D62300] hover:bg-[#B51D00] text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105">
                LOGIN
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <Link to="/cart" className="relative p-2">
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D62300] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full bg-[#121212] border-b border-white/10 p-6 space-y-4"
          >
            <Link to="/menu" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold">MENU</Link>
            <Link to="/offers" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold">OFFERS</Link>
            <Link to="/locations" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold">LOCATIONS</Link>
            {isAdmin && <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block text-lg font-bold text-[#FFB612]">ADMIN PANEL</Link>}
            {!user && <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="block w-full bg-[#D62300] text-center py-3 rounded-xl font-bold">LOGIN</Link>}
            {user && <button onClick={handleLogout} className="block w-full text-left text-lg font-bold text-red-500">LOGOUT</button>}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
