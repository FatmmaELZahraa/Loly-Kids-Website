"use client";

import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  FaCheckCircle, 
  FaFileInvoice, 
  FaEdit, 
  FaInfoCircle, 
  FaMapMarkerAlt, 
  FaWhatsapp,
  FaArrowRight // أيقونة إضافية للتحسين البصري في الأزرار
} from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

export default function OrderConfirmationPage() {
  const orderDetails = {
    orderId: "LK-2026-9954",
    total: 1250,
    deposit: 250, // العربون
    paymentMethod: "Bank Transfer (Instapay)",
    status: "Pending Admin Confirmation",
    address: "123 Nile St, Maadi, Cairo",
    whatsapp: "+20 101 234 5678",
    items: [
      { id: 101, name: "Soft Cotton Summer Set", variant: "Blue | 2Y", price: 450, qty: 1, image: "/up.jpg" },
      { id: 102, name: "Baby Sneakers Blue", variant: "Size: 22", price: 800, qty: 1, image: "/up.jpg" }
    ]
  };

  return (
    <> 
      <Navbar />
      <div className="min-h-screen flex flex-col bg-white font-sans" dir="ltr">
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-6 py-12 md:py-20">
          
          {/* 1. Header: Success Message */}
          <div className="text-center mb-16 animate-in zoom-in duration-700">
          
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 font-serif italic mb-3">Order Received!</h1>
            <p className="text-gray-500 max-w-md mx-auto text-sm">
              We've received your order. Our team will verify your payment and start preparing your items shortly!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            <div className="lg:col-span-2 space-y-10">
              
              {/* 2. Full Summary Section */}
              <div className="bg-gray-50 rounded-[2.5rem] p-6 md:p-10 border border-gray-100 text-left relative overflow-hidden">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 font-serif">
                    <FaFileInvoice className="text-loly-rose" /> Full Summary
                  </h3>
                  <button className="flex items-center gap-1 text-[10px] font-bold text-loly-sky hover:underline group">
                    <FaEdit size={10} className="group-hover:rotate-12 transition-transform" /> Last chance to edit
                  </button>
                </div>

                {/* Items List */}
                <div className="space-y-4 mb-8">
                  {orderDetails.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between bg-white p-3 rounded-2xl border border-gray-50 shadow-sm font-serif">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-gray-100 font-serif">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-gray-800 text-xs font-serif">{item.name}</p>
                          <p className="text-[10px] text-loly-rose font-medium uppercase tracking-tighter">{item.variant} (x{item.qty})</p>
                        </div>
                      </div>
                      <p className="font-bold text-gray-800 text-xs font-serif">{item.price} EGP</p>
                    </div>
                  ))}
                </div>

                {/* Pricing & Deposit */}
                <div className="space-y-3 pt-4 border-t border-gray-200 font-serif">
                  <div className="flex justify-between text-xs text-gray-500 font-serif">
                    <span>Subtotal</span>
                    <span>{orderDetails.total} EGP</span>
                  </div>
                  <div className="flex justify-between text-xs text-loly-sky font-bold font-serif">
                    <span className="flex items-center gap-1"><FaInfoCircle size={10}/> Deposit Paid</span>
                    <span>-{orderDetails.deposit} EGP</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-gray-800 font-bold">Remaining Balance</span>
                    <span className="text-xl font-bold text-gray-900">{orderDetails.total - orderDetails.deposit} EGP</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Details & Actions */}
            <div className="space-y-6">
              {/* Contact & Shipping Card */}
              <div className="bg-gray-900 text-white p-8 rounded-[2.5rem] text-left space-y-6 shadow-xl">
                <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <FaMapMarkerAlt className="text-loly-sky" /> Shipping Address
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed">{orderDetails.address}</p>
                </div>
                
                <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <FaWhatsapp className="text-green-500" /> WhatsApp Number
                  </h4>
                  <p className="text-xs text-gray-300">{orderDetails.whatsapp}</p>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                   <p className="text-[10px] text-gray-500 italic">Current Status:</p>
                   <span className="text-[10px] bg-loly-sky/20 text-loly-sky px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter">
                      {orderDetails.status}
                   </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link href="/clothes" className="block w-full bg-loly-blue text-white py-4 rounded-2xl font-bold text-center hover:bg-loly-blue/80 transition-all shadow-lg active:scale-95 text-sm flex items-center justify-center gap-2 font-serif">
                  Continue Shopping <FaArrowRight size={10} />
                </Link>
                <Link href="/" className="block w-full bg-white text-gray-400 border border-gray-100 py-4 rounded-2xl font-bold text-center hover:bg-gray-50 transition-all text-[10px] uppercase tracking-widest font-serif">
                  Go to Home
                </Link>
              </div>
            </div>

          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}