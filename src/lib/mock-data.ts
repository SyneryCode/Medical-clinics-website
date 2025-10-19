export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  photo: string;
  workingDays: string[];
  bio: string;
  experience: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  reminderEnabled: boolean;
}

export const doctors: Doctor[] = [
  {
    id: 'doc_1',
    name: 'د. أحمد العلي',
    specialty: 'طبيب أسرة',
    photo: 'https://images.unsplash.com/photo-1637059824899-a441006a6875?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzeXJpYW4lMjBkb2N0b3IlMjBtYWxlJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MDQxMzkxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    workingDays: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء'],
    bio: 'طبيب عام متخصص في طب الأسرة مع خبرة 15 عاماً في العناية الصحية الشاملة',
    experience: '15 عاماً'
  },
  {
    id: 'doc_2',
    name: 'د. فاطمة الحسن',
    specialty: 'طبيبة أطفال',
    photo: 'https://images.unsplash.com/photo-1706565029539-d09af5896340?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBtaWRkbGUlMjBlYXN0fGVufDF8fHx8MTc2MDQxMzkxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    workingDays: ['الأحد', 'الثلاثاء', 'الخميس'],
    bio: 'طبيبة أطفال معتمدة متخصصة في صحة الطفل والتطعيمات',
    experience: '12 عاماً'
  },
  {
    id: 'doc_3',
    name: 'د. محمد السعيد',
    specialty: 'طبيب باطنية',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
    workingDays: ['الاثنين', 'الأربعاء', 'الخميس'],
    bio: 'استشاري أمراض باطنية وأمراض مزمنة',
    experience: '18 عاماً'
  },
  {
    id: 'doc_4',
    name: 'د. ليلى أحمد',
    specialty: 'طبيبة نساء وولادة',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400',
    workingDays: ['الأحد', 'الثلاثاء', 'الخميس', 'السبت'],
    bio: 'استشارية نساء وولادة مع تخصص في الحمل عالي الخطورة',
    experience: '14 عاماً'
  }
];

export const clinicInfo = {
  name: 'عيادة طبيبي الطبية',
  address: 'شارع بغداد، دمشق، سوريا',
  phone: '+963 11 2345678',
  email: 'info@tabibi-clinic.sy',
  workingHours: 'السبت - الخميس: 9:00 صباحاً - 8:00 مساءً',
  social: {
    facebook: 'https://facebook.com/tabibiclinic',
    instagram: 'https://instagram.com/tabibiclinic',
    twitter: 'https://twitter.com/tabibiclinic'
  }
};

export const services = [
  {
    id: 'service_1',
    title: 'طب الأسرة',
    description: 'رعاية صحية شاملة لجميع أفراد العائلة',
    icon: 'Stethoscope'
  },
  {
    id: 'service_2',
    title: 'طب الأطفال',
    description: 'عناية متخصصة بصحة الأطفال والرضع',
    icon: 'Baby'
  },
  {
    id: 'service_3',
    title: 'الفحوصات المخبرية',
    description: 'مختبر طبي مجهز بأحدث التقنيات',
    icon: 'TestTube'
  },
  {
    id: 'service_4',
    title: 'الاستشارات الطبية',
    description: 'استشارات متخصصة في جميع المجالات',
    icon: 'MessageSquare'
  }
];

export const getAvailableTimeSlots = (doctorId: string, date: string): string[] => {
  // Mock time slots - in real app, this would check actual availability
  const morningSlots = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30'];
  const afternoonSlots = ['2:00', '2:30', '3:00', '3:30', '4:00', '4:30', '5:00', '5:30'];
  const eveningSlots = ['6:00', '6:30', '7:00', '7:30'];
  
  return [...morningSlots, ...afternoonSlots, ...eveningSlots];
};

export const getUserAppointments = (userId: string): Appointment[] => {
  const appointments = JSON.parse(localStorage.getItem('tabibi_appointments') || '[]');
  return appointments.filter((apt: Appointment & { userId: string }) => apt.userId === userId);
};

export const createAppointment = (
  userId: string,
  doctorId: string,
  date: string,
  time: string
): boolean => {
  const doctor = doctors.find(d => d.id === doctorId);
  if (!doctor) return false;

  const appointment: Appointment & { userId: string } = {
    id: `apt_${Date.now()}`,
    userId,
    doctorId,
    doctorName: doctor.name,
    doctorSpecialty: doctor.specialty,
    date,
    time,
    status: 'pending',
    reminderEnabled: true
  };

  const appointments = JSON.parse(localStorage.getItem('tabibi_appointments') || '[]');
  appointments.push(appointment);
  localStorage.setItem('tabibi_appointments', JSON.stringify(appointments));
  
  return true;
};

export const toggleAppointmentReminder = (appointmentId: string): boolean => {
  const appointments = JSON.parse(localStorage.getItem('tabibi_appointments') || '[]');
  const appointment = appointments.find((apt: Appointment) => apt.id === appointmentId);
  
  if (appointment) {
    appointment.reminderEnabled = !appointment.reminderEnabled;
    localStorage.setItem('tabibi_appointments', JSON.stringify(appointments));
    return appointment.reminderEnabled;
  }
  
  return false;
};
