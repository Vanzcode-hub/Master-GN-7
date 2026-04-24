
import React from 'react';
import { AppView, Language } from '../types';
import { Calendar, AlertCircle, Heart, ArrowRight, Activity, TrendingUp, Zap, Sparkles, PieChart, MessageSquare, ShieldCheck, Waves } from 'lucide-react';

interface DashboardProps {
  changeView: (view: AppView) => void;
  language: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ changeView, language }) => {
  const nextApptDate = new Date();
  nextApptDate.setDate(nextApptDate.getDate() + 5);
  const formattedDate = nextApptDate.toLocaleDateString(language === 'Hindi' ? 'hi-IN' : 'en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });

  const translations: Record<Language, any> = {
    English: {
      welcome: "Maternal Health Shield",
      empower: "Clinical AI companion for antenatal care monitoring and 98% accurate predictive diagnostics.",
      start: "Analyze Risk Profile",
      bp: "Vital Statistics",
      normal: "Optimal Range",
      appt: "Next Clinical Visit",
      with: "Primary Health Center",
      alerts: "AI Status Monitoring",
      active: "System Active",
      check: "Checkups Recommended",
      diet: "Nutritional Plan",
      dietText: "Science-driven dietary protocols customized to your clinical data.",
      genDiet: "View Plan",
      chat: "Clinical Support AI",
      chatText: "Secure medical guidance for symptoms through Janaki Assistant.",
      startChat: "Start Chat"
    },
    Hindi: {
      welcome: "मातृ स्वास्थ्य सुरक्षा",
      empower: "प्रसव पूर्व देखभाल निगरानी और 98% सटीक नैदानिक विश्लेषण के लिए एआई साथी।",
      start: "जोखिम विश्लेषण",
      bp: "महत्वपूर्ण आंकड़े",
      normal: "इष्टतम सीमा",
      appt: "अगला परामर्श",
      with: "स्वास्थ्य केंद्र",
      alerts: "एआई निगरानी",
      active: "सिस्टम सक्रिय",
      check: "जांच की सिफारिश",
      diet: "पोषण योजना",
      dietText: "आपके क्लिनिकल डेटा के आधार पर विज्ञान-आधारित आहार प्रोटोकॉल।",
      genDiet: "योजना देखें",
      chat: "क्लिनिकल सपोर्ट एआई",
      chatText: "जानकी सहायक के माध्यम से लक्षणों के लिए सुरक्षित चिकित्सा मार्गदर्शन।",
      startChat: "चैट शुरू करें"
    },
    Marathi: {
      welcome: "मातृ आरोग्य कवच",
      empower: "९८% अचूक निदानात्मक विश्लेषण आणि प्रसवपूर्व काळजी देखरेखीसाठी एआय सोबती.",
      start: "जोखीम विश्लेषण करा",
      bp: "महत्वाच्या नोंदी",
      normal: "योग्य पातळी",
      appt: "पुढील तपासणी",
      with: "प्राथमिक आरोग्य केंद्र",
      alerts: "एआय देखरेख",
      active: "सिस्टम सक्रिय",
      check: "तपासणी आवश्यक",
      diet: "पोषण आहार",
      dietText: "तुमच्या क्लिनिकल डेटावर आधारित वैयक्तिक आहार योजना.",
      genDiet: "योजना पहा",
      chat: "वैद्यकीय मदत एआई",
      chatText: "जानकी असिस्टंट द्वारे लक्षणांवर सुरक्षित मार्गदर्शन मिळवा.",
      startChat: "चॅट सुरू करा"
    },
    Bengali: {
      welcome: "মাতৃ স্বাস্থ্য সুরক্ষা",
      empower: "প্রসবপূর্ব যত্ন পর্যবেক্ষণ এবং ৯৮% নির্ভুল ডায়াগনস্টিকসের জন্য এআই সঙ্গী।",
      start: "ঝুঁকি বিশ্লেষণ করুন",
      bp: "গুরুত্বপূর্ণ পরিসংখ্যান",
      normal: "স্বাভাবিক পরিসর",
      appt: "পরবর্তী ভিজিট",
      with: "স্বাস্থ্য কেন্দ্র",
      alerts: "এআই মনিটরিং",
      active: "সিস্টেম সক্রিয়",
      check: "চেকআপ প্রয়োজন",
      diet: "পুষ্টি পরিকল্পনা",
      dietText: "আপনার স্বাস্থ্যের ভিত্তিতে তৈরি করা ডায়েট প্ল্যান।",
      genDiet: "প্ল্যান দেখুন",
      chat: "ক্লিনিক্যাল এআই সাপোর্ট",
      chatText: "জানকী সহকারীর মাধ্যমে স্বাস্থ্য টিপস পান।",
      startChat: "চ্যাট শুরু করুন"
    },
    Telugu: {
      welcome: "మాతృత్వ ఆరోగ్య రక్షణ",
      empower: "98% ఖచ్చితమైన రోగ నిర్ధారణ కోసం క్లినికల్ ఏఐ సహాయకుడు.",
      start: "రిస్క్ అనాలసిస్",
      bp: "వైటల్ స్టాటిస్టిక్స్",
      normal: "సరైన పరిధి",
      appt: "తదుపరి సందర్శన",
      with: "ఆరోగ్య కేంద్రం",
      alerts: "ఏఐ మానిటరింగ్",
      active: "సిస్టమ్ యాక్టివ్",
      check: "చెక్అప్ సిఫార్సు",
      diet: "పోషకాహార ప్రణాళిక",
      dietText: "మీ ఆరోగ్య సమాచారం ఆధారంగా ఆహార ప్రణాళిక.",
      genDiet: "ప్రణాళిక చూడండి",
      chat: "ఏఐ అసిస్టెంట్",
      chatText: "జానకి ద్వారా వైద్య సలహాలు పొందండి.",
      startChat: "చాట్ ప్రారంభించండి"
    },
    Tamil: {
      welcome: "தாய்மை ஆரோக்கிய பாதுகாப்பு",
      empower: "98% துல்லியமான மருத்துவ அறிக்கைக்கான ஏஐ உதவியாளர்.",
      start: "ஆபத்து ஆய்வு",
      bp: "முக்கிய புள்ளிவிவரங்கள்",
      normal: "சரியான அளவு",
      appt: "அடுத்த பரிசோதனை",
      with: "ஆரோக்கிய மையம்",
      alerts: "ஏஐ கண்காணிப்பு",
      active: "செயலில் உள்ளது",
      check: "பரிசோதனை தேவை",
      diet: "ஊட்டச்சத்து திட்டம்",
      dietText: "உங்கள் ஆரோக்கியத்தின் அடிப்படையில் உணவு திட்டம்.",
      genDiet: "திட்டம் பார்",
      chat: "ஏஐ உதவி",
      chatText: "ஜானகி மூலம் மருத்துவ ஆலோசனை பெறவும்.",
      startChat: "தொடங்கவும்"
    },
    Gujarati: {
      welcome: "માતૃત્વ સ્વાસ્થ્ય કવચ",
      empower: "૯૮% સચોટ નિદાન અને દેખરેખ માટે એઆઈ સાથી.",
      start: "જોખમ વિશ્લેષણ",
      bp: "મહત્વના આંકડા",
      normal: "યોગ્ય સીમા",
      appt: "આગામી મુલાકાત",
      with: "આરોગ્ય કેન્દ્ર",
      alerts: "એઆઈ મોનિટરિંગ",
      active: "સિસ્ટમ સક્રિય",
      check: "તપાસની સલાહ",
      diet: "પોષણ યોજના",
      dietText: "તમારા સ્વાસ્થ્યના ડેટા મુજબની આહાર યોજના.",
      genDiet: "યોજના જુઓ",
      chat: "એઆઈ મદદનીશ",
      chatText: "જાનકી દ્વારા તબીબી માર્ગદર્શન મેળવો.",
      startChat: "ચેટ શરૂ કરો"
    },
    Kannada: {
      welcome: "ಮಾತೃ ಆರೋಗ್ಯ ರಕ್ಷಣೆ",
      empower: "೯೮% ನಿಖರ ರೋಗನಿರ್ಣಯಕ್ಕಾಗಿ ಕ್ಲಿನಿಕಲ್ ಏಐ ಸಹಾಯಕ.",
      start: "ಅಪಾಯದ ವಿಶ್ಲೇಷಣೆ",
      bp: "ಪ್ರಮುಖ ಅಂಕಿಅಂಶ",
      normal: "ಸರಿಯಾದ ಮಟ್ಟ",
      appt: "ಮುಂದಿನ ಭೇಟಿ",
      with: "ಆರೋಗ್ಯ ಕೇಂದ್ರ",
      alerts: "ಏಐ ಮೇಲ್ವಿಚಾರಣೆ",
      active: "ಸಕ್ರಿಯವಾಗಿದೆ",
      check: "ತಪಾಸಣೆ ಅಗತ್ಯ",
      diet: "ಪೌಷ್ಟಿಕ ಆಹಾರ",
      dietText: "ನಿಮ್ಮ ಆರೋಗ್ಯಕ್ಕೆ ಅನುಗುಣವಾದ ಆಹಾರ ಕ್ರಮ.",
      genDiet: "ವಿವರ ನೋಡಿ",
      chat: "ಏಐ ಸಹಾಯಕಿ",
      chatText: "ಜಾನಕಿ ಮೂಲಕ ಸಲಹೆ ಪಡೆಯಿರಿ.",
      startChat: "ಚಾಟ್ ಆರಂಭಿಸಿ"
    },
    Malayalam: {
      welcome: "മാതൃ ആരോഗ്യ കവചം",
      empower: "98% കൃത്യമായ രോഗനിർണ്ണയത്തിനായി ക്ലിനിക്കൽ എഐ സഹായി.",
      start: "റിസ്ക് അനാലിസിസ്",
      bp: "പ്രധാന വിവരങ്ങൾ",
      normal: "ശരിയായ അളവ്",
      appt: "അടുത്ത പരിശോധന",
      with: "ആരോഗ്യ കേന്ദ്രം",
      alerts: "എഐ മോണിറ്ററിംഗ്",
      active: "സിസ്റ്റം ആക്ടീവ്",
      check: "പരിശോധന ആവശ്യമാണ്",
      diet: "ഭക്ഷണക്രമം",
      dietText: "നിങ്ങളുടെ ആരോഗ്യത്തിന് അനുയോജ്യമായ ഭക്ഷണക്രമം.",
      genDiet: "വിവരങ്ങൾ കാണുക",
      chat: "എഐ അസിസ്റ്റന്റ്",
      chatText: "ജാനകിയിലൂടെ സഹായം തേടുക.",
      startChat: "ചാറ്റ് തുടങ്ങാം"
    },
    Punjabi: {
      welcome: "ਮਾਤਰੀ ਸਿਹਤ ਕਵਚ",
      empower: "98% ਸਹੀ ਨਿਦਾਨ ਲਈ ਕਲੀਨਿਕਲ ਏਆਈ ਸਹਾਇਕ।",
      start: "ਖਤਰੇ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ",
      bp: "ਮਹੱਤਵਪੂਰਨ ਅੰਕੜੇ",
      normal: "ਸਹੀ ਸੀਮਾ",
      appt: "ਅਗਲੀ ਮੁਲਾਕਾਤ",
      with: "ਸਿਹਤ ਕੇਂਦਰ",
      alerts: "ਏਆਈ ਨਿਗਰਾਨੀ",
      active: "ਸਿਸਟਮ ਚਾਲੂ ਹੈ",
      check: "ਜਾਂਚ ਦੀ ਸਿਫਾਰਸ਼",
      diet: "ਖੁਰਾਕ ਯੋਜਨਾ",
      dietText: "ਤੁਹਾਡੀ ਸਿਹਤ ਦੇ ਆਧਾਰ ਤੇ ਖੁਰਾਕ ਯੋਜਨਾ।",
      genDiet: "ਯੋਜਨਾ ਦੇਖੋ",
      chat: "ਏਆਈ ਸਹਾਇਕ",
      chatText: "ਜਾਨਕੀ ਰਾਹੀਂ ਸਲਾਹ ਲਓ।",
      startChat: "ਚੈਟ ਸ਼ੁਰੂ ਕਰੋ"
    }
  };

  const t = translations[language] || translations.English;

  return (
    <div className="space-y-12 animate-fade-in pb-10">
      <div className="relative rounded-[3.5rem] p-8 md:p-20 overflow-hidden bg-slate-950 text-white shadow-2xl premium-shadow">
        <div className="absolute top-0 right-0 w-full h-full opacity-40 bg-[radial-gradient(circle_at_80%_20%,#14b8a6_0%,transparent_50%)]"></div>
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10 max-w-2xl space-y-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 text-[10px] font-black uppercase tracking-[0.3em] text-teal-400">
            <Sparkles className="w-4 h-4" /> 98% PRECISION ANALYTICS ACTIVE
          </div>
          <div className="space-y-6">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-500">
              {t.welcome}
            </h1>
            <p className="text-slate-400 text-lg md:text-xl font-medium max-w-lg leading-relaxed">
              {t.empower}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => changeView(AppView.RISK_ASSESSMENT)}
              className="group px-10 py-6 bg-teal-500 text-slate-950 rounded-[2rem] font-black text-xl hover:bg-teal-400 transition-all shadow-xl flex items-center gap-4 active:scale-95"
            >
              {t.start} <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Activity, color: 'rose', bg: 'bg-rose-500', label: t.bp, value: '118/78', sub: t.normal, trend: '98% Conf' },
          { icon: Calendar, color: 'indigo', bg: 'bg-indigo-500', label: t.appt, value: formattedDate, sub: t.with, trend: 'Confirmed' },
          { icon: ShieldCheck, color: 'emerald', bg: 'bg-emerald-500', label: t.alerts, value: t.active, sub: t.check, trend: 'Secured' }
        ].map((stat, i) => (
          <div key={i} className="group bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:border-teal-300 transition-all hover-lift">
            <div className="flex justify-between items-start mb-8">
              <div className={`p-4 ${stat.bg} text-white rounded-2xl shadow-lg`}>
                  <stat.icon className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-black bg-slate-50 text-slate-400 px-3 py-1 rounded-full border border-slate-100">{stat.trend}</span>
            </div>
            <div className="space-y-1">
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
                <p className="text-4xl font-black text-slate-800 tracking-tighter">{stat.value}</p>
                <div className="flex items-center gap-1.5 pt-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${stat.color === 'rose' ? 'bg-rose-500' : 'bg-emerald-500 animate-pulse'}`}></div>
                  <p className="text-xs font-bold text-slate-500">{stat.sub}</p>
                </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div 
            onClick={() => changeView(AppView.DIET_PLAN)}
            className="group relative cursor-pointer bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm overflow-hidden hover:border-teal-500 transition-all hover-lift"
        >
            <div className="relative z-10 space-y-6">
                <div className="w-16 h-1.5 bg-teal-500 rounded-full"></div>
                <h3 className="text-4xl font-black text-slate-800 tracking-tighter group-hover:text-teal-700 transition-colors">{t.diet}</h3>
                <p className="text-slate-500 text-lg leading-relaxed max-w-sm">{t.dietText}</p>
                <div className="flex items-center gap-4 pt-4">
                  <span className="px-10 py-5 bg-slate-950 text-white rounded-[1.8rem] font-black text-sm uppercase tracking-widest group-hover:bg-teal-600 transition-colors flex items-center gap-3 shadow-xl">
                    {t.genDiet} <ArrowRight className="w-5 h-5" />
                  </span>
                </div>
            </div>
        </div>

        <div 
             onClick={() => changeView(AppView.CHATBOT)}
             className="group relative cursor-pointer bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm overflow-hidden hover:border-indigo-500 transition-all hover-lift"
        >
            <div className="relative z-10 space-y-6">
                <div className="w-16 h-1.5 bg-indigo-500 rounded-full"></div>
                <h3 className="text-4xl font-black text-slate-800 tracking-tighter group-hover:text-indigo-700 transition-colors">{t.chat}</h3>
                <p className="text-slate-500 text-lg leading-relaxed max-w-sm">{t.chatText}</p>
                <div className="flex items-center gap-4 pt-4">
                  <span className="px-10 py-5 bg-slate-950 text-white rounded-[1.8rem] font-black text-sm uppercase tracking-widest group-hover:bg-indigo-600 transition-colors flex items-center gap-3 shadow-xl">
                    {t.startChat} <ArrowRight className="w-5 h-5" />
                  </span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
