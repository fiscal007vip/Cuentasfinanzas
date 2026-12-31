const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const searchButton = document.querySelector(".search-button");
const searchPanel = document.querySelector(".search-panel");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

if (searchButton && searchPanel) {
  searchButton.addEventListener("click", () => {
    const isOpen = searchPanel.classList.toggle("open");
    searchButton.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) searchPanel.querySelector("input")?.focus();
  });
}

document.querySelectorAll(".search-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = form.querySelector("input");
    if (input?.value.trim()) {
      showArticleSearch(input.value.trim());
      applyArticleSearch(input.value.trim());
      document.querySelector(".search-results")?.classList.add("open");
      document.querySelector(".recent-section")?.scrollIntoView({ behavior: "smooth" });
    }
  });
});

function applyArticleSearch(query) {
  const normalized = query.toLocaleLowerCase("es");
  const cards = document.querySelectorAll(".article-card");
  cards.forEach((card) => {
    card.hidden = !card.textContent.toLocaleLowerCase("es").includes(normalized);
  });
}

const searchQuery = new URLSearchParams(window.location.search).get("buscar");
if (searchQuery) {
  const searchInput = document.querySelector(".search-form input");
  if (searchInput) searchInput.value = searchQuery;
  applyArticleSearch(searchQuery);
}

let articleSearchIndex = [];

async function showArticleSearch(query) {
  if (!articleSearchIndex.length) {
    try {
      const response = await fetch("articulos.json");
      if (response.ok) articleSearchIndex = await response.json();
    } catch (error) {
      articleSearchIndex = [];
    }
  }

  const normalized = query.toLocaleLowerCase("es");
  const matches = articleSearchIndex
    .filter((article) => `${article.title} ${article.description} ${article.category}`.toLocaleLowerCase("es").includes(normalized))
    .slice(0, 20);
  const list = document.querySelector(".search-results-list");
  const label = document.querySelector("#search-results-label");
  if (!list || !label) return;
  label.textContent = matches.length
    ? `${matches.length} resultado${matches.length === 1 ? "" : "s"}`
    : "No se encontraron resultados";
  list.innerHTML = matches.map((article) =>
    `<li><a href="${article.url}">${article.title}</a></li>`
  ).join("");
}

const formatEuro = (value) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value);

function calculateCompoundValue(capital, monthly, annualTin, years) {
  const monthlyRate = annualTin / 12;
  const months = years * 12;
  const initialValue = capital * Math.pow(1 + monthlyRate, months);
  const monthlyValue = monthlyRate === 0
    ? monthly * months
    : monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  return { total: initialValue + monthlyValue, capitalContributed: capital + monthly * months };
}

function calculateLoanPayment(capital, annualTae, months) {
  const monthlyRate = Math.pow(1 + annualTae, 1 / 12) - 1;
  if (monthlyRate === 0) return capital / months;
  return capital * (monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);
}

document.querySelector("#compound-calculator")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const capital = Number(document.querySelector("#compound-capital").value);
  const monthly = Number(document.querySelector("#compound-monthly").value);
  const annualRate = Number(document.querySelector("#compound-rate").value) / 100;
  const years = Number(document.querySelector("#compound-years").value);
  const result = calculateCompoundValue(capital, monthly, annualRate, years);
  document.querySelector("#compound-result").textContent =
    `Valor estimado: ${formatEuro(result.total)}. Capital aportado: ${formatEuro(result.capitalContributed)}.`;
});

document.querySelector("#budget-calculator")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const income = Number(document.querySelector("#budget-income").value);
  document.querySelector("#budget-result").textContent =
    `Necesidades: ${formatEuro(income * 0.5)} · Deseos: ${formatEuro(income * 0.3)} · Ahorro/deuda: ${formatEuro(income * 0.2)}.`;
});

document.querySelector("#loan-calculator")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const capital = Number(document.querySelector("#loan-capital").value);
  const annualRate = Number(document.querySelector("#loan-rate").value) / 100;
  const months = Number(document.querySelector("#loan-months").value);
  const payment = calculateLoanPayment(capital, annualRate, months);
  document.querySelector("#loan-result").textContent =
    `Cuota mensual: ${formatEuro(payment)}. Total aproximado: ${formatEuro(payment * months)}.`;
});

document.querySelectorAll(".newsletter-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    if (button) {
      button.textContent = "¡Gracias!";
      button.disabled = true;
    }
  });
});
