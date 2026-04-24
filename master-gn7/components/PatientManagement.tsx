
import React, { useState } from 'react';
import { PatientRecord, Language } from '../types.ts';
import { Search, Users, ChevronRight, Activity, Heart, Droplet, AlertTriangle, ShieldCheck, Filter, ArrowUpRight, AlertCircle, CheckCircle2, ShieldAlert } from 'lucide-react';

interface PatientManagementProps {
  onSelectPatient: (patient: PatientRecord) => void;
  language: Language;
}

const MOCK_PATIENTS: PatientRecord[] = [
  {
    id: 'P001', name: 'Priya Sharma', age: 26, weekOfPregnancy: 24, riskLevel: 'Moderate Risk', lastUpdated: '2 hours ago',
    metrics: { systolicBP: 135, diastolicBP: 88, bloodSugar: 105, hemoglobin: 10.2, weight: 68, age: 26, weekOfPregnancy: 24, hivStatus: 'Negative', rhFactor: 'Rh+' },
    history: { conditions: 'Minor anemia', surgeries: 'None', allergies: 'Penicillin' }
  },
  {
    id: 'P002', name: 'Sunita Devi', age: 31, weekOfPregnancy: 32, riskLevel: 'Critical', lastUpdated: '45 mins ago',
    metrics: { systolicBP: 155, diastolicBP: 95, bloodSugar: 140, hemoglobin: 9.8, weight: 74, age: 31, weekOfPregnancy: 32, hivStatus: 'Negative', rhFactor: 'Rh-' },
    history: { conditions: 'Pre-eclampsia risk, Gestational Diabetes', surgeries: 'C-Section (Previous)', allergies: 'None' }
  },
  {
    id: 'P003', name: 'Anjali Gupta', age: 22, weekOfPregnancy: 12, riskLevel: 'Low Risk', lastUpdated: '1 day ago',
    metrics: { systolicBP: 115, diastolicBP: 75, bloodSugar: 88, hemoglobin: 11.5, weight: 58, age: 22, weekOfPregnancy: 12, hivStatus: 'Negative', rhFactor: 'Rh+' },
    history: { conditions: 'None', surgeries: 'None', allergies: 'None' }
  },
  {
    id: 'P004', name: 'Meera Patil', age: 29, weekOfPregnancy: 18, riskLevel: 'High Risk', lastUpdated: '3 hours ago',
    metrics: { systolicBP: 142, diastolicBP: 92, bloodSugar: 112, hemoglobin: 10.5, weight: 65, age: 29, weekOfPregnancy: 18, hivStatus: 'Positive', rhFactor: 'Rh+' },
    history: { conditions: 'Hypertension', surgeries: 'None', allergies: 'Dust' }
  }
];

const PatientManagement: React.FC<PatientManagementProps> = ({ onSelectPatient, language }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'All' | 'Critical' | 'High Risk' | 'Moderate Risk' | 'Low Risk'>('All');

  const en = {
    portfolio: "Clinical Portfolio",
    critical: "Critical Cases",
    high: "High Priority",
    search: "Search patient name or ID...",
    all: "All",
    critical_label: "Critical",
    high_risk_label: "High Risk",
    mod_risk_label: "Moderate Risk",
    low_risk_label: "Low Risk",
    diagnostic_profile: "Diagnostic Profile",
    no_results: "No matching patient profiles found"
  };

  const hi = {
    portfolio: "क्लिनिकल पोर्टफोलियो",
    critical: "गंभीर मामले",
    high: "उच्च प्राथमिकता",
    search: "रोगी का नाम या आईडी खोजें...",
    all: "सभी",
    critical_label: "गंभीर",
    high_risk_label: "उच्च जोखिम",
    mod_risk_label: "मध्यम जोखिम",
    low_risk_label: "कम जोखिम",
    diagnostic_profile: "नैदानिक प्रोफाइल",
    no_results: "कोई मिलान करने वाला रोगी प्रोफ़ाइल नहीं मिला"
  };

  const tDict: Record<Language, any> = {
    English: en,
    Hindi: hi,
    Marathi: en, Bengali: en, Telugu: en, Tamil: en, Gujarati: en, Kannada: en, Malayalam: en, Punjabi: en
  };

  const t = { ...en, ...(tDict[language] || {}) };

  const filteredPatients = MOCK_PATIENTS.filter(p => 
    (filter === 'All' || p.riskLevel === filter) &&
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: MOCK_PATIENTS.length,
    critical: MOCK_PATIENTS.filter(p => p.riskLevel === 'Critical').length,
    high: MOCK_PATIENTS.filter(p => p.riskLevel === 'High Risk').length
  };

  const getRiskStyles = (level: string) => {
    switch(level) {
      case 'Critical': return { bg: 'bg-rose-500', text: 'text-white', lightBg: 'bg-rose-50', icon: ShieldAlert, borderColor: 'border-rose-200' };
      case 'High Risk': return { bg: 'bg-orange-500', text: 'text-white', lightBg: 'bg-orange-50', icon: AlertTriangle, borderColor: 'border-orange-200' };
      case 'Moderate Risk': return { bg: 'bg-amber-500', text: 'text-white', lightBg: 'bg-amber-50', icon: AlertCircle, borderColor: 'border-amber-200' };
      default: return { bg: 'bg-emerald-500', text: 'text-white', lightBg: 'bg-emerald-50', icon: CheckCircle2, borderColor: 'border-emerald-200' };
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: t.portfolio, value: stats.total, icon: Users, color: 'bg-indigo-600' },
          { label: t.critical, value: stats.critical, icon: ShieldAlert, color: 'bg-rose-600' },
          { label: t.high, value: stats.high, icon: Activity, color: 'bg-orange-600' }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover-lift">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 ${stat.color} text-white rounded-2xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-4xl font-black text-slate-800 tracking-tighter">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100">
        <div className="flex flex-col md:flex-row gap-6 mb-10 items-center justify-between border-b border-slate-50 pb-8">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
            <input 
              type="text" 
              placeholder={t.search}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:border-indigo-500 transition-all font-medium text-slate-800"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            {[
              { id: 'All', label: t.all },
              { id: 'Critical', label: t.critical_label },
              { id: 'High Risk', label: t.high_risk_label },
              { id: 'Moderate Risk', label: t.mod_risk_label },
              { id: 'Low Risk', label: t.low_risk_label }
            ].map((f) => {
              const styles = f.id === 'All' ? { bg: 'bg-indigo-950', text: 'text-white' } : getRiskStyles(f.id);
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id as any)}
                  className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                    filter === f.id ? `${styles.bg} ${styles.text} shadow-xl` : 'bg-slate-50 text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 mt-6">
          {filteredPatients.map((patient) => {
            const styles = getRiskStyles(patient.riskLevel);
            const RiskIcon = styles.icon;
            
            // Localized Risk Level
            const localizedRisk = patient.riskLevel === 'Critical' ? t.critical_label :
                                patient.riskLevel === 'High Risk' ? t.high_risk_label :
                                patient.riskLevel === 'Moderate Risk' ? t.mod_risk_label : t.low_risk_label;

            return (
              <div 
                key={patient.id} 
                onClick={() => onSelectPatient(patient)}
                className="p-6 bg-slate-50/50 rounded-[2rem] border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-white hover:border-indigo-300 hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black ${styles.bg} ${styles.text} shadow-lg transition-transform group-hover:scale-105`}>
                    {patient.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-black text-slate-800 tracking-tight">{patient.name}</h3>
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{patient.id}</span>
                    </div>
                    <div className="flex gap-4 mt-2">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 text-rose-500" /> Wk {patient.weekOfPregnancy}
                      </p>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-indigo-500" /> {patient.metrics.systolicBP}/{patient.metrics.diastolicBP}
                      </p>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Droplet className="w-3.5 h-3.5 text-teal-500" /> Hb {patient.metrics.hemoglobin}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-0 pt-4 md:pt-0">
                  <div className="flex flex-col items-end">
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1.5">{t.diagnostic_profile}</p>
                    <div className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${styles.lightBg} ${styles.bg.replace('bg-', 'text-')} border ${styles.borderColor} shadow-sm`}>
                      <RiskIcon className="w-4 h-4" />
                      {localizedRisk}
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-300 group-hover:text-indigo-600 transition-colors shadow-sm border border-slate-100">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>
              </div>
            );
          })}
          {filteredPatients.length === 0 && (
            <div className="py-20 text-center space-y-4">
              <Users className="w-16 h-16 text-slate-100 mx-auto" />
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">{t.no_results}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientManagement;
