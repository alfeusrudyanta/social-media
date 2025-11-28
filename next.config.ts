import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'blogger-api-889893107835.asia-southeast2.run.app',
        port: '',
        pathname: '/storage/**',
      },
      {
        protocol: 'https',
        hostname: 'blogger-api-889893107835.asia-southeast2.run.app',
        port: '',
        pathname: '/uploads/**',
      },
    ],
  },
};

export default nextConfig;
