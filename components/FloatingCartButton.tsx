// components/FloatingCart.tsx
'use client';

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
      {/* النافذة المنبثقة (السلة) */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end animate-fade-in">
          {/* خلفية معتمة */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            onClick={() => setIsOpen(false)} 
          />
          
          {/* محتوى السلة */}
          <div className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col transition-transform animate-slide-in">
            {/* زر الإغلاق */}
            <div className="p-4 flex justify-between items-center border-b bg-gray-50">
               <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                 <ShoppingCart size={20} className="text-blue-600" />
                 سلة المشتريات
               </h2>
               <button 
                onClick={() => setIsOpen(false)} 
                className="text-gray-500 hover:text-red-500 bg-white p-2 rounded-full border shadow-sm transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* استدعاء ملف Cart */}
            <div className="flex-1 p-4 overflow-hidden">
              <Cart 
                items={cart} 
                onIncrease={handleIncrease} 
                onDecrease={handleDecrease} 
              />
            </div>
          </div>
        </div>
      )}

      {/* الزر العائم */}
      <div className="fixed bottom-6 left-6 z-50">
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-900 hover:bg-blue-800 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center gap-2 relative border-4 border-white"
        >
          <ShoppingCart size={24} />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </>
  );
};