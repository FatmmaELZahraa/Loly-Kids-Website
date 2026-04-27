"use client";

import React, { useState } from 'react';
import SNavbar from '../../components/SNavbar';
import Footer from '../../components/Footer';
import { 
  FaEdit, FaTrash, FaFolderPlus, 
  FaTimes, FaSave, FaSearch, FaFolderOpen, FaHashtag
} from 'react-icons/fa';

const initialCategories = [
  { id: 1, name: "Clothes Collection", slug: "clothes-collection", itemsCount: 45 },
  { id: 2, name: "Shoes", slug: "shoes", itemsCount: 12 },
  { id: 3, name: "Baby Bags", slug: "baby-bags", itemsCount: 8},
  { id: 4, name: "Toys", slug: "toys", itemsCount: 20 },
];

export default function ManageCategories() {
  const [categories, setCategories] = useState(initialCategories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const openModal = (category: any = null) => {
    setEditingCategory(category ? { ...category } : { name: "", slug: "" });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure? This will remove the category but not the products inside it.")) {
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <SNavbar />
      <div className="min-h-screen bg-gray-50 flex flex-col" dir="ltr">
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12 text-left">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 font-serif ">Categories Management</h1>
              <p className="text-gray-400 text-sm italic">Organize your products into clean, browseable sections</p>
            </div>
            <button 
              onClick={() => openModal()}
              className="bg-gray-900 text-white px-8 py-4 rounded-[2rem] font-bold flex items-center gap-2 shadow-xl hover:bg-loly-rose transition-all active:scale-95"
            >
              <FaFolderPlus /> Add New Category
            </button>
          </div>

          {/* Search Bar - Re-enabled and Styled */}
        

          {/* Categories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCategories.map((cat) => (
              <div key={cat.id} className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 group hover:shadow-xl hover:border-loly-sky/20 transition-all duration-300 relative overflow-hidden">
                {/* Decorative Background Icon */}
                <FaFolderOpen className="absolute -right-4 -bottom-4 text-gray-50 text-8xl rotate-12 group-hover:text-loly-sky/5 transition-colors" />
                
                <div className="relative z-10">
                  <div className="bg-loly-sky/10 w-14 h-14 rounded-2xl flex items-center justify-center text-loly-sky mb-6 group-hover:bg-loly-sky group-hover:text-white transition-all duration-300">
                    <FaFolderOpen size={24} />
                  </div>
                  
                  <h3 className="font-bold text-xl text-gray-800 font-serif italic mb-1">{cat.name}</h3>
                  <div className="flex items-center gap-2 mb-6">
                    <FaHashtag className="text-loly-rose text-[10px]" />
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">{cat.itemsCount} Products Linked</p>
                  </div>
                  
                  <div className="flex gap-4 pt-4 border-t border-gray-50">
                    <button 
                      onClick={() => openModal(cat)} 
                      className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-loly-sky transition-colors"
                    >
                      <FaEdit /> Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(cat.id)} 
                      className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <FaTrash /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* --- ADD / EDIT CATEGORY MODAL --- */}
          {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
              <div className="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl overflow-hidden relative animate-in zoom-in duration-300">
                
                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50">
                  <h2 className="text-2xl font-bold text-gray-800 font-serif italic">
                    {editingCategory?.id ? 'Modify Category' : 'Create Category'}
                  </h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-3 bg-white text-gray-400 rounded-full hover:text-loly-rose shadow-sm transition-all">
                    <FaTimes />
                  </button>
                </div>

                <div className="p-8 space-y-8 text-left">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Category Display Name</label>
                    <input 
                      type="text" 
                      value={editingCategory?.name}
                      onChange={(e) => setEditingCategory({...editingCategory, name: e.target.value})}
                      className="w-full bg-gray-50 border-none rounded-2xl p-5 focus:ring-2 focus:ring-loly-sky outline-none font-medium text-gray-800 transition-all" 
                      placeholder="e.g. Newborn Essentials" 
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">System Slug</label>
                    <div className="flex items-center gap-2 bg-gray-100 rounded-2xl p-5 text-gray-400">
                      <FaHashtag size={12} />
                      <span className="font-mono text-xs">
                        {editingCategory?.name.toLowerCase().replace(/\s+/g, '-') || 'slug-will-appear-here'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-8 border-t border-gray-100 flex gap-4 bg-gray-50">
                  <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 rounded-2xl font-bold text-gray-400 bg-white border border-gray-100 hover:bg-gray-100 transition-all">Discard</button>
                  <button className="flex-1 py-4 rounded-2xl font-bold text-white bg-gray-900 hover:bg-loly-rose transition-all flex items-center justify-center gap-2 shadow-xl shadow-loly-rose/20">
                    {editingCategory?.id ? 'Update Changes' : 'Confirm Category'}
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