import { Activity, Calendar, Shield, Heart, Stethoscope, Baby, TestTube, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { useAuth } from '../lib/auth-context';
import { services } from '../lib/mock-data';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const iconMap: Record<string, any> = {
  Stethoscope,
  Baby,
  TestTube,
  MessageSquare,
};

export function HomePage({ onNavigate }: HomePageProps) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2E7D32]/10 via-[#FDF9F3] to-[#1976D2]/5 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl mb-6 text-gray-900" style={{ fontFamily: 'Tajawal' }}>
                مرحباً بك في <span className="text-[#2E7D32]">طبيبي</span>
              </h1>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                منصة طبية موثوقة تربطك بأفضل الأطباء والعيادات المتخصصة في سوريا.
                احجز موعدك بسهولة وأمان تام مع التزامنا الكامل بخصوصية بياناتك الطبية.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => onNavigate('doctors')}
                  className="bg-[#2E7D32] hover:bg-[#2E7D32]/90 px-8 py-6"
                  size="lg"
                >
                  تصفح الأطباء
                </Button>
                {!isAuthenticated && (
                  <Button
                    onClick={() => onNavigate('register')}
                    variant="outline"
                    size="lg"
                    className="px-8 py-6 border-[#2E7D32] text-[#2E7D32] hover:bg-[#2E7D32]/10"
                  >
                    إنشاء حساب
                  </Button>
                )}
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1758691463333-c79215e8bc3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwY2xpbmljJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYwMzM4NjAxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="عيادة طبيبي"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12 text-gray-900" style={{ fontFamily: 'Tajawal' }}>
            لماذا تختار طبيبي؟
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-transparent hover:border-[#2E7D32] transition-all">
              <CardContent className="p-6 text-center">
                <div className="bg-[#2E7D32]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-[#2E7D32]" />
                </div>
                <h3 className="mb-3 text-gray-900">حجز سهل وسريع</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  احجز موعدك في دقائق مع إمكانية اختيار الطبيب والموعد المناسب لك
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-transparent hover:border-[#2E7D32] transition-all">
              <CardContent className="p-6 text-center">
                <div className="bg-[#1976D2]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-[#1976D2]" />
                </div>
                <h3 className="mb-3 text-gray-900">حماية تامة للبيانات</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  بياناتك الطبية محمية بأعلى معايير الأمان والخصوصية
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-transparent hover:border-[#2E7D32] transition-all">
              <CardContent className="p-6 text-center">
                <div className="bg-[#2E7D32]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-[#2E7D32]" />
                </div>
                <h3 className="mb-3 text-gray-900">رعاية موثوقة</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  أطباء معتمدون وذوو خبرة طويلة في مجالاتهم الطبية
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gradient-to-b from-white to-[#FDF9F3]">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12 text-gray-900" style={{ fontFamily: 'Tajawal' }}>
            خدماتنا الطبية
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card key={service.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="bg-[#2E7D32]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-[#2E7D32]" />
                    </div>
                    <h3 className="mb-2 text-gray-900">{service.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#2E7D32] text-white">
        <div className="container mx-auto px-4 text-center">
          <Activity className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h2 className="mb-4 text-white" style={{ fontFamily: 'Tajawal' }}>
            جاهز لحجز موعدك؟
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            سجّل الآن برقم ��اتفك السوري وابدأ رحلتك الصحية معنا
          </p>
          {isAuthenticated ? (
            <Button
              onClick={() => onNavigate('doctors')}
              size="lg"
              className="bg-white text-[#2E7D32] hover:bg-gray-100 px-8 py-6"
            >
              احجز موعدك الآن
            </Button>
          ) : (
            <Button
              onClick={() => onNavigate('register')}
              size="lg"
              className="bg-white text-[#2E7D32] hover:bg-gray-100 px-8 py-6"
            >
              سجّل الآن مجاناً
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
