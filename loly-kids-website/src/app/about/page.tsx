"use client";

import React from 'react';
import Image from 'next/image';
import { FaHeart, FaStar, FaShieldAlt, FaMagic } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow bg-white pb-20" dir="ltr">
        
        {/* 1. Hero Section: القصة والترحيب */}
        <section className="relative bg-loly-pink/10 py-16 md:py-24 px-4 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className="flex-1 text-left animate-in fade-in slide-in-from-left-8 duration-1000">
              <h1 className="text-4xl md:text-6xl font-bold text-loly-sky font-serif mb-6 italic leading-tight">
                Made with Love <br /> for Little Wonders
              </h1>
              <p className="text-loly-rose text-lg leading-relaxed mb-8 max-w-xl font-serif italic">
                At Loly Kids, we believe every child deserves to feel comfortable and look adorable. 
                Our journey started with a simple dream: to provide moms in Egypt with high-quality, 
                stylish, and soft clothing that tells a story of care and joy.
              </p>
            </div>
            
            <div className="flex-1 animate-in fade-in zoom-in duration-1000">
              <div className="relative">
                <div className="absolute -inset-4 bg-loly-rose/20 rounded-full blur-3xl animate-pulse"></div>
                <Image
                  src="/girl.jpg" 
                  alt="Happy Kids" 
                  className="relative h-80 rounded-3xl shadow-2xl w-full max-w-md mx-auto transform rotate-2 hover:rotate-0 transition-transform duration-500 object-contain bg-white/50 p-4"
                  width={400}
                  height={500}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Values: قيم المتجر (Font Awesome Icons) */}
        <section className="max-w-7xl mx-auto py-24 px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-serif mb-4">Why Choose Us?</h2>
            <div className="h-1.5 w-24 bg-loly-pink mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <FaHeart className="text-loly-rose" />, title: "Quality Fabrics", desc: "We select only the softest cotton and safest fabrics for delicate skin." },
              { icon: <FaStar className="text-loly-sky" />, title: "Unique Designs", desc: "Our collections are handpicked to make your little ones stand out." },
              { icon: <FaShieldAlt className="text-green-400" />, title: "Trusted Brand", desc: "Trusted by thousands of moms in Cairo and across Egypt." },
              { icon: <FaMagic className="text-orange-300" />, title: "Magic in Details", desc: "From tiny buttons to creative toys, we care about the small things." },
            ].map((val, idx) => (
              <div key={idx} className="p-8 bg-gray-50 rounded-3xl hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-left border border-transparent hover:border-loly-pink/10">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm mb-6 text-xl">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{val.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Our Vision Section */}
        <section className="bg-gray-50 py-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-16">
            <div className="flex-1 text-left">
              <span className="text-loly-sky font-bold uppercase tracking-widest text-sm">Our Vision</span>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-800 font-serif mt-4 mb-6 italic">More than just a store</h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Our vision is to become the leading kids' fashion destination in the Middle East, 
                fostering a community where parents can find everything their children need, 
                from trendsetting clothes to educational toys.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-gray-700">
                  <div className="w-2 h-2 bg-loly-rose rounded-full shrink-0"></div>
                  <span>Expansion to all Egyptian governorates.</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <div className="w-2 h-2 bg-loly-rose rounded-full shrink-0"></div>
                  <span>Supporting eco-friendly and organic products.</span>
                </li>
              </ul>
            </div>
            
            <div className="flex-1">
              <div className="grid grid-cols-2 gap-4">
                <Image src="/images.jpg" className="rounded-2xl h-64 w-full object-contain bg-white shadow-lg mt-8 p-4" alt="Loly Store" width={400} height={500} />
                <Image src="/play.jpg" className="rounded-2xl h-64 w-full object-contain bg-white shadow-lg p-4" alt="Loly Toys" width={400} height={500} />
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}