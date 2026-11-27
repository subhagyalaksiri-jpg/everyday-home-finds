// Everyday Home Finds — loads products.json and renders cards
async function loadProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  try {
    const res = await fetch('products.json');
    const data = await res.json();
    window.ALL_PRODUCTS = data.products || [];
    renderProducts(window.ALL_PRODUCTS);
    setupFilters();
  } catch (e) {
    grid.innerHTML = '<p>Products are loading soon. Please try refreshing the page.</p>';
  }
}
function cardHTML(p) {
  return '<article class="card" data-room="' + p.room + '">' +
    '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
    '<div class="card-body"><span class="tag">' + p.room + '</span>' +
    '<h3>' + p.name + '</h3><p>' + p.description + '</p>' +
    '<p class="price">' + p.price + '</p>' +
    '<a class="btn" href="/go/' + p.id + '" target="_blank" rel="sponsored nofollow noopener">Check Price on Amazon</a></div></article>';
}
function renderProducts(list) {
  const grid = document.getElementById('product-grid');
  if (!list.length) { grid.innerHTML = '<p>No finds in this room yet.</p>'; return; }
  grid.innerHTML = list.map(cardHTML).join('');
}
function setupFilters() {
  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      const room = btn.getAttribute('data-filter');
      if (room === 'All') renderProducts(window.ALL_PRODUCTS);
      else renderProducts(window.ALL_PRODUCTS.filter(function (p) { return p.room === room; }));
    });
  });
}
document.addEventListener('DOMContentLoaded', loadProducts);
