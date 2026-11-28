const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("open", !isExpanded);
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" },
);
sections.forEach((section) => sectionObserver.observe(section));

const searchInput = document.querySelector("#book-search");
const bookCards = [...document.querySelectorAll(".book-card")];
const filterButtons = document.querySelectorAll(".filter-button");
const emptyState = document.querySelector("#empty-state");
const resultsCount = document.querySelector("#results-count");
let selectedCategory = "all";

function filterBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleBooks = 0;

  bookCards.forEach((card) => {
    const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const matchesSearch = card.dataset.title.toLowerCase().includes(searchTerm);
    const isVisible = matchesCategory && matchesSearch;
    card.hidden = !isVisible;
    if (isVisible) visibleBooks += 1;
  });

  emptyState.hidden = visibleBooks > 0;
  resultsCount.textContent = `${visibleBooks} ${visibleBooks === 1 ? "book" : "books"}`;
}

searchInput.addEventListener("input", filterBooks);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    filterBooks();
  });
});

document.querySelectorAll("[data-category-link]").forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.categoryLink;
    const filterButton = [...filterButtons].find((item) => item.dataset.category === category);
    filterButton.click();
    document.querySelector("#books").scrollIntoView({ behavior: "smooth" });
  });
});

const cartCount = document.querySelector("#cart-count");
let cartItems = 0;

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = cartItems;
    button.innerHTML = "Added <span aria-hidden=\"true\">✓</span>";
    button.setAttribute("aria-label", `${button.closest(".book-card").dataset.title} added to cart`);
    window.setTimeout(() => {
      button.innerHTML = "Add to cart <span aria-hidden=\"true\">+</span>";
      button.setAttribute("aria-label", `Add ${button.closest(".book-card").dataset.title} to cart`);
    }, 1400);
  });
});

const contactForm = document.querySelector("#contact-form");
const emailInput = document.querySelector("#email");
const formFeedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formFeedback.textContent = "";

  if (!contactForm.reportValidity()) return;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
    emailInput.setCustomValidity("Please enter a valid email address.");
    emailInput.reportValidity();
    emailInput.addEventListener("input", () => emailInput.setCustomValidity(""), { once: true });
    return;
  }

  formFeedback.textContent = "Thanks! Your message is valid, but this demo doesn't send messages yet.";
});

filterBooks();
document.querySelector("#year").textContent = new Date().getFullYear();
