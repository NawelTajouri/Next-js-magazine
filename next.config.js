/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wubik.dev',
        pathname: '/s02/blogmagazine.tmp/**',
      },
    ],
  },
  experimental: {
    serverActions: true, // ou { allowedOrigins: [...] } selon ta version
  },
};

module.exports = nextConfig;
