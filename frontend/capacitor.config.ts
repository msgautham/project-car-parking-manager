import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.parkingmanager.app',
  appName: 'Parking Manager',
  webDir: 'dist',
  server: {
    // This allows the app to call a local HTTP Spring Boot server during development.
    cleartext: true,
  },
};

export default config;
