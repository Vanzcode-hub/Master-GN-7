
import React, { useState, useEffect } from 'react';
import { generateDietPlan, generateMealImage } from '../services/geminiService';
import { HealthMetrics, DietDay, Language } from '../types';
import { Utensils, Loader2, RefreshCw, Apple, Image as ImageIcon, Sparkles, Wand2, Database, Activity, Droplet, Heart, TrendingUp, Zap, ShieldAlert, UserCheck, Info } from 'lucide-react';

interface DietPlanProps {
  language: Language;
  metrics: HealthMetrics;
}

const DietPlan: React.FC<DietPlanProps> = ({ language, metrics }) => {
  const [plan, setPlan] = useState<DietDay[]>([]);
  const [mealImage, setMealImage] = useState<string>('');
  const [currentVisualisedMeal, setCurrentVisualisedMeal] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [preference, setPreference] = useState('Vegetarian');
  
  // Local state for latest readings
  const [localHb, setLocalHb] = useState(metrics.hemoglobin);
  const [localSystolic, setLocalSystolic] = useState(metrics.systolicBP);
  const [localDiastolic, setLocalDiastolic] = useState(metrics.diastolicBP);
  const [localSugar, setLocalSugar] = useState(metrics.bloodSugar);

  useEffect(() => {
    setLocalHb(metrics.hemoglobin);
    setLocalSystolic(metrics.systolicBP);
    setLocalDiastolic(metrics.diastolicBP);
    setLocalSugar(metrics.bloodSugar);
  }, [metrics]);

  const getTranslations = (lang: Language) => {
    const en = {
      title: "AI Diet Planner",
      subtitle: `Personalized 7-day nutrition based on your health profile.`,
      generate: "Generate Custom Plan",
      generating: "Optimizing Nutrition...",
      visual: "Meal Visualization",
      viewing: "Showing",
      predictionMode: "Clinical Sync Active",
      baseline: "HEALTH INPUT BASELINE",
      accuracyPrompt: "PROVIDE YOUR LATEST READINGS FOR BETTER ACCURACY:",
      hb: "HEMOGLOBIN",
      bp: "BLOOD PRESSURE",
      sugar: "BLOOD SUGAR",
      optimal: "OPTIMAL",
      attention: "ATTENTION",
      high: "HIGH",
      week: "GESTATIONAL WEEK",
      trimester: "TRIMESTER",
      ready: "Ready to optimize your diet?",
      preferenceLabel: "DIET PREFERENCE"
    };

    const hi = {
      title: "एआई आहार योजनाकार",
      subtitle: `आपके स्वास्थ्य प्रोफाइल पर आधारित व्यक्तिगत 7-दिवसीय पोषण।`,
      generate: "कस्टम योजना बनाएं",
      generating: "पोषण को अनुकूलित कर रहा है...",
      visual: "भोजन का चित्रण",
      viewing: "दिखा रहा है",
      predictionMode: "क्लिनिकल सिंक सक्रिय",
      baseline: "स्वास्थ्य इनपुट आधार",
      accuracyPrompt: "बेहतर सटीकता के लिए अपनी नवीनतम रीडिंग प्रदान करें:",
      hb: "हीमोग्लोबिन",
      bp: "ब्लड प्रेशर",
      sugar: "ब्लड शुगर",
      optimal: "इष्टतम",
      attention: "ध्यान दें",
      high: "अधिक",
      week: "गर्भावस्था सप्ताह",
      trimester: "तिमाही",
      ready: "अपने आहार को बेहतर बनाने के लिए तैयार हैं?",
      preferenceLabel: "आहार प्राथमिकता"
    };

    const dict: Record<Language, any> = {
      English: en,
      Hindi: hi,
      Marathi: en, Bengali: en, Telugu: en, Tamil: en, Gujarati: en, Kannada: en, Malayalam: en, Punjabi: en
    };

    return dict[lang] || en;
  };

  const t = getTranslations(language);

  const handleGenerate = async () => {
    setLoading(true);
    setGeneratingImage(true);
    
    const currentMetrics: HealthMetrics = {
      ...metrics,
      hemoglobin: localHb,
      systolicBP: localSystolic,
      diastolicBP: localDiastolic,
      bloodSugar: localSugar
    };

    try {
      const result = await generateDietPlan(currentMetrics, preference, language);
      setPlan(result);
      if (result.length > 0) {
        const mealText = result[0].lunch;
        setCurrentVisualisedMeal(result[0].day + " Lunch");
        const img = await generateMealImage(`${preference} Indian healthy meal for pregnancy: ${mealText}`);
        setMealImage(img);
      }
    } catch (e) { 
      console.error(e); 
    } finally {
      setLoading(false);
      setGeneratingImage(false);
    }
  };

  const hbStatus = localHb < 11 ? t.attention : t.optimal;
  const bpStatus = (localSystolic > 130 || localDiastolic > 85) ? t.high : t.optimal;
  const sugarStatus = localSugar > 95 ? t.high : t.optimal;

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto w-full pb-24 animate-fade-in">
      {/* Top Section */}
      <div className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-50 rounded-full blur-[100px] opacity-40 -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div className="space-y-4">
                <h2 className="text-4xl font-black text-slate-800 tracking-tight flex items-center gap-5">
                    <div className="p-4 bg-teal-950 text-white rounded-[2rem] shadow-2xl shadow-teal-900/20"><Utensils className="w-8 h-8" /></div>
                    {t.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4">
                  <p className="text-slate-500 font-medium text-lg">{t.subtitle}</p>
                  <div className="px-4 py-1.5 bg-teal-50 border border-teal-200 rounded-full flex items-center gap-2">
                    <Database className="w-3.5 h-3.5 text-teal-600" />
                    <span className="text-[10px] font-black text-teal-700 uppercase tracking-widest">{t.predictionMode}</span>
                  </div>
                </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <div className="flex bg-slate-100 p-1.5 rounded-2xl">
                  <button onClick={() => setPreference('Vegetarian')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${preference === 'Vegetarian' ? 'bg-white text-teal-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Veg</button>
                  <button onClick={() => setPreference('Non-Vegetarian')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${preference === 'Non-Vegetarian' ? 'bg-white text-rose-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Non-Veg</button>
              </div>
              <button 
                onClick={handleGenerate} 
                disabled={loading} 
                className="px-8 py-5 bg-teal-950 hover:bg-teal-900 text-white rounded-[1.8rem] font-black text-xs uppercase tracking-[0.25em] shadow-2xl shadow-teal-950/20 flex items-center justify-center gap-4 active:scale-95 transition-all group"
              >
                {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />}
                {loading ? t.generating : t.generate}
              </button>
            </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          
          {/* Health Input Baseline - Matching Screenshot Style */}
          <div className="bg-white p-10 md:p-14 rounded-[3.5rem] shadow-xl border border-slate-100 space-y-12">
            <div className="flex flex-col md:flex-row justify-between gap-6">
               <div className="flex items-center gap-4">
                  <TrendingUp className="w-6 h-6 text-teal-600" />
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.4em]">{t.baseline}</h3>
               </div>
               <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest leading-relaxed md:max-w-xs text-right">
                 {t.accuracyPrompt}
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               
               {/* Hemoglobin Card */}
               <div className="bg-slate-50/40 p-10 rounded-[2.5rem] border border-slate-100/50 flex flex-col gap-6 relative group hover:border-teal-200 transition-colors">
                  <div className="flex items-start gap-5">
                    <div className={`p-4 rounded-2xl flex items-center justify-center transition-colors ${localHb < 11 ? 'bg-rose-100 text-rose-600' : 'bg-teal-100 text-teal-600'}`}>
                      <Droplet className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] leading-none mb-2">{t.hb}</p>
                      <p className={`text-[10px] font-black uppercase tracking-widest ${localHb < 11 ? 'text-rose-500' : 'text-emerald-500'}`}>{hbStatus}</p>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-center relative shadow-sm">
                    <input 
                      type="number" 
                      step="0.1"
                      value={localHb}
                      onChange={(e) => setLocalHb(parseFloat(e.target.value) || 0)}
                      className="w-full bg-transparent font-black text-3xl outline-none text-center text-slate-800" 
                    />
                    <span className="absolute right-6 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">G/DL</span>
                  </div>
               </div>

               {/* Blood Pressure Card */}
               <div className="bg-slate-50/40 p-10 rounded-[2.5rem] border border-slate-100/50 flex flex-col gap-6 group hover:border-teal-200 transition-colors">
                  <div className="flex items-start gap-5">
                    <div className={`p-4 rounded-2xl flex items-center justify-center transition-colors ${bpStatus === t.high ? 'bg-rose-100 text-rose-600' : 'bg-teal-100 text-teal-600'}`}>
                      <Heart className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] leading-none mb-2">{t.bp}</p>
                      <p className={`text-[10px] font-black uppercase tracking-widest ${bpStatus === t.high ? 'text-rose-500' : 'text-emerald-500'}`}>{bpStatus}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 flex-1 shadow-sm">
                      <input 
                        type="number"
                        value={localSystolic}
                        onChange={(e) => setLocalSystolic(parseInt(e.target.value) || 0)}
                        className="w-full bg-transparent font-black text-3xl outline-none text-center text-slate-800" 
                        placeholder="Sys"
                      />
                    </div>
                    <span className="text-slate-200 font-black text-2xl">/</span>
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 flex-1 shadow-sm">
                      <input 
                        type="number"
                        value={localDiastolic}
                        onChange={(e) => setLocalDiastolic(parseInt(e.target.value) || 0)}
                        className="w-full bg-transparent font-black text-3xl outline-none text-center text-slate-800" 
                        placeholder="Dia"
                      />
                    </div>
                  </div>
               </div>

               {/* Blood Sugar Card (Aligned with Screenshot Style) */}
               <div className="bg-slate-50/40 p-10 rounded-[2.5rem] border border-slate-100/50 flex flex-col gap-6 group hover:border-teal-200 transition-colors">
                  <div className="flex items-start gap-5">
                    <div className={`p-4 rounded-2xl flex items-center justify-center transition-colors ${localSugar > 95 ? 'bg-amber-100 text-amber-600' : 'bg-teal-100 text-teal-600'}`}>
                      <Zap className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] leading-none mb-2">{t.sugar}</p>
                      <p className={`text-[10px] font-black uppercase tracking-widest ${localSugar > 95 ? 'text-amber-500' : 'text-emerald-500'}`}>{sugarStatus}</p>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-center relative shadow-sm">
                    <input 
                      type="number" 
                      value={localSugar}
                      onChange={(e) => setLocalSugar(parseInt(e.target.value) || 0)}
                      className="w-full bg-transparent font-black text-3xl outline-none text-center text-slate-800" 
                    />
                    <span className="absolute right-6 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">MG/DL</span>
                  </div>
               </div>

               {/* Gestational Week Card (Matching Screenshot exactly) */}
               <div className="bg-slate-50/40 p-10 rounded-[2.5rem] border border-slate-100/50 flex flex-col gap-6 group">
                  <div className="flex items-start gap-5">
                    <div className="p-4 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                      <Activity className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] leading-none mb-2">{t.week}</p>
                      <p className="text-3xl font-black text-slate-800 leading-none">{metrics.weekOfPregnancy}</p>
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">{t.trimester} {Math.ceil(metrics.weekOfPregnancy / 13)}</p>
                  </div>
               </div>

            </div>
          </div>

          {/* Plan Table View */}
          <div className="bg-white rounded-[3.5rem] shadow-xl border border-slate-100 overflow-hidden min-h-[500px]">
              {plan.length > 0 ? (
                  <div className="overflow-x-auto">
                      <table className="w-full text-left">
                          <thead>
                              <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                                  <th className="p-8 px-10">Day</th>
                                  <th className="p-8">Breakfast</th>
                                  <th className="p-8">Lunch</th>
                                  <th className="p-8">Dinner</th>
                                  <th className="p-8 text-center px-10">Calories</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                              {plan.map((day, idx) => (
                                  <tr key={idx} className="group hover:bg-teal-50/30 transition-colors">
                                      <td className="p-8 px-10 font-black text-slate-900">{day.day}</td>
                                      <td className="p-8 text-sm font-medium text-slate-600 leading-relaxed">{day.breakfast}</td>
                                      <td className="p-8 text-sm font-medium text-slate-600 leading-relaxed">{day.lunch}</td>
                                      <td className="p-8 text-sm font-medium text-slate-600 leading-relaxed">{day.dinner}</td>
                                      <td className="p-8 text-center px-10">
                                        <span className="px-5 py-2.5 bg-slate-100 rounded-full text-[10px] font-black text-slate-500 group-hover:bg-teal-100 group-hover:text-teal-700 transition-colors">{day.calories}</span>
                                      </td>
                                  </tr>
                              ))}
                          </tbody>
                      </table>
                  </div>
              ) : (
                  <div className="h-[500px] flex flex-col items-center justify-center p-20 text-center">
                     <div className="relative mb-8">
                       <div className="absolute inset-0 bg-teal-500/10 rounded-full blur-2xl animate-pulse"></div>
                       {loading ? <Loader2 className="w-20 h-20 animate-spin text-teal-600 relative z-10" /> : <Utensils className="w-24 h-24 text-slate-100 relative z-10" />}
                     </div>
                     <h3 className="text-2xl font-black text-slate-300 uppercase tracking-widest leading-relaxed">
                       {loading ? t.generating : t.ready}
                     </h3>
                     <p className="text-slate-400 mt-6 max-w-sm mx-auto text-base font-medium">
                       Update your latest clinical readings above and click generate to receive your personalized nutrition protocol.
                     </p>
                  </div>
              )}
          </div>
        </div>

        {/* Sidebar Info/Visuals */}
        <div className="lg:col-span-4 space-y-8">
            <div className="bg-slate-950 rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-teal-500/20 rounded-full blur-[100px] group-hover:bg-teal-500/30 transition-all duration-1000"></div>
                
                <div className="relative z-10 space-y-10">
                    <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <h3 className="text-3xl font-black tracking-tight leading-none">{t.visual}</h3>
                          <p className="text-[10px] font-black text-teal-400 uppercase tracking-[0.3em]">Precision Render</p>
                        </div>
                        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                          <Wand2 className={`w-7 h-7 text-teal-400 ${generatingImage ? 'animate-spin' : ''}`} />
                        </div>
                    </div>

                    <div className="aspect-[4/5] bg-white/5 rounded-[3rem] border border-white/10 overflow-hidden relative shadow-inner">
                        {mealImage ? (
                          <img src={mealImage} className="w-full h-full object-cover animate-fade-in" />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 opacity-10">
                            <ImageIcon className="w-24 h-24" />
                            <p className="text-[11px] font-black uppercase tracking-[0.4em]">Visual Queue Empty</p>
                          </div>
                        )}
                        {generatingImage && (
                          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl flex flex-col items-center justify-center gap-6">
                            <div className="relative">
                               <div className="absolute inset-0 bg-teal-500 rounded-full blur-xl opacity-40 animate-pulse"></div>
                               <Loader2 className="w-12 h-12 animate-spin text-teal-400 relative z-10" />
                            </div>
                            <p className="text-[10px] font-black text-teal-400 uppercase tracking-[0.4em] animate-pulse">Processing Modality...</p>
                          </div>
                        )}
                    </div>
                    
                    {currentVisualisedMeal && (
                      <div className="flex items-center gap-4 px-8 py-5 bg-white/5 border border-white/10 rounded-[2rem]">
                         <Apple className="w-5 h-5 text-teal-400" />
                         <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest leading-none truncate">
                           {t.viewing}: <span className="text-white">{currentVisualisedMeal}</span>
                         </p>
                      </div>
                    )}
                </div>
            </div>

            {/* Quick Tips/Insight */}
            <div className="bg-teal-50/50 p-10 rounded-[3rem] border border-teal-100/50 space-y-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-teal-600 rounded-xl text-white">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-black text-teal-900 uppercase tracking-[0.3em]">AI Clinical Insights</h4>
               </div>
               <div className="space-y-5">
                 <div className="flex gap-4">
                    <div className={`w-1.5 h-auto rounded-full shrink-0 ${localHb < 11 ? 'bg-rose-500' : 'bg-teal-500'}`}></div>
                    <p className="text-sm text-teal-900/80 leading-relaxed font-bold">
                      {localHb < 11 
                        ? "Anemia risk detected. We've enriched your plan with therapeutic levels of iron-rich local superfoods." 
                        : "Hemoglobin profile is stable. Maintenance nutrition with folic acid support is prioritized."
                      }
                    </p>
                 </div>
                 {(localSystolic > 130 || localDiastolic > 85) && (
                   <div className="flex gap-4 pt-4 border-t border-teal-200/50">
                      <div className="w-1.5 h-auto rounded-full shrink-0 bg-rose-500"></div>
                      <p className="text-sm text-rose-900/80 leading-relaxed font-bold">
                        Hypertensive profile detected. Restricting dietary sodium and augmenting potassium-rich clinical choices.
                      </p>
                   </div>
                 )}
                 {localSugar > 95 && (
                   <div className="flex gap-4 pt-4 border-t border-teal-200/50">
                      <div className="w-1.5 h-auto rounded-full shrink-0 bg-amber-500"></div>
                      <p className="text-sm text-amber-900/80 leading-relaxed font-bold">
                        Glucose variance detected. Shifting toward low-glycemic, high-fiber complexes to stabilize insulin response.
                      </p>
                   </div>
                 )}
               </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DietPlan;
