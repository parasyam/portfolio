/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['avatars.githubusercontent.com', 'i.ibb.co'],
  },
  experimental: {
    appDir: true,
  },
};

module.exports = nextConfig;
