export const sendToWhatsApp = (cartItems: any[]) => {
  const companyNumber = "218912826562"; // تحويل الرقم 091 إلى الصيغة الدولية لليبيا
  
  if (cartItems.length === 0) {
    alert("السلة فارغة حالياً");
    return;
  }

  // تنسيق نص الرسالة
  let message = `*طلب شراء جديد*\n`;
  message += `--------------------------\n`;

  let totalOrder = 0;

  cartItems.forEach((item, index) => {
    const itemTotal = parseFloat(item.price) * item.quantity;
    totalOrder += itemTotal;
    
    message += `${index + 1}. *${item.name}*\n`;
    message += `   الكمية: ${item.quantity} | السعر: ${item.price} د.ل\n`;
    message += `   الإجمالي: ${itemTotal.toFixed(3)} د.ل\n`;
    message += `--------------------------\n`;
  });

  message += `*إجمالي القيمة: ${totalOrder.toFixed(3)} د.ل*`;

  // التشفير وفتح الرابط
  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${companyNumber}?text=${encodedMessage}`, '_blank');
};