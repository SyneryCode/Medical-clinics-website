import { useState } from 'react';
import { Calendar, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';
import { useAuth } from '../lib/auth-context';
import { doctors } from '../lib/mock-data';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DoctorsPageProps {
  onNavigate: (page: string, doctorId?: string) => void;
}

export function DoctorsPage({ onNavigate }: DoctorsPageProps) {
  const { isAuthenticated } = useAuth();
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');

  const specialties = ['all', ...new Set(doctors.map(d => d.specialty))];

  const filteredDoctors = selectedSpecialty === 'all'
    ? doctors
    : doctors.filter(d => d.specialty === selectedSpecialty);

  const handleBookClick = (doctorId: string) => {
    if (isAuthenticated) {
      onNavigate('booking', doctorId);
    } else {
      onNavigate('login');
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="mb-4 text-gray-900" style={{ fontFamily: 'Tajawal' }}>
            أطباؤنا المتخصصون
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            فريق طبي متميز من ذوي الخبرة والكفاءة العالية في خدمتكم
          </p>
        </div>

        {/* Specialty Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {specialties.map((specialty) => (
            <Button
              key={specialty}
              variant={selectedSpecialty === specialty ? 'default' : 'outline'}
              onClick={() => setSelectedSpecialty(specialty)}
              className={
                selectedSpecialty === specialty
                  ? 'bg-[#2E7D32] hover:bg-[#2E7D32]/90'
                  : 'border-[#2E7D32] text-[#2E7D32] hover:bg-[#2E7D32]/10'
              }
            >
              {specialty === 'all' ? 'جميع التخصصات' : specialty}
            </Button>
          ))}
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDoctors.map((doctor) => (
            <Card key={doctor.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-64 bg-gray-200">
                <ImageWithFallback
                  src={doctor.photo}
                  alt={doctor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-gray-900 mb-1">{doctor.name}</h3>
                    <Badge className="bg-[#2E7D32]/10 text-[#2E7D32] hover:bg-[#2E7D32]/20">
                      {doctor.specialty}
                    </Badge>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{doctor.bio}</p>

                <div className="space-y-2 mb-4">
                  <div className="text-sm text-gray-700">
                    <span className="text-muted-foreground">الخبرة: </span>
                    {doctor.experience}
                  </div>
                  <div className="text-sm text-gray-700">
                    <span className="text-muted-foreground">أيام العمل: </span>
                    {doctor.workingDays.join('، ')}
                  </div>
                </div>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div>
                        <Button
                          onClick={() => handleBookClick(doctor.id)}
                          disabled={!isAuthenticated}
                          className={`w-full gap-2 ${
                            isAuthenticated
                              ? 'bg-[#2E7D32] hover:bg-[#2E7D32]/90'
                              : 'bg-gray-300 cursor-not-allowed'
                          }`}
                        >
                          <Calendar className="h-4 w-4" />
                          احجز موعداً
                        </Button>
                      </div>
                    </TooltipTrigger>
                    {!isAuthenticated && (
                      <TooltipContent side="bottom" className="bg-gray-900">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" />
                          <p>للحجز، يرجى تسجيل الدخول برقم هاتف سوري</p>
                        </div>
                      </TooltipContent>
                    )}
                  </Tooltip>
                </TooltipProvider>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Banner */}
        {!isAuthenticated && (
          <div className="mt-12 bg-[#1976D2]/10 border-2 border-[#1976D2]/20 rounded-xl p-6 text-center">
            <AlertCircle className="h-12 w-12 text-[#1976D2] mx-auto mb-4" />
            <h3 className="mb-2 text-gray-900">تسجيل الدخول مطلوب للحجز</h3>
            <p className="text-gray-700 mb-4">
              يمكنك تصفح معلومات الأطباء بحرية، ولكن لحجز موعد يجب تسجيل الدخول برقم هاتف سوري
            </p>
            <div className="flex gap-3 justify-center">
              <Button
                onClick={() => onNavigate('register')}
                className="bg-[#1976D2] hover:bg-[#1976D2]/90"
              >
                إنشاء حساب جديد
              </Button>
              <Button
                onClick={() => onNavigate('login')}
                variant="outline"
                className="border-[#1976D2] text-[#1976D2]"
              >
                تسجيل الدخول
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
