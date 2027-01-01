const FILES = {
  universal: "app-universal-release.apk",
  arm64: "app-arm64-v8a-release.apk",
  arm32: "app-armeabi-v7a-release.apk"
};
const RELEASES_APIS = [
  "https://api.github.com/repos/XPANGWAN/MARCO-RX6-RELEASES/releases?per_page=20",
  "https://api.github.com/repos/XPANGWAN/Marco-RX6/releases?per_page=20"
];

function errorResponse(message, status) {
  return new Response(message, {
    status,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      "CDN-Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
}

export async function onRequest(context) {
  const variant = String(context.params.variant || "").toLowerCase();
  const fileName = FILES[variant];
  if (!fileName) return errorResponse("Unknown APK variant. Use universal, arm64, or arm32.", 404);
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    return errorResponse("Method not allowed", 405);
  }

  try {
    let release = null;
    let asset = null;
    for (const apiUrl of RELEASES_APIS) {
      const response = await fetch(apiUrl, {
        cache: "no-store",
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "MARCO-RX6-Website"
        }
      });
      if (!response.ok) continue;
      const releases = await response.json();
      const candidate = Array.isArray(releases)
        ? releases.find(item => !item.draft && !item.prerelease && item.tag_name)
        : null;
      // Fall back only when the new release repository has no stable release.
      // If its latest release exists but lacks this ABI, do not silently serve an older APK.
      if (!candidate) continue;
      release = candidate;
      asset = (Array.isArray(release.assets) ? release.assets : []).find(item =>
        item.name === fileName && item.state === "uploaded" &&
        typeof item.browser_download_url === "string" &&
        (
          item.browser_download_url.startsWith("https://github.com/XPANGWAN/MARCO-RX6-RELEASES/releases/download/") ||
          item.browser_download_url.startsWith("https://github.com/XPANGWAN/Marco-RX6/releases/download/")
        )
      );
      break;
    }
    if (!release) return errorResponse("No stable MARCO RX6 release is available.", 503);
    if (!asset) return errorResponse("APK variant " + variant + " is missing from release " + release.tag_name + ".", 404);

    // Stream the APK through the official download host instead of returning a
    // redirect. Android DownloadManager can then resume interrupted downloads
    // against this stable URL without handling GitHub's multi-hop asset redirect.
    const upstreamHeaders = {
      Accept: "application/vnd.android.package-archive",
      "User-Agent": "MARCO-RX6-Download"
    };
    const range = context.request.headers.get("Range");
    if (range) upstreamHeaders.Range = range;
    const upstream = await fetch(asset.browser_download_url, {
      method: context.request.method,
      headers: upstreamHeaders,
      redirect: "follow"
    });
    if (!upstream.ok && upstream.status !== 206) {
      return errorResponse("GitHub APK host returned HTTP " + upstream.status + ".", 502);
    }

    const headers = new Headers({
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      "CDN-Cache-Control": "no-store",
      "Cloudflare-CDN-Cache-Control": "no-store",
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Disposition": 'attachment; filename="' + fileName + '"',
      "Accept-Ranges": upstream.headers.get("accept-ranges") || "bytes",
      "X-Content-Type-Options": "nosniff"
    });
    for (const name of ["content-length", "content-range"]) {
      const value = upstream.headers.get(name);
      if (value) headers.set(name, value);
    }
    return new Response(context.request.method === "HEAD" ? null : upstream.body, {
      status: upstream.status,
      headers
    });
  } catch (error) {
    return errorResponse("The APK download could not be started: " +
      (error instanceof Error ? error.message : "Unknown error"), 502);
  }
}
