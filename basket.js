// Shared basket used by every page. Items are stored in the browser's localStorage.
(function () {
  var KEY = "gs_basket";

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function count() {
    return read().reduce(function (n, i) { return n + i.qty; }, 0);
  }
  function paint() {
    var n = count();
    document.querySelectorAll(".basket b").forEach(function (b) { b.textContent = n; });
    document.querySelectorAll(".basket").forEach(function (a) {
      a.setAttribute("aria-label", "Basket, " + n + (n === 1 ? " item" : " items"));
    });
  }
  function write(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    paint();
  }

  window.Basket = {
    items: read,
    count: count,
    add: function (p) {
      var items = read();
      var found = items.filter(function (i) { return i.name === p.name; })[0];
      if (found) found.qty = Math.min(99, found.qty + 1);
      else items.push({ id: p.id, name: p.name, brand: p.brand, price: p.price, img: p.img, qty: 1 });
      write(items);
    },
    setQty: function (name, qty) {
      var items = read();
      items.forEach(function (i) { if (i.name === name) i.qty = Math.max(1, Math.min(99, qty)); });
      write(items);
    },
    remove: function (name) {
      write(read().filter(function (i) { return i.name !== name; }));
    },
    clear: function () { write([]); },
    paint: paint
  };

  // Safety net: any basket icon (even an old <button> version) opens the basket page.
  document.querySelectorAll(".basket").forEach(function (el) {
    if (el.tagName !== "A") el.addEventListener("click", function () { location.href = "basket.html"; });
  });

  paint();
})();
