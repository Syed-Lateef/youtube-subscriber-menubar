(() => {
  if (!location.href.includes("explore_type=SUBSCRIBERS")) return;

  let lastTitle = null;

  function formatGain(gain) {
    return gain >= 0 ? `+${gain}` : `${gain}`;
  }

  function computeTitle() {
    const el = document.querySelector("yta-cumulative-subscribers-chart");
    if (!el || !el.tableData) return null;

    const dates = el.tableData.dimensionColumns?.[0]?.values;
    const totals = el.tableData.metricColumns?.[0]?.values;
    if (!dates || !totals || totals.length < 2) return null;

    const n = totals.length;
    const currentTotal = totals[n - 1];
    const midnightTotal = totals[n - 2];
    const todayGained = currentTotal - midnightTotal;

    return `${currentTotal} (${formatGain(todayGained)})`;
  }

  function applyTitle() {
    try {
      const newTitle = computeTitle();
      if (!newTitle) return;
      document.title = newTitle;
      lastTitle = newTitle;
    } catch (e) {
      // ignore
    }
  }

  const titleObserver = new MutationObserver(() => {
    if (lastTitle && document.title !== lastTitle) {
      document.title = lastTitle;
    }
  });

  function start() {
    applyTitle();
    setInterval(applyTitle, 3000);

    const titleEl = document.querySelector("title");
    if (titleEl) {
      titleObserver.observe(titleEl, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }

    const bodyObserver = new MutationObserver(() => {
      applyTitle();
    });

    bodyObserver.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();