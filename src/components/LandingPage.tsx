import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRight, ShieldCheck, Play, Check, Star } from 'lucide-react';
import { FEATURES, STEPS, PRICING, TESTIMONIALS } from '../constants';

interface LandingPageProps {
  onLaunch: () => void;
}

export default function LandingPage({ onLaunch }: LandingPageProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-20">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-500/10 rounded-full blur-[140px]" />
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px]" />
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>

        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-xl">
            <ShieldCheck className="w-3.5 h-3.5" />
            Elite Sports Protection MVP
          </div>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-8 max-w-5xl balance">
            SEE IT.<br />
            TRACK IT.<br />
            <span className="text-blue-500">PROTECT IT.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
            The definitive real-time tracking engine for global sports media. 
            Stop IP theft at the source and reclaim your digital revenue.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={onLaunch}
              className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-black text-lg flex items-center gap-3 group transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-blue-600/20"
            >
              Launch Dashboard
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full font-bold text-lg flex items-center gap-3 transition-all backdrop-blur-xl">
              <Play className="w-6 h-6 text-blue-500" />
              Product Tour
            </button>
          </div>
        </motion.div>

        {/* Brand Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-24 border-t border-white/5 pt-12 w-full max-w-6xl"
        >
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mb-10">Monitoring global networks for</p>
          <div className="flex flex-wrap justify-between items-center gap-10 opacity-40 grayscale hover:grayscale-0 transition-all duration-700 select-none">
             <div className="text-xl md:text-3xl font-black italic tracking-tighter hover:text-blue-500 transition-colors">PREMIER LEAGUE</div>
             <div className="text-xl md:text-3xl font-black italic tracking-tighter hover:text-blue-500 transition-colors">NBA</div>
             <div className="text-xl md:text-3xl font-black italic tracking-tighter hover:text-blue-500 transition-colors">F1 RACING</div>
             <div className="text-xl md:text-3xl font-black italic tracking-tighter hover:text-blue-500 transition-colors">MOTO GP</div>
             <div className="text-xl md:text-3xl font-black italic tracking-tighter hover:text-blue-500 transition-colors">UFC</div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-4 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="text-blue-500 text-sm font-black uppercase tracking-[0.3em] mb-4">Core Infrastructure</h2>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter">AI DETECTION AT<br />PLANETARY SCALE.</h3>
            </div>
            <p className="text-gray-400 max-w-sm text-lg leading-relaxed">Our proprietary neural networks scan 50,000+ data points every second.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {FEATURES.map((feature, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="p-10 rounded-3xl border border-white/5 bg-[#0A0A0A] hover:border-blue-500/40 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform ${feature.bgColor} ${feature.color}`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{feature.description}</p>
                <div className="flex items-center gap-2 text-blue-500 text-xs font-bold uppercase tracking-widest cursor-pointer group/link">
                  Learn More <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="py-32 px-4 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-black tracking-tighter mb-8 leading-tight">TRUSTED BY THE<br />INDUSTRY LEADERS.</h2>
            <div className="flex gap-1 mb-4">
              {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-blue-500 text-blue-500" />)}
            </div>
            <p className="text-gray-400">Join 500+ rights holders globally.</p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-sm">
                <p className="text-lg italic text-gray-300 mb-8 leading-relaxed">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} className="w-12 h-12 rounded-full bg-blue-500/20" alt={t.author} />
                  <div>
                    <div className="font-bold">{t.author}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-32 px-4 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-blue-500 text-sm font-black uppercase tracking-[0.3em] mb-4">Pricing Plans</h2>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">FLEXIBLE FOR ANY SCALE.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING.map((p, i) => (
              <div key={i} className={`p-10 rounded-[2.5rem] border ${p.popular ? 'border-blue-500 bg-blue-500/5' : 'border-white/5 bg-[#0A0A0A]'} relative transition-transform hover:scale-[1.02]`}>
                {p.popular && <div className="absolute top-0 right-10 -translate-y-1/2 bg-blue-600 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full shadow-2xl">Most Popular</div>}
                <div className="text-xl font-bold mb-2">{p.name}</div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-5xl font-black tracking-tighter">{p.price}</span>
                  <span className="text-gray-500 text-sm font-medium">{p.period}</span>
                </div>
                <p className="text-gray-400 text-sm mb-10 min-h-[40px]">{p.description}</p>
                <ul className="space-y-4 mb-10">
                  {p.features.map((f, fi) => (
                    <li key={fi} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center">
                        <Check className="w-3 h-3 text-blue-500" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={onLaunch}
                  className={`w-full py-4 rounded-2xl font-bold transition-all ${p.popular ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-600/10' : 'bg-white/5 hover:bg-white/10 text-white'}`}
                >
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-4 relative overflow-hidden group">
        <div className="absolute inset-0 bg-blue-600/5 group-hover:bg-blue-600/10 transition-colors pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 leading-[0.9]">NEVER LOSE SIGHT OF<br />YOUR CONTENT AGAIN.</h2>
          <button 
            onClick={onLaunch}
            className="px-12 py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-black text-2xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-blue-600/30"
          >
            Start Protecting Now
          </button>
          <p className="mt-10 text-gray-500 font-medium italic">Prototype v1.2 — Development Sandbox Environment</p>
        </div>
      </section>
    </div>
  );
}
