/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
      },
      {
        protocol: 'https',
        hostname : 'openapi.programming-hero.com'
      }
    ],
  },
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
