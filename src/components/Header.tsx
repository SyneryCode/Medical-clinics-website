import { useState } from 'react';
import { Activity, LogIn, LogOut, User, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../lib/auth-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    onNavigate('home');
  };

  return (
    <header className="bg-white border-b border-border shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="bg-[#2E7D32] p-2 rounded-lg">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-[#2E7D32]" style={{ fontFamily: 'Tajawal' }}>
              طبيبي
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className={`transition-colors ${
                currentPage === 'home' ? 'text-[#2E7D32]' : 'text-gray-700 hover:text-[#2E7D32]'
              }`}
            >
              الرئيسية
            </button>
            <button
              onClick={() => onNavigate('doctors')}
              className={`transition-colors ${
                currentPage === 'doctors' ? 'text-[#2E7D32]' : 'text-gray-700 hover:text-[#2E7D32]'
              }`}
            >
              الأطباء
            </button>
            {isAuthenticated && (
              <button
                onClick={() => onNavigate('dashboard')}
                className={`transition-colors ${
                  currentPage === 'dashboard' ? 'text-[#2E7D32]' : 'text-gray-700 hover:text-[#2E7D32]'
                }`}
              >
                لوحة التحكم
              </button>
            )}
          </nav>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <User className="h-4 w-4" />
                    {user?.fullName}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>{user?.fullName}</DropdownMenuLabel>
                  <DropdownMenuLabel className="font-normal text-sm text-muted-foreground">
                    {user?.phone}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => onNavigate('dashboard')}>
                    لوحة التحكم
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <LogOut className="ml-2 h-4 w-4" />
                    تسجيل الخروج
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button
                  variant="outline"
                  onClick={() => onNavigate('login')}
                  className="gap-2"
                >
                  <LogIn className="h-4 w-4" />
                  تسجيل الدخول
                </Button>
                <Button
                  onClick={() => onNavigate('register')}
                  className="gap-2 bg-[#2E7D32] hover:bg-[#2E7D32]/90"
                >
                  إنشاء حساب
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-border">
            <nav className="flex flex-col gap-3">
              <button
                onClick={() => {
                  onNavigate('home');
                  setMobileMenuOpen(false);
                }}
                className={`text-right py-2 px-3 rounded-lg transition-colors ${
                  currentPage === 'home' ? 'bg-[#2E7D32]/10 text-[#2E7D32]' : 'hover:bg-gray-100'
                }`}
              >
                الرئيسية
              </button>
              <button
                onClick={() => {
                  onNavigate('doctors');
                  setMobileMenuOpen(false);
                }}
                className={`text-right py-2 px-3 rounded-lg transition-colors ${
                  currentPage === 'doctors' ? 'bg-[#2E7D32]/10 text-[#2E7D32]' : 'hover:bg-gray-100'
                }`}
              >
                الأطباء
              </button>
              {isAuthenticated && (
                <button
                  onClick={() => {
                    onNavigate('dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className={`text-right py-2 px-3 rounded-lg transition-colors ${
                    currentPage === 'dashboard' ? 'bg-[#2E7D32]/10 text-[#2E7D32]' : 'hover:bg-gray-100'
                  }`}
                >
                  لوحة التحكم
                </button>
              )}
              <div className="border-t border-border mt-2 pt-3">
                {isAuthenticated ? (
                  <>
                    <div className="px-3 py-2 mb-2">
                      <p className="font-medium">{user?.fullName}</p>
                      <p className="text-sm text-muted-foreground">{user?.phone}</p>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full gap-2 justify-start text-destructive"
                    >
                      <LogOut className="h-4 w-4" />
                      تسجيل الخروج
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        onNavigate('login');
                        setMobileMenuOpen(false);
                      }}
                      className="gap-2 justify-start"
                    >
                      <LogIn className="h-4 w-4" />
                      تسجيل الدخول
                    </Button>
                    <Button
                      onClick={() => {
                        onNavigate('register');
                        setMobileMenuOpen(false);
                      }}
                      className="gap-2 justify-start bg-[#2E7D32] hover:bg-[#2E7D32]/90"
                    >
                      إنشاء حساب
                    </Button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
