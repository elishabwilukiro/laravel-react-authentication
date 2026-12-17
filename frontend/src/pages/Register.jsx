//import React from 'react'

import { useState } from "react"
import { Link, useNavigate } from "react-router"
import api from "../api/api";
import { showError, showSuccess } from "../utils/notify";
import { SyncLoader } from "react-spinners";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  // const [error, setError] = useState(''); 
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

      // if (loading) return;
      // setError('');

      if(password !== confirmPassword){
        showError('Passwords do not match');
        return;
      }

      if(!terms){
        showError('You must agree to the Terms & Conditions');
        return;
      }

      setLoading(true);

      try {
        const response = await api.post(`/register`,{
          name, 
          email, 
          password,
          password_confirmation: confirmPassword,
        });

        if(response.data.status == 201){
          showSuccess(response?.data?.message || 'Registration Successful. Please Login.')
          setTimeout(() => {
            navigate('/');
          }, 3000);

        }else{
          showError('Something Went Wrong. Please Try Again');
        }

      } catch (error) {
        const message = 
          error?.response?.data?.message || 
          error.message || 
          'Registration Failed. Please Try Again.';
        showError(message)

      }finally{
        setLoading(false);
      }
  };


  return (
    <>
    
    <div className="bg-gray-300 flex items-center justify-center min-h-screen p-4">
      <div className="bg-white rounded-lg p-8 max-w-md w-full shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100/50 text-center">
        <h1 className="text-[#5841d8] text-3xl font-bold tracking-tight mb-2">Create Account</h1>
        <p className="text-gray-500 text-md mb-8">Join Us Today</p>

        <form onSubmit={handleSubmit} className="text-left space-y-5">

          {/* Full Name */}
          <div>
            <label htmlFor="name" className="block text-gray-700 font-medium text-md mb-1.5">
              Name <span className="text-red-500 ml-0.5">*</span>
            </label>
            <input 
              type="text" 
              id="name" 
              placeholder="John Doe" 
              className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-md placeholder-gray-400 text-gray-800 text-sm focus:outline-none focus:ring-1 focus:ring-[#5841d8] focus:border-[#5841d8] transition-colors"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />
          </div>
        
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium text-md mb-1.5">
              Email <span className="text-red-500 ml-0.5">*</span>
            </label>
            <input 
              type="email" 
              id="email" 
              placeholder="you@example.com" 
              className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-md placeholder-gray-400 text-gray-800 text-sm focus:outline-none focus:ring-1 focus:ring-[#5841d8] focus:border-[#5841d8] transition-colors"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>
          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-gray-700 font-medium text-md mb-1.5">
              Password <span className="text-red-500 ml-0.5">*</span>
            </label>
            <input 
              type="password" 
              id="password" 
              placeholder="********" 
              className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-md placeholder-gray-400 text-gray-800 text-sm focus:outline-none focus:ring-1 focus:ring-[#5841d8] focus:border-[#5841d8] transition-colors"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmpassword" className="block text-gray-700 font-medium text-md mb-1.5">
              Confirm Password
            </label>
            <input 
              type="password" 
              id="password" 
              placeholder="********" 
              className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-md placeholder-gray-400 text-gray-800 text-sm focus:outline-none focus:ring-1 focus:ring-[#5841d8] focus:border-[#5841d8] transition-colors"
              value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between text-xs sm:text-sm pt-1">
            <label className="flex items-center space-x-2 text-gray-600 cursor-pointer select-none">
              <input 
                type="checkbox" 
                className="w-4 h-4 rounded border-gray-300 text-[#5841d8] focus:ring-[#5841d8]"
                checked={terms}
                onChange={(e)=>setTerms(e.target.checked)}
              />
              <span>I agree to the Terms and Conditions</span>
            </label>
          </div>
          
          { !loading ?          
            <button type="submit" className="w-full bg-[#5841d8] text-white font-medium py-2.5 px-4 rounded-md hover:bg-[#4732b8] transition-colors text-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5841d8] mt-2">
              Create Account
            </button>
            :
            <button type="button" className="w-full bg-[#5841d8] text-white font-medium py-2.5 px-4 rounded-md hover:bg-[#4732b8] transition-colors text-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5841d8] mt-2">
              <SyncLoader color='white' loading={true} size={14} />
            </button>
          }
          
        </form>

        <p className="text-gray-600 text-xs sm:text-sm">
          Already have an account? {"  "}
          <Link to={`/`} 
            className="text-[#5841d8] font-semibold hover:underline"
          >Sign In</Link>
        </p>
    
      </div>
    </div>

    </>
  )
}

export default Register
