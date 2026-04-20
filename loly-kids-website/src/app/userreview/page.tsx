"use client";

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from 'next/image';
import { FaStar, FaRegStar, FaPen, FaCheckCircle, FaHeart } from 'react-icons/fa';

export default function ReviewPage() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ rating, comment });
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
        <>
         <Navbar />
      <div className="min-h-screen flex flex-col bg-white" dir="ltr">
       
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full text-center p-10 bg-gray-50 rounded-[3rem] animate-in zoom-in duration-500 shadow-sm border border-gray-100">
          
            <h2 className="text-3xl font-bold text-gray-800 font-serif italic mb-4">Thank You!</h2>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">Your review has been submitted. We appreciate your feedback to help other moms!</p>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-loly-pink text-white px-10 py-3.5 rounded-full font-bold shadow-lg hover:bg-loly-pink transition-all active:scale-95"
            >
              Back to Home
            </button>
          </div>
        </main>
       
      </div>
       <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
    <div className="min-h-screen flex flex-col bg-white" dir="ltr">
    

      <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-6 py-12 md:py-20">
        
        {/* Header Section */}
        <div className="max-w-2xl w-full text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 font-serif mb-4 italic">How was your experience?</h1>
          <p className="text-gray-500 text-sm md:text-base">Share your thoughts about the products you purchased.</p>
        </div>

        {/* Central Content Card */}
        <div className="max-w-2xl w-full space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
          
          {/* Product Preview Card - Centered & Simplified */}
          {/* <div className="bg-gray-50 p-4 md:p-6 rounded-[2.5rem] border border-gray-100 flex items-center gap-6 shadow-sm">
            <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-2xl overflow-hidden shrink-0 shadow-inner bg-white">
              <Image src="/up.jpg" alt="Product" fill className="object-cover" />
            </div>
            <div className="text-left">
              <span className="text-[10px] text-loly-sky font-bold uppercase tracking-widest bg-loly-sky/10 px-2 py-0.5 rounded-full">Recent Purchase</span>
              <h3 className="font-bold text-gray-800 text-lg md:text-xl mt-1">Soft Cotton Summer Set</h3>
              <p className="text-gray-400 text-[10px] mt-1">Order #12548 • Delivered April 2026</p>
            </div>
          </div> */}

          {/* Review Form */}
          <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[3rem] border border-gray-50 shadow-2xl shadow-gray-100/50 text-center space-y-10">
            
            {/* Star Rating Section */}
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Tap to Rate</label>
              <div className="flex justify-center gap-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className="transition-all transform hover:scale-125 active:scale-90 focus:outline-none"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                  >
                    {star <= (hover || rating) ? (
                      <FaStar className="text-yellow-400 text-4xl md:text-5xl" />
                    ) : (
                      <FaRegStar className="text-gray-200 text-4xl md:text-5xl" />
                    )}
                  </button>
                ))}
              </div>
              <div className="h-6">
                {rating > 0 && (
                  <p className="text-xs text-loly-rose italic font-semibold animate-in fade-in duration-300">
                    {rating === 5 ? "Amazing! Love it " : rating === 4 ? "Great quality! " : "Thank you for your feedback!"}
                  </p>
                )}
              </div>
            </div>

            {/* Comment Section */}
            <div className="space-y-3 text-left">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 px-2">
                <FaPen size={10} /> Write your review
              </label>
              <textarea
                
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us about the quality, size, and your baby's comfort..."
                className="w-full bg-gray-50 border border-gray-100 rounded-3xl px-6 py-5 focus:border-loly-pink focus:bg-white outline-none transition-all resize-none text-sm md:text-base leading-relaxed placeholder:text-gray-300"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button 
                type="submit"
                disabled={rating === 0}
                className={`w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 ${rating > 0 ? 'bg-gray-900 text-white hover:bg-loly-rose hover:-translate-y-1' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                Submit My Review 
                <FaHeart className={rating === 5 ? "animate-pulse text-red-400" : ""} />
              </button>
              <p className="text-[10px] text-gray-400 mt-4 italic">Your review will be public to help other parents.</p>
            </div>

          </form>
        </div>
      </main>

   
    </div>
       <Footer />
    </>
  );
}