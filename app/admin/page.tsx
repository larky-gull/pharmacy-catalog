// app/admin/page.tsx
'use client';
import { useState } from 'react';
import { db, auth } from '../../utils/firebase'; // ✅ أضفنا auth
import { signInWithEmailAndPassword } from 'firebase/auth'; // ✅ استيراد دالة الدخول
import { setDoc, writeBatch, doc } from 'firebase/firestore'; 
import { ExcelUploader } from '../../components/ExcelUploader'; // تأكد من المسار الصحيح للكومبوننت

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [isBulkUploading, setIsBulkUploading] = useState(false);
  const [loading, setLoading] = useState(false); // لحالة التحميل أثناء الدخول

  // تحديث إصدار النظام
  const updateSystemVersion = async () => {
    await setDoc(doc(db, 'system', 'info'), { lastUpdated: Date.now() });
  };

  // 🔐 دالة تسجيل الدخول الجديدة (السرية)
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // هنا السحر: نستخدم الكود الذي كتبته ككلمة مرور لحساب المدير المخفي
      // الإيميل ثابت، وكلمة المرور هي ما تكتبه أنت في المربع
      await signInWithEmailAndPassword(auth, "admin@mukhtar.com", passwordInput);
      
      // إذا نجح الدخول، نفتح الصفحة
      setIsAuthenticated(true);
    } catch (error) {
      console.error("Login Error:", error);
      alert("كلمة المرور خاطئة أو الحساب غير موجود في فايربيس");
    } finally {
      setLoading(false);
    }
  };

  const handleExcelData = async (data: any[]) => {
    setIsBulkUploading(true);
    try {
      const batchSize = 500; 
      let batch = writeBatch(db);
      let operationCounter = 0;
      
      const allProductsBundle = [];

      for (const item of data) {
        const docId = String(item.id);
        const productData = {
          id: item.id,
          name: item.name,
          price: Number(item.price),
          expiry: item.expiry || "",
          imageUrl: "", 
          category: "عام",
        };

        const docRef = doc(db, "products", docId);
        batch.set(docRef, productData, { merge: true });

        allProductsBundle.push(productData);

        operationCounter++;
        if (operationCounter === batchSize) {
          await batch.commit();
          batch = writeBatch(db);
          operationCounter = 0;
        }
      }

      if (operationCounter > 0) await batch.commit();

      await setDoc(doc(db, 'system', 'full_list'), {
        products: allProductsBundle,
        lastUpdated: Date.now()
      });
      
      await updateSystemVersion();

      alert(`تم التحديث وإنشاء القائمة الموحدة بنجاح 🛡️`);
    } catch (error) {
      console.error("Error:", error);
      alert("حدث خطأ أثناء الرفع (تأكد أنك مسجل دخول كمدير)");
    } finally {
      setIsBulkUploading(false);
    }
  };

  if (!isAuthenticated) return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4" dir="rtl">
        <div className="bg-white p-8 rounded shadow-md w-full max-w-sm">
            <h1 className="text-xl font-bold mb-4 text-center text-blue-900">دخول الإدارة الآمن 🛡️</h1>
            <form onSubmit={handleLogin}>
              <input 
                type="password" 
                value={passwordInput} 
                onChange={e=>setPasswordInput(e.target.value)} 
                className="border p-3 w-full mb-4 rounded text-center text-lg" 
                placeholder="الرمز السري" 
                autoFocus
              />
              <button 
                disabled={loading}
                className={`w-full py-3 rounded text-white font-bold transition ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
              >
                {loading ? "جاري التحقق..." : "دخول"}
              </button>
            </form>
        </div>
      </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-center" dir="rtl">
      <h1 className="text-2xl font-bold mb-8">لوحة التحكم (نظام الحاوية الموفر 📦)</h1>
      <div className="bg-white p-6 rounded shadow max-w-2xl mx-auto">
         <h2 className="text-xl font-bold mb-4 text-blue-800">رفع ملف الأسعار (Excel)</h2>
         {isBulkUploading ? <p className="animate-pulse font-bold text-blue-600">جاري المعالجة وإنشاء القائمة الموحدة...</p> : <ExcelUploader onDataLoaded={handleExcelData} />}
      </div>
    </div>
  );
}