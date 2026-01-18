import React from 'react';
import { ShoppingCart, X } from 'lucide-react';
import { Cart } from './Cart';

interface FloatingCartProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  cart: any[];
  handleIncrease: (id: number) => void;
  handleDecrease: (id: number) => void;
}

export const FloatingCart = ({ isOpen, setIsOpen, cart, handleIncrease, handleDecrease }: FloatingCartProps) => {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      {/* 1. النافذة المنبثقة */}
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="relative w-full max-w-md h-full bg-white shadow-2xl overflow-y-auto p-6 transition-all">
            <button onClick={() => setIsOpen(false)} className="absolute top-4 left-4 text-gray-500 hover:text-red-500">
              <X size={24} />
            </button>
            <div className="mt-8">
              <Cart items={cart} onIncrease={handleIncrease} onDecrease={handleDecrease} />
            </div>
          </div>
        </div>
      )}

      {/* 2. الزر العائم (يظهر فقط في الموبايل) */}
      <div className="fixed bottom-10 right-10 z-50 lg:hidden">
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 p-4 rounded-full shadow-2xl text-white hover:bg-blue-700 transition-all flex items-center gap-2 relative"
        >
          <ShoppingCart size={24} />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </>
  );
};