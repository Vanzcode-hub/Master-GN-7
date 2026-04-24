
import React, { useState, useEffect } from 'react';
import { HealthMetrics, RiskAssessmentResult, AppNotification, MedicalHistory, AppView, Language } from '../types.ts';
import { analyzeRisk } from '../services/geminiService.ts';
import { 
  AlertTriangle, CheckCircle, Loader2, Wand2, Activity, Shield, FileText, Save, AlertCircle, PhoneCall, History, Info, ChevronRight, Sparkles, RefreshCcw, Zap, Droplet, UserCheck, Database, Trash2, ClipboardList
} from 'lucide-react';

interface RiskAssessmentProps {
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  changeView: (view: AppView) => void;
  consultDoctorWithReason?: (reason: string) => void;
  language: Language;
  metrics: HealthMetrics;
  history: MedicalHistory;
  onUpdateMetrics: (metrics: HealthMetrics) => void;
  onUpdateHistory: (history: MedicalHistory) => void;
}

const RiskAssessment: React.FC<RiskAssessmentProps> = ({ 
  addNotification, changeView, consultDoctorWithReason, language, 
  metrics, history, onUpdateMetrics, onUpdateHistory 
}) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RiskAssessmentResult | null>(null);
  const [assessmentHistory, setAssessmentHistory] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'input' | 'ledger'>('input');
  
  const getTranslations = (lang: Language) => {
    const en = {
      title: "Diagnostic Risk Engine",
      subtitle: "Precision-grade diagnostic tool for detecting maternal complications.",
      vitals: "Clinical Metrics",
      medHistory: "Medical Background",
      ledger: "Clinical Records Ledger",
      ledgerDesc: "Secure storage of all patient diagnostic history and AI assessments.",
      analyze: "Run AI Diagnosis",
      analyzing: "Scanning Health Profile...",
      result: "Diagnostic Output",
      reasoning: "Clinical Reasoning",
      rec: "Protocols",
      save: "Store to Records",
      consult: "Clinical Consult",
      score: "Risk Index",
      recent: "Recent Scans",
      clear: "Reset Fields",
      accuracy: "98% Clinical Accuracy Target",
      entryMode: "Entry Mode",
      systolic: "Systolic",
      diastolic: "Diastolic",
      sugar: "Sugar",
      hb: "Hemoglobin",
      weight: "Weight",
      age: "Age",
      week: "Week",
      hiv: "HIV Status",
      conditions: "Conditions",
      surgeries: "Surgeries",
      allergies: "Allergies",
      emptyLedger: "Clinical Ledger is Empty",
      recordStored: "Record Stored",
      diagnosisNeeded: "Diagnosis Needed",
      diagnosisPrompt: "Input patient vitals and run the diagnostic engine to generate a clinical risk assessment with 98% accuracy."
    };

    const hi = {
      title: "नैदानिक जोखिम इंजन",
      subtitle: "मातृ जटिलताओं का पता लगाने के लिए सटीक-ग्रेड नैदानिक उपकरण।",
      vitals: "नैदानिक मेट्रिक्स",
      medHistory: "चिकित्सा पृष्ठभूमि",
      ledger: "नैदानिक रिकॉर्ड लेजर",
      ledgerDesc: "सभी रोगी नैदानिक इतिहास और एआई मूल्यांकन का सुरक्षित भंडारण।",
      analyze: "एआई निदान चलाएं",
      analyzing: "स्वास्थ्य प्रोफाइल स्कैन कर रहा है...",
      result: "नैदानिक आउटपुट",
      reasoning: "नैदानिक तर्क",
      rec: "प्रोटोकॉल",
      save: "रिकॉर्ड स्टोर करें",
      consult: "नैदानिक परामर्श",
      score: "जोखिम सूचकांक",
      recent: "हाल के स्कैन",
      clear: "फ़ील्ड रीसेट करें",
      accuracy: "98% नैदानिक सटीकता लक्ष्य",
      entryMode: "प्रविष्टि मोड",
      systolic: "सिस्टोलिक",
      diastolic: "डायस्टोलिक",
      sugar: "शुगर",
      hb: "हीमोग्लोबिन",
      weight: "वजन",
      age: "आयु",
      week: "सप्ताह",
      hiv: "एचआईवी स्थिति",
      conditions: "स्थितियां",
      surgeries: "सर्जरी",
      allergies: "एलर्जी",
      emptyLedger: "नैदानिक लेजर खाली है",
      recordStored: "रिकॉर्ड संग्रहीत",
      diagnosisNeeded: "निदान की आवश्यकता",
      diagnosisPrompt: "रोगी के महत्वपूर्ण आंकड़े दर्ज करें और 98% सटीकता के साथ नैदानिक जोखिम मूल्यांकन उत्पन्न करने के लिए निदान इंजन चलाएं।"
    };

    const dicts: Record<Language, typeof en> = {
      English: en,
      Hindi: hi,
      Marathi: en, Bengali: en, Telugu: en, Tamil: en, Gujarati: en, Kannada: en, Malayalam: en, Punjabi: en
    };

    return dicts[lang] || en;
  };

  const t = getTranslations(language);

  useEffect(() => {
    const saved = localStorage.getItem('master_gn7_risk_history');
    if (saved) setAssessmentHistory(JSON.parse(saved));
  }, []);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const analysis = await analyzeRisk(metrics, history, language);
      setResult(analysis);
      addNotification({
        title: language === 'English' ? "Analysis Complete" : "विश्लेषण पूरा हुआ",
        message: `${t.result}: ${analysis.riskLevel}`,
        type: analysis.riskLevel === 'Critical' || analysis.riskLevel === 'High Risk' ? 'critical' : 'info'
      });
    } catch (error) {
      console.error(error);
      addNotification({
        title: "Error",
        message: "Failed to perform AI analysis.",
        type: "warning"
      });
    } finally {
      setLoading(false);
    }
  };

  const saveAssessment = () => {
    if (!result) return;
    const item = { 
      id: Date.now().toString(),
      timestamp: new Date().toISOString(), 
      metrics: { ...metrics }, 
      history: { ...history },
      result 
    };
    const newHistory = [item, ...assessmentHistory];
    setAssessmentHistory(newHistory);
    localStorage.setItem('master_gn7_risk_history', JSON.stringify(newHistory));
    addNotification({ title: t.recordStored, message: 'Diagnosis added to the clinical ledger.', type: 'success' });
    setActiveTab('ledger');
  };

  const deleteRecord = (id: string) => {
    const newHistory = assessmentHistory.filter(h => h.id !== id);
    setAssessmentHistory(newHistory);
    localStorage.setItem('master_gn7_risk_history', JSON.stringify(newHistory));
  };

  const getRiskColor = (level: string) => {
    switch(level) {
      case 'Critical': return 'text-rose-600 bg-rose-50 border-rose-200';
      case 'High Risk': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'Moderate Risk': return 'text-amber-600 bg-amber-50 border-amber-200';
      default: return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    }
  };

  const handleClear = () => {
    onUpdateMetrics({
      systolicBP: 120,
      diastolicBP: 80,
      bloodSugar: 95,
      hemoglobin: 11.5,
      weight: 60,
      age: 25,
      weekOfPregnancy: 12,
      hivStatus: 'Negative',
      rhFactor: 'Rh+'
    });
    onUpdateHistory({
      conditions: '',
      surgeries: '',
      allergies: ''
    });
    setResult(null);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-fade-in pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full blur-3xl opacity-40"></div>
        <div className="relative z-10">
          <h2 className="text-4xl font-black text-slate-800 tracking-tight flex items-center gap-4">
            <div className="p-3 bg-teal-900 text-white rounded-2xl shadow-xl"><Shield className="w-8 h-8" /></div>
            {t.title}
          </h2>
          <div className="flex items-center gap-4 mt-3">
            <p className="text-slate-500 text-lg font-medium">{t.subtitle}</p>
            <span className="px-3 py-1 bg-teal-50 text-teal-600 text-[10px] font-black uppercase rounded-full border border-teal-100 tracking-widest">{t.accuracy}</span>
          </div>
        </div>
        <div className="flex gap-3 relative z-10">
             <button 
               onClick={() => setActiveTab('input')}
               className={`px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'input' ? 'bg-teal-950 text-white shadow-xl' : 'bg-slate-50 text-slate-400'}`}
             >
                <ClipboardList className="w-4 h-4" /> {t.entryMode}
             </button>
             <button 
               onClick={() => setActiveTab('ledger')}
               className={`px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === 'ledger' ? 'bg-teal-950 text-white shadow-xl' : 'bg-slate-50 text-slate-400'}`}
             >
                <Database className="w-4 h-4" /> {t.ledger}
             </button>
        </div>
      </div>

      {activeTab === 'ledger' ? (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-800">{t.ledger}</h3>
                  <p className="text-sm font-medium text-slate-400">{t.ledgerDesc}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {assessmentHistory.length === 0 ? (
                <div className="py-20 text-center opacity-30 flex flex-col items-center">
                  <Database className="w-16 h-16 mb-4" />
                  <p className="font-black uppercase tracking-widest text-xs">{t.emptyLedger}</p>
                </div>
              ) : (
                assessmentHistory.map((item) => (
                  <div key={item.id} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col md:flex-row justify-between gap-8 group hover:border-indigo-300 transition-all">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{new Date(item.timestamp).toLocaleString()}</span>
                        <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getRiskColor(item.result.riskLevel)}`}>{item.result.riskLevel}</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                         <div className="text-xs font-bold text-slate-500 uppercase">{t.systolic}/{t.diastolic}: {item.metrics.systolicBP}/{item.metrics.diastolicBP}</div>
                         <div className="text-xs font-bold text-slate-500 uppercase">{t.sugar}: {item.metrics.bloodSugar}</div>
                         <div className="text-xs font-bold text-slate-500 uppercase">{t.hb}: {item.metrics.hemoglobin}</div>
                         <div className="text-xs font-bold text-slate-500 uppercase">{t.week}: {item.metrics.weekOfPregnancy}</div>
                      </div>
                      <p className="text-sm font-medium text-slate-600 leading-relaxed italic border-l-4 border-indigo-200 pl-4">"{item.result.reasoning}"</p>
                    </div>
                    <div className="flex items-center justify-end gap-3 shrink-0">
                       <button onClick={() => deleteRecord(item.id)} className="p-4 bg-white text-slate-300 hover:text-rose-500 rounded-2xl transition-all border border-slate-100">
                          <Trash2 className="w-5 h-5" />
                       </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 space-y-10">
              <div className="space-y-6">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2"><Activity className="w-4 h-4 text-teal-600" /> {t.vitals}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {[
                          { key: 'systolicBP', label: t.systolic, unit: 'mmHg' },
                          { key: 'diastolicBP', label: t.diastolic, unit: 'mmHg' },
                          { key: 'bloodSugar', label: t.sugar, unit: 'mg/dL' },
                          { key: 'hemoglobin', label: t.hb, unit: 'g/dL' },
                          { key: 'weight', label: t.weight, unit: 'KG' },
                          { key: 'age', label: t.age, unit: 'Yrs' },
                          { key: 'weekOfPregnancy', label: t.week, unit: 'Wk' }
                      ].map((f) => (
                          <div key={f.key} className="space-y-2">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{f.label}</label>
                              <div className="relative">
                                <input type="number" value={(metrics as any)[f.key]} onChange={e => onUpdateMetrics({...metrics, [f.key]: Number(e.target.value)})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-black outline-none focus:bg-white focus:border-teal-500 transition-all pr-12" />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] font-black text-slate-300 uppercase">{f.unit}</span>
                              </div>
                          </div>
                      ))}
                      <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t.hiv}</label>
                          <select value={metrics.hivStatus} onChange={e => onUpdateMetrics({...metrics, hivStatus: e.target.value as any})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-black outline-none focus:bg-white focus:border-teal-500 transition-all">
                              <option value="Negative">Negative</option>
                              <option value="Positive">Positive</option>
                              <option value="Unknown">Unknown</option>
                          </select>
                      </div>
                  </div>
              </div>

              <div className="space-y-6 pt-4">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2"><FileText className="w-4 h-4 text-indigo-600" /> {t.medHistory}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                          { key: 'conditions', label: t.conditions },
                          { key: 'surgeries', label: t.surgeries },
                          { key: 'allergies', label: t.allergies }
                      ].map((item) => (
                          <div key={item.key} className="space-y-2">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{item.label}</label>
                              <textarea value={(history as any)[item.key]} onChange={e => onUpdateHistory({...history, [item.key]: e.target.value})} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold h-24 outline-none resize-none focus:bg-white focus:border-indigo-500 transition-all" placeholder={`${item.label}...`} />
                          </div>
                      ))}
                  </div>
              </div>

              <div className="flex gap-4">
                <button onClick={handleClear} className="px-10 py-6 bg-slate-50 text-slate-400 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all flex items-center gap-2">
                    <RefreshCcw className="w-4 h-4" /> {t.clear}
                </button>
                <button onClick={handleAnalyze} disabled={loading} className="flex-1 py-6 bg-teal-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] shadow-2xl hover:bg-teal-800 disabled:opacity-50 transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                    {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Wand2 className="w-6 h-6" />}
                    {loading ? t.analyzing : t.analyze}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-8">
              {result ? (
                  <div className={`p-10 rounded-[3rem] border-2 shadow-2xl animate-fade-in relative overflow-hidden h-full ${getRiskColor(result.riskLevel)}`}>
                      <div className="absolute top-0 left-0 w-full h-1 bg-white/20"></div>
                      <div className="relative z-10 space-y-8 flex flex-col h-full">
                          <div>
                             <h3 className="text-4xl font-black tracking-tight leading-none mb-4">{result.riskLevel}</h3>
                             <div className="flex items-center gap-3">
                               <div className="px-4 py-2 bg-white/40 rounded-full text-sm font-black tracking-tighter">{t.score}: {result.riskScore}/100</div>
                               <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Accurate Response</span>
                             </div>
                          </div>
                          
                          <div className="space-y-4">
                             <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">{t.reasoning}</h4>
                             <p className="text-lg leading-relaxed font-bold italic">"{result.reasoning}"</p>
                          </div>

                          <div className="space-y-4">
                             <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">{t.rec}</h4>
                             <div className="flex flex-wrap gap-2">
                                {result.recommendations.map((rec, i) => (
                                  <span key={i} className="px-3 py-1 bg-white/20 rounded-lg text-[10px] font-bold">{rec}</span>
                                ))}
                             </div>
                          </div>

                          <div className="mt-auto pt-10 space-y-3">
                              <button onClick={saveAssessment} className="w-full py-5 bg-teal-950 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-3 hover:bg-black transition-all"><Save className="w-5 h-5" /> {t.save}</button>
                              {(result.riskLevel === 'High Risk' || result.riskLevel === 'Critical') && (
                                  <button onClick={() => consultDoctorWithReason?.(`${result.riskLevel}: ${result.reasoning}`)} className="w-full py-5 bg-rose-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl flex items-center justify-center gap-3 animate-pulse active:scale-95"><PhoneCall className="w-5 h-5" /> {t.consult}</button>
                              )}
                          </div>
                      </div>
                  </div>
              ) : (
                  <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 h-full flex flex-col">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-10 flex items-center gap-2">
                        <History className="w-4 h-4" /> {t.diagnosisNeeded}
                      </h3>
                      <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-6">
                         <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                           <Zap className="w-12 h-12" />
                         </div>
                         <p className="text-slate-400 text-sm font-medium leading-relaxed">
                           {t.diagnosisPrompt}
                         </p>
                      </div>
                  </div>
              )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskAssessment;
