// مسؤول فقط عن شكل كرت الدواء

// تعريف نوع البيانات (Props Interface) لضمان دقة تمرير المعلومات
interface MedicineProps {
  name: string;
  expiry: string;
  price: string;
  status: string;
  itemNumber: number; // إضافة الرقم التسلسلي للـ Props ليعمل مع الصفحة الرئيسية
  onAdd: () => void;
}

export const MedicineCard = ({ name, expiry, price, status, itemNumber, onAdd }: MedicineProps) => {
  return (
    <div className="relative bg-white p-6 rounded-2xl border border-gray-100 shadow-sm
                    transition-all duration-300 ease-in-out 
                    hover:-translate-y-2 hover:shadow-2xl hover:border-blue-300 
                    cursor-pointer group text-right flex flex-col justify-between overflow-hidden">
      
      {/* عرض الرقم التسلسلي في خلفية الكرت بشكل هادئ ومنظم */}
      <div className="absolute top-0 right-0 bg-blue-50 text-blue-300 text-[10px] font-bold px-2 py-1 rounded-bl-lg">
        #{itemNumber}
      </div>

      <div>
        <div className="flex justify-between items-start mb-4 text-left">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            status === 'متوفر' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
          }`}>
            {status}
          </span>
          <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-900 transition-colors max-w-[70%] text-right">
            {name}
          </h2>
        </div>
        
        <div className="space-y-2 mb-6 border-b border-gray-50 pb-4">
          <p className="text-gray-500 text-sm">
            صلاحية الصنف: <span className="text-gray-800 font-mono font-bold">{expiry}</span>
          </p>
          <p className="text-blue-600 font-extrabold text-2xl tracking-tight">
            {price} <span className="text-sm font-normal">د.ل</span>
          </p>
        </div>
      </div>

      <button 
        onClick={(e) => {
          e.stopPropagation(); // منع حدوث أي تفاعل مع الكرت عند الضغط على الزر فقط
          onAdd();
        }} 
        className="w-full bg-blue-600 group-hover:bg-blue-800 text-white py-4 rounded-xl font-bold transition-all active:scale-95 shadow-md flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 100-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
        </svg>
        إضافة للطلبية
      </button>
    </div>
  );
};