// Studio Aula LP — 成長演出 + 文字サイズ切り替え
// JSなし・reduced-motion では CSS 側が完成形を表示する(演出は上乗せのみ)
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  // --- ビューに入ったら育つ(茎・葉・フェード) ---
  var targets = document.querySelectorAll(".spined, .reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-grown");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("is-grown"); });
  }

  // --- 文字サイズ切り替え(標準 / 大) ---
  var btn = document.getElementById("fontsize-btn");
  var KEY = "aula-fontsize-large";
  function apply(large) {
    if (large) {
      root.setAttribute("data-large", "");
    } else {
      root.removeAttribute("data-large");
    }
    if (btn) {
      btn.setAttribute("aria-pressed", String(large));
      btn.setAttribute("aria-label", large ? "文字サイズを標準に戻す" : "文字サイズを大きくする");
    }
  }
  var saved = false;
  try { saved = localStorage.getItem(KEY) === "1"; } catch (e) { /* private mode */ }
  apply(saved);
  if (btn) {
    btn.addEventListener("click", function () {
      var large = !root.hasAttribute("data-large");
      apply(large);
      try { localStorage.setItem(KEY, large ? "1" : "0"); } catch (e) { /* ignore */ }
    });
  }
})();
