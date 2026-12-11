export type DownloadMode = "apk" | "play_store" | "coming_soon";

export interface SiteConfig {
  brandName: string;
  tagline: string;
  supportingMessage: string;
  siteUrl: string;
  download: {
    mode: DownloadMode;
    playStoreUrl: string;
    apkDownloadUrl: string;
    version: string;
    releaseDate: string;
    fileSize: string;
    sha256: string;
    packageId: string;
  };
  contact: {
    supportEmail: string;
    merchantContactUrl: string;
  };
  social: {
    instagramUrl: string;
    youtubeUrl: string;
  };
  legal: {
    entityName: string;
    registeredAddress: string;
    grievanceOfficerName: string;
    lastUpdated: string;
  };
}

function normalizeDownloadMode(raw: string | undefined): DownloadMode {
  const clean = (raw || "").trim().toLowerCase();
  if (clean === "play_store" || clean === "apk" || clean === "coming_soon") {
    return clean;
  }
  return "apk";
}

function cleanEnvUrl(raw: string | undefined): string {
  const trimmed = (raw || "").trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("/") || trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return "";
}

function resolveSiteUrl(): string {
  const explicit = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/+$/, "");
  if (explicit) return explicit;
  const vercelProd = (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "").trim();
  if (vercelProd) return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  const vercelUrl = (process.env.NEXT_PUBLIC_VERCEL_URL || process.env.VERCEL_URL || "").trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  return "http://localhost:3000";
}

export const siteConfig: SiteConfig = {
  brandName: "BazaarGo",
  tagline: "Everything Nearby. One App.",
  supportingMessage: "Shop. Eat. Book. More.",
  siteUrl: resolveSiteUrl(),
  download: {
    mode: normalizeDownloadMode(process.env.NEXT_PUBLIC_APP_DOWNLOAD_MODE),
    playStoreUrl: cleanEnvUrl(process.env.NEXT_PUBLIC_PLAY_STORE_URL),
    apkDownloadUrl: cleanEnvUrl(process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL) || "/downloads/BaazarGo.apk",
    version: (process.env.NEXT_PUBLIC_APP_VERSION || "1.0").trim(),
    releaseDate: (process.env.NEXT_PUBLIC_APP_RELEASE_DATE || "2026-12-11").trim(),
    fileSize: (process.env.NEXT_PUBLIC_APK_SIZE || "30.2 MB").trim(),
    sha256: (
      process.env.NEXT_PUBLIC_APK_SHA256 ||
      "A9B9112615EEDF078F9ADC21C3AC9FCAEC48646916098C90DF6A54F69412FF5A"
    ).trim(),
    packageId: (process.env.NEXT_PUBLIC_ANDROID_PACKAGE_ID || "com.aistudio.bazaargo.mkrzqp").trim(),
  },
  contact: {
    supportEmail: (process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "").trim(),
    merchantContactUrl: cleanEnvUrl(process.env.NEXT_PUBLIC_MERCHANT_CONTACT_URL) || "/partner",
  },
  social: {
    instagramUrl: cleanEnvUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    youtubeUrl: cleanEnvUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL),
  },
  legal: {
    entityName:
      (process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME || "").trim() ||
      "[LEGAL_ENTITY_NAME — configure via NEXT_PUBLIC_LEGAL_ENTITY_NAME]",
    registeredAddress:
      (process.env.NEXT_PUBLIC_LEGAL_REGISTERED_ADDRESS || "").trim() ||
      "[REGISTERED_OFFICE_ADDRESS — configure via NEXT_PUBLIC_LEGAL_REGISTERED_ADDRESS]",
    grievanceOfficerName:
      (process.env.NEXT_PUBLIC_GRIEVANCE_OFFICER_NAME || "").trim() ||
      "[GRIEVANCE_OFFICER_NAME — configure via NEXT_PUBLIC_GRIEVANCE_OFFICER_NAME]",
    lastUpdated: "December 11, 2026",
  },
};

export function resolveActiveDownloadDestination(): {
  isAvailable: boolean;
  mode: DownloadMode;
  url: string;
  buttonLabel: string;
  isDirectApk: boolean;
  fullShareUrl: string;
} {
  const { mode, playStoreUrl, apkDownloadUrl } = siteConfig.download;

  if (mode === "play_store") {
    if (playStoreUrl) {
      return {
        isAvailable: true,
        mode: "play_store",
        url: playStoreUrl,
        buttonLabel: "Get on Google Play",
        isDirectApk: false,
        fullShareUrl: playStoreUrl,
      };
    }
    return {
      isAvailable: false,
      mode: "coming_soon",
      url: "/download",
      buttonLabel: "Android Release Coming Soon",
      isDirectApk: false,
      fullShareUrl: "",
    };
  }

  if (mode === "apk" && apkDownloadUrl) {
    const fullShareUrl = apkDownloadUrl.startsWith("http")
      ? apkDownloadUrl
      : `${siteConfig.siteUrl}${apkDownloadUrl.startsWith("/") ? "" : "/"}${apkDownloadUrl}`;
    return {
      isAvailable: true,
      mode: "apk",
      url: apkDownloadUrl,
      buttonLabel: "Download BazaarGo for Android",
      isDirectApk: true,
      fullShareUrl,
    };
  }

  return {
    isAvailable: false,
    mode: "coming_soon",
    url: "/download",
    buttonLabel: "Coming Soon on Android",
    isDirectApk: false,
    fullShareUrl: "",
  };
}
