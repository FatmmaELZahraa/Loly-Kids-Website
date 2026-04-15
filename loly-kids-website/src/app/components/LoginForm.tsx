// import React from 'react';
// import LolyLogo from './LolyLogo';
// const LoginForm = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans" dir="ltr">
//       <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border-t-8 border-loly-pink">
        
//         <div className="text-center mb-8">
//           <LolyLogo />
      
//         </div>

//         <form className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//             <input 
//               type="email" 
//               className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-loly-blue focus:border-transparent outline-none transition-all"
//               placeholder="example@mail.com"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
//             <input 
//               type="password" 
//               className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-loly-pink focus:border-transparent outline-none transition-all"
//               placeholder="••••••••"
//             />
//                <p className=" mt-6 text-sm text-gray-600">
   
//           <a href="#" className="text-black  hover:underline mr-1">Forget Password ?</a>
//         </p>
//           </div>

         
//           <button 
//             type="submit"
//             className="w-full  bg-loly-pink text-white font-bold py-3 rounded-lg shadow-lg transform transition hover:-translate-y-0.5 active:scale-95 transition-colors"
//           >
//            Login 
//           </button>
//         </form>

//      <button 
//             type="submit"
//             className="w-full  bg-loly-blue text-white font-bold py-3 rounded-lg shadow-lg transform transition hover:-translate-y-0.5 active:scale-95 transition-colors mt-5"
//           >
//           Don't have an account? 
//           </button>
//         {/* <p className="text-center mt-6 text-sm text-gray-600">
//           Don't have an account? 
//           <a href="#" className="text-loly-pink font-bold hover:underline mr-1">Create New Account</a>
//         </p> */}
//       </div>
//     </div>
//   );
// };

// export default LoginForm;
"use client"; 

import React from 'react';
import LolyLogo from './LolyLogo';

interface LoginFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginForm = ({ isOpen, onClose }: LoginFormProps) => {
  if (!isOpen) return null; 

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto" dir="ltr" >
      <div className="relative bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-loly-pink animate-in fade-in zoom-in duration-300 my-auto">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl font-bold"
        >
          ✕
        </button>

        <div className="text-center mb-6">
          <LolyLogo />
        </div>

        <form className="space-y-4">
          <div className="text-left rounded-xl" >
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-blue outline-none transition-all"
              placeholder="example@gmail.com"
            />
          </div>

          <div className="text-left">
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-pink outline-none transition-all"
              placeholder="••••••••"
            />
            <p className="mt-1 text-sm text-gray-600">
              <a href="#" className="text-gray-800 hover:underline">Forget Password?</a>
            </p>
          </div>

          <button 
            type="submit"
            className="w-full bg-loly-pink text-white font-bold py-3 rounded-xl shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all"
          >
            Login
          </button>
        </form>

        <button 
          className="w-full bg-loly-blue text-white font-bold py-3 rounded-xl shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all mt-4"
        >
          Don't have an account ? Sign Up
        </button>
      </div>
    </div>
  );
};

export default LoginForm;