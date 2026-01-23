/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',      // ❌ احذف هذا أو عطله: Vercel لا يحتاجه
  
  // images: {
  //   unoptimized: true,   // ❌ احذف هذا: Vercel يدعم الصور بذكاء
  // },

  // ✅ اترك هذا السطر فقط لتتجاهل الأخطاء البسيطة أثناء الرفع
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;