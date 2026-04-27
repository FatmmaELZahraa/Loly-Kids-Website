"use client";

import React, { useState } from 'react';
import ANavbar from '../../components/ANavbar';
import Footer from '../../components/Footer'
import { 
  FaPlus, FaEdit, FaTrash, FaExclamationTriangle, 
  FaBox, FaTimes, FaSave, FaUpload, FaBoxOpen, FaTimesCircle 
} from 'react-icons/fa';
import Image from 'next/image';
import Link from 'next/link';

const initialProducts = [
  {
    id: 1,
    name: "Soft Cotton Summer Set",
    category: "Summer Collection",
    price: 450,
    description: "Premium breathable cotton for hot days.",
    image: "/up.jpg",
    variants: [
      { id: 101, size: "2Y", color: "Baby Blue", stock: 3 },
      { id: 102, size: "2Y", color: "Soft Pink", stock: 0 },
      { id: 103, size: "4Y", color: "Mint Green", stock: 12 },
    ]
  },
  {
    id: 2,
    name: "Baby Sneakers Blue",
    category: "Footwear",
    price: 800,
    description: "Anti-slip soft sole sneakers.",
    image: "/up.jpg",
    variants: [
      { id: 201, size: "22", color: "Blue", stock: 5 },
      { id: 202, size: "24", color: "Blue", stock: 15 },
    ]
  }
];

export default function ManageProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const openAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product: any) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if(confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleStockUpdate = (prodId: number, variantId: number, newStock: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === prodId) {
        return {
          ...p,
          variants: p.variants.map(v => v.id === variantId ? { ...v, stock: newStock } : v)
        };
      }
      return p;
    }));
  };

  return (
    <>
      <ANavbar />
      <div className="min-h-screen bg-gray-50 flex flex-col" dir="ltr">
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-10 text-left">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 font-serif">Inventory & Products</h1>
              <p className="text-gray-400 text-sm">Manage your stock, variants, and catalog</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
              <Link href="/admin/orders" className="w-full sm:w-auto">
                <button className="w-full flex items-center justify-center gap-2 bg-white border-2 border-loly-sky text-loly-sky px-8 py-4 rounded-2xl font-bold hover:bg-loly-sky hover:text-white transition-all shadow-lg active:scale-95 group">
                  <FaBoxOpen className="group-hover:scale-110 transition-transform text-lg" />
                  <span>Manage Orders</span>
                </button>
              </Link>
              <button 
                onClick={openAddModal}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-loly-sky text-white px-8 py-4 rounded-2xl font-bold hover:bg-gray-900 transition-all shadow-xl active:scale-95 group"
              >
                <FaPlus className="group-hover:rotate-90 transition-transform text-lg" />
                <span>Add Product</span>
              </button>
            </div>
          </div>

          {/* Statistics Bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="bg-orange-100 text-orange-600 p-4 rounded-2xl"><FaExclamationTriangle size={24}/></div>
              <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest font-serif">Low Stock Alerts</p>
                <p className="text-2xl font-bold text-gray-800 font-serif">3 Variants</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="bg-red-100 text-red-600 p-4 rounded-2xl"><FaTimesCircle size={24}/></div>
              <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest font-serif">Out of Stock</p>
                <p className="text-2xl font-bold text-gray-800 font-serif">1 Variant</p>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-1/4 p-6 bg-gray-50 flex flex-col items-center justify-center border-r border-gray-100">
                    <div className="relative w-32 h-32 rounded-3xl overflow-hidden border-4 border-white shadow-sm mb-4">
                      <Image src={product.image} alt={product.name} fill className="object-cover" />
                    </div>
                    <h3 className="font-bold text-gray-800 text-center text-sm">{product.name}</h3>
                    <p className="text-[10px] text-loly-sky font-bold uppercase mt-1">{product.category}</p>
                    <div className="flex gap-2 mt-6">
                      <button onClick={() => openEditModal(product)} className="p-3 bg-white text-gray-400 rounded-xl hover:text-loly-rose transition-colors shadow-sm"><FaEdit /></button>
                      <button onClick={() => handleDelete(product.id)} className="p-3 bg-white text-gray-400 rounded-xl hover:text-red-500 transition-colors shadow-sm"><FaTrash /></button>
                    </div>
                  </div>
                  <div className="flex-1 p-8">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2 font-serif">
                      <FaBox className="text-loly-rose" /> Variant Inventory
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                      {product.variants.map((v) => (
                        <div key={v.id} className={`p-5 rounded-3xl border transition-all ${v.stock === 0 ? 'bg-red-50 border-red-100' : v.stock <= 5 ? 'bg-orange-50 border-orange-100' : 'bg-gray-50 border-gray-100'}`}>
                          <div className="flex justify-between items-start mb-4 text-left">
                            <div>
                              <p className="font-bold text-gray-800">{v.color}</p>
                              <p className="text-[10px] text-gray-400 font-bold uppercase">Size: {v.size}</p>
                            </div>
                            {v.stock <= 5 && (
                              <span className={`text-[9px] font-bold px-2 py-1 rounded-full ${v.stock === 0 ? 'bg-red-500 text-white' : 'bg-orange-500 text-white'}`}>
                                {v.stock === 0 ? 'OUT' : 'LOW'}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-4">
                            <label className="text-[10px] font-bold text-gray-400">Stock:</label>
                            <input 
                              type="number" 
                              value={v.stock}
                              onChange={(e) => handleStockUpdate(product.id, v.id, parseInt(e.target.value))}
                              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1 text-sm font-bold focus:ring-2 focus:ring-loly-sky outline-none"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* --- ADD / EDIT MODAL --- */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden relative animate-in zoom-in duration-300">
              <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="text-2xl font-bold text-gray-800 font-serif italic">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="p-3 bg-white text-gray-400 rounded-full hover:text-loly-rose shadow-sm"><FaTimes /></button>
              </div>

              <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto text-left">
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-[2rem] p-6 bg-gray-50 group cursor-pointer hover:border-loly-sky transition-all">
                  <FaUpload className="text-gray-300 text-2xl mb-2 group-hover:text-loly-sky" />
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Upload Product Image</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase px-2">Name</label>
                    <input type="text" defaultValue={editingProduct?.name || ""} className="w-full bg-gray-50 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-loly-sky" placeholder="Product Name" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase px-2">Price (EGP)</label>
                    <input type="number" defaultValue={editingProduct?.price || ""} className="w-full bg-gray-50 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-loly-sky" placeholder="0.00" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase px-2">Description</label>
                  <textarea defaultValue={editingProduct?.description || ""} className="w-full bg-gray-50 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-loly-sky h-24 resize-none" placeholder="Enter details..." />
                </div>
              </div>

              <div className="p-8 border-t border-gray-100 flex gap-4 bg-gray-50">
                <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 rounded-2xl font-bold text-gray-400 bg-white border border-gray-100">Cancel</button>
                <button className="flex-1 py-4 rounded-2xl font-bold text-white bg-gray-900 hover:bg-loly-rose transition-all flex items-center justify-center gap-2 shadow-xl">
                  <FaSave /> {editingProduct ? 'Update Product' : 'Save Product'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}