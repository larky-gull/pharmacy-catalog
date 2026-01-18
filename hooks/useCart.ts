import { useState } from 'react';
import Swal from 'sweetalert2';

export const useCart = () => {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (medicine: any) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === medicine.id);
      if (exists) return prev.map(item => item.id === medicine.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...medicine, quantity: 1 }];
    });
  };

  const handleIncrease = (id: number) => setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: i.quantity + 1 } : i));

const handleDecrease = (id: number) => {
  const item = cart.find(i => i.id === id);

  if (item?.quantity === 1) {
    Swal.fire({
      title: 'حذف الصنف؟',
      text: "هل أنت متأكد من إزالة هذا الدواء من السلة؟",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#1e3a8a', // أزرق شركة المختار
      confirmButtonText: 'نعم، احذف',
      cancelButtonText: 'إلغاء'
    }).then((result) => {
      if (result.isConfirmed) {
        setCart(prev => prev.filter(i => i.id !== id));
      }
    });
  } else {
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i));
  }
};
  return { cart, addToCart, handleIncrease, handleDecrease };
};