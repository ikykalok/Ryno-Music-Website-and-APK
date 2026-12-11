import { NextResponse } from "next/server";

export const revalidate = 300;

const REPO_OWNER = "ikykalok";
const REPO_NAME = "Ryno-App";
const GITHUB_LATEST_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`;
const GITHUB_RELEASES_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases?per_page=10`;
const RELEASES_PAGE_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases`;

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
  body: string | null;
  publishedAt: string | null;
  releaseUrl: string;
  releasesUrl: string;
  htmlUrl: string;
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

function formatBytesToMb(bytes?: number): string | null {
  if (!bytes || bytes <= 0) return null;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function emptyFallbackPayload(): LatestApkPayload {
  return {
    hasApk: false,
    version: "Latest",
    tag: "Latest",
    name: "Ryno Music",
    fileName: null,
    fileSize: null,
    body: null,
    publishedAt: null,
    releaseUrl: RELEASES_PAGE_URL,
    releasesUrl: RELEASES_PAGE_URL,
    htmlUrl: RELEASES_PAGE_URL,
    downloadUrl: RELEASES_PAGE_URL,
    apk: null,
    cached: false,
    timestamp: Date.now(),
  };
}

function findBestApkAsset(assets: ReleaseAsset[], tagName: string): ReleaseAsset | null {
  if (!Array.isArray(assets) || assets.length === 0) return null;

  const cleanVersion = tagName.replace(/^[vV]\.?/, "").trim();
  const apkAssets = assets.filter(
    (a) =>
      typeof a.name === "string" &&
      a.name.toLowerCase().endsWith(".apk") &&
      typeof a.browser_download_url === "string" &&
      a.browser_download_url.length > 0
  );

  if (apkAssets.length === 0) return null;

  if (cleanVersion) {
    const escVer = cleanVersion.replace(/\./g, "\\.");
    const exactPatterns = [
      new RegExp(`^ryno\\s*music\\s*v\\.?${escVer}\\.apk$`, "i"),
      new RegExp(`^ryno[._-]music[._-]v\\.?${escVer}\\.apk$`, "i"),
    ];
    for (const pattern of exactPatterns) {
      const matched = apkAssets.find((a) => a.name && pattern.test(a.name));
      if (matched) return matched;
    }

    const brandedVersionMatch = apkAssets.find(
      (a) =>
        a.name &&
        a.name.toLowerCase().includes("ryno") &&
        a.name.includes(cleanVersion)
    );
    if (brandedVersionMatch) return brandedVersionMatch;

    const versionMatch = apkAssets.find((a) => a.name && a.name.includes(cleanVersion));
    if (versionMatch) return versionMatch;
  }

  const rynoApk = apkAssets.find((a) => a.name && a.name.toLowerCase().includes("ryno"));
  if (rynoApk) return rynoApk;

  return apkAssets[0];
}

function buildPayloadFromRelease(release: GithubReleaseItem, apkAsset: ReleaseAsset | null): LatestApkPayload {
  const version = release.tag_name || release.name || "Latest";
  const formattedSize = formatBytesToMb(apkAsset?.size) || "—";
  const downloadUrl =
    apkAsset?.browser_download_url || release.html_url || RELEASES_PAGE_URL;

  return {
    hasApk: Boolean(apkAsset?.browser_download_url),
    version,
    tag: version,
    name: release.name || `Ryno Music ${version}`,
    fileName: apkAsset?.name || null,
    fileSize: apkAsset ? formattedSize : null,
    body: release.body,
    publishedAt: release.published_at || null,
    releaseUrl: release.html_url || RELEASES_PAGE_URL,
    releasesUrl: RELEASES_PAGE_URL,
    htmlUrl: release.html_url || RELEASES_PAGE_URL,
    downloadUrl,
    apk: apkAsset
      ? {
          name: apkAsset.name || `Ryno Music ${version}.apk`,
          size: apkAsset.size || 0,
          formattedSize,
          downloadCount: apkAsset.download_count || 0,
          downloadUrl: apkAsset.browser_download_url || downloadUrl,
        }
      : null,
    cached: false,
    timestamp: Date.now(),
  };
}

function respondWithCacheHeaders(payload: LatestApkPayload) {
  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "s-maxage=300, stale-while-revalidate=600",
    },
  });
}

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
      const latestRelease = (await latestRes.json()) as GithubReleaseItem;
      const latestApk = findBestApkAsset(latestRelease.assets || [], latestRelease.tag_name);
      if (latestApk) {
        const payload = buildPayloadFromRelease(latestRelease, latestApk);
        lastSuccessfulRelease = payload;
        return respondWithCacheHeaders(payload);
      }
    }

    // 2. Fallback to /releases list (handles prereleases or latest release without APK yet)
    const listRes = await fetch(GITHUB_RELEASES_API, {
      headers,
      next: { revalidate: 300 },
    });

    if (!listRes.ok) {
      if (lastSuccessfulRelease) {
        return respondWithCacheHeaders({ ...lastSuccessfulRelease, cached: true });
      }
      return respondWithCacheHeaders(emptyFallbackPayload());
    }

    const data = await listRes.json();
    if (!Array.isArray(data) || data.length === 0) {
      if (lastSuccessfulRelease) {
        return respondWithCacheHeaders({ ...lastSuccessfulRelease, cached: true });
      }
      return respondWithCacheHeaders(emptyFallbackPayload());
    }

    const nonDraftReleases = (data as GithubReleaseItem[]).filter((r) => !r.draft);
    const stableReleases = nonDraftReleases.filter((r) => !r.prerelease);
    const candidates = stableReleases.length > 0 ? stableReleases : nonDraftReleases;

    if (candidates.length === 0) {
      return respondWithCacheHeaders(emptyFallbackPayload());
    }

    candidates.sort(
      (a, b) =>
        new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
    );

    for (const rel of candidates) {
      const apkAsset = findBestApkAsset(rel.assets || [], rel.tag_name);
      if (apkAsset) {
        const payload = buildPayloadFromRelease(rel, apkAsset);
        lastSuccessfulRelease = payload;
        return respondWithCacheHeaders(payload);
      }
    }

    // Release exists, no .apk asset attached yet
    const fallbackFromRelease = buildPayloadFromRelease(candidates[0], null);
    return respondWithCacheHeaders(fallbackFromRelease);
  } catch {
    if (lastSuccessfulRelease) {
      return respondWithCacheHeaders({ ...lastSuccessfulRelease, cached: true });
    }
    return respondWithCacheHeaders(emptyFallbackPayload());
  }
}
