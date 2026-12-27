const appReleases = "https://github.com/Mohan-gtihub/quoril/releases/download";
const fallback = {
  version: "1.1.11",
  href: "https://github.com/Mohan-gtihub/qouril-website/releases/download/windows-preview-1.1.11/Quoril-Setup-1.1.11-Workspace-Preview.exe",
  preview: true,
};

export async function getWindowsDownload() {
  try {
    const response = await fetch("https://api.github.com/repos/Mohan-gtihub/quoril/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return fallback;

    const release = await response.json();
    const version = /^v(\d+\.\d+\.\d+)$/.exec(release.tag_name)?.[1];
    if (!version || release.draft || release.prerelease || !Array.isArray(release.assets)) return fallback;

    const installer = `Quoril-Setup-${version}.exe`;
    const required = [installer, `${installer}.blockmap`, "latest.yml", "windows-release.json"];
    if (!required.every(name => release.assets.some((asset: { name: string; state: string }) => asset.name === name && asset.state === "uploaded"))) return fallback;

    return { version, href: `${appReleases}/v${version}/${installer}`, preview: false };
  } catch {
    // Keep a known download available during a GitHub outage or rate limit.
    return fallback;
  }
}
