import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SSR/SSG 활성화 (웹 SEO를 위해)
  // Capacitor는 서버 모드로 연결

  // 이미지 최적화는 Vercel/서버 배포 시 자동 작동
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
