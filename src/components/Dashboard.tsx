import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  Search, 
  AlertCircle, 
  CheckCircle2, 
  ExternalLink, 
  BarChart3, 
  Clock, 
  Shield,
  Activity,
  ArrowUpRight,
  Loader2,
  Trash2,
  Filter,
  LayoutDashboard,
  Globe,
  Settings,
  HelpCircle,
  FileText,
  Bell,
  Menu,
  ChevronDown
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { analyzeMedia, DetectionResult } from '../services/geminiService';

const MOCK_CHART_DATA = [
  { name: '00:00', detections: 12 },
  { name: '04:00', detections: 25 },
  { name: '08:00', detections: 18 },
  { name: '12:00', detections: 42 },
  { name: '16:00', detections: 38 },
  { name: '20:00', detections: 56 },
  { name: '23:59', detections: 48 },
];

export default function Dashboard() {
  const [isUploading, setIsUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [detections, setDetections] = useState<DetectionResult[]>([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'complete'>('idle');
  const [activeTab, setActiveTab] = useState('overview');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        startAnalysis(file.name, file.type);
      }
    }, 100);
  };

  const startAnalysis = async (name: string, type: string) => {
    setIsUploading(false);
    setAnalyzing(true);
    setScanStatus('scanning');
    
    const results = await analyzeMedia(name, type);
    
    setTimeout(() => {
      setDetections(results);
      setAnalyzing(false);
      setScanStatus('complete');
    }, 2500);
  };

  const getRiskColor = (risk: string) => {
    switch(risk) {
      case 'high': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'medium': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'low': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
    }
  };

  const stats = [
    { label: "Assets", value: "1,284", icon: Shield, trend: "+12%" },
    { label: "Monitors", value: "54", icon: Activity, trend: "Live" },
    { label: "Detections", value: detections.length > 0 ? `+${detections.length}` : "28", icon: AlertCircle, trend: "Pulse" },
    { label: "Recovery", value: "$4.2M", icon: BarChart3, trend: "+8.4%" }
  ];

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'vault', label: 'Media Vault', icon: FileText },
    { id: 'monitors', label: 'Global Monitors', icon: Globe },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-[#0A0A0A]">
      {/* Sidebar Nav */}
      <aside className="w-64 border-r border-white/5 hidden lg:flex flex-col bg-[#050505] p-6">
        <div className="flex-1 space-y-6">
          <div className="space-y-1">
            {sidebarItems.map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === item.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-white/5">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mb-4 px-4">System</h4>
            <div className="space-y-1">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-all">
                <Bell className="w-4 h-4" />
                Notifications
                <span className="ml-auto w-2 h-2 bg-blue-500 rounded-full" />
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-all">
                <Settings className="w-4 h-4" />
                Settings
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-all">
                <HelpCircle className="w-4 h-4" />
                Help Support
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
           <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-black">AM</div>
              <div className="flex-1 min-w-0">
                 <div className="text-xs font-bold truncate">Anitha Mogili</div>
                 <div className="text-[10px] text-gray-500 truncate">Enterprise Plan</div>
              </div>
              <ChevronDown className="w-3 h-3 text-gray-500" />
           </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-10">
             <div>
                <h1 className="text-3xl font-black tracking-tighter">Command Center</h1>
                <p className="text-gray-500 text-sm font-medium">Monitoring 1,284 protected assets across 210 regions.</p>
             </div>
             <div className="flex gap-4">
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold">
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                   Network Live
                </div>
                <button className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all">
                   <Menu className="lg:hidden w-5 h-5" />
                   <Search className="hidden lg:block w-5 h-5" />
                </button>
             </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-white/5 bg-[#121212] group hover:border-blue-500/30 transition-all relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    <stat.icon className="w-5 h-5 text-blue-500" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-white/5 text-gray-400 rounded-lg">
                    {stat.trend}
                  </span>
                </div>
                <div className="text-3xl font-black mb-1">{stat.value}</div>
                <div className="text-gray-500 text-[10px] font-black uppercase tracking-widest leading-none">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Chart Section */}
            <div className="lg:col-span-3 space-y-8">
               <div className="p-8 rounded-3xl border border-white/5 bg-[#121212]">
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="text-lg font-black tracking-tight">Detection Velocity</h3>
                     <div className="flex gap-2 text-[10px] font-black uppercase">
                        <span className="px-2 py-1 bg-blue-600 rounded">24H</span>
                        <span className="px-2 py-1 bg-white/5 rounded text-gray-500">7D</span>
                        <span className="px-2 py-1 bg-white/5 rounded text-gray-500">30D</span>
                     </div>
                  </div>
                  <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MOCK_CHART_DATA}>
                        <defs>
                          <linearGradient id="colorDetect" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis 
                          dataKey="name" 
                          stroke="#4b5563" 
                          fontSize={10} 
                          tickLine={false} 
                          axisLine={false} 
                        />
                        <YAxis 
                          stroke="#4b5563" 
                          fontSize={10} 
                          tickLine={false} 
                          axisLine={false} 
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '12px', fontSize: '12px' }}
                          itemStyle={{ color: '#fff' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="detections" 
                          stroke="#3b82f6" 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorDetect)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
               </div>

               {/* Detection Stream */}
               <div className="bg-[#121212] rounded-3xl border border-white/5">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <h3 className="text-lg font-black tracking-tight">Live Intelligence</h3>
                  <button className="flex items-center gap-2 text-[10px] font-black uppercase text-blue-500 hover:text-blue-400 transition-colors">
                    Export Report <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="p-1 space-y-1">
                  <AnimatePresence mode="wait">
                    {detections.length === 0 ? (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-64 flex flex-col items-center justify-center text-gray-600 italic px-8 text-center"
                      >
                         <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                           <Search className="w-8 h-8 opacity-20" />
                         </div>
                         <p className="text-sm font-bold uppercase tracking-widest opacity-30">Waiting for detection trigger...</p>
                      </motion.div>
                    ) : (
                      <div className="max-h-[400px] overflow-y-auto px-2 py-3 custom-scrollbar">
                        {detections.map((detection, idx) => (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            key={idx}
                            className="p-4 rounded-2xl hover:bg-white/5 transition-all group flex items-center gap-5 mb-2 border border-transparent hover:border-white/5"
                          >
                            <div className={`p-3 rounded-2xl border ${getRiskColor(detection.riskLevel)}`}>
                               <AlertCircle className="w-5 h-5" />
                            </div>
                            
                            <div className="flex-1">
                               <div className="flex items-center gap-3 mb-1">
                                  <span className="text-sm font-black text-gray-200">{detection.location}</span>
                                  <span className="text-[9px] font-black tracking-widest bg-white/5 px-2 py-0.5 rounded uppercase text-gray-500">
                                    {Math.round(detection.confidence * 100)}% Confidence
                                  </span>
                               </div>
                               <div className="flex items-center gap-4 text-[10px] text-gray-600 font-bold uppercase tracking-wider">
                                  <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {detection.timestamp}</span>
                                  <span className="w-1 h-1 bg-gray-800 rounded-full" />
                                  <span className="tracking-[0.1em]">{detection.riskLevel} threat level</span>
                               </div>
                            </div>

                            <div className="flex gap-2">
                               <button className="px-4 py-2 rounded-xl bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.1em] hover:scale-105 transition-all">
                                  Takedown
                                </button>
                               <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/20 transition-all">
                                  <ExternalLink className="w-4 h-4 text-gray-500" />
                               </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Upload Column */}
            <div className="lg:col-span-2 space-y-8">
              <div className="p-8 rounded-3xl border border-white/5 bg-[#121212] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-full h-1 bg-blue-600/20 group-hover:bg-blue-600/40 transition-colors" />
                <h3 className="text-lg font-black tracking-tight mb-8">Asset Ingestion</h3>
                
                <label className="relative flex flex-col items-center justify-center w-full h-80 border-2 border-dashed border-white/10 rounded-3xl bg-white/[0.02] hover:bg-white/[0.04] hover:border-blue-500/50 transition-all cursor-pointer group/upload">
                  <div className="flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover/upload:scale-110 transition-transform">
                      <Upload className="w-8 h-8 text-gray-500 group-hover/upload:text-blue-500 transition-colors" />
                    </div>
                    <p className="text-lg font-bold mb-2">Drop New Media File</p>
                    <p className="text-gray-500 text-sm leading-relaxed">System will automatically extract keyframes and generate binary signatures.</p>
                  </div>
                  <input type="file" className="hidden" onChange={handleFileUpload} disabled={isUploading || analyzing} />
                  
                  <AnimatePresence>
                    {isUploading && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-[#0A0A0A]/95 flex flex-col items-center justify-center p-8 rounded-3xl z-10"
                      >
                        <p className="text-xs font-black uppercase tracking-[0.2em] mb-4 text-blue-500">Encryption In Progress</p>
                        <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mb-4">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${uploadProgress}%` }}
                            className="h-full bg-blue-600 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                          />
                        </div>
                        <p className="text-[10px] text-gray-500 font-mono tracking-widest">{uploadProgress}% SYNCED</p>
                      </motion.div>
                    )}

                    {analyzing && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-[#0A0A0A]/95 p-8 rounded-3xl z-20 flex flex-col"
                      >
                        <div className="flex-1 flex flex-col items-center justify-center text-center">
                          <div className="relative mb-8">
                            <Loader2 className="w-16 h-16 text-blue-500 animate-spin" />
                            <Shield className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-blue-400 opacity-50" />
                          </div>
                          <h4 className="text-xl font-black tracking-tight mb-4 text-white">Gemini Analysis</h4>
                          <p className="text-gray-500 text-sm max-w-xs mx-auto mb-8">AI is generating visual signatures and cross-referencing global CDN nodes...</p>
                        </div>
                        <div className="w-full grid grid-cols-5 gap-1">
                          {[1,2,3,4,5].map(i => (
                            <motion.div 
                              key={i}
                              animate={{ opacity: [0.2, 1, 0.2] }}
                              transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                              className="h-1 bg-blue-600 rounded-full"
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </label>

                <div className="mt-8 space-y-6">
                   <div>
                      <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest mb-3">
                         <span className="text-gray-500">Security Verification</span>
                         <span className="text-emerald-500">Active</span>
                      </div>
                      <div className="flex gap-2">
                         {[1,2,3,4,5,6].map(i => <div key={i} className="h-4 flex-1 bg-emerald-500/10 rounded-sm" />)}
                      </div>
                   </div>
                   
                   <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Technical Summary</h4>
                      <p className="text-[10px] text-gray-400 font-mono leading-relaxed uppercase">
                         - Gemini 1.5 Flash Engine v2.4<br />
                         - 256-bit Visual Fingerprinting<br />
                         - Global Hash Database Enabled<br />
                         - RTMP Stream Injection Monitor ACTIVE
                      </p>
                   </div>
                </div>
              </div>

              {detections.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-3xl border border-white/5 bg-blue-600/5 relative group cursor-pointer"
                >
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mb-2">Automated Incident Report</p>
                  <h4 className="text-lg font-black mb-4">Batch Protection Summary</h4>
                  <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                    Total of {detections.length} matches across 4 distinct regions. Recommend immediate automated takedown notice for high-risk matches.
                  </p>
                  <button 
                    onClick={() => { setDetections([]); setScanStatus('idle'); }}
                    className="w-full py-4 rounded-[2rem] bg-white text-blue-600 font-black tracking-tight flex items-center justify-center gap-2 hover:bg-gray-100 transition-all"
                  >
                    Execute Global Takedown
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
