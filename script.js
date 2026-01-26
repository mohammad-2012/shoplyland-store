// ================= DOM Elements =================

// Main header element
const header = document.getElementById("header");

// Logo container
const logo = document.querySelector(".logo");

// Logo icon element
const logoIcon = document.querySelector(".logo-icon");

// Mobile hamburger menu button
const hamburgerMenu = document.getElementById("hamburger-menu");

// Navigation menu container
const navMenu = document.getElementById("nav-menu");

// All navigation links
const navLinks = document.querySelectorAll(".nav-links .link");

// Shopping cart button
const cartBtn = document.querySelector(".cart-btn");

// Product counter text element
const productCounter = document.querySelector(".total-product-text");

// Amazing offer timer container
const amazingProposalTime = document.querySelector(".amazing-proposal-time");

// Timer text elements (hours, minutes, seconds)
const textTime = document.querySelectorAll(".text-time");

// Amazing offer main container
const amazingOfferDiv = document.querySelector(".amazing-offer-div");

// Images inside amazing offer section
const amazingOfferImages = document.querySelectorAll(".amazing-offer-div img");

// Loading spinner element
const loadingElement = document.querySelector(".loading-container");

// Container for amazing offer products
const amazingOfferProductsContainer = document.querySelector(
  "#amazing-offer-products"
);
// Main static part inside amazing offer container
const mainPart = amazingOfferDiv.querySelector(".the-main-part");

// Stock boxes elements
const stockBoxes = document.querySelectorAll(".stock-box");

// Body element
const body = document.body;

// Products grid container
const productsGrid = document.querySelector(".products-grid");

// Inventory status element
const inventoryStatus = document.querySelector("inventory-status");

// Clear filters button
const clearFiltersBtn = document.querySelector("#clear-filters");

// Categories list container
const categoriesList = document.querySelector(".categories-list");

// Single category item template
const categoryItem = document.querySelector(".category-item");

const minPriceForFilter = document.querySelector("#minPriceForFilter");
const maxPriceForFilter = document.querySelector("#max-price");
const minMaxFilterInput = document.querySelectorAll(".min-max-filter-input");

const priceSlider = document.querySelector("#price-slider");
const minPriceDisplay = document.querySelector(".min-price-display");
const MaxPriceDisplay = document.querySelector(".max-price-display");

// ================= Header Scroll Effect =================
// Add "scrolled" class to header when page is scrolled down
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
});

// ================= Logo Animation =================

// Animate logo every 4 seconds
setInterval(() => {
  logo.classList.add("logo-animation");

  // Remove animation class after 300ms
  setTimeout(() => logo.classList.remove("logo-animation"), 300);
}, 4000);

// ================= Mobile Menu Toggle =================

// Open / close mobile menu
hamburgerMenu.addEventListener("click", () => {
  hamburgerMenu.classList.toggle("active");
  navMenu.classList.toggle("active");

  // Disable page scrolling when menu is open
  body.style.overflow = navMenu.classList.contains("active")
    ? "hidden"
    : "auto";
});

// ================= Close Menu When Clicking a Link =================

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburgerMenu.classList.remove("active");
    navMenu.classList.remove("active");
    body.style.overflow = "auto";
  });
});

// ================= Amazing Offer Countdown Timer =================

// Time constants
const oneDay = 24 * 60 * 60 * 1000;
const oneHour = 60 * 60 * 1000;
const oneMinute = 60 * 1000;

// Format numbers to always have 2 digits
const formatNumber = (time) => (time < 10 ? "0" + time : time);

// Countdown function
const counter = () => {
  const targetTime = new Date("21 June 2026").getTime();
  const currentTime = new Date().getTime();
  const diffTime = targetTime - currentTime;

  const hour = Math.floor((diffTime % oneDay) / oneHour);
  const min = Math.floor((diffTime % oneHour) / oneMinute);
  const sec = Math.floor((diffTime % oneMinute) / 1000);

  const values = [hour, min, sec];

  // Update UI
  textTime.forEach(
    (timeEl, index) => (timeEl.innerHTML = formatNumber(values[index]))
  );
};

// Run timer every second
setInterval(counter, 1000);

// ================= Amazing Offer Drag Scroll =================

// Disable image dragging
amazingOfferImages.forEach((img) => img.setAttribute("draggable", "false"));

// Drag variables
let isDown = false,
  startX,
  scrollLeft;

// Mouse down event
amazingOfferDiv.addEventListener("mousedown", (e) => {
  isDown = true;
  amazingOfferDiv.classList.add("active");
  startX = e.pageX - amazingOfferDiv.offsetLeft;
  scrollLeft = amazingOfferDiv.scrollLeft;
});

// Mouse leave event
amazingOfferDiv.addEventListener("mouseleave", () => {
  isDown = false;
  amazingOfferDiv.classList.remove("active");
});

// Mouse up event
amazingOfferDiv.addEventListener("mouseup", () => {
  isDown = false;
  amazingOfferDiv.classList.remove("active");
});

// Mouse move event (dragging)
amazingOfferDiv.addEventListener("mousemove", (e) => {
  if (!isDown) return;

  e.preventDefault();
  const x = e.pageX - amazingOfferDiv.offsetLeft;
  const walk = (x - startX) * 2; // Drag speed
  amazingOfferDiv.scrollLeft = scrollLeft - walk;
});

// ================= Swiper Slider Initialization =================

const swiper = new Swiper(".myMainSwiper", {
  direction: "horizontal",
  loop: true,
  speed: 800,
  grabCursor: true,
  autoplay: { delay: 3000 },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
  scrollbar: { el: ".swiper-scrollbar", draggable: true },
  effect: "slide",
  breakpoints: {
    320: { slidesPerView: 1, spaceBetween: 5 },
    480: { slidesPerView: 1, spaceBetween: 10 },
    768: { slidesPerView: 1, spaceBetween: 15 },
    1024: { slidesPerView: 1, spaceBetween: 20 },
  },
  parallax: true,
  preloadImages: false,
  lazy: { loadPrevNext: true },
});

// ================= Fetch Products From API =================
let dataFromFetch = [];

const getProduct = async () => {
  try {
    // Show loading spinner
    loadingElement.classList.add("show");

    // Fetch products
    const res = await fetch("https://www.jsonvibe.com/api/ecommerce/products");

    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

    const data = await res.json();
    console.log(data);

    dataFromFetch = data.data || [];
    // Render products
    showProductInAmazingProposalTime(data);
    showProductInProductsContainer(data);
    showCategoryItemForFilterProducts(data);
  } catch (err) {
    showError(err);
  } finally {
    // Hide loading spinner
    loadingElement.classList.remove("show");
  }
};

// ================= Show Products In Amazing Offer Section =================
const showProductInAmazingProposalTime = (products) => {
  amazingOfferProductsContainer.innerHTML = "";

  if (!products || !products.data || products.data.length === 0) {
    amazingOfferProductsContainer.innerHTML = "<p>No products found!</p>";
    return;
  }

  products.data.forEach((product, index) => {
    const { id, images, name, price = 0, sale_price } = product;

    const finalSalePrice = sale_price || price;

    const firstClass = index === 0 ? "amazing-product-offer-frist-div" : "";
    const lastClass =
      index === products.data.length - 1 ? "amazing-product-offer-end-div" : "";

    const productDiv = document.createElement("div");
    productDiv.className = `amazing-product-offer-div ${firstClass} ${lastClass}`;
    productDiv.setAttribute("data-id", id);

    productDiv.innerHTML = `
      <img src="${
        images[0] || images
      }" alt="${name}" class="amazing-offer-product-photo"/>
      <span class="product-name-amazing-offer">${name}</span>
      <div class="amazing-offer-product-price-section">
        <span class="amazing-offer-product-discount-percentage">
          $${randePrice(finalSalePrice)}
        </span>
        <span class="product-price-offered-amazing">
          $${randePrice(price)}
        </span>
      </div>
    `;

    amazingOfferProductsContainer.appendChild(productDiv);
  });

  setupDragEvents();
};

const setupDragEvents = () => {
  amazingOfferImages.forEach((img) => img.setAttribute("draggable", "false"));

  let isDown = false,
    startX,
    scrollLeft;

  amazingOfferDiv.addEventListener("mousedown", (e) => {
    isDown = true;
    amazingOfferDiv.classList.add("active");
    startX = e.pageX - amazingOfferDiv.offsetLeft;
    scrollLeft = amazingOfferDiv.scrollLeft;
  });

  amazingOfferDiv.addEventListener("mouseleave", () => {
    isDown = false;
    amazingOfferDiv.classList.remove("active");
  });

  amazingOfferDiv.addEventListener("mouseup", () => {
    isDown = false;
    amazingOfferDiv.classList.remove("active");
  });

  amazingOfferDiv.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - amazingOfferDiv.offsetLeft;
    const walk = (x - startX) * 2;
    amazingOfferDiv.scrollLeft = scrollLeft - walk;
  });
};

// ================= Price Formatter =================

// Remove decimal part from price
const randePrice = (price) => Math.floor(price);

// ================= Show API Error =================
const showError = (err) => {
  amazingOfferDiv.innerHTML = `
    <div class="api-error-box">
      <div class="spinner"></div>
      <p>ERROR :: ${err}</p>
      <button onclick="getProduct()">Try Again</button>
    </div>
  `;
};

// ================= Show Products In Main Products Grid =================
const showProductInProductsContainer = (products) => {
  productsGrid.innerHTML = "";

  if (!products.data || products.data.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
        <i class="fas fa-box-open" style="font-size: 3rem; color: #64748b;"></i>
        <p style="font-size: 1.2rem; margin-top: 1rem; color: #64748b;">
          No products found!
        </p>
      </div>
    `;
    return;
  }

  products.data.forEach((product) => {
    const {
      id,
      images,
      name,
      price = 0,
      sale_price = 0,
      stock = 0,
      rating = 0,
    } = product;

    // محاسبه تخفیف
    let discountPercent = 0;
    if (sale_price > 0 && price > sale_price) {
      discountPercent = Math.floor(((price - sale_price) / price) * 100);
    }

    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    productCard.innerHTML = `
      ${
        discountPercent > 0
          ? `
        <div class="product-badge">
          <span class="badge-text">${discountPercent}% OFF</span>
        </div>
      `
          : ""
      }
      <div class="product-image-container">
        <img src="${images[0] || images}" 
             alt="${name}" 
             class="product-image"/>
      </div>
      <div class="product-info">
        <h3 class="product-name">${name}</h3>
        <div class="stock-info">
          <div class="stock-status ${stock > 0 ? "in-stock" : "notAvailable"}">
            <i class="fas fa-${stock > 0 ? "check" : "times"}-circle"></i>
            <span class="inventory-status">
              ${stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>
          <div class="stock-count">${stock} items left</div>
          <div class="stock-progress">
            <div class="progress-bar" 
                 style="width:${Math.min(100, (stock / 100) * 100)}%">
            </div>
          </div>
        </div>
        <div class="product-prices">
          <div class="discounted-price">
            $${sale_price > 0 ? sale_price : price}
          </div>
          ${sale_price > 0 ? `<div class="original-price">$${price}</div>` : ""}
        </div>
        <div class="product-rating">
          <div class="stars">
            ${generateStars(rating)}
          </div>
          <span class="rating-value">${rating}/5</span>
        </div>
        <div class="add-to-cart-overlay">
          <button class="add-to-cart-btn">
            <div class="btn-content">
              <i class="fas fa-shopping-cart btn-icon"></i>
              <span class="btn-text">Add to Cart</span>
            </div>
          </button>
        </div>
      </div>
    `;

    productsGrid.appendChild(productCard);
  });
};

// ================= Show Category Filter Items =================
const showCategoryItemForFilterProducts = (productsData) => {
  categoriesList.innerHTML = "";

  const addedCategories = [];
  const products = productsData.data;

  const allItem = document.createElement("label");
  allItem.className = "category-item";
  allItem.innerHTML = `
    <input type="checkbox" name="category" value="all" checked />
    <span class="checkmark"></span>
    <span class="category-name">All Categories</span>
    <span class="category-count">(${products.length})</span>
  `;

  const allCheckbox = allItem.querySelector('input[type="checkbox"]');
  allCheckbox.addEventListener("change", () => {
    showProductInProductsContainer({ data: dataFromFetch });
  });

  categoriesList.appendChild(allItem);

  // اضافه کردن دسته‌بندی‌ها
  products.forEach((product) => {
    const category_name = product.category_name;

    if (!category_name || addedCategories.includes(category_name)) return;
    addedCategories.push(category_name);

    const count = products.filter(
      (item) => item.category_name === category_name
    ).length;

    const categoryItem = document.createElement("label");
    categoryItem.className = "category-item";
    categoryItem.setAttribute("data-categories", category_name);

    categoryItem.innerHTML = `
      <input type="checkbox" name="category" value="${category_name}" />
      <span class="checkmark"></span>
      <span class="category-name">${category_name}</span>
      <span class="category-count">(${count})</span>
    `;

    const checkbox = categoryItem.querySelector('input[type="checkbox"]');
    checkbox.addEventListener("change", filterProductsByCategory);

    categoriesList.appendChild(categoryItem);
  });
};

// ================= Filter Products By Category =================
function filterProductsByCategory(e) {
  const categoryInputs = document.querySelectorAll(
    '.category-item input[type="checkbox"]'
  );
  categoryInputs.forEach((input) => {
    input.checked = false;
  });
  e.target.checked = true;

  const categoryName = e.target.value;

  if (categoryName === "all") {
    showProductInProductsContainer({ data: dataFromFetch });
    return;
  }

  const filteredProducts = dataFromFetch.filter(
    (item) => item.category_name === categoryName
  );

  showProductInProductsContainer({ data: filteredProducts });
}

// ================= Generate Rating Stars =================
const generateStars = (rating) => {
  rating = Number(rating) || 0;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let starsHtml = "";

  for (let i = 0; i < fullStars; i++) {
    starsHtml += '<i class="fas fa-star"></i>';
  }
  if (hasHalfStar) {
    starsHtml += '<i class="fas fa-star-half-alt"></i>';
  }
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    starsHtml += '<i class="far fa-star"></i>';
  }

  return starsHtml;
};

const minPriceInput = document.getElementById("min-price");
const maxPriceInput = document.getElementById("max-price");

minPriceInput.addEventListener("change", filterByPrice);
maxPriceInput.addEventListener("change", filterByPrice);

function filterByPrice() {
  const minPrice = Number(minPriceInput.value) || 0;
  const maxPrice = Number(maxPriceInput.value) || Infinity;

  const filteredProducts = dataFromFetch.filter((item) => {
    const price = item.sale_price || item.price || 0;
    return price >= minPrice && price <= maxPrice;
  });

  showProductInProductsContainer({ data: filteredProducts });
}

priceSlider.addEventListener("input", (e) => {
  minPriceDisplay.textContent = e.target.value;
  const dataFilter = dataFromFetch.filter((item) => {
    const price = item.sale_price || item.price || 0;
    return price <= e.target.value;
  });
  showProductInProductsContainer({ data: dataFilter });
});

getProduct();
