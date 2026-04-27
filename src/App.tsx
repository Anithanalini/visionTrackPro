/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, LayoutDashboard, Globe, ChevronRight } from 'lucide-react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import { THEME } from './constants';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F9FAFB] font-sans selection:bg-blue-500/30">
      {/* Top Banner */}
      <div className="bg-blue-600 py-1 text-center text-[10px] font-black uppercase tracking-[0.3em] relative z-[60]">
        Prototype Environment — Simulation Mode Active
      </div>

      {/* Navigation */}
      <nav className="fixed top-6 left-0 right-0 z-50 px-4 pointer-events-none">
        <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-6 bg-[#0A0A0A]/60 backdrop-blur-xl border border-white/10 rounded-2xl pointer-events-auto">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setView('landing')}
          >
            <Shield className="w-8 h-8 text-blue-500 group-hover:rotate-12 transition-transform" />
            <span className="text-xl font-black tracking-tighter">VisionTrack <span className="text-blue-500 italic">PRO</span></span>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => setView('landing')} className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-white transition-colors cursor-pointer">Platform</button>
              <button className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-white transition-colors cursor-pointer">Network</button>
              <button className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-white transition-colors cursor-pointer">Pricing</button>
            </div>
            <button 
              onClick={() => setView('dashboard')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                view === 'dashboard' 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' 
                  : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              {view === 'dashboard' ? 'Active Session' : 'Live Dashboard'}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        <AnimatePresence mode="wait">
          {view === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <LandingPage onLaunch={() => setView('dashboard')} />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <Dashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1F2937] py-12 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-blue-500" />
              <span className="text-lg font-bold">VisionTrack Pro</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              Securing the future of sports media with AI-powered detection and real-time monitoring. 
              Protecting intellectual property globally.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-widest text-blue-500">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Fingerprinting</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Detection Engine</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Analytics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-widest text-blue-500">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Legal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 flex justify-between items-center text-xs text-gray-500">
          <span>© 2026 VisionTrack Pro. All rights reserved.</span>
          <div className="flex gap-4">
            <Globe className="w-4 h-4 hover:text-white cursor-pointer" />
            <span className="hover:text-white cursor-pointer">English (US)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

