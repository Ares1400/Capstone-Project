/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['fakestoreapi.com', 'dummyjson.com', 'cdn.dummyjson.com'],
  },
};

module.exports = nextConfig;
