// components/ProductCard.tsx
import { useState } from 'react';
import { ShoppingCart, UploadCloud } from 'lucide-react';
import { db } from '../utils/firebase';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'; 

interface ProductProps {
  firebaseId: string;
  id: any;
  name: string;
  price: number;
  category: string;
  imageUrl?: string;
  expiry?: string;
  onAddToCart: (product: any, quantity: number) => void;
}

export default function ProductCard({ firebaseId, id, name, price, imageUrl, expiry, onAddToCart }: ProductProps) {
  const [quantity, setQuantity] = useState<string | number>(1);
  const [uploading, setUploading] = useState(false);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuantity(val);
  };

  const handleBlur = () => {
    if (!quantity || Number(quantity) < 1) {
      setQuantity(1);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      const file = e.target.files[0];
      const formData = new FormData();
      formData.append("image", file);

      try {
        const res = await fetch(`https://api.imgbb.com/1/upload?key=9fed159aa2bf6f4c53a946a9d9c27bef`, { 
            method: "POST", 
            body: formData 
        });
        const data = await res.json();
        
        if (!data.success) throw new Error("فشل رفع الصورة");
        
        const url = data.data.url;

        const productRef = doc(db, 'products', firebaseId);
        await updateDoc(productRef, { imageUrl: url });

        const listRef = doc(db, 'system', 'full_list');
        const listSnap = await getDoc(listRef);
        
        if (listSnap.exists()) {
            let productsList = listSnap.data().products;
            const productIndex = productsList.findIndex((p: any) => p.id === id);
            if (productIndex !== -1) {
                productsList[productIndex].imageUrl = url;
                await setDoc(listRef, { 
                    products: productsList,
                    lastUpdated: Date.now() 
                });
            }
        }

        await setDoc(doc(db, 'system', 'info'), { lastUpdated: Date.now() });

        alert("تم تحديث الصورة بنجاح ✅");
        window.location.reload();

      } catch (error) {
        console.error(error);
        alert("حدث خطأ أثناء رفع الصورة");
      } finally {
        setUploading(false);
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
      
      <div className="relative h-48 bg-gray-50 flex items-center justify-center overflow-hidden group border-b border-gray-50">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="w-full h-full object-contain p-4 hover:scale-105 transition-transform duration-300" />
        ) : (
          <label className="cursor-pointer flex flex-col items-center justify-center h-full w-full text-gray-400 hover:bg-gray-100 transition">
            {uploading ? <span className="animate-pulse text-xs font-bold text-blue-500">جاري الرفع...</span> : (
                <>
                    <UploadCloud size={32} className="mb-2 text-gray-300" />
                    <span className="text-xs font-bold">إضافة صورة</span>
                </>
            )}
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" disabled={uploading} />
          </label>
        )}
      </div>

      <div className="p-3 flex-grow flex flex-col justify-between">
        <div>
           <div className="flex justify-between items-start mb-2">
             <span className="text-[10px] font-bold text-white bg-gray-800 px-2 py-0.5 rounded-full">#{id}</span>
             {expiry && <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full border border-gray-200">{expiry}</span>}
           </div>
           <h3 className="font-bold text-gray-800 text-sm leading-tight mb-2 line-clamp-2 min-h-[2.5em]">{name}</h3>
           <p className="text-blue-600 font-bold text-lg">{price} د.ل</p>
        </div>

        <div className="mt-3 flex gap-2 items-center">
          <button 
            // ✅✅✅ التصحيح هنا: أضفنا id للكائن المرسل ✅✅✅
            onClick={() => onAddToCart({id, name, price}, Number(quantity))}
            className="flex-grow bg-blue-900 text-white py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform hover:bg-blue-800">
            <ShoppingCart size={18} /> إضافة
          </button>
          
          <input 
            type="number" 
            min="1" 
            value={quantity}
            onFocus={(e) => e.target.select()}
            onChange={handleQuantityChange}
            onBlur={handleBlur}
            className="w-14 text-center border border-gray-300 rounded-lg py-2 text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}