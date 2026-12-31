// Teks Besar + status offline + daftar service worker (PWA)
(function () {
  var LARGE_KEY = "dum10122-large-text";
  var root = document.documentElement;
  var btn = document.getElementById("btn-large-text");

  function applyLarge(on) {
    root.classList.toggle("large-text", on);
    if (btn) {
      btn.setAttribute("aria-pressed", String(on));
      btn.textContent = on ? "Aa Kecil" : "Aa Besar";
    }
  }

  applyLarge(localStorage.getItem(LARGE_KEY) === "1");
  if (btn) {
    btn.addEventListener("click", function () {
      var on = !root.classList.contains("large-text");
      localStorage.setItem(LARGE_KEY, on ? "1" : "0");
      applyLarge(on);
    });
  }

  var badge = document.getElementById("offline-badge");
  function refreshBadge() {
    if (badge) badge.hidden = navigator.onLine;
  }
  window.addEventListener("online", refreshBadge);
  window.addEventListener("offline", refreshBadge);
  refreshBadge();

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
