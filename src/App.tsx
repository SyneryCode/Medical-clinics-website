import { useState } from 'react';
import { AuthProvider } from './lib/auth-context';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { DoctorsPage } from './components/DoctorsPage';
import { RegisterPage } from './components/RegisterPage';
import { LoginPage } from './components/LoginPage';
import { DashboardPage } from './components/DashboardPage';
import { BookingPage } from './components/BookingPage';
import { Toaster } from './components/ui/sonner';

type Page = 'home' | 'doctors' | 'register' | 'login' | 'dashboard' | 'booking';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');

  const handleNavigate = (page: string, doctorId?: string) => {
    setCurrentPage(page as Page);
    if (doctorId) {
      setSelectedDoctorId(doctorId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AuthProvider>
      <div dir="rtl" className="min-h-screen flex flex-col bg-background">
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
        
        <main className="flex-1">
          {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
          {currentPage === 'doctors' && <DoctorsPage onNavigate={handleNavigate} />}
          {currentPage === 'register' && <RegisterPage onNavigate={handleNavigate} />}
          {currentPage === 'login' && <LoginPage onNavigate={handleNavigate} />}
          {currentPage === 'dashboard' && <DashboardPage onNavigate={handleNavigate} />}
          {currentPage === 'booking' && selectedDoctorId && (
            <BookingPage doctorId={selectedDoctorId} onNavigate={handleNavigate} />
          )}
        </main>

        <Footer />
        <Toaster position="top-center" richColors />
      </div>
    </AuthProvider>
  );
}
