"use client";

import React, { useState } from 'react';
import SNavbar from '../../components/SNavbar';

import Footer from '../../components/Footer'
import { 
  FaSearch, FaFilter, FaFileExport, FaChevronDown, 
  FaChevronUp, FaWhatsapp, FaBoxOpen, FaExclamationTriangle 
} from 'react-icons/fa';
import Link from 'next/link';

// Mock Data for Admin
const initialOrders = [
  { 
    id: "LK-9954", customer: "Fatma El Zahraa", phone: "01012345678", 
    gov: "Cairo", total: 1250, status: "Pending", date: "2026-04-26",
    items: [
      { name: "Summer Set", variant: "Blue / 2Y", qty: 1, price: 450 },
      { name: "Baby Sneakers", variant: "Size 22", qty: 1, price: 800 }
    ],
    address: "123 Obour City, Cairo"
  },
  { 
    id: "LK-9955", customer: "Mahmoud Atef", phone: "01187654321", 
    gov: "Giza", total: 600, status: "Delivered", date: "2026-04-25",
    items: [{ name: "Cotton Onesie", variant: "White / 6M", qty: 1, price: 600 }],
    address: "Nile St, Giza"
  }
];

export default function AdminOrderList() {
  const [orders, setOrders] = useState(initialOrders);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleOrder = (id: string) => {
    setExpandedOrder(expandedOrder === id ? null : id);
  };

  const exportToCSV = () => {
    const headers = "Order#,Customer,Phone,Governorate,Total,Status,Date\n";
    const rows = orders.map(o => `${o.id},${o.customer},${o.phone},${o.gov},${o.total},${o.status},${o.date}`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LolyKids_Orders_${new Date().toLocaleDateString()}.csv`;
    a.click();
  };

  return (
    <>
      <SNavbar />
      <div className="min-h-screen bg-gray-50 pb-20" dir="ltr">
        
        <main className="max-w-7xl mx-auto px-4 md:px-6 py-10 text-left">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div className="text-left">
              <h1 className="text-3xl font-bold text-gray-800 font-serif ">Order Management</h1>
              <p className="text-gray-400 text-sm">Review and manage customer purchases</p>
            </div>
          
<div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
    
    {/* Manage Products Button */}
    {/* <Link href="/admin/products" className="w-full sm:w-auto">
      <button 
        className="w-full flex items-center justify-center gap-2 bg-loly-sky text-white px-6 py-3.5 rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-95 text-sm" 
        suppressHydrationWarning
      >
        <FaBoxOpen className="text-lg" /> 
        Manage Products
      </button>
    </Link> */}

    {/* Export CSV Button */}
    <button 
      onClick={exportToCSV}
      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3.5 rounded-2xl font-bold hover:bg-loly-rose transition-all shadow-lg active:scale-95 text-sm"
    >
      <FaFileExport className="text-lg" /> 
      Export CSV
    </button>
    
  </div>
          </div>

          {/* --- Filters & Search --- */}
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative col-span-1 md:col-span-2">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search by Order #, Name, or Phone..." 
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-loly-sky outline-none transition-all text-left"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select className="bg-gray-50 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-loly-sky text-left cursor-pointer">
              <option>All Statuses</option>
              <option>Pending</option>
              <option>Shipped</option>
              <option>Delivered</option>
            </select>
            <select className="bg-gray-50 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-loly-sky text-left cursor-pointer">
              <option>All Governorates</option>
              <option>Cairo</option>
              <option>Giza</option>
              <option>Alexandria</option>
            </select>
          </div>

          {/* --- Orders Table --- */}
          <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-900 text-white text-xs uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-6 font-bold font-serif">Order #</th>
                  <th className="px-6 py-6 font-bold font-serif">Customer</th>
                  <th className="px-6 py-6 font-bold font-serif">Governorate</th>
                  <th className="px-6 py-6 font-bold font-serif">Total</th>
                  <th className="px-6 py-6 font-bold font-serif">Status</th>
                  <th className="px-6 py-6 font-bold font-serif">Date</th>
                  <th className="px-6 py-6 text-center font-bold font-serif">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <React.Fragment key={order.id}>
                    <tr 
                      className={`hover:bg-loly-pink/5 cursor-pointer transition-colors ${expandedOrder === order.id ? 'bg-loly-pink/5' : ''}`}
                      onClick={() => toggleOrder(order.id)}
                    >
                      <td className="px-6 py-5 font-bold text-gray-800">{order.id}</td>
                      <td className="px-6 py-5 text-left">
                        <p className="font-bold text-sm">{order.customer}</p>
                        <p className="text-[10px] text-gray-400">{order.phone}</p>
                      </td>
                      <td className="px-6 py-5 text-sm text-gray-600">{order.gov}</td>
                      <td className="px-6 py-5 font-bold text-loly-sky">{order.total} EGP</td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-xs text-gray-400">{order.date}</td>
                      <td className="px-6 py-5 text-center">
                        <div className="flex justify-center">
                           {expandedOrder === order.id ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                      </td>
                    </tr>

                    {/* --- Expanded Details Row --- */}
                    {expandedOrder === order.id && (
                      <tr className="bg-white">
                        <td colSpan={7} className="px-10 py-8 animate-in slide-in-from-top-2 duration-300">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {/* Products List */}
                            <div className="text-left">
                              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2 font-serif">
                                <FaBoxOpen className="text-loly-rose" /> Products Ordered
                              </h4>
                              <div className="space-y-3">
                                {order.items.map((item, idx) => (
                                  <div key={idx} className="flex justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100 items-center">
                                    <div className="text-left">
                                      <p className="font-bold text-sm text-gray-800">{item.name}</p>
                                      <p className="text-[10px] text-loly-rose uppercase tracking-widest font-bold">{item.variant}</p>
                                    </div>
                                    <p className="font-bold text-gray-600 text-sm">{item.qty} x {item.price} EGP</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Logistics & Contact */}
                            <div className="space-y-6 text-left">
                              <div>
                                <h4 className="font-bold text-gray-800 mb-2 uppercase text-[10px] tracking-widest text-gray-400">Shipping Address</h4>
                                <p className="text-sm text-gray-500 leading-relaxed bg-gray-50 p-4 rounded-2xl italic border-l-4 border-loly-sky/20">
                                  {order.address}
                                </p>
                              </div>
                              <div className="flex flex-col sm:flex-row gap-4">
                                <button className="flex-1 bg-loly-sky text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-loly-sky/80 transition-all shadow-md">
                                  <FaWhatsapp /> Contact WhatsApp
                                </button>
                                <button className="flex-1 bg-white border border-gray-200 py-3 rounded-xl font-bold text-gray-400 hover:border-loly-rose hover:text-loly-rose transition-all">
                                  Update Status
                                </button>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </main>
        <div>
   <div className="w-full flex justify-center mb-10 animate-in fade-in slide-in-from-top-4 duration-700">

</div>
        </div>
      </div>
      <Footer/>
    </>
  );
}