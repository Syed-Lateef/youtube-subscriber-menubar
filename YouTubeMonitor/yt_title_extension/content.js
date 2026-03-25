(() => {
  const existing = document.getElementById("__yt_title_bridge_inject__");
  if (existing) existing.remove();

  const s = document.createElement("script");
  s.id = "__yt_title_bridge_inject__";
  s.src = chrome.runtime.getURL("page.js");
  (document.head || document.documentElement).appendChild(s);
  s.remove();
})();