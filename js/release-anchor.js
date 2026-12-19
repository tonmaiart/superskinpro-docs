// A link to a version heading on the release notes page selects the tab holding it
// (and unfolds a collapsed block right after it), then scrolls to it.
(function () {
  function openFor(hash) {
    if (!hash || hash.length < 2) return;
    var h = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!h) return;
    var block = h.closest && h.closest(".tabbed-block");
    if (block) {
      var set = block.closest(".tabbed-set");
      var index = Array.prototype.indexOf.call(block.parentNode.children, block);
      var input = set && set.querySelectorAll(":scope > input")[index];
      if (input && !input.checked) {
        input.checked = true;
        h.scrollIntoView();
      }
    }
    var next = h.nextElementSibling;
    if (next && next.tagName === "DETAILS") next.open = true;
  }

  document.addEventListener("DOMContentLoaded", function () { openFor(location.hash); });
  window.addEventListener("hashchange", function () { openFor(location.hash); });
  // Clicking the link of the hash already in the URL fires no hashchange.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href*='#']");
    if (a && a.pathname === location.pathname) openFor(a.hash);
  });
})();
