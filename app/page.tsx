// مسؤول عن شكل الصفحة العام
'use client';

import React, { useState, useEffect } from 'react';
import { MedicineCard } from '../components/MedicineCard';
import { SearchBar } from '../components/SearchBar';
import { Cart } from '../components/Cart';
import { FloatingCart } from '../components/FloatingCartButton';
import { useCart } from '../hooks/useCart'; 
import { ExcelUploader } from '../components/ExcelUploader';

interface Medicine {
  id: number;
  name: string;
  expiry: string;
  price: string;
  status: string;
}

export default function Home() {
  const { cart, addToCart, handleIncrease, handleDecrease } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [allMedicines, setAllMedicines] = useState<Medicine[]>([]);

  useEffect(() => {
    if (allMedicines.length > 0) {
      console.log("تم تحديث قائمة الأدوية بنجاح:", allMedicines);
    }
  }, [allMedicines]);

  const filteredMedicines = allMedicines.filter(med => 
    med.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen p-4 md:p-8 bg-slate-50 text-right" dir="rtl">
      
      <div className="max-w-7xl mx-auto mb-8">
        <ExcelUploader onDataLoaded={(data) => {
          console.log("استلام بيانات جديدة من الإكسل...");
          setAllMedicines(data);
        }} />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse gap-8">
        <div className="flex-1">
          <header className="mb-10">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">درافت شركة المختار</h1>
            <p className="text-gray-600 font-medium text-sm">إدارة الكتالوج والبحث السريع</p>
          </header>

          <SearchBar onSearch={setSearchTerm} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {filteredMedicines.map((med, index) => (
              /* أضفنا index + 1 لتمرير الرقم التسلسلي للبطاقة */
              <MedicineCard 
                key={med.id} 
                {...med} 
                itemNumber={index + 1} 
                onAdd={() => addToCart(med)} 
              />
            ))}
            
            {allMedicines.length === 0 && (
              <div className="text-center col-span-full py-20 border-2 border-dashed border-gray-200 rounded-2xl">
                <p className="text-gray-400">الرجاء رفع ملف الإكسل لعرض قائمة الأدوية</p>
                <p className="text-xs text-gray-300 mt-2">تأكد من استخدام ملف بصيغة .xls أو .xlsx</p>
              </div>
            )}
          </div>
        </div>

        <aside className="hidden lg:block w-96">
          <div className="sticky top-8">
             <Cart items={cart} onIncrease={handleIncrease} onDecrease={handleDecrease} />
          </div>
        </aside>
      </div>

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