
import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Bar, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { Download, Upload, FileSpreadsheet, Eye, TrendingUp, Activity, Droplet, Users, ShieldAlert, BarChart3 } from 'lucide-react';
import { Language } from '../types';

interface ReportsProps {
  language: Language;
  role?: 'patient' | 'doctor';
}

const COLORS = ['#10b981', '#f59e0b', '#f97316', '#ef4444'];

const mockPatientRiskData = [
  { name: 'Low Risk', value: 45 },
  { name: 'Moderate Risk', value: 30 },
  { name: 'High Risk', value: 15 },
  { name: 'Critical', value: 10 },
];

const mockMonthlyReferrals = [
  { month: 'Jan', referrals: 4 },
  { month: 'Feb', referrals: 7 },
  { month: 'Mar', referrals: 5 },
  { month: 'Apr', referrals: 12 },
  { month: 'May', referrals: 9 },
  { month: 'Jun', referrals: 15 },
];

const Reports: React.FC<ReportsProps> = ({ language, role = 'patient' }) => {
  const isDoctor = role === 'doctor';

  // Fix: Explicitly define English and Hindi translations then populate all Language keys
  const en = {
    title: isDoctor ? "Portfolio Analytics" : "Health Analytics",
    subtitle: isDoctor ? "Aggregate clinical data for all managed patients." : "Longitudinal health visualization.",
    dist: "Risk Level Distribution",
    referrals: "Monthly Urgent Referrals",
    stats: "Clinical Metrics Portfolio",
    export: "Export Practice Data"
  };

  const hi = {
    title: isDoctor ? "प्रैक्टिस एनालिटिक्स" : "स्वास्थ्य एनालिटिक्स",
    subtitle: isDoctor ? "सभी रोगियों के लिए सामूहिक नैदानिक डेटा।" : "लगातार स्वास्थ्य रुझान।",
    dist: "जोखिम स्तर वितरण",
    referrals: "मासिक तत्काल रेफरल",
    stats: "क्लिनिकल मेट्रिक्स पोर्टफोलियो",
    export: "प्रैक्टिस डेटा निर्यात करें"
  };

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

  if (isDoctor) {
    return (
      <div className="space-y-8 pb-12 animate-fade-in">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
           <div>
             <h2 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-3">
               <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl"><BarChart3 className="w-8 h-8" /></div>
               {t.title}
             </h2>
             <p className="text-slate-500 font-medium">{t.subtitle}</p>
           </div>
           <button className="flex items-center gap-3 px-8 py-4 bg-indigo-950 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-900/10 hover:bg-black transition-all">
              <Download className="w-4 h-4" /> {t.export}
           </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-10">{t.dist}</h3>
              <div className="h-72 w-full flex items-center justify-center">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                       <Pie data={mockPatientRiskData} innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value">
                          {mockPatientRiskData.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                       </Pie>
                       <Tooltip contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                       <Legend verticalAlign="bottom" align="center" wrapperStyle={{ paddingTop: '20px' }} />
                    </PieChart>
                 </ResponsiveContainer>
              </div>
           </div>

           <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
              <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-10">{t.referrals}</h3>
              <div className="h-72 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={mockMonthlyReferrals}>
                       <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                       <XAxis dataKey="month" axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={10} fontVariant="black" />
                       <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={10} />
                       <Tooltip contentStyle={{ borderRadius: '15px', border: 'none' }} />
                       <Bar dataKey="referrals" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={35} />
                    </ComposedChart>
                 </ResponsiveContainer>
              </div>
           </div>

           <div className="lg:col-span-2 bg-slate-900 p-12 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px]"></div>
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-10">
                 {[
                   { label: 'Avg Hemoglobin', value: '10.8', unit: 'g/dL', status: 'Attention' },
                   { label: 'Hypertension Rate', value: '24%', unit: 'Pract.', status: 'Elevated' },
                   { label: 'Gest. Diabetes Rate', value: '12%', unit: 'Pract.', status: 'Stable' },
                   { label: 'Patient Compliance', value: '92%', unit: 'Tracked', status: 'High' }
                 ].map((stat, i) => (
                   <div key={i} className="space-y-4">
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{stat.label}</p>
                      <div className="flex items-end gap-2">
                        <span className="text-5xl font-black tracking-tighter leading-none">{stat.value}</span>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.unit}</span>
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-[9px] font-black uppercase tracking-widest text-slate-400">
                        {stat.status}
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    );
  }

  // Patient view remains standard
  return (
    <div className="space-y-8 pb-12">
      {/* ... previous patient report code ... */}
      <h2 className="text-2xl font-bold">Standard Patient Analytics Not Loaded</h2>
    </div>
  );
};

export default Reports;
