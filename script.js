
// ==========================================
// SPORTPULSE - WEBSITE INTERACTIONS
// ==========================================

// Demo articles - replace with verified news before publishing.
const articles = {
  story1: {
    category: "Cricket",
    title: "The Future of International Cricket",
    description: "A look at the changing landscape of international cricket.",
    meta: "SportPulse Editorial · Demo article",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200",
    body: [
      "International cricket continues to evolve, with teams adapting their strategies and developing new talent.",
      "The sport's global audience is changing how cricket is played, watched and discussed. This demonstration article will be replaced with original, verified reporting."
    ]
  },
  story2: {
    category: "Football",
    title: "The Global Football Landscape",
    description: "How football continues to connect fans around the world.",
    meta: "SportPulse Editorial · Demo article",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200",
    body: [
      "Football remains one of the world's most followed sports, bringing together supporters across countries and cultures.",
      "From domestic leagues to international competitions, the game continues to create stories that matter to millions of fans."
    ]
  },
  story3: {
    category: "Cricket",
    title: "Young Talent Shaping Modern Cricket",
    description: "The next generation is bringing fresh energy to the game.",
    meta: "SportPulse Editorial · Demo article",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1200",
    body: [
      "Young cricketers are making their mark through skill, discipline and fresh approaches to the game.",
      "This demo story explores the importance of developing the next generation of international cricket talent."
    ]
  },
  story4: {
    category: "Football",
    title: "Football's Ever-Growing Global Audience",
    description: "Exploring the worldwide passion for the beautiful game.",
    meta: "SportPulse Editorial · Demo article",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1200",
    body: [
      "Football's worldwide popularity continues to bring supporters together through clubs, national teams and major competitions.",
      "This demonstration article highlights the global reach of the sport."
    ]
  }
};

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ==========================================
// NEWS CATEGORY FILTERS
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");
const newsCards = document.querySelectorAll(".news-card");
const emptyMessage = document.getElementById("emptyMessage");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    let visibleCount = 0;

    newsCards.forEach(card => {
      const category = card.dataset.category;

      const shouldShow =
        selectedCategory === "all" ||
        category === selectedCategory;

      card.hidden = !shouldShow;

      if (shouldShow) visibleCount++;
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount !== 0;
    }
  });
});

// ==========================================
// ARTICLE MODAL
// ==========================================

const articleModal = document.getElementById("articleModal");
const modalClose = document.getElementById("modalClose");

const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalMeta = document.getElementById("modalMeta");
const modalImage = document.getElementById("modalImage");
const modalBody = document.getElementById("modalBody");

let previousBodyOverflow = "";

function openArticle(articleId) {
  const article = articles[articleId];

  if (!article || !articleModal) return;

  if (modalCategory) modalCategory.textContent = article.category;
  if (modalTitle) modalTitle.textContent = article.title;
  if (modalDescription) modalDescription.textContent = article.description;
  if (modalMeta) modalMeta.textContent = article.meta;

  if (modalImage) {
    modalImage.src = article.image;
    modalImage.alt = article.title;
  }

  if (modalBody) {
    modalBody.replaceChildren();

    article.body.forEach(paragraph => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      modalBody.appendChild(p);
    });
  }

  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  articleModal.classList.add("open");
  articleModal.setAttribute("aria-hidden", "false");
}

function closeArticle() {
  if (!articleModal) return;

  articleModal.classList.remove("open");
  articleModal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = previousBodyOverflow;
}

// Open article when an image or title link is clicked.
document.querySelectorAll(".article-link[data-article]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openArticle(link.dataset.article);
  });
});

// Close button.
if (modalClose) {
  modalClose.addEventListener("click", closeArticle);
}

// Close when clicking the modal background.
if (articleModal) {
  articleModal.addEventListener("click", event => {
    if (event.target === articleModal) {
      closeArticle();
    }
  });
}

// Close with Escape key.
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeArticle();
  }
});

// ==========================================
// AUTOMATIC COPYRIGHT YEAR
// ==========================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// ==========================================
// SPORTPULSE READY
// ==========================================

console.log("SportPulse website loaded successfully.");
