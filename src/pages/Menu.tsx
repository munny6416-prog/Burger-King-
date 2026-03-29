import React, { useEffect, useState } from 'react';
import { Product, Category } from '../types';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { INITIAL_PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { Search, Filter, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'burgers', label: 'BURGERS' },
  { id: 'sides', label: 'SIDES' },
  { id: 'drinks', label: 'DRINKS' },
  { id: 'desserts', label: 'DESSERTS' },
];

export const Menu: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'products'));
        if (snapshot.empty) {
          setProducts(INITIAL_PRODUCTS);
        } else {
          setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
        }
      } catch (error) {
        setProducts(INITIAL_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#121212] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-6xl font-black tracking-tighter uppercase mb-4">OUR <span className="text-[#D62300]">MENU</span></h1>
          <p className="text-white/50 max-w-xl">Explore our wide range of flame-grilled burgers, crispy sides, and refreshing drinks.</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-6 lg:space-y-0 mb-12">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveCategory('all')}
              className={cn(
                "px-6 py-3 rounded-full text-sm font-black transition-all border",
                activeCategory === 'all' 
                  ? "bg-[#FFB612] text-[#121212] border-[#FFB612]" 
                  : "bg-white/5 text-white border-white/10 hover:bg-white/10"
              )}
            >
              ALL
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-6 py-3 rounded-full text-sm font-black transition-all border",
                  activeCategory === cat.id 
                    ? "bg-[#FFB612] text-[#121212] border-[#FFB612]" 
                    : "bg-white/5 text-white border-white/10 hover:bg-white/10"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <input
              type="text"
              placeholder="Search your favorite burger..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FFB612] transition-colors"
            />
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#D62300]"></div>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-white/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-white/20" />
            </div>
            <h3 className="text-2xl font-black uppercase mb-2">No items found</h3>
            <p className="text-white/50">Try adjusting your search or category filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};
