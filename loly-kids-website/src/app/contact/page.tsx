"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';

import Footer from '../components/Footer';
export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you! Your message has been sent to Loly Kids.");
  };

  return (
    <div className="min-h-screen bg-gray-50  pb-20 mb-10  " >
      <Navbar />
      {/* Header Section */}
      <div className="max-w-7xl mx-auto text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700 mt-15">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 font-serif mb-4 italic">Get in Touch</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
          Have a question about our collections or need help with an order? 
          Our team is here to help you and your little ones!
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        
       

        {/* 2. Contact Form */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-loly-pink/10 animate-in fade-in slide-in-from-right-6 duration-700">
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 px-1">Full Name</label>
              <input 
                required
                type="text" 
                placeholder="Enter your name"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:border-loly-pink focus:ring-2 focus:ring-loly-pink/5 outline-none transition-all placeholder:text-left text-left"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 px-1">Email Address</label>
              <input 
                required
                type="email" 
                placeholder="example@gmail.com"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:border-loly-pink focus:ring-2 focus:ring-loly-pink/5 outline-none transition-all placeholder:text-left text-left"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 px-1">Your Message</label>
              <textarea 
                required
                rows={4}
                placeholder="How can we help you"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:border-loly-pink focus:ring-2 focus:ring-loly-pink/5 outline-none transition-all placeholder:text-left text-left resize-none dir=ltr"
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-loly-sky text-white font-bold py-4 rounded-2xl shadow-lg shadow-loly-sky/20 hover:bg-loly-blue hover:-translate-y-1 active:scale-95 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Send Message</span>
              <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>

         {/* 1. Contact Information Card */}
        <div className="bg-loly-pink rounded-3xl p-8 md:p-12 text-white shadow-xl flex flex-col justify-between animate-in fade-in slide-in-from-left-6 duration-700">
        {/* <img 
      src="contact-baby.png" 
      alt="Contact Loly Kids"
      className="w-40 h-40 object-contain rounded-2xl drop-shadow-lg animate-bounce-slow" 
    /> */}

       
        </div>
      </div>
   
    </div>
    
  );
}