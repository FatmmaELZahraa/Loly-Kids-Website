"use client";
import Image from 'next/image';
import Link from 'next/link';

import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { FaStar, FaArrowRight, FaPlus, FaMinus, FaChevronLeft, FaChevronRight, FaQuoteLeft,FaShoppingCart } from 'react-icons/fa';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div >

  <Navbar />
  <div className="min-h-screen flex flex-col bg-white overflow-x-hidden" dir="ltr">
      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="relative bg-loly-pink/10 py-12 md:py-24 px-4 md:px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 text-left animate-in fade-in slide-in-from-left-10 duration-1000 order-2 md:order-1">
              <span className="bg-white px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold text-loly-rose shadow-sm mb-4 md:mb-6 inline-block">
                Your Trusted Kids Fashion Store
              </span>
              <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold text-loly-sky font-serif mb-4 md:mb-6 leading-tight italic">
                The Ultimate <span className="text-loly-rose">Kids Fashion</span> Destination
              </h1>
                <div className="absolute top-5 right-5 md:top-10 md:right-0 bg-white p-2 md:p-4 rounded-xl md:rounded-2xl shadow-xl z-20 animate-bounce-slow">
                  <p className="text-[8px] md:text-[10px] font-bold text-gray-400 flex items-center gap-1 md:gap-2 uppercase tracking-widest">
                    <FaStar className="text-sky-300" /> All Kids Love 
                  </p>
               </div>
              <p className="text-gray-600 text-sm md:text-lg mb-6 md:mb-8 max-w-lg font-serif  italic">
                Discover a magical world of soft fabrics and trendy designs made specifically for your little wonders.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <Link href="/clothes">
                <button className="w-full sm:w-auto bg-loly-rose text-white px-8 py-3.5 rounded-full font-bold shadow-lg hover:bg-loly-pink transition-all flex items-center justify-center gap-2 group text-sm md:text-base">
                  Shop Now <FaArrowRight size={14} className="group-hover:translate-x-1 transition-transform"/>
                </button>
                </Link>
                {/* <button className="w-full sm:w-auto text-gray-600 font-bold hover:underline text-sm md:text-base">View All Products</button> */}
              </div>
            </div>

            <div className="flex-1 relative animate-in fade-in zoom-in duration-1000 order-1 md:order-2">
              
<Image
  src="/kids-holding-donation-box.jpg" 
  alt="Hero" 
  priority
  className="w-4/5 md:w-full h-auto max-w-md md:max-w-xl mx-auto relative z-10 drop-shadow-2xl rounded-full border-4 border-[#87CEEB] object-cover aspect-square " 
  width={400}
                        height={500}
/>             
            </div>
          </div>
        </section>

        {/* 2 New Arrivals */}
        <section className="py-16 md:py-20 px-4 md:px-6 max-w-7xl mx-auto text-left">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 md:mb-12 gap-4">
             <div>
                <p className="text-loly-sky font-bold uppercase tracking-widest text-10px md:text-xs mb-1 md:mb-2">Fresh Collection</p>
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 font-serif italic">New Arrivals</h2>
             </div>
             <div className="flex gap-2">
                <button className="p-2.5 md:p-3 border rounded-full hover:bg-loly-pink hover:text-white transition-all"><FaChevronLeft size={14}/></button>
                <button className="p-2.5 md:p-3 border rounded-full hover:bg-loly-pink hover:text-white transition-all"><FaChevronRight size={14}/></button>
             </div>
          </div>
          {/* Responsive Grid: 2 cols on mobile, 4 on desktop */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-10">
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="group cursor-pointer">
                  <div className="bg-gray-50 rounded-2xl md:rounded-40px aspect-4/5 mb-3 md:mb-4 overflow-hidden relative border border-gray-100">
                     <Image
                        src="/full-shot-kids-posing-together.jpg"
                        alt="product"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        width={400}
                        height={500}
                     />
                     <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[8px] md:text-[10px] font-bold shadow-sm uppercase tracking-tight">NEW</div>
                  </div>
                  <h3 className="font-bold text-loly-sky text-xs md:text-base hover:text-loly-rose transition-colors line-clamp-1 font-serif">Summer Cotton Set</h3>
                  <p className="text-loly-rose font-bold text-xs md:text-sm font-serif">450 EGP</p>
               </div>
             ))}
          </div>
        </section>
        {/* 1 Show */}
          <section className="py-16 md:py-20 px-4 md:px-6 max-w-7xl mx-auto text-left">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 md:mb-12 gap-4">
             <div>
                <p className="text-loly-sky font-bold uppercase tracking-widest text-[10px] md:text-xs mb-1 md:mb-2">Toys Collection</p>
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 font-serif ">Trendy Variatey</h2>
             </div>
          <div className="flex gap-2">
            <Link href="/clothes">
  <button className="flex items-center gap-2 px-5 py-2.5 border-2 border-loly-sky text-loly-rose rounded-full text-xs md:text-sm font-bold hover:bg-loly-pink hover:text-white transition-all duration-300 shadow-sm active:scale-95 group">
    Discover All
    <FaArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
  </button>
</Link>
</div>
          </div>
          {/* Responsive Grid: 2 cols on mobile, 4 on desktop */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-10">
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="group cursor-pointer">
                  <div className="bg-gray-50 rounded-2xl md:rounded-[40px] aspect-4/5 mb-3 md:mb-4 overflow-hidden relative border border-gray-100">
                     <Image
                        src="/cute-plush-toys-arrangement.jpg"
                        alt="product"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        width={400}
                        height={500}
                     />
                  </div>
                  <h3 className="font-bold text-loly-sky text-xs md:text-base hover:text-loly-rose transition-colors line-clamp-1 font-serif">Dobby Bears</h3>
                  <p className="text-loly-rose font-bold text-xs md:text-sm font-serif">450 EGP</p>
               </div>
             ))}
          </div>
        </section>
   {/* 2 Show */}
          <section className="py-16 md:py-20 px-4 md:px-6 max-w-7xl mx-auto text-left">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 md:mb-12 gap-4">
             <div>
                <p className="text-loly-sky font-bold uppercase tracking-widest text-[10px] md:text-xs mb-1 md:mb-2">Toys Collection</p>
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 font-serif italic">Trendy Variatey</h2>
             </div>
          <div className="flex gap-2">
            <Link href="/clothes">
  <button className="flex items-center gap-2 px-5 py-2.5 border-2 border-loly-sky text-loly-rose rounded-full text-xs md:text-sm font-bold hover:bg-loly-pink hover:text-white transition-all duration-300 shadow-sm active:scale-95 group">
    Discover All
    <FaArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
  </button>
  </Link>
</div>
          </div>
          {/* Responsive Grid: 2 cols on mobile, 4 on desktop */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-10">
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="group cursor-pointer">
                  <div className="bg-gray-50 rounded-2xl md:rounded-[40px] aspect-4/5 mb-3 md:mb-4 overflow-hidden relative border border-gray-100">
                     <Image
                        src="/preparing-baby-essentials.jpg"
                        alt="product"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        width={400}
                        height={500}
                     />
                  </div>
                  <h3 className="font-bold text-loly-sky text-xs md:text-base hover:text-loly-rose transition-colors line-clamp-1  font-serif">Dobby Bears</h3>
                  <p className="text-loly-rose font-bold text-xs md:text-sm font-serif">450 EGP</p>
               </div>
             ))}
          </div>
        </section>
        {/* 3. Top Seller Products */}
        <section className="py-16 md:py-20 bg-white px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
             <h2 className="text-2xl md:text-4xl font-bold text-loly-sky font-serif mb-8 md:mb-12 italic text-left">Top Seller Products</h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 text-left">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white p-4 md:p-6 rounded-3xl md:rounded-[3rem] shadow-sm hover:shadow-xl transition-all flex items-center gap-4 md:gap-6 group border border-gray-50">
                     <div className="w-16 h-16 md:w-24 md:h-24 bg-loly-pink/10 rounded-2xl md:rounded-3xl shrink-0 overflow-hidden">
                        <Image src="/up.jpg" alt="seller" className="w-full h-full object-cover" width={100} height={100} />
                     </div>
                     <div className="flex-1">
                        <div className="flex text-yellow-400 gap-0.5 mb-1 text-[8px] md:text-[10px]"><FaStar/><FaStar/><FaStar/><FaStar/></div>
                        <h4 className="font-bold text-gray-800 text-xs md:text-sm line-clamp-1 font-serif">Elegant Party Dress</h4>
                        <p className="text-loly-sky font-bold text-sm font-serif">890 EGP</p>
                     </div>
                      <button className="bg-gray-900 text-white p-4 rounded-2xl hover:bg-loly-rose transition-all shadow-lg shadow-gray-200 active:scale-90">
                                            <FaShoppingCart />
                                          </button>
                  </div>
                ))}
             </div>
          </div>
        </section>

        {/* 4. Customer Feedbacks */}
        <section className="py-16 md:py-24 px-4 md:px-6 max-w-7xl mx-auto text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-loly-rose font-serif mb-8 md:mb-12 italic">Moms Love Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
             {[1, 2, 3].map((i) => (
               <div key={i} className="bg-white border border-gray-100 p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] relative hover:border-loly-pink/30 transition-colors shadow-sm">
                  <FaQuoteLeft className="text-loly-pink/20 absolute top-4 right-6 md:top-6 md:right-8 text-2xl md:text-4xl" />
                  <div className="flex text-yellow-400 gap-1 mb-3 md:mb-4 text-[10px] md:text-xs"><FaStar/><FaStar/><FaStar/><FaStar/><FaStar/></div>
                  <p className="text-gray-600 italic mb-4 md:mb-6 text-xs md:text-sm leading-relaxed">
                    "The quality is perfect. Soft and comfy for my baby. Highly recommend Loly Kids!"
                  </p>
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-loly-pink/20 border border-white shadow-sm"></div>
                     <div>
                        <p className="font-bold text-[10px] md:text-sm text-gray-800 uppercase font-serif">Sarah Ahmed</p>
                        <p className="text-gray-400 text-[8px] md:text-[10px]">Happy Mother</p>
                     </div>
                  </div>
               </div>
             ))}
          </div>
        </section>

        {/* 5. Q&A Section */}
        <section className="py-16 md:py-24  px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-left">
             <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-serif mb-8 md:mb-10 italic text-center ">Frequently Asked Questions</h2>
             <div className="space-y-3 md:space-y-4">
                {[
                  {q: "How can I track my order?", a: "Track your order through the 'Track Order' link in the top bar."},
                  {q: "What is your return policy?", a: "We offer a 14-day return and exchange policy."},
                  {q: "Do you deliver all over Egypt?", a: "Yes, we deliver to all governorates within 3-5 days."},
                                    {q: "Do you deliver all over Egypt?", a: "Yes, we deliver to all governorates within 3-5 days."}
                ].map((faq, idx) => (
                  <div key={idx} className="bg-white rounded-xl md:rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                    <button 
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full p-4 md:p-6 flex justify-between items-center hover:bg-gray-50 transition-colors text-left"
                    >
                      <span className="font-bold text-gray-700 text-xs md:text-sm font-serif">{faq.q}</span>
                      {openFaq === idx ? <FaMinus className="text-loly-rose" size={12} /> : <FaPlus className="text-gray-400" size={12} />}
                    </button>
                    {openFaq === idx && (
                      <div className="px-4 pb-4 md:px-6 md:pb-6 text-gray-500 text-[10px] md:text-sm animate-in slide-in-from-top-2">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
             </div>
          </div>
        </section>

      </main>

     
    </div>
     <Footer />
    </div>
  
  );
}