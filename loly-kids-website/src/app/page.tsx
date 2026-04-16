"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  // ملاحظة: يمكنكِ نقل الـ State الخاصة بالمودلز إلى هنا إذا أردتِ التحكم بها من الصفحة الرئيسية
  // أو إبقاءها داخل الـ Navbar كما فعلنا سابقاً.
  
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 1. القائمة العلوية */}
      <Navbar />

      {/* 2. محتوى الصفحة الرئيسي */}
      <main className="flex-grow">
        {/* هنا تضعين الـ Hero Section ومنتجات Loly Kids لاحقاً */}
        <section className="py-20 text-center bg-loly-light-bg/30">
          <h1 className="text-4xl md:text-6xl font-bold text-loly-rose font-serif mb-4">
            Welcome to Loly Kids
          </h1>
          <p className="text-gray-600 text-lg">
            Discover the most adorable collections for your little ones.
          </p>
        </section>
      </main>

    
      <Footer />
    </div>
  );
}