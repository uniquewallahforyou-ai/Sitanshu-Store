(function () {
  var S = window.STORE, P = window.PRODUCTS || [];
  var $ = function (s) { return document.querySelector(s); };
  var st = { cat: "All", q: "", store: "All" };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var cats = $("#cats"), grid = $("#grid"), sel = $("#cat-select"), storeSel = $("#store"), q = $("#q");

  cats.innerHTML = [{ name: "All", icon: "🛍️" }].concat(S.categories).map(function (c) {
    return '<button type="button" class="cat" aria-pressed="' + (c.name === "All") + '" data-c="' + esc(c.name) + '"><span aria-hidden="true">' + c.icon + "</span><b>" + esc(c.name === "All" ? "All products" : c.name) + "</b></button>";
  }).join("");
  sel.innerHTML = '<option value="All">All categories</option>' + S.categories.map(function (c) { return "<option>" + esc(c.name) + "</option>"; }).join("");
  var stores = P.map(function (p) { return p.store; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; });
  storeSel.innerHTML = '<option value="All">All stores</option>' + stores.map(function (s) { return "<option>" + esc(s) + "</option>"; }).join("");

  function card(p) {
    var media = p.embed ? '<div class="emb">' + p.embed + "</div>"
      : '<a class="img" href="' + esc(p.link) + '" target="_blank" rel="sponsored nofollow noopener"><img src="' + esc(p.image || "images/placeholder.svg") + '" alt="' + esc(p.title) + '" loading="lazy" width="400" height="300"></a>';
    var btn = p.link ? '<a class="buy" href="' + esc(p.link) + '" target="_blank" rel="sponsored nofollow noopener">View on ' + esc(p.store || "store") + "</a>" : "";
    return '<article class="card">' + media + '<div class="body"><span class="badge">' + esc(p.store) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.note) + "</p>" +
      (p.price ? '<p class="price">' + esc(p.price) + "</p>" : "") + btn + "</div></article>";
  }

  function render() {
    var term = st.q.trim().toLowerCase();
    var list = P.filter(function (p) {
      return (st.cat === "All" || p.category === st.cat) && (st.store === "All" || p.store === st.store) &&
        (!term || (p.title + " " + p.note + " " + p.category + " " + p.store).toLowerCase().indexOf(term) > -1);
    });
    $("#count").textContent = list.length + (list.length === 1 ? " product" : " products");
    grid.innerHTML = list.length ? list.map(card).join("") :
      '<div class="empty"><p>No products match your search. Try another category or clear the filters.</p><button type="button" id="clear">Clear filters</button></div>';
    $("#ld").textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "ItemList", name: "Top picks at " + S.name,
      itemListElement: list.map(function (p, i) { return { "@type": "ListItem", position: i + 1, name: p.title, url: p.link }; })
    });
    var c = $("#clear"); if (c) c.onclick = function () { set({ cat: "All", q: "", store: "All" }); };
    Array.prototype.forEach.call(cats.children, function (b) { b.setAttribute("aria-pressed", b.dataset.c === st.cat); });
  }

  function set(o) {
    for (var k in o) st[k] = o[k];
    sel.value = st.cat; storeSel.value = st.store; q.value = st.q; render();
  }

  cats.addEventListener("click", function (e) { var b = e.target.closest(".cat"); if (b) { set({ cat: b.dataset.c }); $("#picks").scrollIntoView({ behavior: "smooth" }); } });
  sel.onchange = function () { set({ cat: sel.value }); };
  storeSel.onchange = function () { set({ store: storeSel.value }); };
  q.oninput = function () { st.q = q.value; render(); };
  $("#search").onsubmit = function (e) { e.preventDefault(); st.q = q.value; render(); $("#picks").scrollIntoView({ behavior: "smooth" }); };
  $("#yr").textContent = new Date().getFullYear();
  set({ q: new URLSearchParams(location.search).get("q") || "" });
})();
