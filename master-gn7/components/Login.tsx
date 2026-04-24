
import React, { useState, useEffect, useMemo } from 'react';
import { User, ShieldCheck, HeartPulse, Globe, Sparkles, Loader2, ArrowRight, Check, X, Languages, Shield, Activity, ChevronRight, Search, Lock, Eye, EyeOff, MapPin } from 'lucide-react';
import { Language } from '../types.ts';
import { generateAppLogo } from '../services/geminiService.ts';
import { LANGUAGES_DATA } from './Layout.tsx';

interface LoginProps {
  onLogin: (name: string, role: 'patient' | 'doctor', accessKey: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, language, setLanguage }) => {
  const [role, setRole] = useState<'patient' | 'doctor'>('patient');
  const [name, setName] = useState('');
  const [accessKey, setAccessKey] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showLangHub, setShowLangHub] = useState(false);
  const [langSearch, setLangSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [logoUrl, setLogoUrl] = useState<string>("https://img.icons8.com/ios-filled/100/14b8a6/mother-and-child.png");
  const [logoLoading, setLogoLoading] = useState(true);

  useEffect(() => {
    const fetchLogo = async () => {
      const generated = await generateAppLogo();
      setLogoUrl(generated);
      setLogoLoading(false);
    };
    fetchLogo();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !accessKey.trim()) return;
    setLoading(true);
    // Simulation of network latency for authentication
    setTimeout(() => {
      onLogin(name, role, accessKey);
      setLoading(false);
    }, 1200);
  };

  const currentLangObj = LANGUAGES_DATA.find(l => l.id === language) || LANGUAGES_DATA[0];
  const regions = useMemo(() => ['All', ...new Set(LANGUAGES_DATA.map(l => l.region))], []);

  const getLabel = (key: string) => {
    const labels: Record<string, any> = {
      English: {
        welcome: "Precision Care",
        subtitle: "AI-powered maternal diagnostic system with 98% accuracy.",
        roleLabel: "Select Access Role",
        patient: "Patient Portal",
        doctor: "Clinical Doctor",
        nameLabel: "Full Name",
        placeholder: "e.g. Priya Sharma",
        keyLabel: "Clinical Access Key",
        keyPlaceholder: "Enter node credentials",
        action: "Initialize Access",
        authenticating: "Verifying Node...",
        langHubTitle: "Diagnostic Interface Locale",
        langHubSub: "Choose your primary regional environment",
        region_International: 'International',
        region_North: 'North India',
        region_South: 'South India',
        region_East: 'East India',
        region_West: 'West India',
        interface: 'INTERFACE',
        all_regions: 'All Regions',
        accuracy_badge: '98% ACCURACY'
      },
      Hindi: {
        welcome: "सटीक देखभाल",
        subtitle: "98% सटीकता के साथ एआई-पावर्ड मातृ नैदानिक प्रणाली।",
        roleLabel: "एक्सेस भूमिका चुनें",
        patient: "रोगी पोर्टल",
        doctor: "क्लिनिकल डॉक्टर",
        nameLabel: "पूरा नाम",
        placeholder: "जैसे प्रिया शर्मा",
        keyLabel: "क्लिनीकल एक्सेस की",
        keyPlaceholder: "नोड क्रेडेंशियल्स दर्ज करें",
        action: "एक्सेस शुरू करें",
        authenticating: "नोड सत्यापित कर रहा है...",
        langHubTitle: "नैदानिक इंटरफ़ेस लोकेल",
        langHubSub: "अपना प्राथमिक क्षेत्रीय वातावरण चुनें",
        region_International: 'अंतर्राष्ट्रीय',
        region_North: 'उत्तर भारत',
        region_South: 'दक्षिण भारत',
        region_East: 'पूर्व भारत',
        region_West: 'पश्चिम भारत',
        interface: 'इंटरफ़ेस',
        all_regions: 'सभी क्षेत्र',
        accuracy_badge: '98% सटीकता'
      }
    };
    const current = labels[language] || labels.English;
    return current[key] || labels.English[key];
  };

  const filteredLangs = LANGUAGES_DATA.filter(l => {
    const matchesSearch = l.label.toLowerCase().includes(langSearch.toLowerCase()) || 
                          l.native.toLowerCase().includes(langSearch.toLowerCase());
    const matchesRegion = selectedRegion === 'All' || l.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row overflow-hidden font-sans selection:bg-teal-100">
      <div className="flex-1 bg-slate-950 relative overflow-hidden flex flex-col p-12 md:p-20 text-white">
        <div className="absolute top-0 right-0 w-full h-full opacity-30 bg-[radial-gradient(circle_at_80%_20%,#14b8a6_0%,transparent_50%)]"></div>
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10 flex flex-col h-full">
           <div className="flex items-center gap-6 mb-16">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full blur opacity-25"></div>
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl overflow-hidden border-2 border-teal-400/20">
                  {logoLoading ? (
                    <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
                  ) : (
                    <img src={logoUrl} alt="MASTER GN7 Logo" className="w-full h-full object-cover rounded-full" />
                  )}
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-black tracking-tight leading-none uppercase">Master <span className="text-teal-400">GN7</span></h1>
                <p className="text-[10px] font-black text-teal-400 uppercase tracking-[0.2em] mt-2">Global Precision Node</p>
              </div>
           </div>

           <div className="flex-1 flex flex-col justify-center space-y-10 max-w-xl">
              <div className="space-y-6">
                 <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-teal-400">
                    <Sparkles className="w-4 h-4" /> 98% Diagnostic Accuracy
                 </div>
                 <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.95] text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-500">
                    {getLabel('welcome')}. Global.
                 </h2>
                 <p className="text-slate-400 text-lg md:text-xl font-medium leading-relaxed">
                    Connecting rural communities to high-precision maternal diagnostics via distributed AI nodes.
                 </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10 border-t border-white/10">
                 <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-teal-500/10 rounded-2xl flex items-center justify-center text-teal-400 border border-teal-400/20">
                       <Shield className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-bold text-slate-300 uppercase tracking-widest leading-snug">Secure Clinical<br/>Encapsulation</p>
                 </div>
                 <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-400/20">
                       <Activity className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-bold text-slate-300 uppercase tracking-widest leading-snug">98% Accuracy<br/>Standards</p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="w-full md:w-[680px] bg-white p-12 md:p-24 flex flex-col justify-center relative overflow-y-auto scrollbar-hide">
        <div className="absolute top-10 right-12 z-20">
           <button 
             onClick={() => setShowLangHub(true)}
             className="px-6 py-4 bg-slate-50 border border-slate-100 rounded-3xl flex items-center gap-4 hover:bg-white hover:shadow-2xl transition-all group"
           >
              <div className={`w-8 h-8 rounded-xl ${currentLangObj.color} flex items-center justify-center text-white shadow-lg shadow-black/10`}>
                <Globe className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </div>
              <div className="text-left">
                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">{getLabel('interface')}</p>
                <p className="text-[12px] font-black text-slate-800 leading-none">{currentLangObj.native}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
           </button>
        </div>

        <div className="max-w-md mx-auto w-full space-y-10 relative z-10">
           <div className="space-y-3">
              <h3 className="text-4xl font-black text-slate-900 tracking-tighter">
                {getLabel('welcome')}
              </h3>
              <p className="text-slate-500 text-lg font-medium leading-relaxed">
                {getLabel('subtitle')}
              </p>
           </div>

           <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">{getLabel('roleLabel')}</label>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: 'patient', label: getLabel('patient'), icon: User, color: 'text-teal-500', bg: 'bg-teal-50' },
                      { id: 'doctor', label: getLabel('doctor'), icon: ShieldCheck, color: 'text-indigo-500', bg: 'bg-indigo-50' }
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => setRole(btn.id as any)}
                        className={`p-5 rounded-[2rem] border-2 flex flex-col items-center gap-3 transition-all ${
                          role === btn.id 
                            ? `bg-white border-slate-900 shadow-2xl scale-105 z-10` 
                            : 'bg-slate-50 border-transparent text-slate-400 hover:border-slate-200'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${role === btn.id ? btn.bg + ' ' + btn.color : 'bg-white text-slate-300'}`}>
                          <btn.icon className="w-5 h-5" />
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${role === btn.id ? 'text-slate-900' : 'text-slate-400'}`}>
                          {btn.label}
                        </span>
                        {role === btn.id && (
                          <div className="w-1.5 h-1.5 bg-slate-900 rounded-full"></div>
                        )}
                      </button>
                    ))}
                 </div>
              </div>

              <div className="space-y-6">
                 <div className="space-y-2.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">{getLabel('nameLabel')}</label>
                    <div className="relative group">
                        <div className={`absolute left-5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${name ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-300'}`}>
                          <User className="w-4 h-4" />
                        </div>
                        <input 
                          type="text" 
                          value={name}
                          required
                          onChange={e => setName(e.target.value)}
                          placeholder={getLabel('placeholder')} 
                          className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:bg-white focus:border-slate-900 focus:shadow-xl transition-all font-black text-slate-900 placeholder:text-slate-300" 
                        />
                    </div>
                 </div>

                 <div className="space-y-2.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">{getLabel('keyLabel')}</label>
                    <div className="relative group">
                        <div className={`absolute left-5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${accessKey ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-300'}`}>
                          <Lock className="w-4 h-4" />
                        </div>
                        <input 
                          type={showPassword ? "text" : "password"}
                          value={accessKey}
                          required
                          onChange={e => setAccessKey(e.target.value)}
                          placeholder={getLabel('keyPlaceholder')} 
                          className="w-full pl-16 pr-14 py-5 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:bg-white focus:border-slate-900 focus:shadow-xl transition-all font-black text-slate-900 placeholder:text-slate-300" 
                        />
                        <button 
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                 </div>
              </div>

              <button 
                 type="submit" 
                 disabled={!name.trim() || !accessKey.trim() || loading}
                 className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] hover:bg-black transition-all flex items-center justify-center gap-4 active:scale-[0.98] transform group"
              >
                 {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />}
                 {loading ? getLabel('authenticating') : getLabel('action')}
              </button>
           </form>
        </div>
      </div>

      {showLangHub && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-fade-in">
           <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-3xl" onClick={() => setShowLangHub(false)}></div>
           <div className="relative max-w-6xl w-full bg-white rounded-[4rem] flex flex-col h-[85vh] overflow-hidden shadow-2xl">
              
              <div className="p-12 md:p-16 border-b border-slate-100 relative z-10 bg-slate-50/50 backdrop-blur-md flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                 <div className="flex items-center gap-8">
                    <div className="w-20 h-20 bg-slate-900 rounded-[2rem] flex items-center justify-center text-teal-400 shadow-2xl">
                       <Languages className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="text-5xl font-black text-slate-900 tracking-tighter">{getLabel('langHubTitle')}</h3>
                      <p className="text-slate-500 font-medium text-xl mt-1">{getLabel('langHubSub')}</p>
                    </div>
                 </div>
                 
                 <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-96">
                       <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300" />
                       <input 
                         type="text" 
                         placeholder={getLabel('search_lang')}
                         value={langSearch}
                         onChange={e => setLangSearch(e.target.value)}
                         className="w-full pl-16 pr-8 py-6 bg-white border border-slate-200 rounded-[2rem] outline-none focus:ring-8 focus:ring-teal-500/5 focus:border-teal-500 focus:shadow-xl transition-all font-bold text-slate-800"
                       />
                    </div>
                    <button 
                      onClick={() => setShowLangHub(false)}
                      className="w-16 h-16 bg-white border border-slate-200 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-100 rounded-3xl transition-all flex items-center justify-center shadow-sm shrink-0"
                    >
                      <X className="w-8 h-8" />
                    </button>
                 </div>
              </div>

              <div className="flex-1 flex overflow-hidden">
                 {/* Regional Sidebar */}
                 <div className="hidden md:flex flex-col w-64 border-r border-slate-100 bg-slate-50/20 p-8 space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                       <MapPin className="w-3.5 h-3.5" /> REGIONS
                    </p>
                    {regions.map(reg => (
                       <button 
                         key={reg}
                         onClick={() => setSelectedRegion(reg)}
                         className={`flex items-center justify-between px-6 py-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${selectedRegion === reg ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'}`}
                       >
                          {reg === 'All' ? getLabel('all_regions') : getLabel(`region_${reg}`)}
                          {selectedRegion === reg && <div className="w-1.5 h-1.5 bg-teal-400 rounded-full"></div>}
                       </button>
                    ))}
                 </div>

                 <div className="flex-1 overflow-y-auto p-12 md:p-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 scrollbar-hide pb-24">
                    {filteredLangs.map((lang, idx) => (
                       <button
                         key={lang.id}
                         onClick={() => { setLanguage(lang.id); setShowLangHub(false); }}
                         className={`p-10 rounded-[3rem] border-2 flex flex-col items-start gap-10 transition-all group relative overflow-hidden ${
                           language === lang.id 
                             ? 'bg-slate-950 border-slate-950 text-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] scale-105 z-10' 
                             : 'bg-slate-50 border-transparent text-slate-400 hover:border-teal-100 hover:bg-white hover:shadow-2xl'
                         }`}
                       >
                          <div className="w-full flex justify-between items-start relative z-10">
                            <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-3xl shadow-lg transition-transform duration-700 group-hover:rotate-12 ${language === lang.id ? 'bg-teal-500 text-white' : 'bg-white border border-slate-100 text-slate-800'}`}>
                              {lang.icon}
                            </div>
                            {language === lang.id && (
                              <div className="p-2 bg-teal-500 text-slate-950 rounded-full shadow-lg">
                                <Check className="w-5 h-5 font-black stroke-[4px]" />
                              </div>
                            )}
                          </div>
                          
                          <div className="space-y-1 text-left relative z-10">
                             <div className="flex items-center gap-2 mb-2">
                                <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${language === lang.id ? 'text-teal-400' : 'text-slate-400'}`}>
                                  {getLabel(`region_${lang.region}`)}
                                </p>
                                <span className={`w-1 h-1 rounded-full ${language === lang.id ? 'bg-teal-400' : 'bg-slate-300'}`}></span>
                                <p className={`text-[10px] font-black uppercase tracking-[0.25em] opacity-40`}>
                                   {getLabel('accuracy_badge')}
                                </p>
                             </div>
                             <h4 className={`text-4xl font-black tracking-tighter leading-none ${language === lang.id ? 'text-white' : 'text-slate-800'}`}>
                               {lang.native}
                             </h4>
                             <p className={`text-[10px] font-bold uppercase tracking-widest opacity-30 mt-3`}>
                                {lang.label} Clinical Environment
                             </p>
                          </div>
                          
                          {/* Card Blobs */}
                          <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-10 transition-all duration-700 group-hover:scale-150 ${lang.color}`}></div>
                       </button>
                     ))}
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Login;
