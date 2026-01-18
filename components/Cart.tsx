
import React from 'react';

// تعريف الـ Interfaces لضمان عدم وجود أخطاء TypeScript
interface CartItem {
  id: number;
  name: string;
  price: string;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
}

export const Cart = ({ items, onIncrease, onDecrease }: CartProps) => {
  
  // دالة تحويل السعر النصي لرقم بأمان
  const parsePrice = (priceStr: any): number => {
    if (!priceStr) return 0;
    const cleaned = String(priceStr).replace(/[^\d.]/g, '');
    return parseFloat(cleaned) || 0;
  };

  // وظيفة إرسال الواتساب (الاسم والكمية فقط)
  const handleSendOrder = () => {
    const companyNumber = "218912826562";
    
    if (!items || items.length === 0) {
      alert("السلة فارغة حالياً");
      return;
    }

    let message = "*طلب شراء جديد:*\n";
    message += "--------------------------\n";

    items.forEach((item, index) => {
      // دمج الاسم والكمية في سطر واحد ثابت لمنع اللخبطة
      message += `${index + 1}. ${item.name} -> (الكمية: ${item.quantity})\n`;
    });

    message += "--------------------------\n";

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${companyNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };
  // حساب الإجمالي
  const total = items.reduce((sum, item) => {
    return sum + (parsePrice(item.price) * item.quantity);
  }, 0);

  return (
    <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-lg text-right" dir="rtl">
      <h2 className="text-xl font-bold mb-4 text-blue-900">سلة المشتريات</h2>
      
      {items.length === 0 ? (
        <p className="text-gray-400 text-center py-4">السلة فارغة حالياً</p>
      ) : (
        <>
          <div className="space-y-4 mb-6 max-h-[60vh] overflow-y-auto">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between items-center border-b pb-4 gap-2">
                <div className="flex items-center gap-3">
                  <button onClick={() => onIncrease(item.id)} className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg">+</button>
                  <span className="font-mono w-4 text-center">{item.quantity}</span>
                  <button onClick={() => onDecrease(item.id)} className="w-8 h-8 bg-red-50 text-red-500 rounded-lg">-</button>
                </div>
                <div className="flex-1">
                  <p className="text-gray-800 text-sm font-medium leading-tight">{item.name}</p>
                  <p className="text-blue-600 text-xs font-bold">{item.price} د.ل</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between items-center font-bold text-lg text-blue-900">
              <span>الإجمالي:</span>
              <span>{total.toFixed(3)} د.ل</span>
            </div>
          </div>

          <button 
            onClick={handleSendOrder}
            className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 flex items-center justify-center gap-2"
          >
            إرسال الطلبية (واتساب)
          </button>
        </>
      )}
    </div>
  );
};