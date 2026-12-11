import {
  APP_REPO_OWNER,
  APP_REPO_NAME,
  LATEST_VERSION,
  RELEASES_LATEST_URL,
} from "@/lib/site-config";

const GITHUB_LATEST_API = `https://api.github.com/repos/${APP_REPO_OWNER}/${APP_REPO_NAME}/releases/latest`;
const GITHUB_RELEASES_API = `https://api.github.com/repos/${APP_REPO_OWNER}/${APP_REPO_NAME}/releases?per_page=10`;

interface MinimalAsset {
  name?: string;
  browser_download_url?: string;
}

interface MinimalRelease {
  tag_name?: string;
  name?: string | null;
  draft?: boolean;
  prerelease?: boolean;
  published_at?: string;
  html_url?: string;
  assets?: MinimalAsset[];
}

export interface ApkSummary {
  version: string;
  downloadUrl: string;
  hasApk: boolean;
}

function pickApkUrl(assets?: MinimalAsset[]): string | null {
  if (!Array.isArray(assets) || assets.length === 0) return null;
  const apk = assets.find(
    (a) =>
      typeof a.name === "string" &&
      a.name.toLowerCase().endsWith(".apk") &&
      typeof a.browser_download_url === "string" &&
      a.browser_download_url.length > 0
  );
  return apk?.browser_download_url || null;
}

/**
 * Resolves the latest Ryno Music APK release from ikykalok/Ryno-App for SSR/ISR.
 * Handles 404 (no releases yet) and network/offline errors cleanly without throwing.
 */
export async function getLatestApkSummary(): Promise<ApkSummary> {
  const fallback: ApkSummary = {
    version: LATEST_VERSION,
    downloadUrl: RELEASES_LATEST_URL,
    hasApk: false,
  };

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "Ryno-Music-Web/2.0",
    };

    const token = process.env.GH_RELEASE_TOKEN || process.env.GITHUB_TOKEN;
    if (token) {
      headers.Authorization = `token ${token}`;
    }

    const latestRes = await fetch(GITHUB_LATEST_API, {
      headers,
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3500),
    });

    if (latestRes.ok) {
      const release = (await latestRes.json()) as MinimalRelease;
      const apkUrl = pickApkUrl(release.assets);
      if (apkUrl) {
        return {
          version: release.tag_name || release.name || LATEST_VERSION,
          downloadUrl: apkUrl,
          hasApk: true,
        };
      }
    }

    const listRes = await fetch(GITHUB_RELEASES_API, {
      headers,
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3500),
    });

    if (!listRes.ok) return fallback;

    const list = (await listRes.json()) as MinimalRelease[];
    if (!Array.isArray(list) || list.length === 0) return fallback;

    const nonDraft = list.filter((r) => !r.draft);
    const stable = nonDraft.filter((r) => !r.prerelease);
    const candidates = stable.length > 0 ? stable : nonDraft;

    for (const rel of candidates) {
      const apkUrl = pickApkUrl(rel.assets);
      if (apkUrl) {
        return {
          version: rel.tag_name || rel.name || LATEST_VERSION,
          downloadUrl: apkUrl,
          hasApk: true,
        };
      }
    }

    return fallback;
  } catch {
    return fallback;
  }
}
