import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Calendar } from './ui/calendar';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { useAuth } from '../lib/auth-context';
import { doctors, getAvailableTimeSlots, createAppointment } from '../lib/mock-data';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BookingPageProps {
  doctorId: string;
  onNavigate: (page: string) => void;
}

export function BookingPage({ doctorId, onNavigate }: BookingPageProps) {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  const doctor = doctors.find(d => d.id === doctorId);

  useEffect(() => {
    if (selectedDate) {
      const slots = getAvailableTimeSlots(doctorId, selectedDate.toISOString());
      setAvailableSlots(slots);
      setSelectedTime('');
    }
  }, [selectedDate, doctorId]);

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime || !user) {
      toast.error('خطأ', {
        description: 'يرجى اختيار التاريخ والوقت'
      });
      return;
    }

    setIsLoading(true);

    try {
      const success = createAppointment(
        user.id,
        doctorId,
        selectedDate.toISOString(),
        selectedTime
      );

      if (success) {
        setBookingComplete(true);
        toast.success('تم الحجز بنجاح!', {
          description: 'سيتم إرسال تأكيد على رقم هاتفك'
        });
      } else {
        toast.error('فشل الحجز', {
          description: 'حدث خطأ أثناء الحجز. يرجى المحاولة مرة أخرى'
        });
      }
    } catch (error) {
      toast.error('خطأ', {
        description: 'حدث خطأ غير متوقع'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatSelectedDate = () => {
    if (!selectedDate) return '';
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return selectedDate.toLocaleDateString('ar-SY', options);
  };

  if (!doctor) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4 text-center">
          <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2>الطبيب غير موجود</h2>
          <Button onClick={() => onNavigate('doctors')} className="mt-4">
            العودة إلى قائمة الأطباء
          </Button>
        </div>
      </div>
    );
  }

  if (bookingComplete) {
    return (
      <div className="min-h-screen py-12 bg-gradient-to-b from-white to-[#FDF9F3]">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="text-center border-2 border-[#2E7D32]">
              <CardContent className="p-12">
                <div className="bg-[#2E7D32] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-12 w-12 text-white" />
                </div>
                <h1 className="mb-4 text-gray-900" style={{ fontFamily: 'Tajawal' }}>
                  تم حجز الموعد بنجاح!
                </h1>
                <div className="bg-[#2E7D32]/5 rounded-lg p-6 mb-6">
                  <div className="space-y-3 text-right">
                    <div>
                      <Label className="text-muted-foreground text-sm">الطبيب</Label>
                      <p className="mt-1">{doctor.name} - {doctor.specialty}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm">التاريخ</Label>
                      <p className="mt-1">{formatSelectedDate()}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm">الوقت</Label>
                      <p className="mt-1">{selectedTime}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm">الحالة</Label>
                      <Badge className="mt-1 bg-yellow-100 text-yellow-800">قيد الانتظار</Badge>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">
                  سيتم إرسال تأكيد الموعد على رقم هاتفك. يمكنك متابعة جميع مواعيدك من لوحة التحكم.
                </p>
                <div className="flex gap-3 justify-center">
                  <Button
                    onClick={() => onNavigate('dashboard')}
                    className="bg-[#2E7D32] hover:bg-[#2E7D32]/90"
                  >
                    لوحة التحكم
                  </Button>
                  <Button
                    onClick={() => onNavigate('doctors')}
                    variant="outline"
                  >
                    حجز موعد آخر
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-white to-[#FDF9F3]">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => onNavigate('doctors')}
          className="mb-6 gap-2"
        >
          <ArrowRight className="h-4 w-4" />
          العودة إلى قائمة الأطباء
        </Button>

        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="mb-2 text-gray-900" style={{ fontFamily: 'Tajawal' }}>
              حجز موعد
            </h1>
            <p className="text-gray-600">
              اختر التاريخ والوقت المناسب لموعدك
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Doctor Info */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <div className="relative h-64 bg-gray-200">
                  <ImageWithFallback
                    src={doctor.photo}
                    alt={doctor.name}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-gray-900 mb-2">{doctor.name}</h3>
                  <Badge className="bg-[#2E7D32]/10 text-[#2E7D32] mb-4">
                    {doctor.specialty}
                  </Badge>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    {doctor.bio}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">الخبرة: </span>
                      {doctor.experience}
                    </div>
                    <div>
                      <span className="text-muted-foreground">أيام العمل: </span>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {doctor.workingDays.map(day => (
                          <Badge key={day} variant="outline" className="text-xs">
                            {day}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Date Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="h-5 w-5 text-[#2E7D32]" />
                    اختر التاريخ
                  </CardTitle>
                  <CardDescription>
                    اختر اليوم المناسب لموعدك
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-lg border"
                  />
                </CardContent>
              </Card>

              {/* Time Selection */}
              {selectedDate && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-[#2E7D32]" />
                      اختر الوقت
                    </CardTitle>
                    <CardDescription>
                      الأوقات المتاحة ليوم {formatSelectedDate()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {availableSlots.length > 0 ? (
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                        {availableSlots.map((slot) => (
                          <Button
                            key={slot}
                            variant={selectedTime === slot ? 'default' : 'outline'}
                            onClick={() => setSelectedTime(slot)}
                            className={
                              selectedTime === slot
                                ? 'bg-[#2E7D32] hover:bg-[#2E7D32]/90'
                                : 'border-[#2E7D32] text-[#2E7D32] hover:bg-[#2E7D32]/10'
                            }
                          >
                            {slot}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">لا توجد أوقات متاحة لهذا اليوم</p>
                        <Button
                          variant="link"
                          className="mt-2 text-[#2E7D32]"
                          onClick={() => {
                            /* In a real app, this would add to waitlist */
                            toast.info('قائمة الانتظار', {
                              description: 'سنضيفك إلى قائمة الانتظار وسنعلمك عند توفر موعد'
                            });
                          }}
                        >
                          أضفني إلى قائمة الانتظار
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Booking Summary & Confirm */}
              {selectedDate && selectedTime && (
                <Card className="border-2 border-[#2E7D32]/30 bg-[#2E7D32]/5">
                  <CardHeader>
                    <CardTitle>ملخص الحجز</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">الطبيب:</span>
                        <span>{doctor.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">التخصص:</span>
                        <span>{doctor.specialty}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">التاريخ:</span>
                        <span>{formatSelectedDate()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">الوقت:</span>
                        <span>{selectedTime}</span>
                      </div>
                    </div>
                    <Button
                      onClick={handleBooking}
                      disabled={isLoading}
                      className="w-full bg-[#2E7D32] hover:bg-[#2E7D32]/90"
                      size="lg"
                    >
                      {isLoading ? 'جاري الحجز...' : 'تأكيد الحجز'}
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
