const checkoutLinks = {
  drink: {
    morango: [
      { title: "Compre 1", duration: "Tratamento para 1 mês", installment: "R$ 24,66", cash: "R$ 209,90", href: "https://pay.hest.com.br/529a2b99-ec25-4c3b-ad20-cbc682bb7312", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/velmo-black-011000-min.webp" },
      { title: "Compre 2 leve 3", duration: "Tratamento para 3 meses", installment: "R$ 34,45", cash: "R$ 335,70", href: "https://pay.hest.com.br/c8485c3c-d33e-495f-b5b5-c40d6eb50dfc", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/volmo-black-3-potes_11000-min.webp", featured: true },
      { title: "Compre 3 leve 5", duration: "Tratamento para 5 meses", installment: "R$ 47,28", cash: "R$ 461,50", href: "https://pay.hest.com.br/eb437289-0f1e-4f08-920f-61f391afbb57", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/volmo-black-5-potes1000-min.webp" },
      { title: "Compre 8 leve 12", duration: "Tratamento para 1 ano", installment: "R$ 87,11", cash: "R$ 851,80", href: "https://pay.hest.com.br/6d1e2916-8d45-4be5-88f4-4186966c58bb", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/12-meses-1000-min.webp" }
    ],
    tangerina: [
      { title: "Compre 1", duration: "Tratamento para 1 mês", installment: "R$ 24,66", cash: "R$ 209,90", href: "https://pay.hest.com.br/4ab6b453-f981-4d14-a35e-e9437b989955", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/velmo-black-011000-min.webp" },
      { title: "Compre 2 leve 3", duration: "Tratamento para 3 meses", installment: "R$ 34,45", cash: "R$ 335,70", href: "https://pay.hest.com.br/876e4c75-017c-483f-a260-7fbd6be1c1e1", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/volmo-black-3-potes_11000-min.webp", featured: true },
      { title: "Compre 3 leve 5", duration: "Tratamento para 5 meses", installment: "R$ 47,28", cash: "R$ 461,50", href: "https://pay.hest.com.br/1b1aef13-9ca5-4675-bfe7-b38d4985c94c", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/volmo-black-5-potes1000-min.webp" },
      { title: "Compre 8 leve 12", duration: "Tratamento para 1 ano", installment: "R$ 87,11", cash: "R$ 851,80", href: "https://pay.hest.com.br/3e85375a-ba89-4843-b76e-ed25d4c0aa96", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/12-meses-1000-min.webp" }
    ]
  },
  caps: [
    { title: "Compre 1 leve 2", duration: "Tratamento para 2 meses", installment: "R$ 23,34", cash: "R$ 197,00", href: "https://pay.hest.com.br/d65326d0-64ae-49f6-8c1b-c58159901b8c", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/525551000-min.webp" },
    { title: "Compre 2 leve 3", duration: "Tratamento para 3 meses", installment: "R$ 30,50", cash: "R$ 297,00", href: "https://pay.hest.com.br/a43d3c87-d73c-400d-b37c-d47ebd559b53", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/858551000-min.webp", featured: true },
    { title: "Compre 3 leve 5", duration: "Tratamento para 5 meses", installment: "R$ 40,70", cash: "R$ 397,00", href: "https://pay.hest.com.br/42f2ffb7-1676-47e1-aa07-eba532b20e03", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/45457771000-min-1.webp" },
    { title: "Compre 8 leve 12", duration: "Tratamento para 1 ano", installment: "R$ 71,31", cash: "R$ 697,00", href: "https://pay.hest.com.br/57f5ae83-d2c0-406a-9730-e1207f6ac10e", image: "https://velmoblackoficial.com.br/wp-content/uploads/2026/04/12-potes1000-min.webp" }
  ],
  combo: [
    { title: "1 Morango + 1 Tangerina", href: "https://pay.hest.com.br/298b56a7-7a99-4087-83b5-18e4e7ce8029", image: "https://api.hest.com.br/products/20260415203332161.png" },
    { title: "1 Morango + 1 Cápsulas", href: "https://pay.hest.com.br/fe904347-fda8-4ea3-9664-002079306445", image: "https://api.hest.com.br/products/20260415214225490.png" },
    { title: "1 Tangerina + 1 Cápsulas", href: "https://pay.hest.com.br/b63d4546-e3bc-4e8c-8bee-600084694c03", image: "https://api.hest.com.br/products/20260415214358318.png" },
    { title: "2 Morango + 2 Tangerina", href: "https://pay.hest.com.br/1681e773-348d-40be-ac89-d91102779d37", image: "https://api.hest.com.br/products/20260415214535715.png" },
    { title: "2 Morango + 2 Cápsulas", href: "https://pay.hest.com.br/949b85df-723d-4399-b09e-2085a07509dd", image: "https://api.hest.com.br/products/20260415214747263.png" },
    { title: "2 Tangerina + 2 Cápsulas", href: "https://pay.hest.com.br/4a6ebe27-82b3-43b8-ba7b-4bdab5a95e15", image: "https://api.hest.com.br/products/20260415214957768.png" },
    { title: "3 Morango + 3 Tangerina", href: "https://pay.hest.com.br/9a1bb23f-1289-40d8-80be-438620ae7931", image: "https://api.hest.com.br/products/20260415215240671.png" },
    { title: "3 Morango + 3 Cápsulas", href: "https://pay.hest.com.br/64efb395-85b0-41db-b2ab-a5564a78ce69", image: "https://api.hest.com.br/products/20260415215350403.png" },
    { title: "3 Tangerina + 3 Cápsulas", href: "https://pay.hest.com.br/ff778324-7284-4315-b9a0-2ea29c7b5e4b", image: "https://api.hest.com.br/products/20260415215500956.png" },
    { title: "6 Morango + 6 Tangerina", href: "https://pay.hest.com.br/e35d7745-adda-4721-8350-1c4f959b62d1", image: "https://api.hest.com.br/products/20260415215756176.png" },
    { title: "6 Morango + 6 Cápsulas", href: "https://pay.hest.com.br/c56c6890-5625-46af-9c2c-c85a07589987", image: "https://api.hest.com.br/products/20260415215851863.png" },
    { title: "6 Tangerina + 6 Cápsulas", href: "https://pay.hest.com.br/ccedb657-aa92-4cef-9e43-58846d5638bc", image: "https://api.hest.com.br/products/20260415215951643.png" }
  ]
};

const officialCheckoutArchive = [
  "https://pay.hest.com.br/187df79b-ed19-4efa-91af-009b02d43ded",
  "https://pay.hest.com.br/84df7054-f38d-4f16-8755-dbf76fc5b0fb",
  "https://pay.hest.com.br/cdc23579-48b4-4637-98d0-02e6f25b566a",
  "https://pay.hest.com.br/911a8bcf-a1fb-4cb7-b564-79823b67ad47",
  "https://pay.hest.com.br/1b301059-9994-4557-9bfc-91d150b4bef2",
  "https://pay.hest.com.br/544d7a6c-9776-4564-beff-beb5cdff3a11",
  "https://pay.hest.com.br/bbe2157a-fada-4840-bee8-0ed5e2a5c293",
  "https://pay.hest.com.br/6c97c291-b3f1-4b6d-a372-4775c2efdd4d",
  "https://pay.hest.com.br/6669bdf5-e7fe-4e00-8ec5-578b5d4e8abf"
];

window.officialCheckoutArchive = officialCheckoutArchive;

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const flavorButtons = document.querySelectorAll(".flavor");
let activeFlavor = "morango";

function handleHeader() {
  header.classList.toggle("scrolled", window.scrollY > 12);
}

if (header) {
  window.addEventListener("scroll", handleHeader, { passive: true });
  handleHeader();
}

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.tab;
    document.querySelectorAll(".tab-button").forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-selected", String(item === button));
    });
    document.querySelectorAll(".product-panel").forEach((panel) => {
      const active = panel.dataset.panel === target;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });
  });
});

function offerTemplate(offer, kind, index) {
  const label = kind === "drink" ? `Drink ${activeFlavor}` : "Cápsulas";
  return `
    <article class="offer-card combo-card reveal ${offer.featured ? "featured" : ""}">
      ${offer.featured ? '<span class="badge">Destaque comercial</span>' : ""}
      <div class="offer-media"><img src="${offer.image}" alt="${label} - ${offer.title}"></div>
      <h4>${offer.title}</h4>
      <div class="price">
        <small>12x de</small>
        <strong>${offer.installment}</strong>
        <p class="cash">ou ${offer.cash} à vista</p>
      </div>
      <a class="button primary checkout-link" href="${offer.href}" target="_blank" rel="noopener" data-checkout="${kind}-${index}">Comprar agora</a>
      <span class="freight">Frete grátis</span>
    </article>
  `;
}

function comboTemplate(offer, index) {
  return `
    <article class="offer-card combo-card reveal">
      <div class="offer-media"><img src="${offer.image}" alt="${offer.title}"></div>
      <h4>${offer.title}</h4>
      <a class="button primary checkout-link" href="${offer.href}" target="_blank" rel="noopener" data-checkout="combo-${index}">Comprar agora</a>
      <span class="freight">Frete grátis</span>
    </article>
  `;
}

function groupedOffersTemplate(offers, kind) {
  if (!offers.some((offer) => offer.group)) {
    return `<div class="combo-grid single-row">${offers.map((offer, index) => offerTemplate(offer, kind, index)).join("")}</div>`;
  }
  const groups = [...new Set(offers.map((offer) => offer.group))];
  return groups.map((group) => `
    <div class="combo-treatment reveal">
      <div class="combo-divider"><span>${group}</span></div>
      <div class="combo-grid">
        ${offers.filter((offer) => offer.group === group).map((offer, index) => offerTemplate(offer, kind, index)).join("")}
      </div>
    </div>
  `).join("");
}

function renderOffers() {
  const drinkTarget = document.querySelector('[data-offers="drink"]');
  const capsTarget = document.querySelector('[data-offers="caps"]');
  const comboTarget = document.querySelector('[data-offers="combo"]');
  if (drinkTarget) {
    drinkTarget.innerHTML = groupedOffersTemplate(checkoutLinks.drink[activeFlavor], "drink");
  }
  if (capsTarget) {
    capsTarget.innerHTML = `<div class="combo-grid single-row">${checkoutLinks.caps.map((offer, index) => offerTemplate(offer, "caps", index)).join("")}</div>`;
  }
  if (comboTarget) {
    comboTarget.innerHTML = `<div class="combo-grid">${checkoutLinks.combo.map((offer, index) => comboTemplate(offer, index)).join("")}</div>`;
  }
  observeReveals();
}
flavorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFlavor = button.dataset.flavor;
    flavorButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-checked", String(active));
    });
    renderOffers();
  });
});

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((faq) => {
      faq.classList.remove("open");
      faq.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

const lightbox = document.querySelector("[data-lightbox]");
const lightboxTitle = document.querySelector("[data-lightbox-title]");
const lightboxClose = document.querySelector("[data-lightbox-close]");

if (lightbox) {
  document.querySelectorAll("[data-gallery]").forEach((button) => {
    button.addEventListener("click", () => {
      lightboxTitle.textContent = button.dataset.gallery;
      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", () => lightbox.close());
  }
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

let revealObserver;
function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.visible)").forEach((item) => revealObserver.observe(item));
}

renderOffers();
observeReveals();
