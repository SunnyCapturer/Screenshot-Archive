async function updateReleaseStats(repository, downloadSelector, showReleaseCount = false) {
  const downloads = document.querySelector(downloadSelector);
  const releases = document.querySelector("[data-release-count]");
  if (!downloads || (showReleaseCount && !releases)) return;

  const endpoint = `https://api.github.com/repos/${repository}/releases`;
  const pageSize = 100;
  const signal = AbortSignal.timeout(12000);
  let downloadCount = 0;
  const releaseIds = new Set();
  const assetIds = new Set();

  try {
    for (let page = 1; ; page++) {
      const response = await fetch(`${endpoint}?per_page=${pageSize}&page=${page}`, { signal });
      if (!response.ok) return;
      const entries = await response.json();
      if (!Array.isArray(entries)) return;

      for (const release of entries) {
        if (release.draft) continue;
        if (!Number.isSafeInteger(release.id) || !Array.isArray(release.assets)) return;
        releaseIds.add(release.id);

        for (const asset of release.assets) {
          if (!Number.isSafeInteger(asset.id) ||
              !Number.isSafeInteger(asset.download_count) || asset.download_count < 0) return;
          if (assetIds.has(asset.id)) continue;
          assetIds.add(asset.id);
          downloadCount += asset.download_count;
        }
      }

      if (entries.length < pageSize) break;
    }

    const format = new Intl.NumberFormat(document.documentElement.lang);
    downloads.textContent = format.format(downloadCount);
    downloads.removeAttribute("title");
    if (!showReleaseCount) return;
    releases.textContent = format.format(releaseIds.size);
    releases.hidden = false;
    document.querySelector("[data-release-label]").hidden = false;
    document.querySelector("[data-release-link]").hidden = true;
  } catch {
    // Keep the local snapshot and release-history link if GitHub is unavailable.
  }
}

updateReleaseStats("XMuli/SunnyCapturer", "[data-download-count]", true);
updateReleaseStats("mosuzo-studio/Shotera", "[data-shotera-downloads]");
