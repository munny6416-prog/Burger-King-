import React, { useState } from 'react';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CreditCard, MapPin, CheckCircle, ArrowRight } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/auth');
      return;
    }
    if (!address) return;

    setLoading(true);
    try {
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        items: items.map(i => ({
          productId: i.id,
          name: i.name,
          quantity: i.quantity,
          price: i.price
        })),
        totalAmount: Math.round(totalPrice * 1.05),
        status: 'pending',
        address,
        paymentStatus: 'paid', // Simulating successful payment
        createdAt: serverTimestamp(),
      });
      
      setIsSuccess(true);
      clearCart();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#121212] pt-32 flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md bg-[#1A1A1A] p-12 rounded-[3rem] border border-white/5"
        >
          <div className="bg-green-500/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-4xl font-black uppercase mb-4 tracking-tighter">Order Placed!</h1>
          <p className="text-white/50 mb-10">Your flame-grilled feast is being prepared and will be with you shortly.</p>
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-[#FFB612] text-[#121212] py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105"
          >
            BACK TO HOME
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-6xl font-black tracking-tighter uppercase mb-12">CHECK<span className="text-[#D62300]">OUT</span></h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {/* Delivery Address */}
            <div className="bg-[#1A1A1A] rounded-[2.5rem] p-10 border border-white/5">
              <div className="flex items-center space-x-4 mb-8">
                <div className="bg-[#FFB612]/20 p-3 rounded-xl">
                  <MapPin className="w-6 h-6 text-[#FFB612]" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight">Delivery Address</h2>
              </div>
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your full delivery address..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-white h-32 focus:outline-none focus:border-[#FFB612] transition-colors resize-none"
              />
            </div>

            {/* Payment Method */}
            <div className="bg-[#1A1A1A] rounded-[2.5rem] p-10 border border-white/5 opacity-50 cursor-not-allowed">
              <div className="flex items-center space-x-4 mb-8">
                <div className="bg-blue-500/20 p-3 rounded-xl">
                  <CreditCard className="w-6 h-6 text-blue-500" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tight">Payment Method</h2>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-8 bg-white/10 rounded-md" />
                  <span className="font-bold">Credit / Debit Card</span>
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-[#FFB612] flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#FFB612] rounded-full" />
                </div>
              </div>
              <p className="mt-4 text-[10px] font-bold text-white/30 uppercase tracking-widest text-center">Payment processing is simulated for this demo</p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#1A1A1A] rounded-[2.5rem] p-8 border border-white/5 sticky top-32">
              <h2 className="text-2xl font-black uppercase mb-8 tracking-tight">Final Total</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-white/50 font-medium">
                  <span>Subtotal</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-white/50 font-medium">
                  <span>GST (5%)</span>
                  <span>₹{Math.round(totalPrice * 0.05)}</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-xl font-black uppercase">Total</span>
                  <span className="text-3xl font-black text-[#FFB612]">₹{Math.round(totalPrice * 1.05)}</span>
                </div>
              </div>

              <button 
                onClick={handlePlaceOrder}
                disabled={loading || !address}
                className="w-full bg-[#D62300] hover:bg-[#B51D00] text-white py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 flex items-center justify-center disabled:opacity-50 disabled:hover:scale-100"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-white"></div>
                ) : (
                  <>
                    PAY & PLACE ORDER
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
