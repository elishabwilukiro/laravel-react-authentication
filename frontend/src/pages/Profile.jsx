//import React from 'react'

import { Link } from "react-router"

function Profile() {
  return (
    <>
      <div className="flex min-h-screen bg-[#f8f9fa] font-sans antialiased text-[#333333]">
  
        {/* Sidebar */}
        <aside className="flex flex-col w-64 bg-[#5841d8] text-white shrink-0 justify-between p-4">
          <div>
            <div className="px-4 py-5">
              <h1 className="text-xl font-bold tracking-wide">Dashboard</h1>
            </div>
            
            <nav className="mt-4 space-y-1">
              <Link to={`profile`} className="flex items-center px-4 py-3 text-sm font-medium rounded-lg bg-white/10 transition-colors">
                Profile
              </Link>
              <Link to={`logout`} className="flex items-center px-4 py-3 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors text-white/80 hover:text-white">
                Logout
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
            <div className="w-10 h-10 bg-white/20 rounded-full shrink-0"></div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">John Doe</p>
              <p className="text-xs text-white/70 truncate">john@example.com</p>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-8 overflow-y-auto">
          <header className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">Welcome back, <strong className="text-gray-800 font-semibold">John!</strong></span>
              <div className="w-8 h-8 bg-[#dbe1f9] rounded-full"></div>
            </div>
          </header>

          <div className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="md:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Personal Information</h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Full Name</p>
                    <p className="text-sm text-gray-800 font-medium">John Doe</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Email</p>
                    <p className="text-sm text-gray-800 font-medium">john@example.com</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Member Since</p>
                    <p className="text-sm text-gray-800 font-medium">January 15, 2023</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center">
                <h3 className="text-lg font-bold text-gray-900 self-center mb-6">Profile Picture</h3>
                <div className="flex flex-col items-center justify-center flex-1 py-4">
                  <div className="w-28 h-28 bg-[#dbe1f9] rounded-full mb-4"></div>
                  <button className="text-sm font-semibold text-[#5841d8] hover:underline focus:outline-none">
                    Change Photo
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Update Information</h3>
              
              <form className="space-y-5 max-w-4xl" onsubmit="return false;">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
                  <input type="text" value="John Doe" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#5841d8] focus:ring-1 focus:ring-[#5841d8] transition-colors" />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Email</label>
                  <input type="email" value="john@example.com" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#5841d8] focus:ring-1 focus:ring-[#5841d8] transition-colors" />
                </div>

                <div className="pt-2">
                  <button type="submit" className="px-5 py-2.5 bg-[#5841d8] text-white text-sm font-semibold rounded-lg shadow-sm hover:bg-[#4732be] transition-colors focus:outline-none">
                    Update Profile
                  </button>
                </div>
              </form>
            </div>

          </div>
        </main>

      </div>    
    </>
  )
}

export default Profile
