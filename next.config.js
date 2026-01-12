/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'geoportail.wallonie.be',
      },
      {
        protocol: 'https',
        hostname: 'www.geopunt.be',
      },
    ],
  },
};

module.exports = nextConfig;
