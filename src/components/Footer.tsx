import { Activity, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { clinicInfo } from '../lib/mock-data';

export function Footer() {
  return (
    <footer className="bg-white border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-[#2E7D32] p-2 rounded-lg">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-[#2E7D32]" style={{ fontFamily: 'Tajawal' }}>
                طبيبي
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              منصة طبية موثوقة تربط المرضى السوريين بأفضل الأطباء والعيادات المتخصصة.
              نوفر خدمات حجز المواعيد بسهولة وأمان تام.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-gray-900">معلومات التواصل</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm text-gray-600">
                <MapPin className="h-4 w-4 text-[#2E7D32] mt-0.5 flex-shrink-0" />
                <span>{clinicInfo.address}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Phone className="h-4 w-4 text-[#2E7D32] flex-shrink-0" />
                <span dir="ltr" className="text-right">{clinicInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail className="h-4 w-4 text-[#2E7D32] flex-shrink-0" />
                <span>{clinicInfo.email}</span>
              </div>
            </div>
          </div>

          {/* Working Hours & Social */}
          <div>
            <h3 className="mb-4 text-gray-900">أوقات العمل</h3>
            <p className="text-sm text-gray-600 mb-4">{clinicInfo.workingHours}</p>
            
            <div className="flex gap-3 mt-4">
              <a
                href={clinicInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-100 hover:bg-[#2E7D32] hover:text-white rounded-lg transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={clinicInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-100 hover:bg-[#2E7D32] hover:text-white rounded-lg transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={clinicInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-100 hover:bg-[#2E7D32] hover:text-white rounded-lg transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Privacy Note */}
        <div className="mt-8 pt-6 border-t border-border">
          <div className="bg-[#2E7D32]/5 rounded-lg p-4 mb-4">
            <p className="text-sm text-gray-700 text-center">
              🔒 بياناتك محمية وفق معايير الخصوصية الطبية – لا تُشارك مع أي جهة خارجية
            </p>
          </div>
          <p className="text-center text-sm text-gray-500">
            © 2025 طبيبي. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
