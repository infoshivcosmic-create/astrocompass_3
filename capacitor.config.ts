import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.shiv.astro.vastu',
  appName: 'Shiv Astro Vastu',
  webDir: 'out',
  server: {
    androidScheme: 'https'
  }
};

export default config;
