"use client";

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';
import { 
  FaTruck, 
  FaMoneyBillWave, 
  FaUniversity, 
  FaCloudUploadAlt, 
  FaCheckCircle,
  FaFileInvoiceDollar 
} from 'react-icons/fa';

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [receipt, setReceipt] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setReceipt(e.target.files[0]);
  };

  return (
    <>
       <Navbar />
    <div className="min-h-screen flex flex-col bg-white font-sans" dir="ltr">
   

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-6 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* --- Section 1: Shipping Details --- */}
          <section className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-700">
            <h2 className="text-2xl font-bold text-gray-800 font-serif italic text-left flex items-center gap-3">
              <FaTruck className="text-loly-sky font-serif" /> Shipping Information
            </h2>
            
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left font-serif">
            <div>
                <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Governorate</label>
                <input type="text" placeholder="Cairo / Giza" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:border-loly-pink outline-none transition-all text-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">WhatsApp Number</label>
                <input type="tel" placeholder="+20 1xx xxx xxxx" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:border-loly-pink outline-none transition-all text-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">District</label>
                <input type="text" placeholder="Cairo / Giza" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:border-loly-pink outline-none transition-all text-sm" />
              </div>
               <div>
                <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Street</label>
                <input type="text" placeholder="Ahmed Ali Street" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:border-loly-pink outline-none transition-all text-sm" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Detailed Address</label>
                <textarea rows={3} placeholder="Street name, Building No, Apartment..." className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:border-loly-pink outline-none transition-all resize-none text-sm"></textarea>
              </div>
            </form>
          </section>

          {/* --- Section 2: Payment Methods --- */}
          <section className="bg-gray-50 rounded-[3rem] p-8 md:p-10 animate-in fade-in slide-in-from-right-4 duration-700">
            <h2 className="text-2xl font-bold text-gray-800 font-serif italic text-left mb-8 flex items-center gap-3">
              <FaFileInvoiceDollar className="text-loly-rose text-xl" /> Payment Method
            </h2>
            
            <div className="space-y-4">
              {/* COD Option */}
              <div 
                onClick={() => setPaymentMethod('cod')}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 ${paymentMethod === 'cod' ? 'border-loly-pink bg-white shadow-md' : 'border-gray-100 bg-gray-50'}`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${paymentMethod === 'cod' ? 'border-loly-pink' : 'border-gray-300'}`}>
                  {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 bg-loly-pink rounded-full"></div>}
                </div>
                <FaMoneyBillWave className={`text-xl transition-colors ${paymentMethod === 'cod' ? 'text-loly-pink' : 'text-gray-300'}`} />
                <div className="text-left">
                  <p className="font-bold text-gray-800 text-sm">Cash on Delivery (COD)</p>
                  <p className="text-[10px] text-gray-400">Pay when you receive your order</p>
                </div>
              </div>

              {/* Instapay / Bank Option */}
              <div 
                onClick={() => setPaymentMethod('bank')}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 ${paymentMethod === 'bank' ? 'border-loly-sky bg-white shadow-md' : 'border-gray-100 bg-gray-50'}`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${paymentMethod === 'bank' ? 'border-loly-sky' : 'border-gray-300'}`}>
                  {paymentMethod === 'bank' && <div className="w-2.5 h-2.5 bg-loly-sky rounded-full"></div>}
                </div>
                <FaUniversity className={`text-xl transition-colors ${paymentMethod === 'bank' ? 'text-loly-sky' : 'text-gray-300'}`} />
                <div className="text-left">
                  <p className="font-bold text-gray-800 text-sm">Instapay / Bank Transfer</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-tighter">Requires manual admin confirmation</p>
                </div>
              </div>

              {/* Receipt Upload (Font Awesome Icons) */}
              {paymentMethod === 'bank' && (
                <div className="mt-6 p-6 bg-loly-sky/5 border border-loly-sky/20 rounded-2xl animate-in zoom-in-95 duration-300">
                  <p className="text-xs font-bold text-loly-sky mb-4 text-left">Upload Transfer Receipt:</p>
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-loly-sky/30 rounded-xl cursor-pointer hover:bg-loly-sky/10 transition-all">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <FaCloudUploadAlt className="text-loly-sky text-3xl mb-2" />
                      <p className="text-[10px] text-gray-500 px-4 text-center">
                        {receipt ? receipt.name : 'Click to select image'}
                      </p>
                    </div>
                    <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                  </label>
                </div>
              )}
            </div>

            {/* Order Finalize */}
            <div className="mt-10 pt-6 border-t border-gray-200">
              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-gray-400 text-xs uppercase tracking-widest font-serif">Total Due</span>
                <span className="text-2xl font-bold text-gray-800 font-serif">1,250 EGP</span>
              </div>
              <Link href="/confirmorder">
              <button className="w-full bg-gray-900 text-white py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg shadow-xl hover:bg-loly-sky transition-all flex items-center justify-center gap-3 active:scale-95 group">
                Place My Order 
                <FaCheckCircle className="group-hover:scale-110 transition-transform" />
              </button>
              </Link>
            </div>
          </section>

        </div>
      </main>

     
    </div>
     <Footer />
    </>
  );
}