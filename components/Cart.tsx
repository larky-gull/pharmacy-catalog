// components/Cart.tsx
'use client';

import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';

interface CartItem {
  id: any; // ✅ جعلناه يقبل نصوصاً أو أرقاماً
  name: string;
  price: string;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onIncrease: (id: any) => void;
  onDecrease: (id: any) => void;
}

export const Cart = ({ items, onIncrease, onDecrease }: CartProps) => {
  
  const parsePrice = (priceStr: any): number => {
    if (!priceStr) return 0;
    const cleaned = String(priceStr).replace(/[^\d.]/g, '');
    return parseFloat(cleaned) || 0;
  };

  const handleSendOrder = () => {
    const companyNumber = "218912826562"; // رقم الواتساب
    
    if (!items || items.length === 0) {
      alert("السلة فارغة حالياً");
      return;
    }

    let message = "*طلب شراء جديد:*\n";
    message += "--------------------------\n";

    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name} -> (العدد: ${item.quantity})\n`;
    });

    message += "--------------------------\n";
    const total = items.reduce((sum, item) => sum + (parsePrice(item.price) * item.quantity), 0);
    message += `*الإجمالي:* ${total.toFixed(2)} د.ل`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${companyNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  const total = items.reduce((sum, item) => {
    return sum + (parsePrice(item.price) * item.quantity);
  }, 0);

  if (items.length === 0) {
    return <p className="text-gray-400 text-center py-10">السلة فارغة حالياً</p>;
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 space-y-4 overflow-y-auto max-h-[60vh] p-1">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
            {/* أزرار التحكم بالكمية */}
            <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-full shadow-sm border border-gray-200">
               <button 
                // 👇 التغيير هنا: نرسل الـ ID كما هو بدون تعديل
                onClick={() => onIncrease(item.id)} 
                className="w-7 h-7 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 active:scale-90 transition"
              >
                <Plus size={14} />
              </button>

              <span className="font-bold w-6 text-center text-sm">{item.quantity}</span>

              <button 
                // 👇 التغيير هنا: نرسل الـ ID كما هو
                onClick={() => onDecrease(item.id)} 
                className="w-7 h-7 flex items-center justify-center bg-red-100 text-red-500 rounded-full hover:bg-red-200 active:scale-90 transition"
              >
                {item.quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
              </button>
            </div>

            <div className="flex-1 text-right mr-3">
              <p className="text-gray-800 text-sm font-bold leading-tight line-clamp-2">{item.name}</p>
              <p className="text-blue-600 text-xs font-bold mt-1">{item.price} د.ل</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t bg-white sticky bottom-0">
        <div className="flex justify-between items-center font-bold text-lg text-blue-900 mb-4">
          <span>الإجمالي:</span>
          <span>{total.toFixed(2)} د.ل</span>
        </div>

        <button 
          onClick={handleSendOrder}
          className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 shadow-lg transition active:scale-95 flex items-center justify-center gap-2"
        >
          <span>إرسال الطلبية (واتساب) 🟢</span>
        </button>
      </div>
    </div>
  );
};