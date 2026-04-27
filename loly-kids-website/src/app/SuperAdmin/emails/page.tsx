"use client";

import React, { useState } from 'react';
import SNavbar from '../../components/SNavbar';
import Footer from '../../components/Footer';
import { FaEnvelope, FaEdit, FaSave, FaCode, FaTimes, FaTerminal } from 'react-icons/fa';


const initialTemplates = [
  { 
    id: 1, 
    name: "Order Confirmation", 
    subject: "Thank you for your order, {{customerName}}!", 
    body: "Hi {{customerName}}, we have received your order #{{orderId}}. We're getting it ready for you!",
    type: "Transaction"
  },
  { 
    id: 2, 
    name: "Welcome Email", 
    subject: "Welcome to Loly Kids Family!", 
    body: "Welcome to our store! Here is a 10% discount code for your first purchase: {{discountCode}}.",
    type: "Marketing"
  },
  { 
    id: 3, 
    name: "Order Shipped", 
    subject: "Your order is on the way!", 
    body: "Good news! Your order #{{orderId}} has been shipped and is heading to {{governorate}}.",
    type: "Shipping"
  }
];

export default function EmailTemplates() {
  const [templates, setTemplates] = useState(initialTemplates);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [editingTemplate, setEditingTemplate] = useState<any>(null);

  // فتح المودال وتجهيز بيانات القالب للتعديل
  const openEditModal = (template: any) => {
    setEditingTemplate({ ...template });
    setIsModalOpen(true);
  };

  // حفظ التغييرات في المصفوفة
  const handleSaveChanges = () => {
    setTemplates(prev => 
      prev.map(t => t.id === editingTemplate.id ? editingTemplate : t)
    );
    setIsModalOpen(false);
    // ملاحظة: هنا يجب استدعاء API الـ .NET لحفظ التعديلات في قاعدة البيانات
    console.log("Saved to Database:", editingTemplate);
  };

  return (
    <>
      <SNavbar />
      <div className="min-h-screen bg-gray-50 flex flex-col" dir="ltr">
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12 text-left">
          
          <div className="mb-10 text-left">
            <h1 className="text-3xl font-bold text-gray-800 font-serif ">Email Templates</h1>
            <p className="text-gray-400 text-sm">Customize automated messages sent to your customers</p>
          </div>

          {/* قائمة القوالب */}
          <div className="grid grid-cols-1 gap-6">
            {templates.map((template) => (
              <div key={template.id} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-6 text-left">
                  <div className="bg-loly-sky/10 text-loly-sky p-5 rounded-3xl">
                    <FaEnvelope size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 font-serif ">{template.name}</h3>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{template.type}</p>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-1 ">Subject: {template.subject}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => openEditModal(template)}
                  className="w-full md:w-auto bg-gray-900 text-white px-8 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-loly-rose transition-all shadow-lg active:scale-95"
                >
                  <FaEdit /> Edit Template
                </button>
              </div>
            ))}
          </div>

          {/* --- EDIT TEMPLATE MODAL --- */}
          {isModalOpen && editingTemplate && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
              <div className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden relative animate-in zoom-in duration-300">
                
                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50">
                  <h2 className="text-2xl font-bold text-gray-800 font-serif italic">Editing: {editingTemplate.name}</h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-3 bg-white text-gray-400 rounded-full hover:text-loly-rose shadow-sm transition-all">
                    <FaTimes />
                  </button>
                </div>

                <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
                  
                  {/* قسم التعديل */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">Email Subject Line</label>
                      <input 
                        type="text" 
                        value={editingTemplate.subject}
                        onChange={(e) => setEditingTemplate({...editingTemplate, subject: e.target.value})}
                        className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-loly-sky outline-none font-medium text-gray-800" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 flex justify-between">
                        Email Body (HTML Supported)
                        <span className="text-loly-sky lowercase flex items-center gap-1"><FaCode /> html editor</span>
                      </label>
                      <textarea 
                        rows={10}
                        value={editingTemplate.body}
                        onChange={(e) => setEditingTemplate({...editingTemplate, body: e.target.value})}
                        className="w-full bg-gray-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-loly-sky outline-none font-medium text-gray-800 resize-none font-mono text-xs leading-relaxed" 
                      />
                    </div>
                  </div>

                  {/* قسم العلامات الديناميكية (Variables) */}
                  <div className="bg-loly-pink/5 p-6 rounded-[2rem] border border-loly-pink/10 h-fit">
                   <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2 text-sm italic font-serif">
  <FaCode className="text-loly-rose" /> Available Tags
</h4>
                    <p className="text-[10px] text-gray-400 mb-4 leading-relaxed italic">Click to insert these tags into your email body to pull real data from orders.</p>
                    <div className="flex flex-wrap gap-2">
                      {["customerName", "orderId", "totalAmount", "discountCode", "governorate"].map(tag => (
                        <button 
                          key={tag}
                          onClick={() => setEditingTemplate({...editingTemplate, body: editingTemplate.body + ` {{${tag}}}`})}
                          className="bg-white px-2 py-1 rounded-lg border border-loly-pink/20 text-[10px] font-bold text-loly-rose hover:bg-loly-rose hover:text-white transition-all"
                        >
                          {"{{" + tag + "}}"}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-8 border-t border-gray-100 flex gap-4 bg-gray-50">
                  <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 rounded-2xl font-bold text-gray-400 bg-white border border-gray-100 transition-all hover:bg-gray-100">Discard Changes</button>
                  <button 
                    onClick={handleSaveChanges}
                    className="flex-1 py-4 rounded-2xl font-bold text-white bg-gray-900 hover:bg-loly-rose transition-all flex items-center justify-center gap-2 shadow-xl shadow-loly-rose/20"
                  >
                    Update Template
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