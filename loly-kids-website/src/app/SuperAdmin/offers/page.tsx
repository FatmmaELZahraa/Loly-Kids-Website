
"use client";

import React, { useState } from 'react';
import SNavbar from '../../components/SNavbar';
import Footer from '../../components/Footer';
import { FaPlus, FaTrash, FaCalendarAlt, FaTag, FaTimes, FaSave, FaEdit } from 'react-icons/fa';

const initialOffers = [
  { id: 1, title: "Summer Sale 2026", discount: 25, endDate: "2026-06-30", status: "Active", category: "Summer Collection" },
  { id: 2, title: "Eid Al-Adha Gift", discount: 15, endDate: "2026-05-15", status: "Scheduled", category: "All Products" },
  { id: 3, title: "Ramadan Gift", discount: 15, endDate: "2026-05-15", status: "Scheduled", category: "Toys" }
];

export default function OffersManagement() {
  const [offers, setOffers] = useState(initialOffers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState<any>(null);

  const isAdminSuper = true; 

  if (!isAdminSuper) {
    return <div className="text-center py-20 font-bold text-red-500">Access Denied</div>;
  }

 
  const openAddModal = () => {
    setEditingOffer(null);
    setIsModalOpen(true);
  };

  const openEditModal = (offer: any) => {
    setEditingOffer(offer);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if(confirm("Are you sure you want to delete this offer?")) {
      setOffers(offers.filter(o => o.id !== id));
    }
  };

  return (
    <>
      <SNavbar />
      <div className="min-h-screen bg-gray-50 flex flex-col" dir="ltr">
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12 text-left">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 font-serif">Flash Offers & Discounts</h1>
              <p className="text-gray-400 text-sm">Create and manage seasonal sales</p>
            </div>
            <button 
              onClick={openAddModal}
              className="bg-loly-rose text-white px-8 py-4 rounded-2xl font-bold font-serif flex items-center gap-2 shadow-xl hover:bg-gray-900 transition-all active:scale-95"
            >
              <FaPlus /> Create New Offer
            </button>
          </div>

          {/* Offers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {offers.map((offer) => (
              <div key={offer.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 bg-loly-sky/10 text-loly-sky rounded-bl-[2rem] font-bold text-xl">
                  {offer.discount}% OFF
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2 font-serif">
                    <FaTag className="text-loly-rose" /> {offer.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-2"><FaCalendarAlt /> Ends: {offer.endDate}</span>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${offer.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                      {offer.status}
                    </span>
                  </div>
                  <div className="pt-4 flex gap-4">
                    <button 
                      onClick={() => openEditModal(offer)}
                      className="text-xs font-bold text-gray-400 hover:text-loly-sky transition-colors flex items-center gap-1"
                    >
                      <FaEdit size={12}/> Edit Offer
                    </button>
                    <button 
                      onClick={() => handleDelete(offer.id)}
                      className="text-xs font-bold text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1"
                    >
                      <FaTrash size={12}/> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* --- ADD / EDIT OFFER MODAL --- */}
          {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
              <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden relative animate-in zoom-in duration-300">
                
                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50">
                  <h2 className="text-2xl font-bold text-gray-800 font-serif ">
                    {editingOffer ? 'Edit Offer' : 'New Discount Offer'}
                  </h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-3 bg-white text-gray-400 rounded-full hover:text-loly-rose shadow-sm">
                    <FaTimes />
                  </button>
                </div>

                <div className="p-8 space-y-6 text-left">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Offer Title</label>
                    <input 
                      type="text" 
                      defaultValue={editingOffer?.title || ""}
                      className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-loly-sky outline-none font-medium" 
                      placeholder="e.g. Summer Break Sale" 
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Discount %</label>
                      <input 
                        type="number" 
                        defaultValue={editingOffer?.discount || ""}
                        className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-loly-sky outline-none font-medium" 
                        placeholder="25" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">End Date</label>
                      <input 
                        type="date" 
                        defaultValue={editingOffer?.endDate || ""}
                        className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-loly-sky outline-none font-medium" 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Targeted Category</label>
                    <select 
                      defaultValue={editingOffer?.category || "All Products"}
                      className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-loly-sky outline-none font-medium appearance-none"
                    >
                      <option>All Products</option>
                      <option>Summer Collection</option>
                      <option>Toys</option>
                    </select>
                  </div>
                </div>

                <div className="p-8 border-t border-gray-100 flex gap-4 bg-gray-50">
                  <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 rounded-2xl font-bold text-gray-400 bg-white border border-gray-100">Discard</button>
                  <button className="flex-1 py-4 rounded-2xl font-bold text-white bg-gray-900 hover:bg-loly-rose transition-all flex items-center justify-center gap-2 shadow-xl">
                    <FaSave /> {editingOffer ? 'Update Offer' : 'Launch Offer'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </>
  );
}