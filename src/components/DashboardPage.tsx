import { useEffect, useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, Bell, BellOff, History, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { useAuth } from '../lib/auth-context';
import { getUserAppointments, toggleAppointmentReminder, Appointment } from '../lib/mock-data';
import { toast } from 'sonner@2.0.3';

interface DashboardPageProps {
  onNavigate: (page: string, doctorId?: string) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState<Appointment[]>([]);
  const [pastAppointments, setPastAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    if (user) {
      const userAppointments = getUserAppointments(user.id);
      setAppointments(userAppointments);

      // Separate upcoming and past appointments
      const now = new Date();
      const upcoming = userAppointments.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= now && apt.status !== 'completed' && apt.status !== 'cancelled';
      });
      const past = userAppointments.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate < now || apt.status === 'completed' || apt.status === 'cancelled';
      });

      setUpcomingAppointments(upcoming);
      setPastAppointments(past);
    }
  }, [user]);

  const handleToggleReminder = (appointmentId: string) => {
    const newState = toggleAppointmentReminder(appointmentId);
    const userAppointments = getUserAppointments(user!.id);
    setAppointments(userAppointments);
    
    // Update upcoming appointments
    const upcoming = userAppointments.filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate >= new Date() && apt.status !== 'completed' && apt.status !== 'cancelled';
    });
    setUpcomingAppointments(upcoming);

    toast(newState ? 'تم تفعيل التنبيه' : 'تم إلغاء التنبيه', {
      description: newState ? 'سنرسل لك تنبيهاً قبل 24 ساعة من الموعد' : 'لن تتلقى تنبيهات لهذا الموعد'
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('ar-SY', options);
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: 'قيد الانتظار', color: 'bg-yellow-100 text-yellow-800' },
      confirmed: { label: 'تم التأكيد', color: 'bg-green-100 text-green-800' },
      completed: { label: 'مكتمل', color: 'bg-blue-100 text-blue-800' },
      cancelled: { label: 'ملغي', color: 'bg-red-100 text-red-800' }
    };
    const statusInfo = statusMap[status as keyof typeof statusMap];
    return (
      <Badge className={`${statusInfo.color} hover:${statusInfo.color}`}>
        {statusInfo.label}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-white to-[#FDF9F3]">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="mb-2 text-gray-900" style={{ fontFamily: 'Tajawal' }}>
            لوحة التحكم
          </h1>
          <p className="text-gray-600">مرحباً بك، {user?.fullName}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile & Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-[#2E7D32]" />
                  الملف الشخصي
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-muted-foreground text-sm">الاسم الكامل</Label>
                  <p className="mt-1">{user?.fullName}</p>
                </div>
                <Separator />
                <div>
                  <Label className="text-muted-foreground text-sm flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    رقم الهاتف
                  </Label>
                  <p className="mt-1" dir="ltr">{user?.phone}</p>
                </div>
                {user?.email && (
                  <>
                    <Separator />
                    <div>
                      <Label className="text-muted-foreground text-sm flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        البريد الإلكتروني
                      </Label>
                      <p className="mt-1 break-all">{user.email}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Quick Action */}
            <Card className="bg-gradient-to-br from-[#2E7D32] to-[#1976D2] text-white">
              <CardContent className="p-6 text-center">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-90" />
                <h3 className="mb-2 text-white">احجز موعداً جديداً</h3>
                <p className="text-sm opacity-90 mb-4">
                  اختر الطبيب والوقت المناسب لك
                </p>
                <Button
                  onClick={() => onNavigate('doctors')}
                  variant="secondary"
                  className="w-full bg-white text-[#2E7D32] hover:bg-gray-100"
                >
                  تصفح الأطباء
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Appointments */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-[#2E7D32]" />
                  المواعيد القادمة
                </CardTitle>
                <CardDescription>
                  مواعيدك المؤكدة والمنتظرة
                </CardDescription>
              </CardHeader>
              <CardContent>
                {upcomingAppointments.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingAppointments.map((appointment) => (
                      <Card 
                        key={appointment.id} 
                        className="border-2 border-[#2E7D32]/30 bg-[#2E7D32]/5 animate-pulse-border"
                      >
                        <CardContent className="p-5">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h4 className="text-gray-900 mb-1">{appointment.doctorName}</h4>
                              <p className="text-sm text-gray-600">{appointment.doctorSpecialty}</p>
                            </div>
                            {getStatusBadge(appointment.status)}
                          </div>

                          <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                              <Calendar className="h-4 w-4 text-[#2E7D32]" />
                              {formatDate(appointment.date)}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                              <Clock className="h-4 w-4 text-[#2E7D32]" />
                              {appointment.time}
                            </div>
                          </div>

                          <Separator className="my-4" />

                          <div className="flex items-center justify-between">
                            <Label htmlFor={`reminder-${appointment.id}`} className="flex items-center gap-2 cursor-pointer">
                              {appointment.reminderEnabled ? (
                                <Bell className="h-4 w-4 text-[#2E7D32]" />
                              ) : (
                                <BellOff className="h-4 w-4 text-gray-400" />
                              )}
                              <span className="text-sm">
                                {appointment.reminderEnabled ? 'التنبيه مفعّل' : 'التنبيه معطّل'}
                              </span>
                            </Label>
                            <Switch
                              id={`reminder-${appointment.id}`}
                              checked={appointment.reminderEnabled}
                              onCheckedChange={() => handleToggleReminder(appointment.id)}
                            />
                          </div>
                          
                          {appointment.reminderEnabled && (
                            <p className="text-xs text-muted-foreground mt-2">
                              سنرسل لك تنبيهاً قبل 24 ساعة من الموعد
                            </p>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 mb-4">لا توجد مواعيد قادمة</p>
                    <Button
                      onClick={() => onNavigate('doctors')}
                      className="bg-[#2E7D32] hover:bg-[#2E7D32]/90"
                    >
                      احجز موعدك الأول
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Past Appointments */}
            {pastAppointments.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History className="h-5 w-5 text-gray-600" />
                    سجل المواعيد
                  </CardTitle>
                  <CardDescription>
                    المواعيد السابقة والمكتملة
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pastAppointments.map((appointment) => (
                      <div 
                        key={appointment.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <CheckCircle className="h-4 w-4 text-gray-500" />
                            <span className="text-sm">{appointment.doctorName}</span>
                          </div>
                          <p className="text-xs text-gray-500">
                            {formatDate(appointment.date)} - {appointment.time}
                          </p>
                        </div>
                        {getStatusBadge(appointment.status)}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
