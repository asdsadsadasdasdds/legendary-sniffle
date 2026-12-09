// Highlights the current tab in the main nav on every page.
(function () {
  var here = location.pathname.split("/").pop() || "index.html";
  var q = new URLSearchParams(location.search);
  var TECH_CATS = ["headphones", "phones", "speakers", "watches", "headsets"];
  var TECH_BRANDS = ["apple", "samsung", "sony", "meta", "turtle beach"];
  var PC_BRANDS = ["pc", "logitech", "razer", "steelseries", "hyperx", "corsair"];
  var isPC = q.get("cat") === "pc" || PC_BRANDS.indexOf((q.get("brand") || "").toLowerCase()) > -1;
  var isToys = ["toys", "lego", "outdoor"].indexOf(q.get("cat")) > -1 || (q.get("brand") || "").toLowerCase() === "lego";
  var isTech = TECH_CATS.indexOf(q.get("cat")) > -1 || TECH_BRANDS.indexOf((q.get("brand") || "").toLowerCase()) > -1;

  document.querySelectorAll("nav.main a").forEach(function (a) {
    var u = new URL(a.getAttribute("href"), location.href);
    var file = u.pathname.split("/").pop();
    var on = file === here && u.search === location.search;
    if (here === "gaming.html" && isTech) on = file === "tech.html";
    if (here === "gaming.html" && isPC) on = file === "pc.html";
    if (here === "gaming.html" && isToys) on = file === "toys.html";
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
})();
