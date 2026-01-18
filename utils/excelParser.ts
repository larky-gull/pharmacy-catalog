import * as XLSX from 'xlsx';

export const parseExcelFile = (file: File): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows: any[] = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
        
        let nameCol = 7, priceCol = 2, expiryCol = 7, startRow = 7;
        let lastValidName = "";
        let lastValidPrice = "0.000";

        // 1. تحديد الأعمدة ديناميكياً
        for (let i = 0; i < Math.min(rows.length, 15); i++) {
          const row = rows[i];
          if (row) {
            for (let idx = 0; idx < row.length; idx++) {
              const val = String(row[idx] || "").trim();
              if (val.includes("اسم الصنف") || val.includes("الصنف")) nameCol = idx;
              if (val.includes("السعر") || val.includes("سعر")) priceCol = idx;
              if (val.includes("تاريخ الصلاحية") || val.includes("تاريخ انتهاء")) {
                expiryCol = idx;
                startRow = i + 1;
              }
            }
          }
        }

        const medicines: any[] = [];

        // دالة مساعدة للتحقق من أن النص هو تاريخ فعلاً وليس اسم دواء يحتوي على (mg/ml)
        // الشرط: يجب أن يحتوي على / وأن يكون طوله أقل من 15 حرف
        const isValidDate = (dateStr: string) => {
          return dateStr.includes("/") && dateStr.length < 15 && /\d/.test(dateStr);
        };

        // 2. معالجة الصفوف
        for (let i = startRow; i < rows.length; i++) {
          const row = rows[i];
          if (!row || row.length === 0) continue;

          const rawName = String(row[nameCol] || "").trim();
          const rawPrice = parseFloat(row[priceCol] || 0);

          // استخراج التاريخ من السطر الحالي
          const currentExpiry = String(row[expiryCol] || "").trim();

          // منطق تحديد الاسم الجديد
          const isNewName = rawName && rawName.length > 3 && !rawName.match(/^\d+$/) && !isValidDate(rawName);
          
          if (isNewName && !rawName.includes("الأجمالي")) {
            lastValidName = rawName;
            lastValidPrice = rawPrice.toFixed(3);
          }

          // الحالة الأولى: التاريخ موجود في نفس السطر
          if (isValidDate(currentExpiry)) {
            medicines.push({
              id: medicines.length + 1,
              name: lastValidName, 
              price: lastValidPrice, 
              expiry: currentExpiry,
              status: "متوفر"
            });
          } 
          // الحالة الثانية: التاريخ موجود في السطر التالي (نظام السطرين)
          else if (isNewName) {
            const nextRow = rows[i + 1];
            const nextExpiry = nextRow ? String(nextRow[nextRow.length > expiryCol ? expiryCol : 0] || "").trim() : "";
            
            // هنا كان الخطأ: تم إضافة شرط الطول لمنع قراءة اسم الدواء التالي كتاريخ
            if (isValidDate(nextExpiry)) {
              medicines.push({
                id: medicines.length + 1,
                name: lastValidName,
                price: lastValidPrice,
                expiry: nextExpiry,
                status: "متوفر"
              });
              i++; // تخطي السطر التالي لأنه تم استخدامه كتاريخ
            }
          }
        }

        if (medicines.length > 0) {
          resolve(medicines);
        } else {
          reject("لم يتم العثور على بيانات؛ تأكد من رفع التقرير الصحيح.");
        }
      } catch (err) {
        reject("فشل في تحليل الملف؛ حاول مجدداً.");
      }
    };
    
    reader.onerror = () => reject("خطأ في قراءة الملف");
    reader.readAsArrayBuffer(file);
  });
};