
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CampusControlBanner from './components/CampusControlBanner';
import AboutPage from './pages/AboutPage';
import CoursesPage from './pages/CoursesPage';
import PartnerPage from './pages/PartnerPage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import ProblemSection from './components/ProblemSection';
import PillarsSection from './components/PillarsSection';
import DataBoardSection from './components/DataBoardSection';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';

const HomePage: React.FC<{ onNavigate: (page: any) => void }> = ({ onNavigate }) => (
  <div className="flex flex-col">
    <Hero />
    <CampusControlBanner />
    <DataBoardSection />
    <ProblemSection />
    <PillarsSection />
  </div>
);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'courses' | 'partner' | 'team' | 'contact' | 'privacy' | 'terms'>('home');
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Persistence for Edits
  useEffect(() => {
    const savedContent = localStorage.getItem('edunetic_content');
    if (savedContent) {
      document.body.innerHTML = savedContent;
    }
  }, []);

  const navigate = (page: any) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleAdmin = (status: boolean) => {
    setIsAdminMode(status);
    if (status) {
      document.designMode = "on";
      alert("ADMIN ACCESS GRANTED: Live Edit Mode is now ACTIVE. Click any text to modify it.");
    } else {
      document.designMode = "off";
    }
  };

  const renderContent = () => {
    switch(currentPage) {
      case 'home': return <HomePage onNavigate={navigate} />;
      case 'about': return <AboutPage />;
      case 'courses': return <CoursesPage />;
      case 'partner': return <PartnerPage />;
      case 'team': return <TeamPage />;
      case 'contact': return <ContactPage />;
      case 'privacy': return <PrivacyPolicyPage />;
      case 'terms': return <TermsOfServicePage onAdminUnlock={() => toggleAdmin(true)} />;
      default: return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className={`min-h-screen bg-transparent selection:bg-[#00FFFF]/30 selection:text-[#00FFFF] ${isAdminMode ? 'border-4 border-red-600/20' : ''}`}>
      <Navbar onNavigate={navigate} currentPage={currentPage} />
      
      {/* Content area with bottom padding on mobile to clear the snackbar */}
      <main className={`relative pb-32 lg:pb-0`}>
        {isAdminMode && (
          <div className="fixed top-20 right-6 z-[9999] bg-red-600 text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse shadow-2xl">
            LIVE_EDIT_MODE_ACTIVE
            <button onClick={() => toggleAdmin(false)} className="ml-4 underline">EXIT</button>
          </div>
        )}
        
        {renderContent()}
        
        {/* Mobile-only Bottom Snackbar */}
        <div className="lg:hidden">
          <MobileBottomNav onNavigate={navigate} currentPage={currentPage} />
        </div>

        <Footer onNavigate={navigate} />
      </main>

      <div className="fixed inset-0 pointer-events-none z-0"></div>
    </div>
  );
};

export default App;
