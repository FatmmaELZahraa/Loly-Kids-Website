"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import LolyLogo from '../components/LolyLogo';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا يمكنكِ لاحقاً ربط الـ API الخاص بـ .NET لإرسال الإيميل
    console.log("Sending reset link to:", email);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4" dir="ltr">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border-t-8 border-loly-sky p-8 animate-in fade-in zoom-in duration-500">
        
        <div className="text-center mb-8">
          <LolyLogo />
        </div>

        {!isSubmitted ? (
          /* المرحلة الأولى: إدخال البريد الإلكتروني */
          <div className="animate-in slide-in-from-right-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-800 mb-2 font-serif">Forgot Password?</h2>
            <p className="text-gray-500 text-sm mb-6">
              No worries! Enter your email and we'll send you a link to reset your password.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="text-left">
                <label className="block text-sm font-semibold text-gray-600 mb-1 px-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input 
                    required
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com"
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-loly-sky outline-none transition-all bg-gray-50/50"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-loly-sky text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-loly-sky/20 hover:bg-loly-blue hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                Send Reset Link
              </button>
            </form>

            <div className="mt-8 text-center">
              <Link href="/login" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-loly-sky transition-colors">
                <ArrowLeft size={16} /> Back to Login
              </Link>
            </div>
          </div>
        ) : (
          /* المرحلة الثانية: رسالة نجاح الإرسال */
          <div className="text-center animate-in slide-in-from-bottom-4 duration-500">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 text-green-500 rounded-full mb-6">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3 font-serif">Check Your Email</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We've sent a password reset link to <br/>
              <span className="font-bold text-gray-800">{email}</span>
            </p>
            
            <div className="space-y-4">
              <p className="text-sm text-gray-400">
                Didn't receive the email? Check your spam folder or
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-loly-sky font-bold hover:underline"
              >
                Try another email
              </button>
            </div>

            {/* <Link href="/login" className="block mt-10 w-full bg-gray-100 text-gray-700 font-bold py-3 rounded-2xl hover:bg-gray-200 transition-all">
              Return to Login
            </Link> */}
          </div>
        )}
      </div>
    </div>
  );
}