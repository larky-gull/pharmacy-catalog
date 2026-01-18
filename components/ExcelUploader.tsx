import React from 'react';
import Swal from 'sweetalert2';

interface Props {
  onDataLoaded: (data: any[]) => void;
}

export const ExcelUploader = ({ onDataLoaded }: Props) => {
  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1. إظهار رسالة "جاري التحميل" للمستخدم
    Swal.fire({
      title: 'جاري معالجة الملف...',
      text: 'يتم الآن استخراج بيانات الأدوية من تقرير المختار',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    try {
      const { parseExcelFile } = await import('../utils/excelParser');
      const data = await parseExcelFile(file);

      if (data && data.length > 0) {
        onDataLoaded(data);
        
        // 2. رسالة النجاح عند ظهور البيانات
        Swal.fire({
          icon: 'success',
          title: 'تم التحديث بنجاح',
          text: `تم التعرف على ${data.length} صنف من ملف الإكسل.`,
          timer: 3000,
          confirmButtonColor: '#1e3a8a'
        });
      } else {
        throw new Error("لم يتم العثور على بيانات");
      }
    } catch (error) {
      // 3. رسالة الفشل في حال وجود خطأ في الملف أو الهيكل
      Swal.fire({
        icon: 'error',
        title: 'فشل في قراءة الملف',
        text: 'تأكد من أن الملف هو تقرير (المخزون المتوفر) الخاص بالشركة.',
        confirmButtonColor: '#d33'
      });
      console.error("Excel Upload Error:", error);
    }
    
    // إعادة تعيين قيمة المدخل للسماح برفع نفس الملف مرة أخرى إذا لزم الأمر
    e.target.value = '';
  };

  return (
    <div className="mb-6 px-4 md:px-0">
      <label className="flex flex-col items-center justify-center w-full h-32 transition bg-white border-2 border-gray-300 border-dashed rounded-2xl cursor-pointer hover:border-blue-500 hover:bg-blue-50">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <svg className="w-8 h-8 mb-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="C7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <p className="mb-2 text-sm text-gray-700">
            <span className="font-bold">اضغط لرفع الكتالوج</span> أو اسحب الملف هنا
          </p>
          <p className="text-xs text-gray-500">يدعم ملفات XLS و XLSX فقط</p>
        </div>
        <input 
          type="file" 
          className="hidden" 
          accept=".xlsx, .xls" 
          onChange={handleChange} 
        />
      </label>
    </div>
  );
};