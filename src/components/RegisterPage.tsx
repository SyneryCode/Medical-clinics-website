import { useState } from 'react';
import { UserPlus, Phone, Mail, Lock, User, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { useAuth } from '../lib/auth-context';

interface RegisterPageProps {
  onNavigate: (page: string) => void;
}

export function RegisterPage({ onNavigate }: RegisterPageProps) {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const validateSyrianPhone = (phone: string): boolean => {
    const syrianPhoneRegex = /^(\+963|00963|09)\d{8,9}$/;
    return syrianPhoneRegex.test(phone);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'الاسم الكامل مطلوب';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب';
    } else if (!validateSyrianPhone(formData.phone)) {
      newErrors.phone = 'يجب إدخال رقم هاتف سوري صحيح (يبدأ بـ +963 أو 00963 أو 09)';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }

    if (!formData.password) {
      newErrors.password = 'كلمة المرور مطلوبة';
    } else if (formData.password.length < 6) {
      newErrors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'كلمة المرور غير متطابقة';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setSuccessMessage('');

    try {
      const success = await register(
        formData.fullName,
        formData.phone,
        formData.email,
        formData.password
      );

      if (success) {
        setSuccessMessage('تم إنشاء الحساب بنجاح! جاري التحويل...');
        setTimeout(() => {
          onNavigate('dashboard');
        }, 1500);
      } else {
        setErrors({ general: 'رقم الهاتف مسجل مسبقاً أو حدث خطأ في التسجيل' });
      }
    } catch (error) {
      setErrors({ general: 'حدث خطأ أثناء التسجيل. يرجى المحاولة مرة أخرى' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-white to-[#FDF9F3]">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="bg-[#2E7D32] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="h-8 w-8 text-white" />
            </div>
            <h1 className="mb-2 text-gray-900" style={{ fontFamily: 'Tajawal' }}>
              إنشاء حساب جديد
            </h1>
            <p className="text-gray-600">
              سجّل الآن برقم هاتفك السوري للوصول إلى جميع المزايا
            </p>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>معلومات التسجيل</CardTitle>
              <CardDescription>
                جميع الحقول المطلوبة عدا البريد الإلكتروني (اختياري)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                {errors.general && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{errors.general}</AlertDescription>
                  </Alert>
                )}

                {successMessage && (
                  <Alert className="border-[#2E7D32] bg-[#2E7D32]/10">
                    <CheckCircle className="h-4 w-4 text-[#2E7D32]" />
                    <AlertDescription className="text-[#2E7D32]">
                      {successMessage}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="fullName" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    الاسم الكامل *
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="أدخل اسمك الكامل"
                    value={formData.fullName}
                    onChange={handleChange('fullName')}
                    className={errors.fullName ? 'border-destructive' : ''}
                    disabled={isLoading}
                  />
                  {errors.fullName && (
                    <p className="text-sm text-destructive">{errors.fullName}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    رقم الهاتف السوري *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+963 أو 09"
                    dir="ltr"
                    className={`text-right ${errors.phone ? 'border-destructive' : ''}`}
                    value={formData.phone}
                    onChange={handleChange('phone')}
                    disabled={isLoading}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive">{errors.phone}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    مثال: +963991234567 أو 0991234567
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    البريد الإلكتروني (اختياري)
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    dir="ltr"
                    className={`text-right ${errors.email ? 'border-destructive' : ''}`}
                    value={formData.email}
                    onChange={handleChange('email')}
                    disabled={isLoading}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    كلمة المرور *
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="6 أحرف على الأقل"
                    value={formData.password}
                    onChange={handleChange('password')}
                    className={errors.password ? 'border-destructive' : ''}
                    disabled={isLoading}
                  />
                  {errors.password && (
                    <p className="text-sm text-destructive">{errors.password}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    تأكيد كلمة المرور *
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="أعد إدخال كلمة المرور"
                    value={formData.confirmPassword}
                    onChange={handleChange('confirmPassword')}
                    className={errors.confirmPassword ? 'border-destructive' : ''}
                    disabled={isLoading}
                  />
                  {errors.confirmPassword && (
                    <p className="text-sm text-destructive">{errors.confirmPassword}</p>
                  )}
                </div>

                <div className="bg-[#2E7D32]/5 rounded-lg p-4 text-sm text-gray-700">
                  <p className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-[#2E7D32] flex-shrink-0 mt-0.5" />
                    <span>
                      بالتسجيل، أنت توافق على حماية بياناتك وفق معايير الخصوصية الطبية
                    </span>
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#2E7D32] hover:bg-[#2E7D32]/90"
                  disabled={isLoading}
                  size="lg"
                >
                  {isLoading ? 'جاري التسجيل...' : 'إنشاء الحساب'}
                </Button>

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    لديك حساب بالفعل؟{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('login')}
                      className="text-[#2E7D32] hover:underline"
                    >
                      تسجيل الدخول
                    </button>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
