// app.config.ts (в корне enatega-multivendor-app)
export default {
  expo: {
    name: "DelivX",
    slug: "delivx",
    version: "1.0.0",
    scheme: "delivx",
    description: "DelivX – мультивендорная доставка для Армении",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "automatic",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "cover",
      backgroundColor: "#ffffff"
    },
    assetBundlePatterns: ["**/*"],
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.delivx.app",
      entitlements: {
        "aps-environment": "development"  // для push на iOS
      },
      infoPlist: {
        NSLocationWhenInUseUsageDescription: "Allow DelivX to use location for delivery.",
        NSUserTrackingUsageDescription: "Allow tracking for personalized ads.",
        UIBackgroundModes: ["remote-notification"]
      },
      config: {
        // Google Maps fallback (если нужен)
        googleMapsApiKey: "YOUR_GOOGLE_KEY"
      }
    },
    android: {
      package: "com.delivx.app",
      versionCode: 1,
      config: {
        // Google Maps fallback
        googleMaps: {
          apiKey: "YOUR_GOOGLE_KEY"
        }
      },
      permissions: ["ACCESS_FINE_LOCATION", "ACCESS_COARSE_LOCATION", "FOREGROUND_SERVICE"]
    },
    plugins: [
      "expo-notifications",
      "expo-location",
      "expo-font",
      "expo-localization",
      "expo-web-browser",
      "expo-updates"
    ],
    extra: {
      eas: {
        projectId: "3c266d7b-e76c-47ba-8bea-2eb8b15a1cfa"
      }
    },
    runtimeVersion: {
      policy: "sdkVersion"
    },
    updates: {
      url: "https://u.expo.dev/3c266d7b-e76c-47ba-8bea-2eb8b15a1cfa"
    }
  }
};