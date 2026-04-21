// "use client"; 

// import React from 'react';
// import LolyLogo from './LolyLogo';

// interface LoginFormProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const SignupForm = ({ isOpen, onClose }: LoginFormProps) => {
//   if (!isOpen) return null; 

//   return (
//     /* 1. أضفنا overflow-y-auto هنا للسماح بالتمرير إذا كان المحتوى طويلاً */
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto" dir="ltr" >
      
//       {/* 2. أضفنا max-h-full لضمان أن النافذة لا تخرج عن حدود الشاشة */}
//       <div className="relative bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-loly-pink animate-in fade-in zoom-in duration-300 my-auto">
        
//         <button 
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl font-bold z-10"
//         >
//           ✕
//         </button>

//         <div className="text-center mb-6">
//           <LolyLogo />
//         </div>

//         <form className="space-y-4">
//           <div className="text-left">
//             <label className="block text-sm font-medium text-gray-700 mb-1">User Name</label>
//             <input 
//               type="text" 
//               className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-blue outline-none transition-all"
//               placeholder="John Doe"
//             />
//           </div>

//           <div className="text-left">
//             <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//             <input 
//               type="email" 
//               className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-blue outline-none transition-all"
//               placeholder="example@gmail.com"
//             />
//           </div>

//           <div className="text-left">
//             <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//             <input 
//               type="text" 
//               className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-blue outline-none transition-all"
//               placeholder="01068123456"
//             />
//           </div>

//           <div className="text-left space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
//               <input 
//                 type="password" 
//                 className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-pink outline-none transition-all"
//                 placeholder="••••••••"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
//               <input 
//                 type="password" 
//                 className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-pink outline-none transition-all"
//                 placeholder="••••••••"
//               />
//             </div>

//             <p className="mt-1 text-sm text-gray-600">
//               <a href="#" className="text-gray-800 hover:underline">Forget Password?</a>
//             </p>
//           </div>

//           <button 
//             type="submit"
//             className="w-full bg-loly-pink text-white font-bold py-3 rounded-xl shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all"
//           >
//             Create Account
//           </button>
//         </form>

//         <button 
//           onClick={onClose}
//           className="w-full bg-loly-blue text-white font-bold py-3 rounded-xl shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all mt-4"
//         >
//           Already have an account? Login
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SignupForm;
"use client"; 
import React, { useState } from 'react';

import { Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import LolyLogo from './LolyLogo';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // 1. Import the router
interface SignupFormProps {
  isOpen: boolean;
  onClose: () => void;
  isPage?: boolean; // إضافة الخاصية هنا
}

const SignupForm = ({ isOpen, onClose, isPage = false }: SignupFormProps) => {
  const router = useRouter(); // 2. Initialize the router
    const [showPassword, setShowPassword] = useState(false);
  // إذا لم يكن وضع "صفحة" وكان isOpen خطأ، لا تعرض شيئاً
  if (!isPage && !isOpen) return null; 

  const containerClasses = isPage 
    ? "w-full flex items-center justify-center p-4 bg-gray-50 min-h-screen" 
    : "fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto";
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would normally call your API to register the user
    console.log("Registering user...");

    // After success, redirect to home
    router.push('/');
  };
  return (
    <div className={containerClasses} dir="ltr">
      <div className={`relative bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-loly-pink animate-in fade-in zoom-in duration-300 my-auto ${isPage ? 'shadow-lg' : ''}`}>
        
        {!isPage && (
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl font-bold z-10"
          >
            ✕
          </button>
        )}

        <div className="text-center mb-6">
          <LolyLogo />
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="text-left ">
            <label className="block text-sm font-medium text-gray-700 mb-1 font-serif">User Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-blue outline-none transition-all"
              placeholder="John Doe"
            />
          </div>

          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-1 font-serif">Email Address</label>
            <input 
              type="email" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-blue outline-none transition-all"
              placeholder="example@gmail.com"
            />
          </div>

          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-1 font-serif">Phone Number</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-blue outline-none transition-all"
              placeholder="01068123456"
            />
          </div>
   <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 px-1 font-serif"> Password</label>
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

          <button 
          suppressHydrationWarning
            type="submit"
            className="w-full bg-loly-pink text-white font-bold py-3 rounded-xl shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all mt-6 font-serif"
          >
            Create Account
          </button>
        </form>

        {/* تحويل الزر السفلي لرابط ينقلك لصفحة الـ Login */}
        <Link href="/login" className="block w-full text-center bg-loly-blue text-white font-bold py-3 rounded-xl shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all mt-4 font-serif">
           Already have an account? Login
        </Link>
      </div>
    </div>
  );
};

export default SignupForm;