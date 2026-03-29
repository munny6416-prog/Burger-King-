import React, { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext';
import { db } from '../firebase';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { Product, Order } from '../types';
import { INITIAL_PRODUCTS } from '../constants';
import { Plus, Trash2, Edit2, Package, Users, LayoutDashboard, PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const Admin: React.FC = () => {
  const { isAdmin, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders'>('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdmin && !authLoading) return;

    const fetchData = async () => {
      try {
        const productSnap = await getDocs(collection(db, 'products'));
        const orderSnap = await getDocs(collection(db, 'orders'));
        
        setProducts(productSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
        setOrders(orderSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAdmin, authLoading]);

  const bootstrapProducts = async () => {
    setLoading(true);
    try {
      for (const p of INITIAL_PRODUCTS) {
        const { id, ...data } = p;
        await addDoc(collection(db, 'products'), data);
      }
      // Refresh
      const productSnap = await getDocs(collection(db, 'products'));
      setProducts(productSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return <div className="min-h-screen bg-[#121212] pt-32 text-center">Loading Auth...</div>;
  if (!isAdmin) return <div className="min-h-screen bg-[#121212] pt-32 text-center text-red-500 font-black text-4xl">ACCESS DENIED</div>;

  return (
    <div className="min-h-screen bg-[#121212] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 space-y-6 md:space-y-0">
          <h1 className="text-6xl font-black tracking-tighter uppercase">ADMIN <span className="text-[#FFB612]">PANEL</span></h1>
          
          <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={cn("px-6 py-3 rounded-xl text-xs font-black transition-all flex items-center", activeTab === 'dashboard' ? "bg-[#FFB612] text-[#121212]" : "hover:bg-white/5")}
            >
              <LayoutDashboard className="w-4 h-4 mr-2" /> DASHBOARD
            </button>
            <button 
              onClick={() => setActiveTab('products')}
              className={cn("px-6 py-3 rounded-xl text-xs font-black transition-all flex items-center", activeTab === 'products' ? "bg-[#FFB612] text-[#121212]" : "hover:bg-white/5")}
            >
              <PlusCircle className="w-4 h-4 mr-2" /> PRODUCTS
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={cn("px-6 py-3 rounded-xl text-xs font-black transition-all flex items-center", activeTab === 'orders' ? "bg-[#FFB612] text-[#121212]" : "hover:bg-white/5")}
            >
              <Package className="w-4 h-4 mr-2" /> ORDERS
            </button>
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#1A1A1A] p-10 rounded-[2.5rem] border border-white/5">
              <span className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-2 block">Total Revenue</span>
              <h3 className="text-5xl font-black text-[#FFB612]">₹{orders.reduce((sum, o) => sum + o.totalAmount, 0)}</h3>
            </div>
            <div className="bg-[#1A1A1A] p-10 rounded-[2.5rem] border border-white/5">
              <span className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-2 block">Total Orders</span>
              <h3 className="text-5xl font-black text-[#D62300]">{orders.length}</h3>
            </div>
            <div className="bg-[#1A1A1A] p-10 rounded-[2.5rem] border border-white/5">
              <span className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-2 block">Total Products</span>
              <h3 className="text-5xl font-black text-blue-500">{products.length}</h3>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black uppercase tracking-tight">Product Management</h2>
              {products.length === 0 && (
                <button 
                  onClick={bootstrapProducts}
                  className="bg-[#D62300] text-white px-6 py-3 rounded-xl font-bold text-sm"
                >
                  BOOTSTRAP INITIAL DATA
                </button>
              )}
            </div>

            <div className="bg-[#1A1A1A] rounded-[2.5rem] overflow-hidden border border-white/5">
              <table className="w-full text-left">
                <thead className="bg-white/5 text-[10px] font-black uppercase tracking-widest text-white/30">
                  <tr>
                    <th className="px-8 py-6">Product</th>
                    <th className="px-8 py-6">Category</th>
                    <th className="px-8 py-6">Price</th>
                    <th className="px-8 py-6">Stock</th>
                    <th className="px-8 py-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center space-x-4">
                          <img src={p.image} className="w-12 h-12 rounded-xl object-cover" referrerPolicy="no-referrer" />
                          <span className="font-bold uppercase text-sm">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-xs font-bold text-white/50 uppercase">{p.category}</td>
                      <td className="px-8 py-6 font-black text-[#FFB612]">₹{p.price}</td>
                      <td className="px-8 py-6 text-sm font-medium">{p.stock || 0}</td>
                      <td className="px-8 py-6 text-right">
                        <button className="p-2 hover:bg-white/10 rounded-lg mr-2"><Edit2 className="w-4 h-4" /></button>
                        <button className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="bg-[#1A1A1A] rounded-[2.5rem] overflow-hidden border border-white/5">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-[10px] font-black uppercase tracking-widest text-white/30">
                <tr>
                  <th className="px-8 py-6">Order ID</th>
                  <th className="px-8 py-6">Items</th>
                  <th className="px-8 py-6">Total</th>
                  <th className="px-8 py-6">Status</th>
                  <th className="px-8 py-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.map(o => (
                  <tr key={o.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-8 py-6 text-xs font-mono text-white/50">{o.id?.slice(0, 8)}...</td>
                    <td className="px-8 py-6 text-sm font-medium">{o.items.length} items</td>
                    <td className="px-8 py-6 font-black text-[#FFB612]">₹{o.totalAmount}</td>
                    <td className="px-8 py-6">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-black uppercase",
                        o.status === 'delivered' ? "bg-green-500/20 text-green-500" : "bg-[#FFB612]/20 text-[#FFB612]"
                      )}>
                        {o.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="text-xs font-bold text-[#FFB612] hover:underline">UPDATE STATUS</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
