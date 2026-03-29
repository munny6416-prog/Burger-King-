import React from 'react';
import { useCart } from '../CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#121212] pt-32 pb-20 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="bg-white/5 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag className="w-10 h-10 text-white/20" />
          </div>
          <h1 className="text-4xl font-black uppercase mb-4 tracking-tighter">Your cart is empty</h1>
          <p className="text-white/50 mb-10">Looks like you haven't added any flame-grilled goodness to your cart yet.</p>
          <Link 
            to="/menu" 
            className="inline-block bg-[#D62300] hover:bg-[#B51D00] text-white px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105"
          >
            GO TO MENU
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-6xl font-black tracking-tighter uppercase mb-12">YOUR <span className="text-[#D62300]">CART</span></h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-[#1A1A1A] rounded-3xl p-6 border border-white/5 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6"
                >
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-32 h-32 object-cover rounded-2xl"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-xl font-black uppercase mb-1 tracking-tight">{item.name}</h3>
                    <p className="text-white/50 text-sm mb-4 line-clamp-1">{item.description}</p>
                    <div className="flex items-center justify-center sm:justify-start space-x-4">
                      <div className="flex items-center bg-white/5 rounded-xl border border-white/10 p-1">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-[#FFB612]">₹{item.price * item.quantity}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#1A1A1A] rounded-[2.5rem] p-8 border border-white/5 sticky top-32">
              <h2 className="text-2xl font-black uppercase mb-8 tracking-tight">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-white/50 font-medium">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-white/50 font-medium">
                  <span>Delivery Fee</span>
                  <span className="text-green-500">FREE</span>
                </div>
                <div className="flex justify-between text-white/50 font-medium">
                  <span>Taxes (GST 5%)</span>
                  <span>₹{Math.round(totalPrice * 0.05)}</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-xl font-black uppercase">Total</span>
                  <span className="text-3xl font-black text-[#FFB612]">₹{Math.round(totalPrice * 1.05)}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-[#D62300] hover:bg-[#B51D00] text-white py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 flex items-center justify-center group"
              >
                PROCEED TO CHECKOUT
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="mt-6 flex items-center justify-center space-x-2 text-[10px] font-bold text-white/30 uppercase tracking-widest">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span>Secure Checkout powered by Stripe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
