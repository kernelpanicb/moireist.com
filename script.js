const toggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    menu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  menu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }
  });
}

function matchesSearch(text, query) {
  const normalize = value => value.toLocaleLowerCase("tr").replaceAll("ı", "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const normalized = normalize(text);
  return normalize(query.trim()).split(/\s+/).filter(Boolean).every(term => normalized.includes(term));
}

const searchDialog = document.querySelector("[data-search-dialog]");
if (searchDialog) {
  const searchInput = searchDialog.querySelector("[data-product-search]");
  const results = searchDialog.querySelector("[data-search-results]");
  const heading = searchDialog.querySelector("[data-search-heading]");
  const emptyMessage = searchDialog.querySelector("[data-search-empty]");
  const errorMessage = searchDialog.querySelector("[data-search-error]");
  let products;

  function renderSearch() {
    if (!products) return;
    const tr = window.siteLanguage;
    const matches = products.filter(item => matchesSearch(`${item.name} ${tr.turkish(item.name)} ${item.keywords}`, searchInput.value));
    heading.textContent = searchInput.value.trim() ? tr.translate("Search results") : tr.translate("Products");
    results.replaceChildren(...matches.map(item => {
      const link = document.createElement("a");
      link.href = item.href;
      link.textContent = tr.translate(item.name);
      return link;
    }));
    emptyMessage.hidden = matches.length > 0;
  }

  async function loadProducts() {
    if (products) return;
    errorMessage.hidden = true;
    try {
      let source = document;
      if (!document.querySelector(".product-card")) {
        const response = await fetch("index.html");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        source = new DOMParser().parseFromString(await response.text(), "text/html");
      }
      const cards = [...source.querySelectorAll(".product-card")];
      if (!cards.length) throw new Error("Product list is empty");
      products = cards.map(card => {
        const name = card.querySelector(".product-meta span");
        return { name: window.siteLanguage.original(name), href: card.querySelector("a").getAttribute("href"), keywords: card.dataset.search || "" };
      });
      renderSearch();
    } catch (error) {
      console.error("Unable to load products for search:", error);
      errorMessage.hidden = false;
    }
  }

  function openSearch() {
    if (!searchDialog.open) searchDialog.showModal();
    searchInput.focus();
    loadProducts();
  }

  document.querySelectorAll("[data-search-open]").forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    openSearch();
  }));
  if (window.location.hash === "#product-search") openSearch();
  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#product-search") openSearch();
  });
  searchDialog.querySelector("[data-search-close]").addEventListener("click", () => searchDialog.close());
  searchDialog.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      searchDialog.close();
    }
  });
  searchDialog.addEventListener("click", event => {
    if (event.target === searchDialog) searchDialog.close();
  });
  searchInput.addEventListener("input", renderSearch);
  window.addEventListener("languagechange", renderSearch);
}
