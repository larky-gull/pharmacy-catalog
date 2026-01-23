// components/ImageUpload.tsx
'use client';
import { useState } from 'react';

interface ImageUploadProps {
  onUpload: (url: string) => void;
}

export default function ImageUpload({ onUpload }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);

  // مفتاح API الخاص بك من ImgBB
  const IMGBB_API_KEY = "9fed159aa2bf6f4c53a946a9d9c27bef";

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("image", file);

    try {
      // الإرسال إلى ImgBB
      const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        console.log("تم الرفع بنجاح:", data.data.url);
        onUpload(data.data.url); // إرسال رابط الصورة للأب
      } else {
        console.error("خطأ من ImgBB:", data);
        alert("فشل رفع الصورة، راجع الكونسول");
      }
    } catch (error) {
      console.error("Error uploading:", error);
      alert("حدث خطأ أثناء الاتصال");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700">صورة الدواء</label>
      <input 
        type="file" 
        accept="image/*" 
        onChange={handleFileChange} 
        disabled={uploading}
        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
      />
      {uploading && <p className="text-xs text-blue-600">جاري الرفع إلى ImgBB... ⏳</p>}
    </div>
  );
}