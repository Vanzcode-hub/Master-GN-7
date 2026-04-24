
import React, { useState } from 'react';
import { Appointment, AppNotification, Language } from '../types';
import { Calendar as CalendarIcon, Clock, Check, X, CalendarDays, Plus, MapPin, User, ChevronRight, AlertTriangle, TrendingUp, ArrowDownRight, ArrowUpRight, Clipboard } from 'lucide-react';

interface AppointmentSchedulerProps {
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  language: Language;
  role?: 'patient' | 'doctor';
  onOpenChart?: (patientId: string) => void;
}

const AppointmentScheduler: React.FC<AppointmentSchedulerProps> = ({ addNotification, language, role = 'patient', onOpenChart }) => {
  const isDoctor = role === 'doctor';

  const getTranslations = (lang: Language) => {
    const en = {
      title: isDoctor ? "Clinical Queue" : "My Appointments",
      subtitle: isDoctor ? "Manage today's prioritized clinical workflow." : "Manage your prenatal checkups and hospital visits.",
      queue: "Active Queue",
      waiting: "Patients Waiting",
      variance: "Variance (Past vs Present)",
      status: "Clinical Status",
      action: isDoctor ? "Open Chart" : "Cancel",
      none: isDoctor ? "No patients in today's queue." : "No upcoming appointments.",
      location: "Community Health Center",
    };

    const hi = {
      title: isDoctor ? "क्लिनिकल कतार" : "मेरी नियुक्तियां",
      subtitle: isDoctor ? "आज के प्राथमिकता वाले नैदानिक कार्यप्रवाह का प्रबंधन करें।" : "अपनी प्रसव पूर्व जांच और यात्राओं का प्रबंधन करें।",
      queue: "सक्रिय कतार",
      waiting: "प्रतीक्षा कर रहे रोगी",
      variance: "विचरण (अतीत बनाम वर्तमान)",
      status: "नैदानिक स्थिति",
      action: isDoctor ? "चार्ट खोलें" : "रद्द करें",
      none: "कोई आगामी नियुक्तियां नहीं हैं।",
      location: "सामुदायिक स्वास्थ्य केंद्र",
    };

    const dict: Record<Language, any> = {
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

    return dict[lang] || dict.English;
  };

  const t = getTranslations(language);

  const [appointments, setAppointments] = useState<any[]>([
    { 
      id: 'P001', 
      patientName: 'Priya Sharma', 
      date: 'Today', 
      time: '10:00 AM', 
      type: 'Routine Checkup', 
      status: 'Scheduled',
      risk: 'Moderate Risk',
      bpDelta: '+15 mmHg',
      hbDelta: '-1.2 g/dL'
    },
    { 
      id: 'P002', 
      patientName: 'Sunita Devi', 
      date: 'Today', 
      time: '10:45 AM', 
      type: 'Ultrasound', 
      status: 'Waiting',
      risk: 'Critical',
      bpDelta: '-5 mmHg',
      hbDelta: '+0.4 g/dL'
    },
    { 
      id: 'P004', 
      patientName: 'Meera Patil', 
      date: 'Today', 
      time: '11:30 AM', 
      type: 'High BP Follow-up', 
      status: 'Scheduled',
      risk: 'High Risk',
      bpDelta: '+22 mmHg',
      hbDelta: '-0.8 g/dL'
    }
  ]);

  const [showForm, setShowForm] = useState(false);

  const getRiskColor = (risk: string) => {
    switch(risk) {
      case 'Critical': return 'bg-rose-500 text-white';
      case 'High Risk': return 'bg-orange-500 text-white';
      case 'Moderate Risk': return 'bg-amber-500 text-white';
      default: return 'bg-emerald-500 text-white';
    }
  };

  return (
    <div className="space-y-10 animate-fade-in max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-4">
              <div className={`p-3 rounded-2xl ${isDoctor ? 'bg-indigo-100 text-indigo-600' : 'bg-teal-100 text-teal-600'}`}>
                <CalendarDays className="w-8 h-8" />
              </div>
              {t.title}
            </h2>
            <p className="text-slate-500 text-lg font-medium">{t.subtitle}</p>
        </div>
        {!isDoctor && (
          <button onClick={() => setShowForm(!showForm)} className="px-8 py-4 bg-teal-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl flex items-center gap-3">
             <Plus className="w-5 h-5" /> New Booking
          </button>
        )}
      </div>

      <div className="grid gap-6">
        {appointments.length > 0 ? appointments.map((appt) => (
          <div key={appt.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-8 hover:border-indigo-500 transition-all group relative overflow-hidden">
            {isDoctor && (
               <div className={`absolute left-0 top-0 bottom-0 w-2 ${appt.risk === 'Critical' ? 'bg-rose-500' : 'bg-amber-500'}`}></div>
            )}
            
            <div className="flex items-start gap-6 flex-1">
              <div className={`p-5 rounded-3xl ${isDoctor ? 'bg-slate-900 text-white' : 'bg-slate-50 text-teal-900'} group-hover:scale-105 transition-transform`}>
                <User className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h4 className="font-black text-slate-800 text-2xl tracking-tight">{appt.patientName}</h4>
                  {isDoctor && (
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${getRiskColor(appt.risk)}`}>
                      {appt.risk}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-400 uppercase tracking-widest">
                  <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {appt.time}</span>
                  <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {t.location}</span>
                </div>
              </div>
            </div>

            {isDoctor && (
              <div className="flex-1 grid grid-cols-2 gap-4 px-8 border-x border-slate-50">
                 <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">BP Variance</p>
                    <div className="flex items-center gap-2 text-rose-600 font-black">
                       <ArrowUpRight className="w-4 h-4" /> {appt.bpDelta}
                    </div>
                 </div>
                 <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Hb Variance</p>
                    <div className="flex items-center gap-2 text-rose-600 font-black">
                       <ArrowDownRight className="w-4 h-4" /> {appt.hbDelta}
                    </div>
                 </div>
              </div>
            )}

            <div className="flex items-center gap-4">
                <div className="text-right">
                   <p className="text-[10px] font-black text-slate-300 uppercase tracking-tighter">{t.status}</p>
                   <span className={`text-sm font-black uppercase tracking-widest ${appt.status === 'Waiting' ? 'text-amber-600 animate-pulse' : 'text-emerald-600'}`}>{appt.status}</span>
                </div>
                <button 
                  onClick={() => isDoctor && onOpenChart ? onOpenChart(appt.id) : null}
                  className={`px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all ${isDoctor ? 'bg-indigo-950 text-white hover:bg-indigo-900 shadow-lg' : 'bg-slate-100 text-slate-400 hover:text-rose-500'}`}
                >
                   {isDoctor ? <Clipboard className="w-4 h-4" /> : <X className="w-4 h-4" />}
                   {t.action}
                </button>
            </div>
          </div>
        )) : (
          <div className="p-20 text-center bg-white rounded-[3rem] border border-dashed border-slate-200">
             <CalendarIcon className="w-12 h-12 mx-auto mb-4 text-slate-200" />
             <p className="text-slate-400 font-black uppercase tracking-widest text-xs">{t.none}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentScheduler;
