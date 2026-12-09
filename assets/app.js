const products = window.PRODUCTS || [];
const affiliateTag = "shivazon09-21";

function amazonLink(term) {
  return "https://www.amazon.in/s?k=" + encodeURIComponent(term) +
         "&tag=" + affiliateTag;
}

function renderProducts(list) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = list.map(p => `
    <article class="product-card">
      <a class="product-visual" href="product.html?id=${p.id}">
        <span>${p.icon}</span>
      </a>
      <div class="product-info">
        <small>${p.category}</small>
        <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <p>${p.description}</p>
        <a class="details-btn" href="product.html?id=${p.id}">View Details</a>
      </div>
    </article>
  `).join("");
  const count = document.getElementById("count");
  if (count) count.textContent = list.length + " products";
  const empty = document.getElementById("empty");
  if (empty) empty.hidden = list.length !== 0;
}

function setupHome() {
  if (!document.getElementById("product-grid")) return;
  let category = "all";
  const search = document.getElementById("search");

  function update() {
    const term = (search.value || "").toLowerCase();
    const list = products.filter(p =>
      (category === "all" || p.category === category) &&
      (p.name.toLowerCase().includes(term) ||
       p.description.toLowerCase().includes(term))
    );
    renderProducts(list);
  }

  search.addEventListener("input", update);
  document.querySelectorAll("[data-category]").forEach(btn => {
    btn.addEventListener("click", () => {
      category = btn.dataset.category;
      update();
      document.getElementById("products").scrollIntoView({behavior:"smooth"});
    });
  });
  update();
}

function setupDetail() {
  const root = document.getElementById("product-detail");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const p = products.find(item => item.id === id);

  if (!p) {
    root.innerHTML = '<h1>Product not found</h1><a href="index.html">Back to products</a>';
    return;
  }

  document.title = p.name + " | URL36 Kitchen";
  root.innerHTML = `
    <a href="index.html">← Back to products</a>
    <div class="detail-card">
      <div class="detail-visual">${p.icon}</div>
      <div>
        <p class="eyebrow">${p.category}</p>
        <h1>${p.name}</h1>
        <p>${p.description}</p>
        <h2>What to check before buying</h2>
        <ul>${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
        <a class="primary-btn" href="${amazonLink(p.search)}" target="_blank" rel="sponsored nofollow noopener">Buy Now on Amazon</a>
        <p class="disclosure">This is an affiliate link. We may earn a commission from qualifying purchases.</p>
      </div>
    </div>
  `;
}

setupHome();
setupDetail();
