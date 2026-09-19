'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';

export default function RegisterWizardPage() {
  const params = useParams();
  const slug = (params?.slug as string) || 'event';
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(prev => prev + 1);
    }, 800);
  };

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white text-center mb-4 capitalize">
          Register for {slug.replace(/-/g, ' ')}
        </h1>
        
        {/* Progress Bar */}
        <div className="flex items-center justify-between relative px-4">
          <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-slate-800 -z-10" />
          <div 
            className="absolute left-4 top-1/2 -translate-y-1/2 h-1 bg-indigo-500 -z-10 transition-all duration-500" 
            style={{ width: `${(step - 1) * 50}%` }}
          />
          
          {[1, 2, 3].map(s => (
            <div 
              key={s} 
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                step >= s ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-slate-800 text-slate-500'
              }`}
            >
              {s}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-white">Participant Details</h2>
            <div>
              <label className="block text-sm text-slate-400 mb-2">College Institute</label>
              <input 
                type="text" 
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-300 focus:outline-none" 
                value="Institute of Chemical Technology, Mumbai" 
                disabled 
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">Registration Type</label>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200">
                Individual / Lead Participant Pass
              </div>
            </div>
            <button 
              onClick={handleNext} 
              disabled={loading} 
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20"
            >
              {loading ? 'Processing...' : 'Continue to Payment Checkout'}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-white">Payment Checkout</h2>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center">
              <div>
                <p className="text-sm text-slate-400">Event Pass Fee</p>
                <p className="text-xs text-slate-500">Zero Convenience Fee (MANZAR 21.0 subsidized)</p>
              </div>
              <span className="text-2xl font-bold text-emerald-400 font-mono">₹299</span>
            </div>
            <button 
              onClick={handleNext} 
              disabled={loading} 
              className="w-full py-3.5 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white font-bold rounded-xl hover:brightness-110 transition-all shadow-lg shadow-indigo-500/25"
            >
              {loading ? 'Opening Razorpay Gateway...' : 'Pay with Razorpay (UPI/Card)'}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 text-center py-4">
            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl border border-emerald-500/30">
              ✓
            </div>
            <h2 className="text-2xl font-bold text-white">Registration Confirmed!</h2>
            <p className="text-slate-400 text-sm">Your digital festival pass and unique QR token have been issued.</p>
            <button 
              onClick={() => window.location.href = '/tickets'} 
              className="px-8 py-3.5 bg-white text-black font-extrabold rounded-xl hover:bg-slate-200 transition-colors shadow-lg"
            >
              View My Tickets &amp; QR
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
