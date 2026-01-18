/** @type {import('next').NextConfig} */
const nextConfig = {
  // تعطيل مؤشرات التطوير بشكل كامل
  devIndicators: {
    appIsrStatus: false,
    buildActivity: false,
  },
};

export default nextConfig;