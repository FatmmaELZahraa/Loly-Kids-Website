"use client";

import React, { useState } from 'react';
import SNavbar from '../../components/SNavbar';
import Footer from '../../components/Footer';
import { 
  FaStar, FaCheck, FaTrash, FaUserCircle, 
  FaFilter, FaSearch, FaCommentSlash, FaCheckCircle, FaClock 
} from 'react-icons/fa';

const initialReviews = [
  { 
    id: 1, 
    customer: "Sara Ahmed", 
    product: "Soft Cotton Summer Set", 
    rating: 5, 
    comment: "The quality is amazing and the size fits perfectly for my 2-year-old. Highly recommend!", 
    status: "Pending",
    date: "2026-04-25"
  },
  { 
    id: 2, 
    customer: "Youssef Aly", 
    product: "Baby Sneakers Blue", 
    rating: 2, 
    comment: "The size was smaller than expected. I want to exchange it.", 
    status: "Pending",
    date: "2026-04-24"
  },
  { 
    id: 3, 
    customer: "Mona Hassan", 
    product: "Ramadan Gift Set", 
    rating: 5, 
    comment: "Beautiful packaging and fast delivery. Thank you Loly Kids!", 
    status: "Approved",
    date: "2026-04-20"
  }
];

export default function ModerateReviews() {
  const [reviews, setReviews] = useState(initialReviews);
  const [filter, setFilter] = useState("All");

  const filteredReviews = filter === "All" 
    ? reviews 
    : reviews.filter(r => r.status === filter);

  const handleAction = (id: number, newStatus: string) => {
    if (newStatus === "Deleted") {
      if(confirm("Are you sure you want to delete this review?")) {
        setReviews(reviews.filter(r => r.id !== id));
      }
    } else {
      setReviews(reviews.map(r => r.id === id ? { ...r, status: newStatus } : r));
    }
  };

  return (
    <>
      <SNavbar />
      <div className="min-h-screen bg-gray-50 flex flex-col" dir="ltr">
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12 text-left">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 font-serif ">Moderate Reviews</h1>
              <p className="text-gray-400 text-sm italic">Approve or remove customer feedback</p>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
              {["All", "Pending", "Approved"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${filter === tab ? 'bg-gray-900 text-white shadow-lg' : 'text-gray-400 hover:text-loly-sky'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Reviews List */}
          <div className="grid grid-cols-1 gap-6">
            {filteredReviews.length > 0 ? (
              filteredReviews.map((review) => (
                <div key={review.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-start hover:shadow-md transition-shadow relative overflow-hidden">
                  
                  {/* Status Badge - Top Right Corner */}
                  <div className={`absolute top-0 right-0 px-6 py-2 rounded-bl-3xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${
                    review.status === "Approved" 
                    ? "bg-green-100 text-green-600 border-l border-b border-green-200" 
                    : "bg-orange-100 text-orange-600 border-l border-b border-orange-200"
                  }`}>
                    {review.status === "Approved" ? <FaCheckCircle /> : <FaClock />}
                    {review.status}
                  </div>

                  {/* Avatar & Info */}
                  <div className="flex md:flex-col items-center md:items-start gap-4 md:w-40 shrink-0">
                    <FaUserCircle className="text-gray-200 text-5xl md:text-6xl" />
                    <div className="text-left">
                      <p className="font-bold font-serif text-gray-800 text-sm">{review.customer}</p>
                      <p className="text-[10px] text-gray-400 font-bold">{review.date}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3 text-left">
                    <div className="flex items-center gap-2">
                      <div className="flex text-yellow-400 text-xs">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className={i < review.rating ? "fill-current" : "text-gray-200"} />
                        ))}
                      </div>
                      <span className="text-[10px] font-black text-loly-sky uppercase tracking-[0.2em]">{review.product}</span>
                    </div>
                    
                    <p className="text-gray-600 text-sm leading-relaxed italic border-l-4 border-gray-50 pl-4 py-1">
                      "{review.comment}"
                    </p>

                    <div className="pt-4 flex items-center gap-4">
                      {review.status === "Pending" && (
                        <button 
                          onClick={() => handleAction(review.id, "Approved")}
                          className="flex items-center gap-2 bg-green-500 text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-green-600 transition-all shadow-xl shadow-green-100"
                        >
                          <FaCheck /> Approve Review
                        </button>
                      )}
                      
                      <button 
                        onClick={() => handleAction(review.id, "Deleted")}
                        className="flex items-center gap-2 bg-white border border-gray-100 text-gray-400 px-6 py-2.5 rounded-xl text-xs font-bold hover:text-red-500 hover:border-red-100 transition-all hover:bg-red-50"
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-gray-100 animate-pulse">
                <FaCommentSlash className="mx-auto text-gray-100 text-6xl mb-4" />
                <p className="text-gray-400 font-serif italic text-lg">No reviews found in this category.</p>
              </div>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}