"use client";
import React, { useState } from 'react';
import { FaUserCircle, FaBoxOpen, FaMapMarkerAlt, FaSignOutAlt, FaCamera, FaPlus, FaTrash } from 'react-icons/fa';
import { IoSettingsOutline } from 'react-icons/io5';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('orders');

  const user = {
    name: "User Name",
    email: "user@example.com",
    avatar: null, 
  };

  const tabs = [
    { id: 'orders', name: 'My Orders', icon: <FaBoxOpen /> },
    { id: 'address', name: 'Addresses', icon: <FaMapMarkerAlt /> },
    { id: 'settings', name: 'Settings', icon: <IoSettingsOutline /> },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-10 font-sans text-left ">
      <div className="flex flex-col md:flex-row gap-8 align-items-start">
        
        {/* 1. Main Content Area (Now on the Left) */}
        <main className="flex-1 w-full bg-white rounded-3xl shadow-sm border border-loly-pink/20 p-6 md:p-10 min-h-500px order-2 md:order-1">
          
          {/* My Orders Tab */}
          {activeTab === 'orders' && (
            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 font-serif">Order History</h3>
              <div className="border-2 border-dashed border-loly-pink/30 rounded-3xl p-12 flex flex-col items-center justify-center text-center">
                <div className="bg-loly-pink/10 p-6 rounded-full text-loly-rose mb-4">
                  <FaBoxOpen size={40} />
                </div>
                <p className="text-gray-500 italic">You haven't placed any orders yet.</p>
                <button className="mt-4 bg-loly-sky text-white px-8 py-2 rounded-full font-bold hover:shadow-lg transition-all hover:scale-105">
                  Start Shopping
                </button>
              </div>
            </div>
          )}

          {/* Addresses Tab */}
          {activeTab === 'address' && (
            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
              <div className="flex justify-between items-center  mb-6">
                   <button className="flex items-center gap-2 bg-loly-sky/10 text-loly-sky px-4 py-2 rounded-full text-sm font-bold hover:bg-loly-sky hover:text-white transition-all">
                  <FaPlus size={12} /> Add New
                </button>
                <h3 className="text-2xl font-bold text-gray-800 font-serif">Shipping Addresses</h3>
             
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {/* Sample Address Card */}
             <div className="border border-loly-blue/20 rounded-2xl p-3 flex  max-w-md ml-0 w-full gap-6 bg-gray-50/50">
  <div className="flex gap-4 items-start">
    <div className="bg-white p-3 rounded-full text-loly-sky shadow-sm">
      <FaMapMarkerAlt />
    </div>
    <div>
      <p className="font-bold text-gray-800">Home Address</p>
      <p className="text-sm text-gray-500">Cairo, Al Obour City, Building 12, App 4</p>
      <p className="text-xs text-gray-400 mt-1">Phone: +20 123 456 789</p>
    </div>
  </div>

  <button 
    className="text-red-300 hover:text-red-500 p-2 transition-colors ml-2" 
    title="Delete"
  >
    <FaTrash size={16} />
  </button>
</div>
              </div>
            </div>
          )}

          {/* Settings Tab */}
   
{activeTab === 'settings' && (
  <div className="animate-in fade-in slide-in-from-left-4 duration-500">
    {/* تأكدي أن العنوان والحاوية لا يملكان padding إضافي جهة اليسار */}
    <h3 className="text-2xl font-bold text-gray-800 mb-6 font-serif text-left">Account Settings</h3>
    
    {/* قمت بإزالة max-w-md إذا كنتِ تريدين الحقول بعرض أكبر، أو أبقيها مع التأكد من عدم وجود mx-auto */}
    <form className="space-y-6 w-full max-w-2xl text-left">
      
      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-600 block px-1">Full Name</label>
        <input 
          type="text" 
          placeholder="Enter your full name" 
          className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-5 py-2.5 focus:border-loly-sky outline-none transition-all text-left" 
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-600 block px-1">Email Address</label>
        <input 
          type="email" 
          placeholder="Enter your email" 
          className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-5 py-2.5 focus:border-loly-sky outline-none transition-all text-left" 
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-600 block px-1">Phone Number</label>
        <input 
          type="tel" 
          placeholder="Enter your phone number" 
          className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-5 py-2.5 focus:border-loly-sky outline-none transition-all text-left" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-600 block px-1">New Password</label>
            <input 
              type="password" 
              placeholder="********" 
              className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-5 py-2.5 focus:border-loly-sky outline-none transition-all text-left" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-600 block px-1">Current Password</label>
            <input 
              type="password" 
              placeholder="********" 
              className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-5 py-2.5 focus:border-loly-sky outline-none transition-all text-left" 
            />
          </div>
      </div>

      <div className="pt-2">
        <button className="bg-loly-pink text-white px-10 py-3 rounded-full font-bold shadow-xl hover:shadow-loly-rose/20 hover:scale-105 transition-all">
          Save Changes
        </button>
      </div>
    </form>
  </div>
)}
        </main>

        {/* 2. Sidebar (Now on the Right) */}
        <aside className="w-full md:w-1/3 bg-white rounded-3xl shadow-sm border border-loly-pink/20 overflow-hidden order-1 md:order-2 sticky top-24">
          <div className="bg-loly-pink/10 p-8 flex flex-col items-center">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-loly-pink flex items-center justify-center text-white border-4 border-white shadow-md overflow-hidden">
                {user.avatar ? <img src={user.avatar} alt="Profile" /> : <FaUserCircle size={60} />}
              </div>
              <button className="absolute bottom-0 right-0 bg-loly-rose text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform border-2 border-white">
                s
              <FaCamera size={14} />
              </button>
            </div>
            <h2 className="mt-4 text-xl font-bold text-gray-800">{user.name || "Mama Loly"}</h2>
            <p className="text-gray-500 text-sm">{user.email || "mama@lolykids.com"}</p>
          </div>

          <nav className="p-4">
            <ul className="space-y-2">
              {tabs.map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
                      activeTab === tab.id 
                      ? 'bg-loly-rose text-white shadow-md shadow-loly-rose/30' 
                      : 'text-gray-600 hover:bg-loly-pink/10 hover:text-loly-rose'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span className="font-medium text-sm">{tab.name}</span>
                  </button>
                </li>
              ))}
              <li className="pt-4 border-t border-gray-100 mt-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-50 transition-all">
                  <FaSignOutAlt className="text-lg" />
                  <span className="font-medium text-sm">Logout</span>
                </button>
              </li>
            </ul>
          </nav>
        </aside>
      </div>
    </div>
  );
};

export default Profile;