import React from 'react';
import { Product } from '../types';
import { useCart } from '../CartContext';
import { Plus, Flame } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group bg-[#1A1A1A] rounded-3xl overflow-hidden border border-white/5 hover:border-[#FFB612]/30 transition-all shadow-xl"
    >
      <div className="relative h-56 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {product.isFeatured && (
          <div className="absolute top-4 left-4 bg-[#D62300] text-white px-3 py-1 rounded-full text-[10px] font-black flex items-center">
            <Flame className="w-3 h-3 mr-1" />
            BEST SELLER
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-black tracking-tight uppercase">{product.name}</h3>
          <span className="text-[#FFB612] font-black text-lg">₹{product.price}</span>
        </div>
        
        <p className="text-white/60 text-sm mb-6 line-clamp-2 h-10">
          {product.description}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="w-full bg-white/5 hover:bg-[#D62300] text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center group/btn"
        >
          <Plus className="w-5 h-5 mr-2 group-hover/btn:rotate-90 transition-transform" />
          ADD TO CART
        </button>
      </div>
    </motion.div>
  );
};
