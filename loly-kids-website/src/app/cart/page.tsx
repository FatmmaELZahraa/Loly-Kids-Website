"use client";

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from 'next/image';
import { FaTrashAlt, FaPlus, FaMinus, FaShoppingBag, FaArrowLeft } from 'react-icons/fa';
import Link from 'next/link';

export default function CartPage() {
  
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Soft Cotton Summer Set",
      description: "Breathable fabric, perfect for sensitive skin.",
      price: 450,
      quantity: 1,
      image: "/up.jpg",
      inStock: true
    },
    {
      id: 2,
      name: "Baby Accessories Pack",
      description: "Set of 3 hats and socks in baby blue.",
      price: 250,
      quantity: 2,
      image: "/up.jpg",
      inStock: false
    }
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 50 : 0; // رسوم شحن وهمية

  return (
<>   
     <Navbar />
    <div className="min-h-screen flex flex-col bg-white" dir="ltr">
   

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-10 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 font-serif mb-8  text-left flex items-center gap-3">
          Your Shopping Bag
        </h1>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* --- 1. Cart Items List --- */}
          <div className="flex-1 space-y-6">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-gray-50 rounded-[2.5rem] border border-gray-100 transition-all hover:shadow-sm">
                  
                  {/* Image */}
                  <div className="w-32 h-32 relative rounded-3xl overflow-hidden bg-white shrink-0 shadow-sm">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>

                  {/* Info & Description */}
                  <div className="flex-1 text-left">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-800 text-lg md:text-xl font-serif">{item.name}</h3>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-2"
                      >
                        <FaTrashAlt />
                      </button>
                    </div>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
                    
                    {/* Stock Status */}
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${item.inStock ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {item.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  {/* Price & Quantity Controls */}
                  <div className="flex flex-row sm:flex-col items-center justify-between sm:justify-center gap-6 w-full sm:w-32">
                    <p className="font-bold text-loly-sky text-lg whitespace-nowrap">{item.price * item.quantity} EGP</p>
                    
                    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-3 py-1">
                      <button onClick={() => updateQuantity(item.id, -1)} className="text-gray-400 hover:text-loly-rose transition-colors"><FaMinus size={10}/></button>
                      <span className="font-bold text-gray-700 min-w-[20px] text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="text-gray-400 hover:text-loly-sky transition-colors"><FaPlus size={10}/></button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-gray-50 rounded-[3rem]">
                <p className="text-gray-400 mb-6">Your cart is currently empty.</p>
                <Link href="/products" className="bg-loly-pink text-white px-8 py-3 rounded-full font-bold shadow-lg">Start Shopping</Link>
              </div>
            )}

            <Link href="/clothes" className="inline-flex items-center gap-2 text-gray-400 font-bold hover:text-loly-rose transition-colors mt-4 text-sm font-serif">
              <FaArrowLeft size={12}/> Continue Shopping
            </Link>
          </div>

          {/* --- 2. Order Summary & Checkout --- */}
          <aside className="w-full lg:w-96">
            <div className="bg-gray-900 text-white rounded-[3rem] p-8 md:p-10 sticky top-28 shadow-2xl shadow-gray-200">
              <h2 className="text-2xl font-bold mb-8 border-b border-white/10 pb-4 text-left font-serif">Order Summary</h2>
              
              <div className="space-y-4 mb-8 text-left">
                <div className="flex justify-between text-gray-400 font-serif">
                  <span>Subtotal</span>
                  <span className="font-bold text-white">{subtotal} EGP</span>
                </div>
                <div className="flex justify-between text-gray-400 font-serif">
                  <span>Shipping Cost</span>
                  <span className="font-bold text-white">{shipping} EGP</span>
                </div>
           
                
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="text-lg font-serif">Total Amount</span>
                  <span className="text-2xl font-bold text-white font-serif">{subtotal + shipping} EGP</span>
                </div>
              </div>
<Link href='/checkout'>
              <button className="w-full bg-loly-sky text-white py-5 rounded-2xl font-bold text-lg shadow-lg hover:bg-loly-rose transition-all active:scale-95 flex items-center justify-center gap-3 group">
                Check Out Now
             
              </button>
              </Link>

           
            </div>
          </aside>

        </div>
      </main>

    
    </div>
   
    </>
  );
}