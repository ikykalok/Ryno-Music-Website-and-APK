import { NextResponse } from "next/server";

export const revalidate = 300; // ISR cache for 5 minutes

const REPO_OWNER = "ikykalok";
const REPO_NAME = "Ryno-App";
const GITHUB_LATEST_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`;
const GITHUB_RELEASES_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases?per_page=10`;
const DEFAULT_RELEASES_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases`;

export interface ReleaseAsset {
  id?: number;
  name?: string;
  size?: number;
  download_count?: number;
  browser_download_url?: string;
  content_type?: string;
}

export interface GithubReleaseItem {
  id?: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  html_url: string;
  assets?: ReleaseAsset[];
}

export interface LatestApkPayload {
  hasApk: boolean;
  version: string;
  tag: string;
  name: string;
  fileName: string | null;
  fileSize: string | null;
  publishedAt: string | null;
  releaseUrl: string;
  releasesUrl: string;
  downloadUrl: string;
  apk: {
    name: string;
    size: number;
    formattedSize: string;
    downloadCount: number;
    downloadUrl: string;
  } | null;
  cached?: boolean;
  timestamp?: number;
}

let lastSuccessfulRelease: LatestApkPayload | null = null;

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return "—";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function findApkAsset(assets: ReleaseAsset[] = []): ReleaseAsset | null {
  if (!Array.isArray(assets) || assets.length === 0) return null;
  const apkAssets = assets.filter(
    (a) =>
      typeof a.name === "string" &&
      a.name.toLowerCase().endsWith(".apk") &&
      typeof a.browser_download_url === "string" &&
      a.browser_download_url.length > 0
  );
  if (apkAssets.length === 0) return null;
  return (
    apkAssets.find((a) => a.name?.toLowerCase().includes("ryno")) || apkAssets[0]
  );
}

function buildFallbackPayload(): LatestApkPayload {
  return {
    hasApk: false,
    version: "Latest",
    tag: "Latest",
    name: "Ryno Music",
    fileName: null,
    fileSize: null,
    publishedAt: null,
    releaseUrl: DEFAULT_RELEASES_URL,
    releasesUrl: DEFAULT_RELEASES_URL,
    downloadUrl: DEFAULT_RELEASES_URL,
    apk: null,
    timestamp: Date.now(),
  };
}

function buildSuccessPayload(
  release: GithubReleaseItem,
  asset: ReleaseAsset
): LatestApkPayload {
  const version = release.tag_name || release.name || "Latest";
  const fileName = asset.name || `Ryno-Music-${version}.apk`;
  const formattedSize = formatFileSize(asset.size);
  const downloadUrl = asset.browser_download_url || release.html_url || DEFAULT_RELEASES_URL;

  return {
    hasApk: true,
    version,
    tag: version,
    name: release.name || `Ryno Music ${version}`,
    fileName,
    fileSize: formattedSize,
    publishedAt: release.published_at || null,
    releaseUrl: release.html_url || DEFAULT_RELEASES_URL,
    releasesUrl: DEFAULT_RELEASES_URL,
    downloadUrl,
    apk: {
      name: fileName,
      size: asset.size || 0,
      formattedSize,
      downloadCount: asset.download_count || 0,
      downloadUrl,
    },
    cached: false,
    timestamp: Date.now(),
  };
}

const RESPONSE_HEADERS = {
  "Cache-Control": "s-maxage=300, stale-while-revalidate=600",
};

export async function GET() {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "Ryno-Music-Web/2.0",
    };

    const token = process.env.GH_RELEASE_TOKEN || process.env.GITHUB_TOKEN;
    if (token) {
      headers.Authorization = `token ${token}`;
    }

    // 1. Try /releases/latest first
    const latestRes = await fetch(GITHUB_LATEST_API, {
      headers,
      next: { revalidate: 300 },
    });

    if (latestRes.ok) {
      const release = (await latestRes.json()) as GithubReleaseItem;
      const asset = findApkAsset(release.assets);
      if (asset) {
        const payload = buildSuccessPayload(release, asset);
        lastSuccessfulRelease = payload;
        return NextResponse.json(payload, { headers: RESPONSE_HEADERS });
      }
    }

    // 2. Fallback to /releases list (handles pre-releases or latest without APK)
    const listRes = await fetch(GITHUB_RELEASES_API, {
      headers,
      next: { revalidate: 300 },
    });

    if (listRes.ok) {
      const releases = (await listRes.json()) as GithubReleaseItem[];
      if (Array.isArray(releases)) {
        const published = releases
          .filter((r) => !r.draft)
          .sort(
            (a, b) =>
              new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
          );

        for (const rel of published) {
          const asset = findApkAsset(rel.assets);
          if (asset) {
            const payload = buildSuccessPayload(rel, asset);
            lastSuccessfulRelease = payload;
            return NextResponse.json(payload, { headers: RESPONSE_HEADERS });
          }
        }
      }
    }

    // 3. Graceful empty-repo / no-release-yet fallback (HTTP 200, zero console errors)
    if (lastSuccessfulRelease) {
      return NextResponse.json(
        { ...lastSuccessfulRelease, cached: true },
        { headers: RESPONSE_HEADERS }
      );
    }

    return NextResponse.json(buildFallbackPayload(), { headers: RESPONSE_HEADERS });
  } catch {
    if (lastSuccessfulRelease) {
      return NextResponse.json(
        { ...lastSuccessfulRelease, cached: true },
        { headers: RESPONSE_HEADERS }
      );
    }
    return NextResponse.json(buildFallbackPayload(), { headers: RESPONSE_HEADERS });
  }
}
