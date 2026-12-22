/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't advertise the framework in every response.
  poweredByHeader: false,
  // Load exceljs with Node's require instead of bundling it: its unzipper dependency has an
  // optional require('@aws-sdk/client-s3') that the bundler can't resolve and the app never uses.
  serverExternalPackages: ['exceljs'],
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }]
  }
};

module.exports = nextConfig;
