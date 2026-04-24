
import React, { useState, useEffect, useMemo } from 'react';
import { Activity, MessageSquare, Calendar, FileText, PieChart, Menu, X, HeartPulse, Bell, Check, Stethoscope, Pill, BookOpen, PhoneCall, Globe, ChevronDown, Sparkles, Trash2, Clock, AlertCircle, Loader2, Users, ClipboardList, Languages, LogOut, Settings2, Search, Compass, LayoutGrid, MapPin, CheckCircle2 } from 'lucide-react';
import { AppView, AppNotification, Language, UserProfile } from '../types.ts';
import { requestNotificationPermission } from '../services/notificationService.ts';
import { generateAppLogo } from '../services/geminiService.ts';

interface LayoutProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  children: React.ReactNode;
  notifications: AppNotification[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  userProfile: UserProfile;
}

export const LANGUAGES_DATA: { id: Language; label: string; native: string; color: string; region: string; icon: string }[] = [
  { id: 'English', label: 'English', native: 'English', color: 'bg-indigo-500', region: 'International', icon: '🌐' },
  { id: 'Hindi', label: 'Hindi', native: 'हिन्दी', color: 'bg-orange-500', region: 'North', icon: '🕉️' },
  { id: 'Marathi', label: 'Marathi', native: 'मराठी', color: 'bg-red-500', region: 'West', icon: '🚩' },
  { id: 'Bengali', label: 'Bengali', native: 'বাংলা', color: 'bg-yellow-600', region: 'East', icon: '🌉' },
  { id: 'Telugu', label: 'Telugu', native: 'తెలుగు', color: 'bg-emerald-500', region: 'South', icon: '🏛️' },
  { id: 'Tamil', label: 'Tamil', native: 'தமிழ்', color: 'bg-blue-600', region: 'South', icon: '🌴' },
  { id: 'Gujarati', label: 'Gujarati', native: 'ગુજરાતી', color: 'bg-pink-500', region: 'West', icon: '🦁' },
  { id: 'Kannada', label: 'Kannada', native: 'ಕನ್ನಡ', color: 'bg-purple-500', region: 'South', icon: '☕' },
  { id: 'Malayalam', label: 'Malayalam', native: 'മലയാളം', color: 'bg-cyan-500', region: 'South', icon: '🚢' },
  { id: 'Punjabi', label: 'Punjabi', native: 'ਪੰਜਾਬੀ', color: 'bg-amber-500', region: 'North', icon: '🌾' },
];

const Layout: React.FC<LayoutProps> = ({ 
  currentView, 
  setCurrentView, 
  children, 
  notifications, 
  markAsRead, 
  markAllAsRead,
  language,
  setLanguage,
  userProfile
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [langSearch, setLangSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [logoUrl, setLogoUrl] = useState<string>("https://img.icons8.com/ios-filled/100/14b8a6/mother-and-child.png");
  const [logoLoading, setLogoLoading] = useState(true);

  useEffect(() => {
    requestNotificationPermission();
    const fetchLogo = async () => {
      const generated = await generateAppLogo();
      setLogoUrl(generated);
      setLogoLoading(false);
    };
    fetchLogo();
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;
  const currentLangObj = LANGUAGES_DATA.find(l => l.id === language) || LANGUAGES_DATA[0];

  const regions = useMemo(() => ['All', ...new Set(LANGUAGES_DATA.map(l => l.region))], []);

  const getLabel = (view: AppView | string) => {
    const isDoctor = userProfile.role === 'doctor';
    const labels: Record<string, any> = {
      English: {
        [AppView.DASHBOARD]: 'Dashboard',
        [AppView.RISK_ASSESSMENT]: 'Risk Tracker',
        [AppView.CALL_SCHEDULER]: 'Virtual Consults',
        [AppView.EDUCATION]: 'Health Hub',
        [AppView.MEDICATION_TRACKER]: 'Pill Box',
        [AppView.DIET_PLAN]: 'Diet Plan',
        [AppView.CHATBOT]: 'Assistant',
        [AppView.APPOINTMENTS]: isDoctor ? 'Clinical Queue' : 'My Appointments',
        [AppView.REPORTS]: 'Practice Analytics',
        [AppView.PATIENT_MANAGEMENT]: 'Patient List',
        [AppView.PATIENT_DETAILS]: 'Clinical Review',
        'role_doctor': 'Clinical Doctor',
        'role_patient': 'Antenatal AI',
        'interface': 'Interface Environment',
        'switch': 'Switch Language',
        'alerts': 'Clinical Alerts',
        'clear_all': 'Mark all read',
        'no_alerts': 'No active alerts',
        'region_International': 'International',
        'region_North': 'North India',
        'region_South': 'South India',
        'region_East': 'East India',
        'region_West': 'West India',
        'search_lang': 'Search regional dialects...',
        'select_dialect': 'Select your preferred clinical environment locale.',
        'all_regions': 'All Regions',
        'accuracy_badge': '98% ACCURACY'
      },
      Hindi: {
        [AppView.DASHBOARD]: 'डैशबोर्ड',
        [AppView.RISK_ASSESSMENT]: 'जोखिम जांच',
        [AppView.CALL_SCHEDULER]: 'वर्चुअल परामर्श',
        [AppView.EDUCATION]: 'शिक्षा केंद्र',
        [AppView.MEDICATION_TRACKER]: 'दवाएं',
        [AppView.DIET_PLAN]: 'आहार योजना',
        [AppView.CHATBOT]: 'सहायक',
        [AppView.APPOINTMENTS]: isDoctor ? 'क्लिनिकल कतार' : 'मेरी नियुक्तियां',
        [AppView.REPORTS]: 'प्रैक्टिस एनालिटिक्स',
        [AppView.PATIENT_MANAGEMENT]: 'रोगी सूची',
        [AppView.PATIENT_DETAILS]: 'नैदानिक समीक्षा',
        'role_doctor': 'क्लिनिकल डॉक्टर',
        'role_patient': 'प्रसव पूर्व एआई',
        'interface': 'इंटरफ़ेस वातावरण',
        'switch': 'भाषा बदलें',
        'alerts': 'अलर्ट',
        'clear_all': 'सभी पढ़ें',
        'no_alerts': 'कोई अलर्ट नहीं',
        'region_International': 'अंतर्राष्ट्रीय',
        'region_North': 'उत्तर भारत',
        'region_South': 'दक्षिण भारत',
        'region_East': 'पूर्व भारत',
        'region_West': 'पश्चिम भारत',
        'search_lang': 'क्षेत्रीय बोलियाँ खोजें...',
        'select_dialect': 'अपना पसंदीदा नैदानिक परिवेश लोकेल चुनें।',
        'all_regions': 'सभी क्षेत्र',
        'accuracy_badge': '98% सटीकता'
      }
    };
    const currentLang = labels[language] || labels.English;
    return currentLang[view.toString()] || labels.English[view.toString()] || view;
  };

  const navItems = userProfile.role === 'doctor' ? [
    { view: AppView.PATIENT_MANAGEMENT, icon: Users },
    { view: AppView.APPOINTMENTS, icon: ClipboardList }, 
    { view: AppView.CALL_SCHEDULER, icon: PhoneCall }, 
    { view: AppView.REPORTS, icon: PieChart }, 
  ] : [
    { view: AppView.DASHBOARD, icon: Activity },
    { view: AppView.RISK_ASSESSMENT, icon: HeartPulse },
    { view: AppView.CALL_SCHEDULER, icon: PhoneCall },
    { view: AppView.EDUCATION, icon: BookOpen },
    { view: AppView.MEDICATION_TRACKER, icon: Pill },
    { view: AppView.DIET_PLAN, icon: PieChart },
    { view: AppView.CHATBOT, icon: MessageSquare },
    { view: AppView.APPOINTMENTS, icon: Calendar },
    { view: AppView.REPORTS, icon: FileText },
  ];

  const filteredLangs = LANGUAGES_DATA.filter(l => {
    const matchesSearch = l.label.toLowerCase().includes(langSearch.toLowerCase()) || 
                          l.native.toLowerCase().includes(langSearch.toLowerCase());
    const matchesRegion = selectedRegion === 'All' || l.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="flex h-screen overflow-hidden font-sans bg-slate-50 selection:bg-teal-100">
      <aside className={`fixed inset-y-0 left-0 z-50 w-80 bg-slate-950 text-white transition-all duration-500 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full border-r border-white/5">
          <button 
            onClick={() => setCurrentView(AppView.LOGIN)}
            className="p-8 pb-10 flex items-center gap-4 group hover:bg-white/5 transition-all text-left"
          >
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden border-2 border-teal-500/10 shrink-0 group-hover:scale-105 transition-transform">
               {logoLoading ? <Loader2 className="w-5 h-5 text-teal-500 animate-spin" /> : <img src={logoUrl} alt="MASTER" className="w-full h-full object-cover rounded-full" />}
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-black tracking-tight leading-none uppercase truncate">MASTER</h1>
              <p className="text-[9px] font-black text-teal-400 uppercase tracking-[0.2em] mt-1.5 flex items-center gap-2">
                {userProfile.role === 'doctor' ? getLabel('role_doctor') : getLabel('role_patient')}
                <LogOut className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </p>
            </div>
          </button>

          <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto scrollbar-hide py-2">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => { setCurrentView(item.view); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all group relative overflow-hidden ${
                  currentView === item.view ? 'bg-white/10 text-teal-400 font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {currentView === item.view && <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-50 rounded-full"></div>}
                <item.icon className={`w-5 h-5 transition-transform duration-500 group-hover:scale-110 ${currentView === item.view ? 'text-teal-400' : 'text-slate-500'}`} />
                <span className="text-sm tracking-wide">{getLabel(item.view)}</span>
              </button>
            ))}
          </nav>

          <div className="p-6">
            <button 
              onClick={() => setIsLangMenuOpen(true)}
              className="w-full p-6 bg-white/5 rounded-[2rem] border border-white/5 space-y-4 hover:bg-white/10 transition-all text-left group"
            >
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white ${currentLangObj.color} shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                        <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">{getLabel('interface')}</p>
                      <p className="text-xs font-black tracking-tight">{currentLangObj.native}</p>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-500 group-hover:translate-y-0.5 transition-transform" />
               </div>
            </button>
          </div>
        </div>

        {isLangMenuOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 animate-fade-in">
            <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-3xl" onClick={() => setIsLangMenuOpen(false)}></div>
            <div className="relative w-full max-w-6xl bg-white rounded-[4rem] shadow-[0_50px_120px_-20px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col h-[90vh] md:h-[80vh]">
               
               {/* Header Section */}
               <div className="p-10 md:p-14 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 bg-slate-50/50 relative">
                  <div className="absolute top-0 right-0 w-64 h-full bg-teal-50/50 blur-[80px] -z-10"></div>
                  <div className="flex items-center gap-8">
                    <div className="w-20 h-20 bg-slate-950 rounded-[2rem] flex items-center justify-center text-teal-400 shadow-2xl relative overflow-hidden group">
                       <div className="absolute inset-0 bg-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       <Languages className="w-10 h-10 relative z-10" />
                    </div>
                    <div>
                      <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{getLabel('switch')}</h3>
                      <p className="text-slate-500 font-medium text-lg mt-1">{getLabel('select_dialect')}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-80">
                      <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                      <input 
                        type="text" 
                        placeholder={getLabel('search_lang')}
                        value={langSearch}
                        onChange={e => setLangSearch(e.target.value)}
                        className="w-full pl-16 pr-8 py-5 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-8 focus:ring-teal-500/5 focus:border-teal-500 transition-all font-bold text-slate-800 shadow-sm"
                      />
                    </div>
                    <button onClick={() => setIsLangMenuOpen(false)} className="w-16 h-16 bg-white border border-slate-200 hover:bg-rose-50 hover:text-rose-500 hover:border-rose-200 rounded-2xl transition-all flex items-center justify-center shadow-sm shrink-0">
                      <X className="w-8 h-8" />
                    </button>
                  </div>
               </div>

               {/* Modal Content - Regional Sidebar + Grid */}
               <div className="flex-1 flex overflow-hidden">
                  {/* Regional Sidebar */}
                  <div className="hidden md:flex flex-col w-64 border-r border-slate-100 bg-slate-50/30 p-8 space-y-2">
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

                  {/* Language Grid */}
                  <div className="flex-1 overflow-y-auto p-10 md:p-14 scrollbar-hide pb-32">
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredLangs.map((lang, idx) => (
                          <button 
                            key={lang.id} 
                            onClick={() => { setLanguage(lang.id); setIsLangMenuOpen(false); }}
                            className={`p-10 rounded-[3rem] text-left transition-all group relative overflow-hidden border-2 flex flex-col gap-10 animate-fade-in ${
                              language === lang.id 
                                ? 'bg-slate-950 border-slate-950 text-white shadow-[0_30px_60px_-10px_rgba(0,0,0,0.4)] scale-105 z-10' 
                                : 'bg-slate-50/50 border-transparent text-slate-400 hover:border-teal-200 hover:bg-white hover:shadow-2xl'
                            }`}
                            style={{ animationDelay: `${idx * 50}ms` }}
                          >
                            <div className="flex justify-between items-start relative z-10">
                              <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-4xl shadow-lg transition-transform duration-700 group-hover:rotate-12 ${language === lang.id ? 'bg-teal-500 text-white' : 'bg-white border border-slate-100 text-slate-800'}`}>
                                {lang.icon}
                              </div>
                              {language === lang.id ? (
                                <div className="bg-teal-500 text-slate-950 p-2 rounded-full shadow-lg">
                                  <Check className="w-5 h-5 stroke-[4px]" />
                                </div>
                              ) : (
                                <div className="px-3 py-1 bg-slate-100 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-400">
                                   NODE {idx + 1}
                                </div>
                              )}
                            </div>

                            <div className="relative z-10">
                              <div className="flex items-center gap-2 mb-2">
                                <p className={`text-[10px] font-black uppercase tracking-[0.25em] ${language === lang.id ? 'text-teal-400' : 'text-slate-400'}`}>
                                  {getLabel(`region_${lang.region}`)}
                                </p>
                                <span className={`w-1 h-1 rounded-full ${language === lang.id ? 'bg-teal-400' : 'bg-slate-300'}`}></span>
                                <p className={`text-[10px] font-black uppercase tracking-[0.25em] opacity-60`}>
                                   {getLabel('accuracy_badge')}
                                </p>
                              </div>
                              <h4 className={`text-4xl font-black tracking-tight leading-none mb-1.5 ${language === lang.id ? 'text-white' : 'text-slate-900'}`}>
                                 {lang.native}
                              </h4>
                              <p className={`text-[10px] font-bold uppercase tracking-widest opacity-30`}>
                                 {lang.label} Clinical Environment
                              </p>
                            </div>

                            {/* Decorative elements */}
                            {language === lang.id && (
                              <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px] pointer-events-none"></div>
                            )}
                            <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-10 transition-all duration-700 group-hover:scale-150 ${lang.color}`}></div>
                          </button>
                        ))}
                     </div>
                     {filteredLangs.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center p-20 text-center space-y-6 opacity-30">
                           <Globe className="w-24 h-24 text-slate-300" />
                           <p className="font-black uppercase tracking-[0.3em] text-sm">No clinical nodes match your filter</p>
                        </div>
                     )}
                  </div>
               </div>
            </div>
          </div>
        )}
      </aside>

      <div className="flex-1 flex flex-col h-full min-w-0">
        <header className="h-20 px-6 md:px-12 flex items-center justify-between bg-white/50 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-40">
           <div className="flex items-center gap-6">
              <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
                <Menu className="w-6 h-6" />
              </button>
              <h2 className="hidden md:block text-xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                 <div className={`w-1.5 h-6 rounded-full ${userProfile.role === 'doctor' ? 'bg-indigo-600' : 'bg-teal-500'}`}></div>
                 {getLabel(currentView)}
              </h2>
           </div>

           <div className="flex items-center gap-4 md:gap-8">
              <div className="relative">
                <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="p-3 text-slate-600 hover:bg-slate-100 rounded-2xl relative transition-all">
                   <Bell className="w-6 h-6" />
                   {unreadCount > 0 && <span className="absolute top-2.5 right-2.5 w-5 h-5 bg-rose-500 text-[10px] font-black text-white flex items-center justify-center rounded-full border-2 border-white animate-bounce">{unreadCount}</span>}
                </button>

                {isNotifOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsNotifOpen(false)} />
                    <div className="absolute right-0 mt-4 w-96 bg-white rounded-3xl shadow-2xl border border-slate-100 z-20 overflow-hidden animate-fade-in">
                       <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                          <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">{getLabel('alerts')}</h3>
                          <button onClick={markAllAsRead} className="text-[10px] font-bold text-teal-600 hover:underline">{getLabel('clear_all')}</button>
                       </div>
                       <div className="max-h-[450px] overflow-y-auto scrollbar-hide">
                          {notifications.length > 0 ? notifications.map((n) => (
                              <div key={n.id} onClick={() => markAsRead(n.id)} className={`p-6 border-b border-slate-50 flex gap-4 cursor-pointer hover:bg-slate-50 transition-colors ${!n.read ? 'bg-teal-50/30' : ''}`}>
                                 <div className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center ${n.type === 'critical' ? 'bg-rose-100 text-rose-600' : n.type === 'warning' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}><Bell className="w-5 h-5" /></div>
                                 <div className="space-y-1">
                                    <p className="text-xs font-black text-slate-800">{n.title}</p>
                                    <p className="text-[11px] text-slate-500 font-medium leading-relaxed">{n.message}</p>
                                    <p className="text-[9px] text-slate-400 font-bold flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                 </div>
                              </div>
                            )) : <div className="p-12 text-center text-slate-400"><Bell className="w-12 h-12 mx-auto mb-4 opacity-20" /><p className="text-xs font-bold uppercase tracking-widest">{getLabel('no_alerts')}</p></div>}
                       </div>
                    </div>
                  </>
                )}
              </div>

              <div className="h-10 w-[1px] bg-slate-200"></div>

              <div className="flex items-center gap-4">
                 <div className="text-right hidden sm:block">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{userProfile.role}</p>
                   <p className="text-sm font-black text-slate-800 tracking-tight">{userProfile.name}</p>
                 </div>
                 <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black shadow-lg ${userProfile.role === 'doctor' ? 'bg-indigo-950 text-indigo-400' : 'bg-slate-900 text-teal-400'}`}>
                    {userProfile.name.substring(0,2).toUpperCase()}
                 </div>
              </div>
           </div>
        </header>

        <main className="flex-1 overflow-y-auto scrollbar-hide px-6 md:px-12 py-10">
          <div className="max-w-7xl mx-auto h-full">{children}</div>
        </main>
      </div>

      {isMobileMenuOpen && <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />}
    </div>
  );
};

export default Layout;
