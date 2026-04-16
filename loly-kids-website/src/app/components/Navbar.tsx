// import React, { useState } from 'react';
// import { ShoppingBag, User, Search, ChevronDown,Bell } from 'lucide-react'; 
// import { FaRegUser, FaShoppingBag, FaSearch } from 'react-icons/fa';
// import { FiUser } from 'react-icons/fi';
// import SignupForm from './SignupForm';
// import LoginForm from './LoginForm';
// import Link from "next/link";

// const Navbar = () => {
//     const [isLoginOpen, setIsLoginOpen] = useState(false);
//     const [isSignupOpen, setIsSignupOpen] = useState(false);
//     const [isClothesOpen, setIsClothesOpen] = useState(false);
    
//   return (
//     <nav className="w-full shadow-sm font-sans">
//       {/* 1. Top Bar */}
//       <div className="bg-loly-pink text-loly-rose px-6 py-2 text-xs md:text-sm flex justify-between items-center">
//         <div className="flex gap-4 items-center">
//           <span className=" text font-serif italic text-center">Loly Kids Store </span>
//           <div className="h-3 w-1px bg-loly-rose/30"></div>
//         </div>
//          <div className="flex gap-4 items-center">
//           <span className="cursor-pointer hover:font-bold font-serif italic">AR</span>
//           <div className="h-3 w-1px bg-loly-rose/30"></div>
//           <span className="cursor-pointer font-serif italic">Track Order</span>
//         </div>
//       </div>
      


//      {/* 2. Main Header */}
// <div className="bg-white px-6 py-4 flex items-center justify-between relative gap-4">
  
//   {/* Left Side: Logo & Cart (Fixed Width) */}
//   <div className="flex items-center gap-4 w-1/4 justify-start">
//     {/* <img src="/logo.jpg" alt="Loly Kids" className="h-14 md:h-16 w-auto" /> */}
//     <div className="flex items-center gap-2">

// <Link href="/profile" className="text-loly-sky hover:scale-110 transition-transform p-1">
//    <FaRegUser className="w-5 h-5" />
// </Link>
//        <button className="relative text-loly-sky hover:scale-110 transition-transform">
//          <FaShoppingBag className="w-5 h-4" />
//          <span className="absolute -top-1.5 -right-1.5 bg-loly-rose text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full border border-white">
//            0
//          </span>
//        </button>
//        <button className="relative text-loly-sky hover:scale-110 transition-transform p-1 group">
//   {/* أيقونة الجرس */}
//   <Bell className="w-5 h-5 group-hover:fill-loly-sky/10" />
  
//   <span className="absolute top-1 right-1.5 flex h-2 w-2">
//     <span className=" absolute inline-flex h-full w-full rounded-full bg-loly-rose opacity-75"></span>
//     <span className="relative inline-flex rounded-full h-2 w-2 bg-loly-rose"></span>
//   </span>
// </button>
//     </div>
//   </div>

//   {/* Center: Search Bar (Absolute Centering on Desktop) */}
//   <div className="flex-1 max-w-lg md:absolute md:left-1/2 md:-translate-x-1/2 w-full md:w-500px order-3 md:order-0">
//     <div className="flex items-center bg-gray-50 border border-loly-blue/40 rounded-full px-4 py-1.5 focus-within:border-loly-blue transition-all shadow-sm">
//       <input 
//         type="text" 
//         placeholder="Search..." 
//         className="bg-transparent w-full outline-none text-sm text-gray-600 px-2"
//       />
//       <Search className="text-gray-400 w-4 h-4 cursor-pointer hover:text-loly-sky" />
//     </div>
//   </div>

//   {/* Right Side: Auth Buttons (Fixed Width) */}
//   <div className="flex items-center gap-2 w-1/4 justify-end order-2 md:order-0">
//   <Link href="/login">
//     <button 
//       className="bg-loly-pink text-white px-3 py-1 rounded-full text-xs font-bold shadow-md hover:bg-loly-rose transition-all"
//     >
//       Sign In
//     </button>
//     </Link>
//     <button 
//       onClick={() => setIsLoginOpen(true)}
//       className="bg-loly-pink text-white px-3 py-1 rounded-full text-xs font-bold shadow-md hover:bg-loly-rose transition-all"
//     >
//       Sign In
//     </button>

//     <button 
//       onClick={() => setIsSignupOpen(true)}
//       className="bg-white text-loly-blue border border-loly-blue px-3 py-1 rounded-full text-xs font-bold shadow-sm hover:bg-loly-blue hover:text-white transition-all"
//     >
//       Sign Up
//     </button>
//   </div>

// </div>

//       {/* 3. Categories Navigation */}
   
// <div className="bg-white border-y border-gray-50 hidden md:block">
//   <ul className="flex justify-center gap-10 py-3 text-gray-600 font-medium text-sm">
    
//     {/* Clothes Item with Dropdown */}
//     <li className="relative group">
//       <button 
//         onClick={() => setIsClothesOpen(!isClothesOpen)}
//         className="flex items-center gap-1 cursor-pointer hover:text-loly-rose transition-colors outline-none"
//       >
//         Clothes 
//         <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isClothesOpen ? 'rotate-180' : ''}`} />
//       </button>

//       {/* Dropdown Menu */}
//       {isClothesOpen && (
//         <ul className="absolute top-full left-0 mt-3 w-40 bg-white border border-gray-100 shadow-lg rounded-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
//           <li className="px-4 py-2 hover:bg-loly-pink/10 hover:text-loly-rose cursor-pointer transition-colors">
//             Boys
//           </li>
//           <li className="px-4 py-2 hover:bg-loly-pink/10 hover:text-loly-rose cursor-pointer transition-colors border-t border-gray-50">
//             Girls
//           </li>
//           <li className="px-4 py-2 hover:bg-loly-pink/10 hover:text-loly-rose cursor-pointer transition-colors border-t border-gray-100">
//             Unisex
//           </li>
//         </ul>
//       )}
//     </li>

//     <li className="flex items-center gap-1 cursor-pointer hover:text-loly-sky transition-colors">
//       Shoes 
//     </li>
//     <li className="cursor-pointer hover:text-loly-rose transition-colors">Baby Bags</li>
//     <li className="cursor-pointer hover:text-loly-sky transition-colors">Toys</li>
//     <li className="cursor-pointer hover:text-loly-rose transition-colors">Baby Beds</li>
//     <li className="cursor-pointer hover:text-loly-sky transition-colors">Baby Accessories</li>
//   </ul>
// </div>
//     </nav>
//   );
// };

// export default Navbar;

"use client";
import React, { useState } from 'react';
import { Search, ChevronDown, Bell } from 'lucide-react'; 
import { FaRegUser, FaShoppingBag } from 'react-icons/fa';
import Link from "next/link";

const Navbar = () => {
  const [isClothesOpen, setIsClothesOpen] = useState(false);
    
  return (
    <nav className="w-full shadow-sm font-sans relative z-50">
      {/* 1. Top Bar */}
      <div className="bg-loly-pink text-loly-rose px-6 py-2 text-xs md:text-sm flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <span className="text font-serif italic text-center">Loly Kids Store </span>
          <div className="h-3 w-[1px] bg-loly-rose/30"></div>
        </div>
        <div className="flex gap-4 items-center">
          <span className="cursor-pointer hover:font-bold font-serif italic">AR</span>
          <div className="h-3 w-[1px] bg-loly-rose/30"></div>
          <span className="cursor-pointer font-serif italic">Track Order</span>
        </div>
      </div>

      {/* 2. Main Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between relative gap-4">
        
        {/* Left Side: Icons */}
        <div className="flex items-center gap-4 w-1/4 justify-start">
          <div className="flex items-center gap-2">
            <Link href="/profile" className="text-loly-sky hover:scale-110 transition-transform p-1">
               <FaRegUser className="w-5 h-5" />
            </Link>
            
            <button className="relative text-loly-sky hover:scale-110 transition-transform">
              <FaShoppingBag className="w-5 h-4" />
              <span className="absolute -top-1.5 -right-1.5 bg-loly-rose text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full border border-white">
                0
              </span>
            </button>

          
            <button className="relative text-loly-sky hover:scale-110 transition-transform p-1 group">
              <Bell className="w-5 h-5 group-hover:fill-loly-sky/10" />
              
              <span className="absolute top-1 right-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-loly-rose opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-loly-rose"></span>
              </span>
            </button>
          </div>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-lg md:absolute md:left-1/2 md:-translate-x-1/2 w-full order-3 md:order-0">
          <div className="flex items-center bg-gray-50 border border-loly-blue/40 rounded-full px-4 py-1.5 focus-within:border-loly-blue transition-all shadow-sm">
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent w-full outline-none text-sm text-gray-600 px-2"
            />
            <Search className="text-gray-400 w-4 h-4 cursor-pointer hover:text-loly-sky" />
          </div>
        </div>

        {/* Right Side: Auth Links (تحديث الروابط هنا) */}
        <div className="flex items-center gap-2 w-1/4 justify-end order-2 md:order-0">
          <Link href="/login">
            <button className="bg-loly-pink text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-md hover:bg-loly-rose transition-all">
              Sign In
            </button>
          </Link>

          <Link href="/signup">
            <button className="bg-white text-loly-blue border border-loly-blue px-4 py-1.5 rounded-full text-xs font-bold shadow-sm hover:bg-loly-blue hover:text-white transition-all">
              Sign Up
            </button>
          </Link>
        </div>

      </div>

      {/* 3. Categories Navigation */}
      <div className="bg-white border-y border-gray-50 hidden md:block">
        <ul className="flex justify-center gap-10 py-3 text-gray-600 font-medium text-sm">
          <li className="relative group">
            <button 
              onClick={() => setIsClothesOpen(!isClothesOpen)}
              className="flex items-center gap-1 cursor-pointer hover:text-loly-rose transition-colors outline-none"
            >
              Clothes 
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isClothesOpen ? 'rotate-180' : ''}`} />
            </button>

            {isClothesOpen && (
              <ul className="absolute top-full left-0 mt-3 w-40 bg-white border border-gray-100 shadow-lg rounded-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <li className="px-4 py-2 hover:bg-loly-pink/10 hover:text-loly-rose cursor-pointer transition-colors">Boys</li>
                <li className="px-4 py-2 hover:bg-loly-pink/10 hover:text-loly-rose cursor-pointer transition-colors border-t border-gray-50">Girls</li>
                <li className="px-4 py-2 hover:bg-loly-pink/10 hover:text-loly-rose cursor-pointer transition-colors border-t border-gray-100">Unisex</li>
              </ul>
            )}
          </li>

          <li className="cursor-pointer hover:text-loly-sky transition-colors">Shoes</li>
          <li className="cursor-pointer hover:text-loly-rose transition-colors">Baby Bags</li>
          <li className="cursor-pointer hover:text-loly-sky transition-colors">Toys</li>
          <li className="cursor-pointer hover:text-loly-rose transition-colors">Baby Beds</li>
          <li className="cursor-pointer hover:text-loly-sky transition-colors">Baby Accessories</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;