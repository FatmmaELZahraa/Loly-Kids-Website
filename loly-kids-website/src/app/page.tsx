"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Profile from "./components/Profile";
import LoginForm from "./components/LoginForm";

export default function Home() {
 
  
  return (
    <div className="min-h-screen flex flex-col bg-white">
  
      <Navbar />
  

  
      <main className="flex-1 bg-loly-light-bg/10 py-10">
     
        {/* <Profile /> */}
      </main>

    
      <Footer />
    </div>
  );
}