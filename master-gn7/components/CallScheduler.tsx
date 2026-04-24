
import React, { useState, useEffect, useRef } from 'react';
import { CallAppointment, AppNotification, Language, UserProfile, PatientRecord } from '../types.ts';
import { 
  PhoneCall, Video, User, ShieldCheck, Clock, CheckCircle, Plus, VideoOff, Mic, MicOff, PhoneOff, 
  MoreVertical, Wifi, Globe, CameraOff, RefreshCw, ScreenShare, Volume2, ClipboardList, 
  AlertCircle, XCircle, Heart, Zap, FileText, ChevronRight, Activity, ShieldAlert, Sparkles, Loader2,
  ExternalLink, Phone, MessageCircle, Droplet, Hash, Info
} from 'lucide-react';

interface CallSchedulerProps {
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  prefilledReason?: string | null;
  clearPrefilledReason?: () => void;
  language: Language;
  userProfile: UserProfile;
}

const CONNECTION_STEPS = ["Establishing Clinical Signal...", "Authenticating Nodes...", "Opening Data Stream...", "Finalizing Handshake..."];

const CallScheduler: React.FC<CallSchedulerProps> = ({ addNotification, prefilledReason, clearPrefilledReason, language, userProfile }) => {
  const isDoctor = userProfile.role === 'doctor';
  
  // Translation Dictionary
  const tDict: Record<Language, any> = {
    English: {
      bridge: isDoctor ? "Clinic Dashboard" : "Clinical Bridge",
      desc: isDoctor ? "Direct tele-diagnostic interface for active patient cases." : "Connect with doctors instantly for predictive diagnostics.",
      upcoming: isDoctor ? "Daily Call Queue" : "Scheduled Consults",
      summary: "Real-time Charting",
      connecting: "Connecting",
      join: isDoctor ? "Enter Clinic Room" : "Join Session",
      newConsult: "Schedule Consult",
      complication: "Active Complication",
      patientConcern: "Patient Concern",
      vitals: "Clinical Vitals",
      metrics: "Bio-Metrics",
      history: "History Brief",
      rh: "Rh Factor",
      hiv: "HIV Status",
      weight: "Weight",
      week: "Pregnancy Week",
      secure: "SECURE CLINICAL BRIDGE",
      connected: "CONNECTED"
    },
    Hindi: {
      bridge: isDoctor ? "क्लिनिक डैशबोर्ड" : "क्लिनीकल ब्रिज",
      desc: isDoctor ? "सक्रिय रोगी मामलों के लिए प्रत्यक्ष टेली-नैदानिक इंटरफ़ेस।" : "नैदानिक विश्लेषण के लिए डॉक्टरों से जुड़ें।",
      upcoming: isDoctor ? "दैनिक कॉल कतार" : "निर्धारित परामर्श",
      summary: "रियल-टाइम चार्टिंग",
      connecting: "कनेक्ट कर रहा है",
      join: isDoctor ? "क्लिनिक रूम में प्रवेश करें" : "सत्र में शामिल हों",
      newConsult: "परामर्श निर्धारित करें",
      complication: "सक्रिय जटिलता",
      patientConcern: "रोगी की चिंता",
      vitals: "नैदानिक विटल्स",
      metrics: "बायो-मेट्रिक्स",
      history: "इतिहास संक्षिप्त",
      rh: "Rh फैक्टर",
      hiv: "HIV स्थिति",
      weight: "वजन",
      week: "गर्भावस्था सप्ताह",
      secure: "सुरक्षित नैदानिक ब्रिज",
      connected: "जुड़ा हुआ"
    },
    Marathi: { bridge: "क्लिनीकल ब्रिज", desc: "डॉक्टरांशी त्वरित संपर्क साधा." },
    Bengali: { bridge: "ক্লিনিক্যাল ব্রিজ", desc: "ডাক্তারের সাথে যোগাযোগ করুন।" },
    Telugu: { bridge: "క్లినికల్ బ్రిడ్జ్", desc: "వైద్యునితో సంప్రదించండి." },
    Tamil: { bridge: "மருத்துவ இணைப்பு", desc: "மருத்துவருடன் கலந்தாலோசிக்கவும்." },
    Gujarati: { bridge: "ક્લિનિકલ બ્રિજ", desc: "ડોક્ટર સાથે વાત કરો." },
    Kannada: { bridge: "ಕ್ಲಿನಿಕಲ್ ಬ್ರಿಡ್ಜ್", desc: "ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ." },
    Malayalam: { bridge: "ക്ലിനിക്കൽ ബ്രിഡ്ജ്", desc: "ഡോക്ടറുമായി ബന്ധപ്പെടുക." },
    Punjabi: { bridge: "ਕਲੀਨਿਕਲ ਬ੍ਰਿਜ", desc: "ਡਾਕਟਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।" }
  };

  // Ensure all Language keys are present
  const baseT = tDict.English;
  const t = { ...baseT, ...(tDict[language] || {}) };

  const [calls, setCalls] = useState<CallAppointment[]>([{
    id: 'demo-1', doctorName: isDoctor ? userProfile.name : 'Dr. Anita Sharma', patientName: isDoctor ? 'Anjali Gupta' : userProfile.name, date: 'Today', time: '09:00', reason: 'Abnormal BP readings', status: 'Upcoming', type: 'Video'
  }]);
  
  const [isCalling, setIsCalling] = useState(false);
  const [activeCall, setActiveCall] = useState<CallAppointment | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callTimer, setCallTimer] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    let interval: number;
    if (isCalling && !isConnected) {
      interval = window.setInterval(() => {
        setCurrentStepIndex(prev => {
          if (prev >= CONNECTION_STEPS.length - 1) {
            clearInterval(interval);
            setIsConnected(true);
            return prev;
          }
          return prev + 1;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isCalling, isConnected]);

  useEffect(() => {
    let interval: number;
    if (isConnected) {
      interval = window.setInterval(() => setCallTimer(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  useEffect(() => {
    const startMedia = async () => {
      if (isCalling) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
          streamRef.current = stream;
          if (videoRef.current) videoRef.current.srcObject = stream;
        } catch (err) { console.error(err); }
      }
    };
    startMedia();
    return () => streamRef.current?.getTracks().forEach(t => t.stop());
  }, [isCalling]);

  const handleStartCall = (call: CallAppointment) => {
    setCallTimer(0);
    setIsConnected(false);
    setActiveCall(call);
    setIsCalling(true);
  };

  const handleEndCall = () => {
    setIsCalling(false);
    setIsConnected(false);
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    setActiveCall(null);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Mock patient detailed data for the sidebar
  const mockPatientData = {
    name: "Anjali Gupta",
    age: 22,
    week: 12,
    risk: "Low Risk",
    bp: "115/75",
    hb: "11.5",
    sugar: "88",
    weight: "58kg",
    rh: "Rh+",
    hiv: "Negative",
    history: "G1P0, No major comorbidities reported.",
    concern: "No acute symptoms reported in last 24h."
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-24">
      {!isCalling ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-50 rounded-full blur-3xl opacity-30"></div>
               <div className="flex items-center gap-6 relative z-10">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl ${isDoctor ? 'bg-indigo-900' : 'bg-teal-900'} text-white`}>
                    <PhoneCall className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">{t.bridge}</h2>
                    <p className="text-slate-500 text-sm font-medium">{t.desc}</p>
                  </div>
               </div>
               {!isDoctor && (
                 <button onClick={() => {}} className="px-8 py-4 bg-slate-950 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-2xl">
                   <Plus className="w-4 h-4" /> {t.newConsult}
                 </button>
               )}
            </div>

            <div className="space-y-4">
               <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t.upcoming}</h3>
               {calls.map(call => (
                 <div key={call.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 flex items-center justify-between hover:border-indigo-500 transition-all group shadow-sm">
                    <div className="flex items-center gap-6">
                       <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${isDoctor ? 'bg-indigo-50 text-indigo-400' : 'bg-slate-50 text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-500'}`}>
                          {call.type === 'Video' ? <Video className="w-7 h-7" /> : <PhoneCall className="w-7 h-7" />}
                       </div>
                       <div>
                          <h4 className="font-black text-xl text-slate-800 tracking-tight">{isDoctor ? call.patientName : call.doctorName}</h4>
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-1">{call.time} • {call.reason}</p>
                       </div>
                    </div>
                    <button onClick={() => handleStartCall(call)} className="px-8 py-4 bg-indigo-950 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-lg">
                      {t.join}
                    </button>
                 </div>
               ))}
            </div>
          </div>

          <div className="lg:col-span-4">
             <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl space-y-8 h-full">
                <h3 className="text-xl font-black text-slate-800 flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-indigo-500" /> Clinical Intelligence
                </h3>
                <div className="p-8 bg-indigo-50 rounded-[2rem] border border-indigo-100 text-sm text-indigo-800 leading-relaxed font-bold italic">
                   {isDoctor ? 
                     `"You have 1 prioritized virtual visit today. Patient Anjali Gupta (Wk 12) is scheduled for a routine predictive review."` :
                     `"Welcome to the secure consultation portal. Please ensure you are in a quiet environment with a stable data connection."`
                   }
                </div>
             </div>
          </div>
        </div>
      ) : (
        /* Immersive Doctor/Patient Call View */
        <div className="fixed inset-0 bg-slate-950 z-[999] flex flex-col text-white animate-fade-in">
           <div className="h-20 px-8 flex items-center justify-between bg-slate-900/60 backdrop-blur-2xl border-b border-white/5 relative z-10">
              <div className="flex items-center gap-6">
                 <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-slate-950">
                    <ShieldCheck className="w-6 h-6" />
                 </div>
                 <div>
                    <h2 className="text-xs font-black uppercase tracking-[0.3em]">{t.secure}</h2>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                      <p className="text-[9px] text-indigo-400 font-black uppercase tracking-[0.2em]">{t.connected}: {activeCall?.patientName}</p>
                    </div>
                 </div>
              </div>
              <div className="flex items-center gap-6">
                 <div className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl flex items-center gap-3">
                    <Clock className="w-4 h-4 text-indigo-400" />
                    <span className="font-mono text-xl font-black">{formatTime(callTimer)}</span>
                 </div>
              </div>
           </div>

           <div className="flex-1 flex p-4 gap-4 overflow-hidden">
              <div className="flex-1 bg-slate-900 rounded-[2.5rem] relative overflow-hidden group border border-white/5">
                 {isConnected ? (
                   <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-indigo-950/20">
                      <div className="text-center space-y-6">
                        <div className="w-40 h-40 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto shadow-2xl">
                           <User className="w-20 h-20 text-indigo-400/40" />
                        </div>
                        <h4 className="text-2xl font-black">{isDoctor ? activeCall?.patientName : activeCall?.doctorName}</h4>
                      </div>
                   </div>
                 ) : (
                   <div className="w-full h-full flex flex-col items-center justify-center gap-6">
                      <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">{CONNECTION_STEPS[currentStepIndex]}</p>
                   </div>
                 )}
                 <div className="absolute bottom-6 right-6 w-48 h-32 bg-slate-800 rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                    <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover mirror" />
                 </div>
              </div>

              {isDoctor && isConnected && (
                <div className="w-96 bg-slate-900/60 rounded-[2.5rem] p-8 border border-white/5 flex flex-col gap-8 overflow-y-auto scrollbar-hide">
                   <div className="flex items-center justify-between border-b border-white/5 pb-6">
                      <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest">{t.summary}</h3>
                      <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-[9px] font-black text-emerald-400 uppercase tracking-widest">Stable Node</div>
                   </div>

                   <div className="space-y-8">
                      {/* Detailed Patient Header */}
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center font-black text-indigo-400 shadow-inner">AG</div>
                         <div>
                            <p className="text-sm font-black text-white leading-none">Anjali Gupta</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1.5">{mockPatientData.age} Yrs • Wk {mockPatientData.week}</p>
                         </div>
                      </div>

                      {/* Clinical Metrics Grid */}
                      <div className="grid grid-cols-2 gap-4">
                         <div className="p-4 bg-white/5 rounded-2xl text-center border border-white/5">
                            <Heart className="w-4 h-4 text-rose-500 mx-auto mb-2" />
                            <p className="text-sm font-black text-white">{mockPatientData.bp}</p>
                            <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest mt-1">BP mmHg</p>
                         </div>
                         <div className="p-4 bg-white/5 rounded-2xl text-center border border-white/5">
                            <Droplet className="w-4 h-4 text-teal-500 mx-auto mb-2" />
                            <p className="text-sm font-black text-white">{mockPatientData.hb}</p>
                            <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest mt-1">HB g/dL</p>
                         </div>
                         <div className="p-4 bg-white/5 rounded-2xl text-center border border-white/5">
                            <Activity className="w-4 h-4 text-indigo-400 mx-auto mb-2" />
                            <p className="text-sm font-black text-white">{mockPatientData.weight}</p>
                            <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest mt-1">{t.weight}</p>
                         </div>
                         <div className="p-4 bg-white/5 rounded-2xl text-center border border-white/5">
                            <Zap className="w-4 h-4 text-amber-500 mx-auto mb-2" />
                            <p className="text-sm font-black text-white">{mockPatientData.sugar}</p>
                            <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest mt-1">Sugar mg/dL</p>
                         </div>
                      </div>

                      {/* Biological Profile */}
                      <div className="space-y-4">
                         <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">{t.metrics}</p>
                         <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1.5 bg-indigo-500/10 rounded-xl text-[9px] font-black text-indigo-400 border border-indigo-500/10">{t.rh}: {mockPatientData.rh}</span>
                            <span className="px-3 py-1.5 bg-indigo-500/10 rounded-xl text-[9px] font-black text-indigo-400 border border-indigo-500/10">{t.hiv}: {mockPatientData.hiv}</span>
                         </div>
                      </div>

                      {/* Medical History */}
                      <div className="space-y-4">
                         <div className="flex items-center gap-2">
                           <FileText className="w-3 h-3 text-slate-500" />
                           <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">{t.history}</p>
                         </div>
                         <p className="text-[11px] text-slate-300 leading-relaxed font-medium bg-white/5 p-4 rounded-xl border border-white/5 italic">
                           "{mockPatientData.history}"
                         </p>
                      </div>

                      {/* Live Concern */}
                      <div className="p-5 bg-indigo-950/40 rounded-2xl border border-indigo-500/10">
                         <div className="flex items-center gap-2 mb-3">
                           <Info className="w-3 h-3 text-indigo-400" />
                           <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest leading-none">{t.patientConcern}</p>
                         </div>
                         <p className="text-[11px] text-slate-400 italic">"{mockPatientData.concern}"</p>
                      </div>
                   </div>
                </div>
              )}
           </div>

           <div className="h-32 bg-black/40 backdrop-blur-3xl flex items-center justify-center gap-8 border-t border-white/5 relative z-20">
              <button onClick={() => setIsMuted(!isMuted)} className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isMuted ? 'bg-rose-600' : 'bg-white/10 hover:bg-white/20'}`}>
                {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              <button onClick={handleEndCall} className="w-20 h-20 bg-rose-600 hover:bg-rose-700 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-rose-600/40 transform active:scale-95 transition-all">
                <PhoneOff className="w-8 h-8 rotate-[135deg]" />
              </button>
              <button onClick={() => setIsVideoOff(!isVideoOff)} className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isVideoOff ? 'bg-rose-600' : 'bg-white/10 hover:bg-white/20'}`}>
                {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
              </button>
           </div>
        </div>
      )}

      <style>{`
        .mirror { transform: scaleX(-1); }
      `}</style>
    </div>
  );
};

export default CallScheduler;
