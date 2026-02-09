import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.myapp',
  appName: 'My App',
  webDir: 'out', // Next.js 빌드 폴더 (변경될 수 있음)

  server: {
    // 개발 환경: 로컬 서버 연결
    url: process.env.CAPACITOR_SERVER_URL || 'http://localhost:3000',
    cleartext: true, // HTTP 허용 (개발용)

    // 프로덕션: 실제 서버 URL
    // url: 'https://yourapp.com',
  },

  // 플러그인 설정
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#ffffff",
    },
  },
};

export default config;
