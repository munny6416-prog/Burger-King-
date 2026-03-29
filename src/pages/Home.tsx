import React, { useEffect, useState } from 'react';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { db } from '../firebase';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { INITIAL_PRODUCTS } from '../constants';
import { motion } from 'motion/react';
import { ArrowRight, Star, Clock, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const q = query(collection(db, 'products'), where('isFeatured', '==', true), limit(3));
        const snapshot = await getDocs(q);
        if (snapshot.empty) {
          setFeaturedProducts(INITIAL_PRODUCTS.filter(p => p.isFeatured).slice(0, 3));
        } else {
          setFeaturedProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
        }
      } catch (error) {
        setFeaturedProducts(INITIAL_PRODUCTS.filter(p => p.isFeatured).slice(0, 3));
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="bg-[#121212]">
      <Hero />

      {/* Features Section */}
      <section className="py-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white/5 border border-white/5">
              <div className="p-4 bg-[#D62300]/20 rounded-2xl mb-6">
                <Star className="w-8 h-8 text-[#D62300]" />
              </div>
              <h3 className="text-xl font-black uppercase mb-4 tracking-tight">Premium Quality</h3>
              <p className="text-white/50 text-sm leading-relaxed">We use only the finest 100% pure beef and freshest vegetables in every burger.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white/5 border border-white/5">
              <div className="p-4 bg-[#FFB612]/20 rounded-2xl mb-6">
                <Clock className="w-8 h-8 text-[#FFB612]" />
              </div>
              <h3 className="text-xl font-black uppercase mb-4 tracking-tight">Fast Service</h3>
              <p className="text-white/50 text-sm leading-relaxed">Your hunger won't wait. We ensure your order is prepared and ready in record time.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white/5 border border-white/5">
              <div className="p-4 bg-green-500/20 rounded-2xl mb-6">
                <Truck className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-black uppercase mb-4 tracking-tight">Free Delivery</h3>
              <p className="text-white/50 text-sm leading-relaxed">Get your favorite flame-grilled treats delivered to your doorstep for free on orders over ₹500.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-[#FFB612] font-black text-sm uppercase tracking-widest mb-4">Customer Favorites</h2>
              <h3 className="text-5xl font-black tracking-tighter uppercase">Featured <span className="text-[#D62300]">Menu</span></h3>
            </div>
            <Link to="/menu" className="hidden md:flex items-center text-[#FFB612] font-bold hover:translate-x-2 transition-transform">
              VIEW FULL MENU <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* App Promo */}
      <section className="py-24 bg-[#D62300] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="max-w-xl mb-12 md:mb-0">
              <h2 className="text-6xl md:text-7xl font-black text-white leading-none tracking-tighter mb-8">
                GET THE <br />
                <span className="text-[#FFB612]">FLAMEGRILL</span> <br />
                APP TODAY!
              </h2>
              <p className="text-white/80 text-lg font-medium mb-10">
                Order ahead, earn points, and get exclusive offers only on our mobile app. Your first Whopper is on us!
              </p>
              <div className="flex space-x-4">
                <button className="bg-black text-white px-8 py-4 rounded-2xl font-bold flex items-center hover:scale-105 transition-transform">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-8" />
                </button>
                <button className="bg-black text-white px-8 py-4 rounded-2xl font-bold flex items-center hover:scale-105 transition-transform">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" className="h-8" />
                </button>
              </div>
            </div>
            <motion.div 
              initial={{ y: 100, rotate: 10 }}
              whileInView={{ y: 0, rotate: -5 }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&q=80&w=1000" 
                alt="App Mockup" 
                className="w-[400px] rounded-[3rem] shadow-2xl border-8 border-black"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
