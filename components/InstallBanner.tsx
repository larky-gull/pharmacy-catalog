// components/InstallBanner.tsx
'use client';
import { useState, useEffect } from 'react';
import { Download } from 'lucide-react';

export default function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      // 1. منع المتصفح من إظهار الإشعار التلقائي الذي يختفي بسرعة
      e.preventDefault();
      // 2. حفظ الحدث لنستخدمه نحن متى شئنا
      setDeferredPrompt(e);
      // 3. إظهار الزر الخاص بنا
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // إخفاء الزر إذا كان التطبيق مثبتاً بالفعل
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsVisible(false);
    }

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // تشغيل نافذة التثبيت الأصلية
    deferredPrompt.prompt();

    // انتظار قرار المستخدم
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsVisible(false); // إخفاء الزر بعد القبول
    }
    setDeferredPrompt(null);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 bg-blue-900 text-white p-4 rounded-xl shadow-2xl flex justify-between items-center z-50 border border-blue-700 animate-bounce-slow">
      <div className="flex gap-3 items-center">
        <div className="bg-white p-2 rounded-lg">
           {/* تأكد أن صورة الأيقونة موجودة في public */}
           <img src="/icon.png" alt="App Icon" className="w-8 h-8 object-contain" />
        </div>
        <div>
          <h3 className="font-bold text-sm">تثبيت التطبيق</h3>
          <p className="text-xs text-blue-200">لتصفح أسرع وبدون إنترنت</p>
        </div>
      </div>
      <button 
        onClick={handleInstallClick}
        className="bg-white text-blue-900 px-4 py-2 rounded-lg font-bold text-sm hover:bg-gray-100 transition shadow-sm flex items-center gap-2"
      >
        <Download size={16} />
        تثبيت
      </button>
    </div>
  );
}