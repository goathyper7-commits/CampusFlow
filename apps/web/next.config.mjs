import withPWAInit from 'next-pwa';

const rawTunnelUrl =
  process.env.NEXT_PUBLIC_API_URL ||
  'https://librarian-accessible-achieve-way.trycloudflare.com';

const apiUrl = rawTunnelUrl.trim().replace(/\/+$/, '');
const apiHostname = (() => {
  try {
    return new URL(apiUrl).hostname;
  } catch {
    return 'librarian-accessible-achieve-way.trycloudflare.com';
  }
})();

const withPWA = withPWAInit({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
  register: true,
  skipWaiting: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Tambahkan package internal monorepo jika diperlukan, contoh: ['ui']
  transpilePackages: [],

  env: {
    NEXT_PUBLIC_API_URL: apiUrl,
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: apiHostname,
        pathname: '/**',
      },
    ],
  },
};

export default withPWA(nextConfig);
