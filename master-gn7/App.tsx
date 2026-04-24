
import React, { useState } from 'react';
import Layout from './components/Layout.tsx';
import Dashboard from './components/Dashboard.tsx';
import RiskAssessment from './components/RiskAssessment.tsx';
import DietPlan from './components/DietPlan.tsx';
import ChatAssistant from './components/ChatAssistant.tsx';
import Reports from './components/Reports.tsx';
import AppointmentScheduler from './components/AppointmentScheduler.tsx';
import MedicationTracker from './components/MedicationTracker.tsx';
import Education from './components/Education.tsx';
import CallScheduler from './components/CallScheduler.tsx';
import Login from './components/Login.tsx';
import PatientManagement from './components/PatientManagement.tsx';
import PatientDetailView from './components/PatientDetailView.tsx';
import { AppView, AppNotification, Language, UserProfile, HealthMetrics, MedicalHistory, PatientRecord } from './types.ts';
import { sendNativeNotification } from './services/notificationService.ts';
import { generateHealthBriefing } from './services/geminiService.ts';

const DEFAULT_METRICS: HealthMetrics = {
  systolicBP: 120,
  diastolicBP: 80,
  bloodSugar: 95,
  hemoglobin: 11.5,
  weight: 62,
  age: 26,
  weekOfPregnancy: 12,
  hivStatus: 'Negative',
  rhFactor: 'Rh+'
};

const DEFAULT_HISTORY: MedicalHistory = {
  conditions: '',
  surgeries: '',
  allergies: ''
};

// Mock patient data for cross-component access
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

// Authorized Access Configuration
const MASTER_ACCESS_KEY = "1234";
const AUTHORIZED_PATIENTS = ["Kiyara Patil", "Priya Sharma"];
const AUTHORIZED_DOCTORS = ["Dr Sam Raut", "Dr Prachi Rai"];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LOGIN);
  const [language, setLanguage] = useState<Language>('English');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    role: 'patient',
    metrics: DEFAULT_METRICS,
    history: DEFAULT_HISTORY
  });
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(null);
  const [pendingCallReason, setPendingCallReason] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  const addNotification = (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: AppNotification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
    sendNativeNotification(newNotif.title, newNotif.message);
  };

  const triggerAIBriefing = async (metrics: HealthMetrics) => {
    try {
      const briefing = await generateHealthBriefing(metrics, language);
      addNotification({
        title: briefing.title,
        message: briefing.message,
        type: 'info'
      });
    } catch (e) {
      console.error("AI Briefing failed", e);
    }
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...updates }));
  };

  const updateMetrics = (metrics: HealthMetrics) => {
    setUserProfile(prev => ({ ...prev, metrics }));
    triggerAIBriefing(metrics);
  };

  const handleLogin = (name: string, role: 'patient' | 'doctor', accessKey: string) => {
    // Check if the name exists in the allowed list for the chosen role
    const authorizedList = role === 'doctor' ? AUTHORIZED_DOCTORS : AUTHORIZED_PATIENTS;
    const isNameAuthorized = authorizedList.some(authName => authName.toLowerCase() === name.trim().toLowerCase());

    if (accessKey !== MASTER_ACCESS_KEY || !isNameAuthorized) {
      addNotification({
        title: language === 'English' ? 'Access Denied' : 'पहुंच अस्वीकृत',
        message: language === 'English' 
          ? 'Invalid clinical credentials or access key. Node synchronization failed.' 
          : 'अमान्य नैदानिक क्रेडेंशियल या एक्सेस की। नोड सिंक्रनाइज़ेशन विफल रहा।',
        type: 'critical'
      });
      return;
    }

    // Match the exact casing from the authorized list for the profile
    const matchedName = authorizedList.find(authName => authName.toLowerCase() === name.trim().toLowerCase()) || name;

    setUserProfile(prev => ({ ...prev, name: matchedName, role }));
    setIsLoggedIn(true);
    setCurrentView(role === 'doctor' ? AppView.PATIENT_MANAGEMENT : AppView.DASHBOARD);
    
    addNotification({
      title: language === 'English' ? 'Authentication Successful' : 'प्रमाणीकरण सफल',
      message: language === 'English' ? `Welcome back, ${matchedName}. Clinical Node Access Granted.` : `स्वागत है, ${matchedName}। नैदानिक नोड एक्सेस मिल गया है।`,
      type: 'success'
    });

    if (role === 'patient') {
      triggerAIBriefing(userProfile.metrics);
    }
  };

  const handleSelectPatient = (patient: PatientRecord) => {
    setSelectedPatient(patient);
    setCurrentView(AppView.PATIENT_DETAILS);
  };

  const handleOpenChartFromQueue = (patientId: string) => {
    const patient = MOCK_PATIENTS.find(p => p.id === patientId);
    if (patient) {
      handleSelectPatient(patient);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard changeView={setCurrentView} language={language} />;
      case AppView.RISK_ASSESSMENT:
        return (
          <RiskAssessment 
            addNotification={addNotification} 
            changeView={setCurrentView} 
            consultDoctorWithReason={navigateToCallWithReason}
            language={language}
            metrics={userProfile.metrics}
            history={userProfile.history}
            onUpdateMetrics={updateMetrics}
            onUpdateHistory={(h) => updateProfile({ history: h })}
          />
        );
      case AppView.CALL_SCHEDULER:
        return (
          <CallScheduler 
            addNotification={addNotification} 
            prefilledReason={pendingCallReason}
            clearPrefilledReason={() => setPendingCallReason(null)}
            language={language}
            userProfile={userProfile}
          />
        );
      case AppView.EDUCATION:
        return <Education language={language} />;
      case AppView.MEDICATION_TRACKER:
        return <MedicationTracker addNotification={addNotification} language={language} />;
      case AppView.DIET_PLAN:
        return <DietPlan language={language} metrics={userProfile.metrics} />;
      case AppView.CHATBOT:
        return <ChatAssistant language={language} />;
      case AppView.REPORTS:
        return <Reports language={language} role={userProfile.role} />;
      case AppView.APPOINTMENTS:
        return (
          <AppointmentScheduler 
            addNotification={addNotification} 
            language={language} 
            role={userProfile.role} 
            onOpenChart={handleOpenChartFromQueue}
          />
        );
      case AppView.PATIENT_MANAGEMENT:
        return <PatientManagement onSelectPatient={handleSelectPatient} language={language} />;
      case AppView.PATIENT_DETAILS:
        return selectedPatient ? <PatientDetailView patient={selectedPatient} onBack={() => setCurrentView(AppView.PATIENT_MANAGEMENT)} language={language} /> : <PatientManagement onSelectPatient={handleSelectPatient} language={language} />;
      default:
        return <Dashboard changeView={setCurrentView} language={language} />;
    }
  };

  const navigateToCallWithReason = (reason: string) => {
    setPendingCallReason(reason);
    setCurrentView(AppView.CALL_SCHEDULER);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} language={language} setLanguage={setLanguage} />;
  }

  return (
    <Layout 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        notifications={notifications}
        markAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))}
        markAllAsRead={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
        language={language}
        setLanguage={setLanguage}
        userProfile={userProfile}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
