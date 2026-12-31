const RELEASES_APIS = [
  "https://api.github.com/repos/XPANGWAN/MARCO-RX6-RELEASES/releases/latest",
  "https://api.github.com/repos/XPANGWAN/MARCO-RX6-RELEASES/releases?per_page=20"
];
const DOWNLOAD_PAGE = "https://marcorx6app.dpdns.org/#download";
const VARIANTS = {
  universal: "app-universal-release.apk",
  arm64: "app-arm64-v8a-release.apk",
  arm32: "app-armeabi-v7a-release.apk"
};

async function fetchLatestStableRelease(env = {}) {
  let lastError = "No stable release is available";
  for (const apiUrl of RELEASES_APIS) {
    try {
      const response = await fetch(apiUrl, {
        cache: "no-store",
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "MARCO-RX6-Website",
          ...(env.MARCO_RELEASES_TOKEN ? { Authorization: `Bearer ${env.MARCO_RELEASES_TOKEN}` } : {})
        }
      });
      if (!response.ok) {
        lastError = "GitHub release lookup failed: " + response.status;
        continue;
      }
      const payload = await response.json();
      const release = Array.isArray(payload)
        ? payload.find(item => !item.draft && !item.prerelease && item.tag_name)
        : payload;
      if (release && !release.draft && !release.prerelease && release.tag_name) return release;
      lastError = "No stable GitHub release was returned";
    } catch (error) {
      lastError = error instanceof Error ? error.message : "Unknown release lookup error";
    }
  }
  throw new Error(lastError);
}

function noCacheHeaders() {
  return {
    "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
    "CDN-Cache-Control": "no-store",
    "Cloudflare-CDN-Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  };
}

export async function onRequest({ env }) {
  try {
    const release = await fetchLatestStableRelease(env);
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
