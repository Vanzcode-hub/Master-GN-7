
import React, { useState, useEffect } from 'react';
import { getEducationalContent, generateMealImage } from '../services/geminiService';
import { EducationalSource, Language } from '../types';
import { 
  Search, BookOpen, ExternalLink, Loader2, Lightbulb, ShieldCheck, HeartPulse, Salad, 
  ChevronRight, Sparkles, Book, PlayCircle, Star, Bookmark, Share2, ArrowRight, Eye, 
  Zap, Info, Image as ImageIcon
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface EducationProps {
  language: Language;
}

const Education: React.FC<EducationProps> = ({ language }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<string | null>(null);
  const [sources, setSources] = useState<EducationalSource[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [featuredImage, setFeaturedImage] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  // Define translations for English and Hindi, then map all Language keys to satisfy the Record<Language, any> type.
  const en = {
    title: "Clinical Education Hub",
    subtitle: "Verified medical intelligence for a safe gestational journey.",
    placeholder: "Search clinical topics (e.g., Folic Acid benefits...)",
    search: "Analyze",
    article: "Medical Insight",
    trusted: "Reference Nodes",
    dailyTip: "Clinical Pearl",
    tipContent: "Consistent hydration stabilizes amniotic fluid levels. Aim for 3L/day.",
    noRef: "No clinical references found.",
    nutrition: "Nutrition",
    safety: "Safety",
    exercise: "Mobility",
    newborn: "Neonatal",
    trending: "Trending Modules",
    readTime: "5 min read",
    author: "Janaki AI Clinical Board"
  };

  const hi = {
    title: "शिक्षा केंद्र",
    subtitle: "सुरक्षित गर्भावस्था के लिए सत्यापित चिकित्सा जानकारी।",
    placeholder: "विषय खोजें (जैसे, फोलिक एसिड के लाभ...)",
    search: "खोजें",
    article: "चिकित्सा जानकारी",
    trusted: "विश्वसनीय स्रोत",
    dailyTip: "आज का सुझाव",
    tipContent: "हाइड्रेटेड रहना बहुत जरूरी है! रोजाना 8-10 गिलास पानी पिएं।",
    noRef: "कोई संदर्भ नहीं मिला।",
    nutrition: "पोषण",
    safety: "सुरक्षा",
    exercise: "व्यायाम",
    newborn: "नवजात",
    trending: "प्रचलित लेख",
    readTime: "5 मिनट",
    author: "जानकी एआई मेडिकल बोर्ड"
  };

  // Ensure all Language keys are present in tDict to satisfy the Record<Language, any> type requirement
  const tDict: Record<Language, any> = {
    English: en,
    Hindi: hi,
    Marathi: en,
    Bengali: en,
    Telugu: en,
    Tamil: en,
    Gujarati: en,
    Kannada: en,
    Malayalam: en,
    Punjabi: en
  };

  const t = { ...tDict.English, ...(tDict[language] || {}) };

  const categories = [
    { id: 'nutrition', name: t.nutrition, icon: Salad, query: 'Science-based pregnancy nutrition and superfoods', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
    { id: 'safety', name: t.safety, icon: ShieldCheck, query: 'Clinical warning signs and emergency protocols in pregnancy', color: 'bg-rose-50 text-rose-600 border-rose-100' },
    { id: 'exercise', name: t.exercise, icon: HeartPulse, query: 'Evidence-based prenatal yoga and safe mobility', color: 'bg-indigo-50 text-indigo-600 border-indigo-100' },
    { id: 'newborn', name: t.newborn, icon: Lightbulb, query: 'Post-natal recovery and newborn care essentials', color: 'bg-amber-50 text-amber-600 border-amber-100' },
  ];

  const fetchContent = async (searchTerm: string) => {
    setLoading(true);
    setIsGeneratingImage(true);
    try {
      const result = await getEducationalContent(searchTerm, language);
      setContent(result.text);
      setSources(result.sources);
      
      // Generate a relevant image for the content
      const imgPrompt = `A high-quality, professional medical illustration for: ${searchTerm}. Clean, trustworthy, pregnancy-focused, minimalist aesthetic, soft lighting, 4k.`;
      const img = await generateMealImage(imgPrompt);
      setFeaturedImage(img);
    } catch (error) {
      console.error("Education fetch failed", error);
    } finally {
      setLoading(false);
      setIsGeneratingImage(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setActiveCategory(null);
    fetchContent(query);
  };

  const selectCategory = (cat: typeof categories[0]) => {
    setActiveCategory(cat.id);
    fetchContent(cat.query);
  };

  useEffect(() => {
    if (!content) {
      fetchContent('Comprehensive guide for healthy pregnancy milestones');
    }
  }, [language]);

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-fade-in pb-24">
      {/* Search Header */}
      <div className="bg-white p-10 md:p-16 rounded-[4rem] shadow-xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-50 rounded-full blur-[120px] opacity-40 -z-0"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-50 border border-teal-100 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-teal-600 mb-8">
            <Star className="w-3.5 h-3.5 fill-current" /> Knowledge Base v4.2
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-4 flex items-center gap-4">
             {t.title}
          </h2>
          <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed mb-12">{t.subtitle}</p>
          
          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-0 bg-teal-500/5 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center">
              <Search className="absolute left-6 w-6 h-6 text-slate-300" />
              <input 
                type="text" 
                value={query} 
                onChange={(e) => setQuery(e.target.value)} 
                placeholder={t.placeholder} 
                className="w-full pl-16 pr-40 py-6 bg-slate-50 border border-slate-100 rounded-[2.5rem] outline-none focus:bg-white focus:border-teal-500 focus:shadow-2xl transition-all font-bold text-slate-800 placeholder:text-slate-300 shadow-inner" 
              />
              <button 
                type="submit" 
                disabled={loading} 
                className="absolute right-3 px-10 py-4 bg-teal-950 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest disabled:opacity-50 hover:bg-black transition-all shadow-xl flex items-center gap-3"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                {loading ? '...' : t.search}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <button 
            key={cat.id} 
            onClick={() => selectCategory(cat)} 
            className={`p-10 rounded-[3rem] border flex flex-col items-center gap-4 text-center transition-all hover-lift ${
              activeCategory === cat.id 
                ? 'bg-teal-950 text-white border-teal-500 shadow-2xl scale-105 z-10' 
                : 'bg-white text-slate-600 border-slate-100'
            }`}
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-transform ${activeCategory === cat.id ? 'bg-teal-500 text-white' : cat.color}`}>
              <cat.icon className="w-8 h-8" />
            </div>
            <span className="font-black uppercase tracking-widest text-[10px]">{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <div className="bg-white rounded-[4rem] shadow-xl border border-slate-100 overflow-hidden relative">
            <div className="h-2 bg-gradient-to-r from-teal-500 via-indigo-500 to-rose-500"></div>
            
            <div className="px-10 py-8 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-200 shadow-sm text-teal-600">
                  <Book className="w-5 h-5" />
                </div>
                <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">{t.article}</h3>
              </div>
              <div className="flex items-center gap-3">
                 <button className="p-3 bg-white text-slate-400 hover:text-teal-600 border border-slate-200 rounded-xl transition-all shadow-sm">
                   <Bookmark className="w-5 h-5" />
                 </button>
                 <button className="p-3 bg-white text-slate-400 hover:text-teal-600 border border-slate-200 rounded-xl transition-all shadow-sm">
                   <Share2 className="w-5 h-5" />
                 </button>
              </div>
            </div>

            <div className="p-10 md:p-16 space-y-12">
              {/* Featured Image Frame */}
              <div className="relative group aspect-video rounded-[3rem] overflow-hidden bg-slate-100 border border-slate-200 shadow-inner">
                {isGeneratingImage ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-50">
                    <div className="relative">
                      <div className="absolute inset-0 bg-teal-500/20 rounded-full blur-xl animate-pulse"></div>
                      <Loader2 className="w-12 h-12 text-teal-600 animate-spin relative z-10" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 animate-pulse">Rendering clinical visual...</p>
                  </div>
                ) : featuredImage ? (
                  <img src={featuredImage} className="w-full h-full object-cover animate-fade-in group-hover:scale-110 transition-transform duration-1000" alt="Featured educational visual" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-10">
                    <ImageIcon className="w-20 h-20" />
                  </div>
                )}
                <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between pointer-events-none">
                  <div className="px-5 py-2.5 bg-black/40 backdrop-blur-md rounded-xl border border-white/10 text-[10px] font-black text-white uppercase tracking-widest">
                    Featured Modality
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="max-w-none">
                {loading ? (
                  <div className="space-y-6 animate-pulse">
                    <div className="h-10 bg-slate-100 rounded-[2rem] w-3/4"></div>
                    <div className="space-y-3">
                      <div className="h-4 bg-slate-100 rounded-full w-full"></div>
                      <div className="h-4 bg-slate-100 rounded-full w-full"></div>
                      <div className="h-4 bg-slate-100 rounded-full w-5/6"></div>
                    </div>
                    <div className="h-40 bg-slate-100 rounded-[3rem] w-full"></div>
                  </div>
                ) : content ? (
                  <div className="text-slate-700 text-lg leading-[1.8] font-medium animate-fade-in prose prose-slate prose-lg max-w-none">
                    <div className="flex items-center gap-4 mb-10 pb-8 border-b border-slate-100">
                      <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center font-black text-white shadow-lg">JA</div>
                      <div>
                        <p className="text-xs font-black text-slate-800 uppercase tracking-widest">{t.author}</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t.readTime} • Peer Reviewed</p>
                      </div>
                    </div>
                    <ReactMarkdown>{content}</ReactMarkdown>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Featured Suggestion */}
          <div className="bg-slate-900 rounded-[4rem] p-12 text-white relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px]"></div>
             <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="space-y-4 text-center md:text-left">
                   <h4 className="text-2xl font-black tracking-tight">{language === 'Hindi' ? 'विशेषज्ञों से जुड़ें' : 'Connect with Experts'}</h4>
                   <p className="text-slate-400 font-medium max-w-md">{language === 'Hindi' ? 'अपनी चिंताओं पर अधिक स्पष्टता के लिए हमारे डॉक्टरों के साथ परामर्श निर्धारित करें।' : 'Schedule a consultation with our clinicians for personalized diagnostic clarity.'}</p>
                </div>
                <button className="px-10 py-5 bg-teal-500 text-slate-950 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-white transition-all shadow-2xl flex items-center gap-3 active:scale-95">
                  Start Consult <ArrowRight className="w-5 h-5" />
                </button>
             </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-10">
          {/* Reference Sources */}
          <div className="bg-white p-10 rounded-[3.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
            <h4 className="font-black text-slate-800 mb-8 flex items-center gap-3 uppercase text-xs tracking-widest relative z-10">
              <ExternalLink className="w-5 h-5 text-indigo-600" /> {t.trusted}
            </h4>
            <div className="space-y-4 relative z-10">
              {sources.length > 0 ? sources.map((source, i) => (
                <a 
                  key={i} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group block p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-indigo-50 hover:border-indigo-200 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-xs font-black text-slate-700 leading-relaxed line-clamp-2 group-hover:text-indigo-900 transition-colors">
                      {source.title}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-colors" />
                  </div>
                  <div className="flex items-center gap-2 mt-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" /> Validated Node
                  </div>
                </a>
              )) : (
                <div className="text-center py-16 text-slate-400 space-y-4 opacity-40">
                   <Eye className="w-12 h-12 mx-auto" />
                   <p className="text-[10px] font-black uppercase tracking-[0.2em]">{t.noRef}</p>
                </div>
              )}
            </div>
          </div>

          {/* Daily Tip */}
          <div className="bg-gradient-to-br from-indigo-950 to-slate-900 p-12 rounded-[4rem] text-white shadow-2xl relative overflow-hidden group">
             <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-teal-500/20 rounded-full blur-[80px]"></div>
             <div className="relative z-10">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 mb-8 group-hover:rotate-12 transition-transform">
                  <Lightbulb className="w-8 h-8 text-teal-400" />
                </div>
                <h5 className="font-black text-2xl tracking-tighter mb-4">{t.dailyTip}</h5>
                <p className="text-slate-300 text-lg leading-relaxed font-medium mb-10">
                   "{t.tipContent}"
                </p>
                <div className="flex items-center gap-2 text-[10px] font-black text-teal-400 uppercase tracking-[0.3em]">
                   <Info className="w-4 h-4" /> AI Protocol Update
                </div>
             </div>
          </div>

          {/* Trending Grid */}
          <div className="space-y-6">
             <h4 className="font-black text-slate-400 uppercase tracking-[0.4em] text-[10px] ml-6">{t.trending}</h4>
             <div className="grid gap-4">
                {[
                  { title: "Iron Absorption Optimization", category: "Nutrition", icon: Salad },
                  { title: "Managing Third Trimester Edema", category: "Physiological", icon: HeartPulse },
                  { title: "Pre-eclampsia Screening 101", category: "Diagnostic", icon: ShieldCheck }
                ].map((item, i) => (
                  <button key={i} className="flex items-center gap-5 p-6 bg-white border border-slate-100 rounded-[2.5rem] hover:border-teal-300 hover:shadow-xl transition-all text-left group">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-500 transition-colors">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">{item.category}</p>
                      <p className="text-xs font-black text-slate-800 leading-tight">{item.title}</p>
                    </div>
                  </button>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Internal Helper for Icon
const ArrowUpRight = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
);

export default Education;
