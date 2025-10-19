import { useState } from 'react';
import { LogIn, Phone, Lock, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { useAuth } from '../lib/auth-context';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    phone: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.phone || !formData.password) {
      setError('يرجى إدخال رقم الهاتف وكلمة المرور');
      return;
    }

    setIsLoading(true);

    try {
      const success = await login(formData.phone, formData.password);
      
      if (success) {
        onNavigate('dashboard');
      } else {
        setError('رقم الهاتف أو كلمة المرور غير صحيحة');
      }
    } catch (error) {
      setError('حدث خطأ أثناء تسجيل الدخول. يرجى المحاولة مرة أخرى');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-white to-[#FDF9F3]">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="bg-[#1976D2] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogIn className="h-8 w-8 text-white" />
            </div>
            <h1 className="mb-2 text-gray-900" style={{ fontFamily: 'Tajawal' }}>
              تسجيل الدخول
            </h1>
            <p className="text-gray-600">
              سجّل دخولك للوصول إلى لوحة التحكم وحجز المواعيد
            </p>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>أهلاً بعودتك</CardTitle>
              <CardDescription>
                أدخل رقم هاتفك السوري وكلمة المرور
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    رقم الهاتف السوري
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+963 أو 09"
                    dir="ltr"
                    className="text-right"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    disabled={isLoading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    كلمة المرور
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="أدخل كلمة المرور"
                    value={formData.password}
                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                    disabled={isLoading}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#1976D2] hover:bg-[#1976D2]/90"
                  disabled={isLoading}
                  size="lg"
                >
                  {isLoading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
                </Button>

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    ليس لديك حساب؟{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('register')}
                      className="text-[#2E7D32] hover:underline"
                    >
                      سجّل الآن
                    </button>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="mt-6 bg-[#2E7D32]/5 rounded-lg p-4">
            <p className="text-sm text-gray-700 text-center">
              🔒 تسجيل الدخول آمن ومحمي بالكامل
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
