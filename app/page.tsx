// app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { db } from '../utils/firebase';
import { doc, getDoc } from 'firebase/firestore'; 
import ProductCard from '../components/ProductCard';
// 👇 تأكد أن المسار يطابق اسم الملف الذي أنشأناه (FloatingCart.tsx)
import { FloatingCart } from '../components/FloatingCartButton'; 
import { Search, Lock } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // دالة ذكية تقرأ ملفاً واحداً فقط (تحافظ على الصور القديمة)
  const fetchSmartData = async (serverVersion: number) => {
    try {
      const listRef = doc(db, 'system', 'full_list');
      const listSnap = await getDoc(listRef);

      if (listSnap.exists()) {
        const data = listSnap.data();
        const serverProducts = data.products || [];

        // دمج الصور المحفوظة محلياً
        const oldCache = JSON.parse(localStorage.getItem('cachedProducts') || '[]');
        
        const mergedList = serverProducts.map((newProd: any) => {
            const oldProd = oldCache.find((p: any) => p.id === newProd.id);
            return { ...newProd, imageUrl: newProd.imageUrl || oldProd?.imageUrl || "" };
        });

        setProducts(mergedList);
        localStorage.setItem('cachedProducts', JSON.stringify(mergedList));
        localStorage.setItem('dataVersion', String(serverVersion));
      }
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  useEffect(() => {
    const checkVersion = async () => {
      try {
        const sysSnap = await getDoc(doc(db, 'system', 'info'));
        const serverVer = sysSnap.exists() ? sysSnap.data().lastUpdated : 0;
        const localVer = Number(localStorage.getItem('dataVersion') || 0);

        if (serverVer > localVer || !localStorage.getItem('cachedProducts')) {
          console.log("تحديث جديد متاح! جاري جلب القائمة الموحدة...");
          await fetchSmartData(serverVer);
        } else {
          console.log("أنت على أحدث إصدار (من الكاش)");
          setProducts(JSON.parse(localStorage.getItem('cachedProducts') || '[]'));
          setLoading(false);
        }
      } catch (e) { setLoading(false); }
    };
    checkVersion();
  }, []);

  // ✅ 1. دالة إضافة للسلة (محسنة لتستخدم ID المنتج)
  const addToCart = (p: any, q: number) => {
    setCart(prev => {
        const existing = prev.find(i => i.name === p.name);
        return existing 
          ? prev.map(i => i.name === p.name ? { ...i, quantity: i.quantity + q } : i) 
          // هنا نستخدم p.id لضمان توافق الأزرار لاحقاً
          : [...prev, { id: p.id, name: p.name, price: String(p.price), quantity: q }];
    });
    // فتح السلة تلقائياً عند الإضافة (اختياري)
    // setIsCartOpen(true); 
  };

  // ✅ 2. دالة زيادة الكمية (تم تفعيلها)
  const handleIncrease = (id: any) => {
    setCart(prev => prev.map(item => 
      // استخدام String للطرفين لضمان المطابقة
      String(item.id) === String(id) ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  // ✅ 3. دالة إنقاص الكمية (تم تفعيلها)
  const handleDecrease = (id: any) => {
    setCart(prev => {
      const targetItem = prev.find(item => String(item.id) === String(id));
      if (!targetItem) return prev;

      if (targetItem.quantity === 1) {
        // حذف العنصر إذا وصلت الكمية لصفر
        return prev.filter(item => String(item.id) !== String(id));
      }

      return prev.map(item => 
        String(item.id) === String(id) ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const filtered = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  if (loading) return <div className="h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-900"></div></div>;

  return (
    <main className="min-h-screen bg-gray-50 p-4 pb-32" dir="rtl">
      <header className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap justify-between items-center gap-4">
        <div><h1 className="text-2xl font-bold">💊 صيدلية المختار</h1><p className="text-gray-500 text-sm">القائمة الموحدة</p></div>
        <input type="text" placeholder="بحث..." value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} className="border p-2 rounded-full w-full md:w-64" />
        <div className="flex gap-2 items-center">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">{filtered.length} صنف</span>
            <Link href="/admin"><Lock size={18} className="text-gray-300 hover:text-blue-600" /></Link>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filtered.map(p => (
            <ProductCard key={p.id} firebaseId={String(p.id)} id={p.id} name={p.name} price={p.price} category={p.category} imageUrl={p.imageUrl} expiry={p.expiry} onAddToCart={addToCart} />
        ))}
      </div>
      
      {/* تم ربط الدوال هنا لتعمل الأزرار */}
      <FloatingCart 
        isOpen={isCartOpen} 
        setIsOpen={setIsCartOpen} 
        cart={cart} 
        handleIncrease={handleIncrease} 
        handleDecrease={handleDecrease} 
      />
    </main>
  );
}