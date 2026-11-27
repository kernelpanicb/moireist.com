const products = {
  "red-one": {
    name: "Tie-Front Maxi",
    material: "",
    price: "₺3.890",
    color: "Red",
    swatch: "#a40020",
    image: "assets/red-one/on.jpeg",
    sideImage: "assets/red-one/yan.jpeg",
    backImage: "assets/red-one/arka.jpeg",
    alt: "Red long-sleeved maxi dress",
    description: "A long dress with a tie at the waist.",
    details: "High neck and long sleeves."
  },
  "red-two": {
    name: "Sash Mini",
    material: "",
    price: "₺4.590",
    color: "Red",
    swatch: "#a40020",
    image: "assets/red-two/on.webp",
    sideImage: "assets/red-two/yan.webp",
    backImage: "assets/red-two/arka.webp",
    alt: "Red long-sleeved mini dress",
    description: "A mini dress with a long sash.",
    details: "High neck, long sleeves, and gathered front."
  },
  "navy-one": {
    name: "Draped Maxi",
    material: "",
    price: "₺4.890",
    color: "Navy",
    swatch: "#10172e",
    image: "assets/navy-one/on.webp",
    sideImage: "assets/navy-one/yan.webp",
    backImage: "assets/navy-one/arka.webp",
    alt: "Navy maxi dress",
    description: "A long dress with draped shoulders.",
    details: "High neck and gathered waist."
  },
  "navy-two": {
    name: "Pinstripe Maxi",
    material: "",
    price: "₺6.290",
    color: "Navy",
    swatch: "#10172e",
    image: "assets/navy-two/on.webp",
    sideImage: "assets/navy-two/yan.webp",
    backImage: "assets/navy-two/arka.webp",
    alt: "Navy pinstripe maxi dress",
    description: "A fitted, off-the-shoulder dress.",
    details: "Maxi length and sweetheart neckline."
  },
  "navy-third": {
    name: "Pinstripe Mini",
    material: "",
    price: "₺5.790",
    color: "Navy",
    swatch: "#10172e",
    image: "assets/navy-third/on.webp",
    sideImage: "assets/navy-third/yan.webp",
    backImage: "assets/navy-third/arka.webp",
    alt: "Navy pinstripe mini dress",
    description: "A pinstripe mini dress with a front cutout.",
    details: "High neck, long sleeves, and an angled hem."
  },
  "mix1": {
    name: "Draped Mini",
    material: "",
    price: "₺3.290",
    description: "A collared mini dress with a gathered skirt.",
    details: "Long sleeves and a wrap front.",
    variants: [
      { color: "Beige", swatch: "#d7ad8c", image: "assets/mix1/barka.webp", backImage: "assets/mix1/bon.webp", alt: "Beige draped mini dress" },
      { color: "Red", swatch: "#a40020", image: "assets/mix1/rarka.webp", backImage: "assets/mix1/ron.webp", alt: "Red draped mini dress" }
    ]
  },
  "mix2": {
    name: "Halter Maxi",
    material: "",
    price: "₺5.290",
    description: "A long halter dress with an open back.",
    details: "Gathered fabric and a back zip.",
    variants: [
      { color: "Black", swatch: "#161616", image: "assets/mix2/on.webp", sideImage: "assets/mix2/yan.webp", backImage: "assets/mix2/arka.webp", alt: "Black ruched halter maxi dress" },
      { color: "Burgundy", swatch: "#650019", image: "assets/mix2/onk.webp", sideImage: "assets/mix2/yank.webp", backImage: "assets/mix2/arkak.webp", alt: "Burgundy ruched halter maxi dress" }
    ]
  }
};

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function setImage(selector, src, alt) {
  const image = document.querySelector(selector);
  if (!image) return;
  image.src = src;
  image.alt = alt;
}

function renderProduct(product) {
  if (orderFallback) orderFallback.hidden = true;
  const tr = window.siteLanguage?.translate || (text => text);
  const isTurkish = window.siteLanguage?.current() === "tr";
  document.title = `Moiré | ${tr(product.name)}`;
  setText("[data-product-name]", tr(product.name));
  setText("[data-product-material]", product.material);
  setText("[data-product-price]", product.price);
  setText("[data-product-color]", tr(product.color));
  setText("[data-product-description]", tr(product.description));
  setText("[data-product-details]", tr(product.details));
  setImage("[data-product-image]", product.image, `${tr(product.alt)}, ${isTurkish ? "önden görünüm" : "front view"}`);
  const sideImage = document.querySelector("[data-product-detail-image]");
  if (sideImage && !product.sideImage) sideImage.parentElement.hidden = true;
  if (product.sideImage) setImage("[data-product-detail-image]", product.sideImage, `${tr(product.alt)}, ${isTurkish ? "yandan görünüm" : "side view"}`);
  setImage("[data-product-crop-image]", product.backImage, `${tr(product.alt)}, ${isTurkish ? "arkadan görünüm" : "back view"}`);

  const swatch = document.querySelector("[data-product-swatch]");
  if (swatch) {
    swatch.style.background = product.swatch;
    swatch.setAttribute("aria-label", `${tr("Selected color")}: ${tr(product.color)}`);
  }
}

const orderFallback = document.querySelector("[data-order-fallback]");
const params = new URLSearchParams(window.location.search);
const productSlug = params.get("product") || "red-one";
const product = products[productSlug] || products["red-one"];
let selectedVariant = 0;

function selectVariant(index) {
  selectedVariant = index;
  const variant = product.variants?.[index];
  renderProduct({ ...product, ...variant });
  if (product.variants) {
    const tr = window.siteLanguage?.translate || (text => text);
    document.querySelectorAll("[data-product-swatch]").forEach((swatch, i) => {
      swatch.style.background = product.variants[i].swatch;
      swatch.setAttribute("aria-label", tr(product.variants[i].color));
      swatch.setAttribute("aria-pressed", String(i === index));
    });
  }
}

if (product.variants) {
  const swatches = document.querySelectorAll("[data-product-swatch]");
  swatches.forEach((swatch, index) => {
    swatch.hidden = false;
    swatch.disabled = false;
    swatch.addEventListener("click", () => selectVariant(index));
  });
}
selectVariant(0);
window.addEventListener?.("languagechange", () => selectVariant(selectedVariant));

const orderForm = document.querySelector("[data-instagram-order]");
if (orderForm) {
  const messageBox = document.querySelector("#instagram-message");
  orderForm.addEventListener("change", () => { orderFallback.hidden = true; });
  orderForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const size = orderForm.elements.size.value;
    const color = product.variants?.[selectedVariant]?.color || product.color;
    const tr = window.siteLanguage?.translate || (text => ({ Red: "Kırmızı", Navy: "Lacivert", Beige: "Bej", Black: "Siyah", Burgundy: "Bordo" })[text] || text);
    const isEnglish = window.siteLanguage?.current() === "en";
    const message = isEnglish
      ? `Hello, I'd like to ask about this dress.\nProduct: ${product.name}\nSize: ${size}\nColor: ${color}\nPrice: ${product.price}`
      : `Merhaba, bu elbise hakkında bilgi almak istiyorum.\nÜrün: ${tr(product.name)}\nBeden: ${size}\nRenk: ${tr(color)}\nFiyat: ${product.price}`;

    try {
      await navigator.clipboard.writeText(message);
    } catch {
      messageBox.value = message;
      orderFallback.hidden = false;
      messageBox.focus();
      messageBox.select();
      return;
    }
    window.alert(isEnglish ? "Product details copied. Paste them into Instagram and send your message." : "Ürün bilgileri kopyalandı. Instagram açılınca mesaj alanına yapıştırıp gönderebilirsiniz.");
    window.location.assign(orderForm.action);
  });
}
