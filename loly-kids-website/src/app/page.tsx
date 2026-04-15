"use client";

import { useState } from "react";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm"; // استيراد المكون الجديد

export default function Home() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-loly-blue/10 space-y-4">
      
      <div className="flex gap-4">
        {/* زر الدخول */}
        <button 
          onClick={() => setIsLoginOpen(true)}
          className="bg-loly-pink text-white px-8 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-transform"
        >
          Sign In
        </button>

        {/* زر التسجيل */}
        <button 
          onClick={() => setIsSignupOpen(true)}
          className="bg-white text-loly-blue border-2 border-loly-blue px-8 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-transform"
        >
          Sign Up
        </button>
      </div>

      {/* نوافذ الـ Popup */}
      <LoginForm 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />

      <SignupForm 
        isOpen={isSignupOpen} 
        onClose={() => setIsSignupOpen(false)} 
      />

    </main>
  );
}