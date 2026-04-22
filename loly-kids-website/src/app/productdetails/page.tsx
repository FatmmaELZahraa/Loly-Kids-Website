"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from 'next/image';
import { FaStar, FaShoppingCart, FaCheckCircle, FaExclamationTriangle, FaHeart } from 'react-icons/fa';

const productData = {
  id: 1,
  name: "Premium Cotton Summer Set",
  description: "Made from 100% organic cotton, this set ensures maximum comfort for your baby during hot summer days. Breathable, stylish, and durable.",
  basePrice: 600,
  salePrice: 450,
  isSale: true,
  rating: 5,
  variants: [
    { size: "2Y", color: "Baby Blue", stock: 5, image: "/full-shot-kids-posing-together.jpg" },
    { size: "2Y", color: "Soft Pink", stock: 0, image: "/full-shot-kids-posing-together.jpg" },
    { size: "4Y", color: "Mint Green", stock: 10, image: "/full-shot-kids-posing-together.jpg" },
    { size: "4Y", color: "Baby Blue", stock: 2, image: "/full-shot-kids-posing-together.jpg" },
  ]
};

export default function ProductDetails() {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [currentVariant, setCurrentVariant] = useState<any>(null);

  // Extracting unique sizes
  const availableSizes = Array.from(new Set(productData.variants.map(v => v.size)));

  // Extracting colors available for the selected size only
  const colorsForSelectedSize = productData.variants
    .filter(v => v.size === selectedSize)
    .map(v => v.color);

  // Update current variant when size or color changes
  useEffect(() => {
    const variant = productData.variants.find(
      v => v.size === selectedSize && v.color === selectedColor
    );
    setCurrentVariant(variant);
  }, [selectedSize, selectedColor]);

  const handleAddToCart = () => {
    alert(`Added to cart: ${productData.name} - Size: ${selectedSize}, Color: ${selectedColor}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-10 md:py-20 text-left" dir="ltr">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* --- Image Gallery Section --- */}
          <div className="space-y-4 animate-in fade-in duration-700">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-sm">
              <Image 
                src={currentVariant?.image || "/full-shot-kids-posing-together.jpg"} 
                alt={productData.name} 
                fill 
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
              {productData.isSale && (
                <span className="absolute top-6 left-6 z-10 bg-loly-rose text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm animate-pulse ">
                      SALE
                    </span>
              )}
            </div>
          </div>

          {/* --- Product Info Section --- */}
          <div className="space-y-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-yellow-400 text-sm">
                {[...Array(productData.rating)].map((_, i) => <FaStar key={i} />)}
                <span className="text-gray-400 text-xs ml-2">(24 Reviews)</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-800 font-serif italic tracking-tight">
                {productData.name}
              </h1>
            </div>

            {/* Price logic */}
            <div className="flex items-center gap-4">
              {productData.isSale ? (
                <>
                  <span className="text-3xl font-bold text-loly-sky">{productData.salePrice} EGP</span>
                  <span className="text-xl text-gray-300 line-through">{productData.basePrice} EGP</span>
                </>
              ) : (
                <span className="text-3xl font-bold text-loly-sky">{productData.basePrice} EGP</span>
              )}
            </div>

            <p className="text-gray-500 leading-relaxed text-sm md:text-base border-l-4 border-loly-pink/20 pl-4">
              {productData.description}
            </p>

            {/* --- STEP 1: Select Size --- */}
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-sans">
                1. Select Size
              </label>
              <div className="flex flex-wrap gap-3">
                {availableSizes.map(size => (
                  <button
                    key={size}
                    suppressHydrationWarning
                    onClick={() => { setSelectedSize(size); setSelectedColor(""); }}
                    className={`px-6 py-2.5 rounded-2xl font-bold text-sm transition-all border-2 ${selectedSize === size ? 'border-loly-pink bg-loly-pink text-white shadow-lg' : 'border-gray-100 bg-gray-50 text-gray-600 hover:border-loly-pink/30'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* --- STEP 2: Select Color (Shown if size is selected) --- */}
            {selectedSize && (
              <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block font-sans">
                  2. Select Color
                </label>
                <div className="flex flex-wrap gap-3">
                  {colorsForSelectedSize.map(color => (
                    <button
                      key={color}
                      suppressHydrationWarning
                      onClick={() => setSelectedColor(color)}
                      className={`px-6 py-2.5 rounded-2xl font-bold text-sm transition-all border-2 ${selectedColor === color ? 'border-loly-sky bg-loly-sky text-white shadow-lg' : 'border-gray-100 bg-gray-50 text-gray-600 hover:border-loly-sky/30'}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* --- STEP 3: Stock Status & Action --- */}
            <div className="pt-6 space-y-6">
              {currentVariant && (
                <div className={`flex items-center gap-2 font-bold text-xs uppercase font-serif tracking-tighter ${currentVariant.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {currentVariant.stock > 0 ? (
                    <><FaCheckCircle /> In Stock ({currentVariant.stock} units left)</>
                  ) : (
                    <><FaExclamationTriangle /> Out of Stock</>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                suppressHydrationWarning
                  disabled={!currentVariant || currentVariant.stock === 0}
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center gap-3 py-5 font-serif rounded-[2rem] font-bold text-lg transition-all active:scale-95 shadow-xl ${(!currentVariant || currentVariant.stock === 0) ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-loly-sky shadow-loly-rose/10'}`}
                >
                Add to Cart    <FaShoppingCart />
                </button>

             
              </div>
           
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}