const FILES = {
  universal: "app-universal-release.apk",
  arm64: "app-arm64-v8a-release.apk",
  arm32: "app-armeabi-v7a-release.apk"
};

const RELEASES_API =
  "https://api.github.com/repos/XPANGWAN/Marco-RX6/releases?per_page=20";

export async function onRequest(context) {
  const variant = context.params.variant;
  const fileName = FILES[variant];

  if (!fileName) {
    return new Response("Unknown download variant", {
      status: 404,
      headers: { "Cache-Control": "no-store" }
    });
  }

  try {
    const releaseResponse = await fetch(RELEASES_API, {
      cache: "no-store",
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "MARCO-RX6-Website"
      }
    });

    if (!releaseResponse.ok) {
      return new Response("Release information is temporarily unavailable", {
        status: 503,
        headers: { "Cache-Control": "no-store" }
      });
    }

    const releases = await releaseResponse.json();
    const release = Array.isArray(releases)
      ? releases.find(item => !item.draft && !item.prerelease && item.tag_name)
      : null;

    if (!release) {
      return new Response("No stable release is available", {
        status: 503,
        headers: { "Cache-Control": "no-store" }
      });
    }

    const asset = (Array.isArray(release.assets) ? release.assets : [])
      .find(item => item.name === fileName);

    if (!asset || !asset.browser_download_url) {
      return new Response("This APK variant is not available in the latest stable release", {
        status: 503,
        headers: { "Cache-Control": "no-store" }
      });
    }

    return new Response(null, {
      status: 302,
      headers: {
        Location: asset.browser_download_url,
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        "CDN-Cache-Control": "no-store",
        "Cloudflare-CDN-Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (_) {
    return new Response("The APK download could not be started", {
      status: 502,
      headers: { "Cache-Control": "no-store" }
    });
  }
}
