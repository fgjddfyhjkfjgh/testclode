/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    // Exclure libsql du build côté client
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        '@libsql/client': false,
        '@prisma/adapter-libsql': false,
      };
    }

    // Ignorer les fichiers non-JS
    config.module.rules.push({
      test: /\.(md|txt)$/,
      use: 'ignore-loader',
    });

    config.module.rules.push({
      test: /\/LICENSE$/,
      use: 'ignore-loader',
    });

    return config;
  },
  serverExternalPackages: ['@prisma/client', '@prisma/adapter-libsql', '@libsql/client'],
}

module.exports = nextConfig
