/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 90 is used for the photo backgrounds on the service cards.
    qualities: [75, 90],
  },
  poweredByHeader: false,
};

export default nextConfig;
