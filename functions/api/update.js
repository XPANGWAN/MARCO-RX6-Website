const RELEASES_API = "https://api.github.com/repos/XPANGWAN/Marco-RX6/releases?per_page=20";
const DOWNLOAD_PAGE = "https://marcorx6app.dpdns.org/#download";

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

export async function onRequest() {
  try {
    const release = await fetchLatestStableRelease();
    const versionName = String(release.tag_name).replace(/^[vV]/, "");
    const notes = String(release.body || "");
    const codeMatch = notes.match(/(?:version code|رمز الإصدار).*?(\\d+)/i);
    const versionCode = codeMatch ? Number.parseInt(codeMatch[1], 10) : null;

    return Response.json({
      versionName,
      versionCode,
      mandatory: true,
      releaseNotes: notes,
      html_url: release.html_url || null,
      downloadPageUrl: DOWNLOAD_PAGE,
      publishedAt: release.published_at || null,
      assets: (Array.isArray(release.assets) ? release.assets : []).map(asset => ({ name: asset.name, size: asset.size })),
      variants: [
        { id: "universal", fileName: "app-universal-release.apk" },
        { id: "arm64", fileName: "app-arm64-v8a-release.apk" },
        { id: "arm32", fileName: "app-armeabi-v7a-release.apk" }
      ]
    }, {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        "CDN-Cache-Control": "no-store",
        "Cloudflare-CDN-Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (_) {
    return Response.json({ error: "Unable to read the latest stable release" }, {
      status: 503,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        "CDN-Cache-Control": "no-store",
        "Cloudflare-CDN-Cache-Control": "no-store"
      }
    });
  }
}
