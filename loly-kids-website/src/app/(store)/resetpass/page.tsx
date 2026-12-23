"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import LolyLogo from '../components/LolyLogo';
import { Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا يتم استدعاء الـ API الخاص بكِ في .NET لتحديث كلمة المرور
    setIsSuccess(true);
    
    // توجيه تلقائي لصفحة اللوجن بعد 3 ثواني
    setTimeout(() => {
      router.push('/login');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4" dir="ltr">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border-t-8 border-loly-rose p-8 animate-in fade-in zoom-in duration-500">
        
        <div className="text-center mb-8">
          <LolyLogo />
        </div>

        {!isSuccess ? (
          <div className="animate-in slide-in-from-top-4 duration-500 text-left">
            <h2 className="text-2xl font-bold text-gray-800 mb-2 font-serif">Reset Password</h2>
            <p className="text-gray-500 text-sm mb-6">
              Please enter your new password below.
            </p>

            <form onSubmit={handleReset} className="space-y-5">
              {/* كلمة المرور الجديدة */}
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-600 px-1">New Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input 
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-loly-pink outline-none transition-all bg-gray-50/50 placeholder:text-left text-left"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-loly-pink transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* تأكيد كلمة المرور */}
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-600 px-1">Confirm New Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input 
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-loly-rose outline-none transition-all bg-gray-50/50 placeholder:text-left text-left"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-loly-pink text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-loly-pink/20 hover:scale-[1.02] active:scale-95 transition-all mt-4"
              >
                Update Password
              </button>
            </form>
          </div>
        ) : (
          /* رسالة النجاح */
          <div className="text-center animate-in slide-in-from-bottom-4 duration-500">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 text-green-500 rounded-full mb-6">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3 font-serif">Password Updated!</h2>
            <p className="text-gray-600 mb-6">
              Your password has been changed successfully. <br/>
              Redirecting you to login page...
            </p>
            <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-green-500 h-full animate-progress-bar"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}