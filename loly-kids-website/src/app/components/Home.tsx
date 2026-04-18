// "use client";
// import React, { useState } from 'react';
// // استيراد الأيقونات من Font Awesome فقط
// import { FaSearch, FaChevronDown, FaBell, FaBars, FaTimes } from 'react-icons/fa';
// import { FaRegUser, FaShoppingBag } from 'react-icons/fa'; // أيقونات الفايل والسلة من FA
// import Link from "next/link";

// const Navbar = () => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
//   return (
//     <nav className="w-full shadow-sm font-sans relative z-50 bg-white">
//       {/* 1. Top Bar */}
//       <div className="bg-loly-pink text-loly-rose px-4 md:px-6 py-2 text-[10px] md:text-sm flex justify-between items-center">
//         <div className="flex gap-4 items-center">
//           <span className="text font-serif italic">Loly Kids Store</span>
//           <div className="h-3 w-[1px] bg-loly-rose/30 hidden sm:block"></div>
//         </div>
//         <div className="flex gap-4 items-center">
//           <span className="cursor-pointer hover:font-bold font-serif italic transition-all">AR</span>
//           <div className="h-3 w-[1px] bg-loly-rose/30"></div>
//           <span className="cursor-pointer font-serif italic hover:text-white transition-colors">Track Order</span>
//         </div>
//       </div>

//       {/* 2. Main Header: Unified Row */}
//       <div className="px-4 md:px-6 py-4 flex items-center justify-between gap-4">
        
//         {/* LEFT: Mobile Menu Button (Only Mobile) */}
//         <div className="md:hidden flex items-center">
//           <button 
//             onClick={() => setIsMobileMenuOpen(true)}
//             className="p-1 text-loly-sky hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <FaBars className="w-6 h-6" />
//           </button>
//         </div>

//         {/* Center/Main Icons Group (Profile, Cart, Bell) */}
//         <div className="flex items-center gap-2 sm:gap-4">
//           <button className="relative text-loly-sky hover:scale-110 transition-transform p-1 group">
//             <FaBell className="w-5 h-5 md:w-6 md:h-6" />
//             <span className="absolute top-1 right-1 flex h-1.5 w-1.5">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-loly-rose opacity-75"></span>
//               <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-loly-rose"></span>
//             </span>
//           </button>

//           <Link href="/profile" className="text-loly-sky hover:scale-110 transition-transform p-1">
//              <FaRegUser className="w-5 h-5 md:w-6 md:h-6" />
//           </Link>

//           <button className="relative text-loly-sky hover:scale-110 transition-transform p-1">
//             <FaShoppingBag className="w-5 h-5 md:w-6 md:h-6" />
//             <span className="absolute top-0 right-0 bg-loly-rose text-white text-[8px] md:text-[9px] w-4 h-4 flex items-center justify-center rounded-full border border-white">
//               0
//             </span>
//           </button>
//         </div>

//         {/* Right Side: Auth Buttons (Desktop Only) */}
//         <div className="hidden md:flex items-center gap-3">
//           <Link href="/login">
//             <button className="bg-loly-pink text-white px-5 py-2 rounded-full text-xs font-bold shadow-sm hover:bg-loly-rose transition-all">Sign In</button>
//           </Link>
//           <Link href="/signup">
//             <button className="bg-white text-loly-blue border border-loly-blue px-5 py-2 rounded-full text-xs font-bold shadow-sm hover:bg-loly-blue hover:text-white transition-all">Sign Up</button>
//           </Link>
//         </div>
//       </div>

//       {/* Mobile Search Bar */}
//       <div className="md:hidden px-4 pb-4 bg-white">
//         <div className="flex items-center bg-gray-50 border border-loly-blue/40 rounded-full px-4 py-1.5">
//           <input 
//             type="text" 
//             placeholder="Search..." 
//             className="bg-transparent w-full outline-none text-xs text-gray-600 px-2 text-left"
//           />
//           <FaSearch className="text-gray-400 w-4 h-4" />
//         </div>
//       </div>

//       {/* 3. Desktop Navigation (Links & Categories) */}
//       <div className="bg-white border-y border-gray-50 hidden md:block">
//         <ul className="flex justify-center gap-8 py-3 text-gray-600 font-medium text-sm overflow-x-auto whitespace-nowrap px-4 no-scrollbar">
//           <li className="hover:text-loly-rose transition-colors"><Link href="/">Home</Link></li>
//           <li className="hover:text-loly-sky transition-colors"><Link href="/about">About</Link></li>
          
//           <li className="relative group">
//             <button 
//               onClick={() => setIsClothesOpen(!isClothesOpen)}
//               className="flex items-center gap-1 hover:text-loly-rose outline-none"
//             >
//               Clothes <FaChevronDown className={`w-3.5 h-3.5 transition-transform ${isClothesOpen ? 'rotate-180' : ''}`} />
//             </button>
//             {isClothesOpen && (
//               <ul className="absolute top-full left-0 mt-3 w-40 bg-white border border-gray-100 shadow-lg rounded-xl py-2 z-50 animate-in fade-in zoom-in duration-200">
//                 <li className="px-4 py-2 hover:bg-loly-pink/10 hover:text-loly-rose cursor-pointer transition-colors text-left">Boys</li>
//                 <li className="px-4 py-2 hover:bg-loly-pink/10 hover:text-loly-rose cursor-pointer transition-colors border-t border-gray-50 text-left">Girls</li>
//                 <li className="px-4 py-2 hover:bg-loly-pink/10 hover:text-loly-rose cursor-pointer transition-colors border-t border-gray-100 text-left">Unisex</li>
//               </ul>
//             )}
//           </li>

//           <li className="hover:text-loly-sky transition-colors"><Link href="/Shoes">Shoes</Link></li>
//           <li className="hover:text-loly-rose transition-colors"><Link href="/Baby Bags">Baby Bags</Link></li>
//           <li className="hover:text-loly-sky transition-colors"><Link href="/Toys">Toys</Link></li>
//           <li className="hover:text-loly-rose transition-colors"><Link href="/contact">Contact</Link></li>
//         </ul>
//       </div>

//       {/* 4. Mobile Side Menu (Drawer) */}
//       {isMobileMenuOpen && (
//         <div className="fixed inset-0 z-[100] md:hidden">
//           <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
//           <div className="absolute top-0 left-0 w-3/4 max-w-[300px] h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
//             <div className="p-6 flex justify-between items-center border-b border-gray-50">
//               <span className="font-serif italic font-bold text-loly-rose text-lg">Loly Menu</span>
//               <button onClick={() => setIsMobileMenuOpen(false)}><FaTimes className="w-6 h-6 text-gray-400" /></button>
//             </div>
//             <div className="flex-1 overflow-y-auto p-6 space-y-6 text-left">
//               <div className="flex flex-col gap-2">
//                 <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="bg-loly-pink text-white py-3 rounded-xl text-center font-bold">Sign In</Link>
//                 <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)} className="border border-loly-blue text-loly-blue py-3 rounded-xl text-center font-bold">Sign Up</Link>
//               </div>
//               <ul className="space-y-4 text-gray-700 font-semibold text-left">
//                 <li><Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link></li>
//                 <li><Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link></li>
//                 <li><Link href="/Clothes" onClick={() => setIsMobileMenuOpen(false)}>Clothes (Boys, Girls, Unisex)</Link></li>
//                 <li><Link href="/Shoes" onClick={() => setIsMobileMenuOpen(false)}>Shoes</Link></li>
//                 <li><Link href="/Toys" onClick={() => setIsMobileMenuOpen(false)}>Toys</Link></li>
//                 <li><Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link></li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;