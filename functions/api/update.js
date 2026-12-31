const RELEASES_API = "https://api.github.com/repos/XPANGWAN/MARCO-RX6-RELEASES/releases?per_page=20";
const DOWNLOAD_PAGE = "https://marcorx6app.dpdns.org/#download";
const VARIANTS = {
  universal: "app-universal-release.apk",
  arm64: "app-arm64-v8a-release.apk",
  arm32: "app-armeabi-v7a-release.apk"
};

async function fetchLatestStableRelease() {
  const response = await fetch(RELEASES_API, {
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "MARCO-RX6-Website"
    }
  });
  if (!response.ok) throw new Error("GitHub release lookup failed: " + response.status);
  const releases = await response.json();
  if (!Array.isArray(releases)) throw new Error("Invalid GitHub releases response");
  const release = releases.find(item => !item.draft && !item.prerelease && item.tag_name);
  if (!release) throw new Error("No stable release is available");
  return release;
}

function noCacheHeaders() {
  return {
    "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
    "CDN-Cache-Control": "no-store",
    "Cloudflare-CDN-Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  };
}

export async function onRequest() {
  try {
    const release = await fetchLatestStableRelease();
    const versionName = String(release.tag_name).replace(/^[vV]/, "");
    const notes = String(release.body || "");
    const codeMatch = notes.match(/(?:version\s*code|رمز\s*الإصدار)\D{0,40}(\d+)/i);
    const versionCode = codeMatch ? Number.parseInt(codeMatch[1], 10) : null;
    const assets = (Array.isArray(release.assets) ? release.assets : []).map(asset => ({
      name: asset.name,
      size: asset.size,
      contentType: asset.content_type || null,
      downloadUrl: asset.browser_download_url || null,
      state: asset.state || null
    }));
    const downloads = Object.fromEntries(Object.entries(VARIANTS).map(([variant, fileName]) => {
      const asset = assets.find(item => item.name === fileName && item.state === "uploaded" && item.downloadUrl);
      return [variant, asset ? asset.downloadUrl : null];
    }));

    return Response.json({
      versionName,
      versionCode,
      tagName: release.tag_name,
      mandatory: true,
      releaseNotes: notes,
      releaseUrl: release.html_url || null,
      downloadPageUrl: DOWNLOAD_PAGE,
      publishedAt: release.published_at || null,
      assets,
      downloads
    }, { headers: noCacheHeaders() });
  } catch (error) {
    return Response.json({
      error: "Unable to read the latest stable release",
      message: error instanceof Error ? error.message : "Unknown error"
    }, { status: 503, headers: noCacheHeaders() });
  }
}
