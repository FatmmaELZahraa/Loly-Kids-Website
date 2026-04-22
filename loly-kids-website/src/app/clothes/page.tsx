"use client";

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from 'next/image';
import Link from 'next/link';
 

import { FaStar, FaShoppingCart, FaEye, FaFilter, FaChevronDown } from 'react-icons/fa';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // بيانات وهمية للمنتجات (Mock Data)
  const products = [
    { id: 1, name: "Summer Cotton Set", price: 450, oldPrice: 600, rating: 5, img: "/full-shot-kids-posing-together.jpg", sale: true, category: "Boys" },
    { id: 2, name: "Princess Party Dress", price: 890, oldPrice: null, rating: 4, img: "/full-shot-kids-posing-together.jpg", sale: false, category: "Girls" },
    { id: 3, name: "Unisex Baby Onesie", price: 320, oldPrice: 400, rating: 5, img: "/full-shot-kids-posing-together.jpg", sale: true, category: "Unisex" },
  ];

  return (
    <>
     <Navbar />
    <div className="min-h-screen flex flex-col bg-white" dir="ltr">
     

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* --- Side Bar: Filters --- */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="sticky top-28 space-y-8 text-left">
              
              {/* Category Filter */}
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2 font-serif ">
                  <FaFilter className="text-loly-rose text-sm " /> Category
                </h3>
                <ul className="space-y-3">
                  {['All', 'Boys', 'Girls', 'Unisex'].map((cat) => (
                    <li key={cat}>
                      <button 
                        onClick={() => setSelectedCategory(cat)}
                        suppressHydrationWarning
                        className={`w-full text-left px-4 py-2 rounded-xl transition-all ${selectedCategory === cat ? 'bg-loly-blue text-white font-bold' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Offers Multi-Checkboxes */}
              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4 font-serif ">Special Offers</h3>
                <div className="space-y-3">
                  {['On Sale', 'Buy 1 Get 1', 'New Arrival', 'Limited Edition'].map((offer) => (
                    <label key={offer} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center">
                        <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-gray-200 rounded-md checked:bg-loly-sky checked:border-loly-sky transition-all cursor-pointer" />
                        <svg className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"><path d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-sm text-gray-600 group-hover:text-loly-sky transition-colors">{offer}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* --- Main Content area --- */}
          <div className="flex-1">
            
            {/* Top Bar: Age Filter */}
            <div className="bg-gray-50 p-4 rounded-2xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-6 overflow-x-auto no-scrollbar w-full sm:w-auto">
                <span className="text-xs font-serif text-gray-500 uppercase whitespace-nowrap ">Filter by Age:</span>
                {['0-3M','3-6M','6-12M','1-2Y', '2-3Y', '3-5Y', '5-8Y','8-12Y'].map(age => (
                  <button key={age} className="px-4 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-bold text-gray-600 hover:border-loly-sky hover:text-loly-sky transition-all whitespace-nowrap" suppressHydrationWarning>
                    {age}
                  </button>
                ))}
              </div>
           
            </div>

            {/* --- Products Grid --- */}
            <Link 
  href="/productdetails" 
  className="w-full mt-6 py-2.5 text-xs font-bold text-gray-400 border border-gray-100 rounded-xl hover:bg-gray-50 hover:text-gray-600 transition-all uppercase tracking-widest font-serif flex justify-center items-center"
>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 text-left">
              {products.map((product) => (
                <div key={product.id} className="group bg-white rounded-[2.5rem] border border-gray-100 p-4 hover:shadow-2xl hover:shadow-loly-pink/10 transition-all duration-500 relative font-serif">
                  
                  {/* Sale Badge */}
                  {product.sale && (
                    <span className="absolute top-6 left-6 z-10 bg-loly-rose text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm animate-pulse">
                      SALE
                    </span>
                  )}

                  {/* Image Container */}
                  <div className="relative aspect-square rounded-2rem overflow-hidden bg-gray-50 mb-4">
                    <Image 
                      src={product.img} 
                      alt={product.name} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    {/* Hover Actions */}
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3" suppressHydrationWarning>
                       {/* <button className="bg-white p-3 rounded-full text-loly-sky shadow-lg hover:bg-loly-sky hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
                          <FaEye />
                       </button> */}
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="px-2">
                    <div className="flex text-yellow-400 text-[10px] gap-1 mb-1">
                      {[...Array(product.rating)].map((_, i) => <FaStar key={i} />)}
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg mb-1 group-hover:text-loly-rose transition-colors">{product.name}</h3>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex flex-col">
                        <span className="text-loly-sky font-bold text-xl">{product.price} EGP</span>
                        {product.oldPrice && (
                          <span className="text-gray-400 text-xs line-through">{product.oldPrice} EGP</span>
                        )}
                      </div>
                      <button className="bg-gray-900 text-white p-4 rounded-2xl hover:bg-loly-rose transition-all shadow-lg shadow-gray-200 active:scale-90" suppressHydrationWarning>
                        <FaShoppingCart />
                      </button>
                    </div>

                  {/* <Link 
  href="/productdetails"  */}
  {/* className="w-full mt-6 py-2.5 text-xs font-bold text-gray-400 border border-gray-100 rounded-xl hover:bg-gray-50 hover:text-gray-600 transition-all uppercase tracking-widest font-serif flex justify-center items-center" */}
{/* > */}
   <button className="w-full mt-6 py-2.5 text-xs font-bold text-gray-400 border border-gray-100 rounded-xl hover:bg-gray-50 hover:text-gray-600 transition-all uppercase tracking-widest font-serif" suppressHydrationWarning>
                       Show Details
                    </button>
{/* </Link> */}
              
                 
                  </div>
                </div>
              ))}
            </div>
            </Link>
          </div>
        </div>
      </main>

    
    </div>
      <Footer />
    </>
  );
}