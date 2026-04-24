
import React, { useState } from 'react';
import { PatientRecord, Language } from '../types.ts';
import { ArrowLeft, Activity, Heart, Droplet, User, ShieldAlert, FileText, ClipboardList, Calendar, MapPin, Zap, ExternalLink, Sparkles, TrendingUp, ArrowUpRight, ArrowDownRight, Minus, Hash, Loader2, CheckCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface PatientDetailViewProps {
  patient: PatientRecord;
  onBack: () => void;
  language: Language;
}

const mockTrendData = [
  { week: 8, bp: 112, sugar: 85, hb: 11.6 },
  { week: 10, bp: 114, sugar: 86, hb: 11.5 },
  { week: 12, bp: 115, sugar: 88, hb: 11.5 },
];

const PatientDetailView: React.FC<PatientDetailViewProps> = ({ patient, onBack, language }) => {
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);

  // Define translations for English and Hindi first
  const en = {
    back: "Back to clinical list",
    review: "Clinical Review",
    age: "Age",
    week: "Gestational Week",
    last: "Last Node Sync",
    baseline: "Baseline Comparison Matrix",
    variance: "Variance",
    metrics: "Longitudinal Metrics",
    bpTrend: "Blood Pressure Trend (mmHg)",
    hbTrend: "Hemoglobin Variance (g/dL)",
    history: "Standardized Medical History",
    icd: "ICD-10 Code",
    conditions: "Diagnosis",
    surgeries: "Clinical Interventions",
    profile: "Bio-Profile",
    guidance: "AI Diagnostic Guidance",
    report: "Generate Full Clinical Report",
    generating: "Compiling Dataset...",
    success: "Report Ready",
    syndromic: "Clinical Profile",
    rh: "Rh Factor",
    hiv: "HIV Status",
    weight: "Weight",
    risk_label: "AI Clinical Risk",
    past_label: "Baseline",
    present_label: "Current"
  };

  const hi = {
    back: "रोगी सूची पर वापस जाएं",
    review: "नैदानिक समीक्षा",
    age: "आयु",
    week: "गर्भावस्था सप्ताह",
    last: "अंतिम सिंक",
    baseline: "आधारभूत तुलना मैट्रिक्स",
    variance: "विचरण",
    metrics: "अनुदैर्ध्य मेट्रिक्स",
    history: "मानकीकृत चिकित्सा इतिहास",
    icd: "ICD-10 कोड",
    profile: "बायो-प्रोफाइल",
    guidance: "एआई नैदानिक मार्गदर्शन",
    report: "पूर्ण नैदानिक रिपोर्ट तैयार करें",
    generating: "डेटा संकलित कर रहा है...",
    success: "रिपोर्ट तैयार है",
    conditions: "निदान",
    surgeries: "सर्जरी",
    rh: "Rh फैक्टर",
    hiv: "HIV स्थिति",
    weight: "वजन",
    risk_label: "एआई क्लिनिकल जोखिम",
    past_label: "आधारभूत",
    present_label: "वर्तमान"
  };

  // Fix: tDict must contain all keys from Language type to satisfy Record<Language, any>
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

  const baseT = tDict.English;
  const t = { ...baseT, ...(tDict[language] || {}) };

  const getRiskColor = (level: string) => {
    switch(level) {
      case 'Critical': return 'text-rose-600 bg-rose-50 border-rose-200';
      case 'High Risk': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'Moderate Risk': return 'text-amber-600 bg-amber-50 border-amber-200';
      default: return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    }
  };

  const baselineComparison = [
    { label: 'Systolic BP', baseline: 110, current: patient.metrics.systolicBP, unit: 'mmHg' },
    { label: 'Diastolic BP', baseline: 70, current: patient.metrics.diastolicBP, unit: 'mmHg' },
    { label: 'Hemoglobin', baseline: 11.8, current: patient.metrics.hemoglobin, unit: 'g/dL' },
    { label: 'Blood Sugar', baseline: 85, current: patient.metrics.bloodSugar, unit: 'mg/dL' },
  ];

  const getICD10 = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes('anemia')) return 'D64.9';
    if (lower.includes('hypertension')) return 'O13.9';
    if (lower.includes('diabetes')) return 'O24.419';
    if (lower.includes('pre-eclampsia')) return 'O14.90';
    if (lower.includes('c-section')) return 'O82.0';
    if (lower.includes('none')) return 'Z00.00';
    return 'Z03.89';
  };

  const handleGenerateReport = () => {
    setIsGeneratingReport(true);
    setTimeout(() => {
      setIsGeneratingReport(false);
      setReportGenerated(true);
    }, 2500);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors group font-black uppercase text-[10px] tracking-widest"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> {t.back}
      </button>

      <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col md:flex-row justify-between items-start gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-[100px] opacity-40"></div>
        <div className="flex items-center gap-8 relative z-10">
          <div className="w-24 h-24 bg-indigo-950 text-indigo-400 rounded-3xl flex items-center justify-center text-3xl font-black shadow-2xl">
            {patient.name.substring(0,2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h2 className="text-4xl font-black text-slate-800 tracking-tighter">{patient.name}</h2>
              <span className="px-4 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest">{patient.id}</span>
            </div>
            <div className="flex flex-wrap gap-6">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <User className="w-4 h-4" /> {t.age}: {patient.age}
              </p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Calendar className="w-4 h-4" /> {t.week}: {patient.weekOfPregnancy}
              </p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {t.last}: {patient.lastUpdated}
              </p>
            </div>
          </div>
        </div>
        <div className={`p-8 rounded-[2rem] border-2 relative z-10 flex flex-col items-center justify-center ${getRiskColor(patient.riskLevel)}`}>
           <ShieldAlert className="w-8 h-8 mb-2" />
           <p className="text-[10px] font-black uppercase tracking-widest opacity-60">{t.risk_label}</p>
           <p className="text-xl font-black">{patient.riskLevel}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          
          <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
             <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><TrendingUp className="w-6 h-6" /></div>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.4em]">{t.baseline}</h3>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {baselineComparison.map((item, i) => {
                   const delta = item.current - item.baseline;
                   const isNegativeChange = item.label === 'Hemoglobin' ? delta < 0 : delta > 0;
                   return (
                     <div key={i} className="p-6 bg-slate-50/50 rounded-2xl border border-slate-100 flex flex-col gap-4">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                        <div className="flex items-center justify-between">
                           <div className="space-y-1">
                              <p className="text-[9px] font-bold text-slate-300 uppercase tracking-tighter">{t.past_label}</p>
                              <p className="text-xl font-black text-slate-400">{item.baseline} <span className="text-[10px] font-bold">{item.unit}</span></p>
                           </div>
                           <div className="w-8 h-[1px] bg-slate-200"></div>
                           <div className="space-y-1 text-right">
                              <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-tighter">{t.present_label}</p>
                              <p className="text-xl font-black text-slate-800">{item.current} <span className="text-[10px] font-bold">{item.unit}</span></p>
                           </div>
                        </div>
                        <div className={`mt-2 flex items-center justify-center gap-2 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border ${isNegativeChange ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                           {delta > 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : delta < 0 ? <ArrowDownRight className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                           {Math.abs(delta).toFixed(1)} {item.unit} {t.variance}
                        </div>
                     </div>
                   );
                })}
             </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
             <div className="flex items-center justify-between mb-10">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-2">
                  <Activity className="w-4 h-4 text-indigo-600" /> {t.metrics}
                </h3>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                   <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{t.bpTrend}</p>
                   <div className="h-48 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                         <LineChart data={mockTrendData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="week" hide />
                            <YAxis hide domain={[70, 160]} />
                            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                            <Line type="monotone" dataKey="bp" stroke="#6366f1" strokeWidth={4} dot={{r: 4}} />
                         </LineChart>
                      </ResponsiveContainer>
                   </div>
                </div>
                <div className="space-y-6">
                   <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{t.hbTrend}</p>
                   <div className="h-48 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={mockTrendData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="week" hide />
                            <YAxis hide domain={[8, 14]} />
                            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                            <Area type="monotone" dataKey="hb" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.1} strokeWidth={4} />
                         </AreaChart>
                      </ResponsiveContainer>
                   </div>
                </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
           <div className="bg-indigo-950 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
              <h3 className="text-xs font-black text-indigo-400 uppercase tracking-[0.4em] mb-8 flex items-center gap-2">
                <FileText className="w-4 h-4" /> {t.history}
              </h3>
              <div className="space-y-8">
                 <div>
                   <div className="flex items-center justify-between mb-2">
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{t.conditions}</p>
                      <span className="flex items-center gap-1 text-[9px] font-black text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded border border-teal-400/20">
                         <Hash className="w-2.5 h-2.5" /> {getICD10(patient.history.conditions)}
                      </span>
                   </div>
                   <p className="text-sm font-bold text-slate-100 leading-relaxed">{patient.history.conditions || 'None reported'}</p>
                 </div>
                 <div>
                   <div className="flex items-center justify-between mb-2">
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{t.surgeries}</p>
                      <span className="flex items-center gap-1 text-[9px] font-black text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded border border-teal-400/20">
                         <Hash className="w-2.5 h-2.5" /> {getICD10(patient.history.surgeries)}
                      </span>
                   </div>
                   <p className="text-sm font-bold text-slate-100 leading-relaxed">{patient.history.surgeries || 'None reported'}</p>
                 </div>
                 <div className="pt-4 border-t border-white/5">
                   <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-3">{t.profile}</p>
                   <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-white/10 rounded-lg text-[9px] font-bold">{t.rh}: {patient.metrics.rhFactor}</span>
                      <span className="px-3 py-1 bg-white/10 rounded-lg text-[9px] font-bold">{t.hiv}: {patient.metrics.hivStatus}</span>
                      <span className="px-3 py-1 bg-white/10 rounded-lg text-[9px] font-bold">{t.weight}: {patient.metrics.weight}kg</span>
                   </div>
                 </div>
              </div>
           </div>

           <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-teal-500 rounded-xl text-white">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-[0.3em]">{t.guidance}</h4>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">
                {language === 'Hindi' 
                  ? "रोगी का प्रोफाइल स्थिर है। 12वें सप्ताह के लिए पोषण और जलयोजन पर ध्यान केंद्रित करना जारी रखें।" 
                  : "Patient profile is stable. Continue to focus on nutrition and hydration for Week 12."}
              </p>
              <button 
                onClick={handleGenerateReport}
                disabled={isGeneratingReport || reportGenerated}
                className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
                  reportGenerated 
                    ? 'bg-emerald-500 text-white shadow-lg' 
                    : 'bg-slate-900 text-white hover:bg-black'
                }`}
              >
                {isGeneratingReport ? <Loader2 className="w-4 h-4 animate-spin" /> : reportGenerated ? <CheckCircle className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                {isGeneratingReport ? t.generating : reportGenerated ? t.success : t.report}
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetailView;
