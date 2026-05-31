// ================= DOM Elements =================
// ==================== DOM SELECTORS ====================

// Header & Logo
const header = document.getElementById("header");
const logo = document.querySelector(".logo");
const logoIcon = document.querySelector(".logo-icon");

// Navigation
const hamburgerMenu = document.getElementById("hamburger-menu");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".link");

// Cart
const cartBtn = document.querySelector(".cart-btn");
const homePageBtn = document.querySelector(".home-page-btn");
const totalProductText = document.querySelector(".total-product-text");

// Amazing Offer Section
const amazingOfferDiv = document.querySelector(".amazing-offer-div");
const amazingProposalTime = document.querySelector(".amazing-proposal-time");
const textTime = document.querySelectorAll(".text-time");
const amazingOfferImages = document.querySelectorAll(".amazing-offer-div img");
const amazingOfferProductsContainer = document.querySelector(
  "#amazing-offer-products",
);
const mainPart = amazingOfferDiv.querySelector(".the-main-part");

// Products & Inventory
const productsGrid = document.querySelector(".products-grid");
const stockBoxes = document.querySelectorAll(".stock-box");
const inventoryStatus = document.querySelector("inventory-status");

// Filters
const categoriesList = document.querySelector(".categories-list");
const categoryItem = document.querySelector(".category-item");

// Price Filter
const minPriceForFilter = document.querySelector("#minPriceForFilter");
const maxPriceForFilter = document.querySelector("#max-price");
const minMaxFilterInput = document.querySelectorAll(".min-max-filter-input");
const priceSlider = document.querySelector("#price-slider");
const minPriceDisplay = document.querySelector(".min-price-display");
const MaxPriceDisplay = document.querySelector(".max-price-display");

// Rating Filter
const ratingInput = document.querySelectorAll(".rating-input");

// UI Elements
const loadingElement = document.querySelector(".loading-container");
const body = document.body;

const contactAbout = document.getElementById("contact-about");

const homePageContainer = document.querySelector(".container");
const shoppingCart = document.querySelector(".shopping-cart");
const productShoppingCartSection = document.querySelector(
  ".product-shopping-cart-section",
);
const grandTotal = document.querySelector(".grand-total");
const checkoutBtn = document.querySelector(".checkout-btn");

const chatButton = document.getElementById("chatButton");
const contactDropdown = document.querySelector(".contact-dropdown");
const closeBtn = document.getElementById("closeBtn");
const copyButtons = document.querySelectorAll(".copy-btn");

// Show basket cart
cartBtn.addEventListener("click", (e) => {
  homePageContainer.classList.remove("active");
  shoppingCart.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Show products list
homePageBtn.addEventListener("click", () => {
  shoppingCart.classList.remove("active");
  homePageContainer.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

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
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const extraSpace = 20;
    let href = e.target.getAttribute("href").slice(1);
    const targetsection = document.getElementById(href);
    const headerheight = parseInt(window.getComputedStyle(header).height);

    navLinks.forEach((links) => {
      links.classList.remove("active");
    });
    e.target.classList.add("active");

    hamburgerMenu.classList.remove("active");
    navMenu.classList.remove("active");
    body.style.overflow = "auto";

    if (targetsection) {
      window.scrollTo({
        top: targetsection.offsetTop - headerheight - extraSpace,
        behavior: "smooth",
      });
    }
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
    (timeEl, index) => (timeEl.innerHTML = formatNumber(values[index])),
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
let cartData = JSON.parse(localStorage.getItem("cart")) || [];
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
          <button class="add-to-cart-btn" data-id='${id}'>
            <div class="btn-content" >
              <i class="fas fa-shopping-cart btn-icon"></i>
              <span class="btn-text" >Add to Cart</span>
            </div>
          </button>
        </div>
      </div>
    `;

    const addToCartBtn = productCard.querySelector(".add-to-cart-btn");
    addToCartBtn.addEventListener("click", (e) => {
      const btnId = parseInt(e.target.dataset.id);
      const selectedProduct = dataFromFetch.find(
        (product) => product.id === btnId,
      );
      addToCart(selectedProduct);
    });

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
      (item) => item.category_name === category_name,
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
    '.category-item input[type="checkbox"]',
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
    (item) => item.category_name === categoryName,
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

ratingInput.forEach((input) => {
  input.addEventListener("change", (e) => {
    const satr = e.target.value;
    const filteredData = dataFromFetch.filter((item) => {
      return Math.floor(item.rating) <= satr;
    });
    showProductInProductsContainer({ data: filteredData });
  });
});

// Toggle dropdown
chatButton.addEventListener("click", () => {
  contactDropdown.classList.toggle("active");
});

// Close dropdown
closeBtn.addEventListener("click", () => {
  contactDropdown.classList.remove("active");
});

// Close when clicking outside
document.addEventListener("click", (e) => {
  if (!chatButton.contains(e.target) && !contactDropdown.contains(e.target)) {
    contactDropdown.classList.remove("active");
  }
});

// Copy phone number functionality
copyButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    const phoneNumber = button.getAttribute("data-number");

    // Copy to clipboard
    navigator.clipboard
      .writeText(phoneNumber)
      .then(() => {
        // Show success animation
        const originalHTML = button.innerHTML;
        button.classList.add("copied");
        button.innerHTML = '<i class="fas fa-check"></i>';

        // Revert after 2 seconds
        setTimeout(() => {
          button.classList.remove("copied");
          button.innerHTML = originalHTML;
        }, 2000);

        // Optional notification
        showNotification("Phone number copied to clipboard!");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  });
});

// Optional notification function
function showNotification(message) {
  const notification = document.createElement("div");
  notification.className = "copy-notification";
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    background: #25d366;
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Add to CSS for notification animation
const style = document.createElement("style");
style.textContent = `
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(100px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideOut {
    from {
      opacity: 1;
      transform: translateX(0);
    }
    to {
      opacity: 0;
      transform: translateX(100px);
    }
  }
`;
document.head.appendChild(style);

const addToCart = (product) => {
  const cartItem = cartData.find((item) => item.id === product.id);

  if (!cartItem) {
    cartData.push({ ...product, quantity: 1 });
  } else {
    cartItem.quantity++;
  }
  // save cart items in local storage
  saveProductIntoLocalStorage();
  // Render basket cart
  renderCart();
};

const renderCart = () => {
  productShoppingCartSection.innerHTML = "";
  if (cartData.length !== 0) {
    cartData.forEach((product) => {
      const {
        quantity,
        id,
        images,
        name,
        price = 0,
        sale_price = 0,
        stock = 0,
        rating = 0,
      } = product;
      const finalPrice =
        (sale_price > 0 ? sale_price : price) * product.quantity;

      const cartItem = document.createElement("div");
      cartItem.className = `cart-item`;
      cartItem.setAttribute("id", id);

      cartItem.innerHTML = `
            <div class="item-image">
              <img src="${images}" alt="${name}" />
              <div class="image-overlay"></div>
            </div>

            <div class="item-details">
              <div class="product-info">
                <h3 class="product-name">${name}</h3>
                <div class="product-specs">
                  <span class="spec">The Best Qualities</span>
                  <span class="spec">The Best Price</span>
                  <span class="spec">The Most Peautiful Products</span>
                </div>
                <div class="stock-status">
                  <i class="fas fa-check-circle"></i>
                  <span>${stock > 0 ? "In Stock" : "Out of Stock"} • Free shipping</span>
                </div>
              </div>

              <div class="item-controls">
                <div class="quantity-control">
                  <button class="qty-btn decrease-btn">−</button>
                  <div class="qty-display">${quantity}</div>
                  <button class="qty-btn increase-btn">+</button>
                </div>

                <div class="price-section">
                  <div class="current-price">$${sale_price > 0 ? sale_price : price}</div>
                  <div class="original-price">$${sale_price > 0 ? `${price}` : ""}</div>
                </div>

                <button class="remove-btn">
                  <i class="fas fa-trash"></i>
                  Remove
                </button>
              </div>
            </div>

            <div class="item-total">
              <div class="total-label">Item total</div>
      <div class="total-price">$${finalPrice.toFixed(2)}</div>

            </div>
            `;

      const increaseBtn = cartItem.querySelector(".increase-btn");
      const decreaseBtn = cartItem.querySelector(".decrease-btn");
      const removeBtn = cartItem.querySelector(".remove-btn");

      increaseBtn.addEventListener("click", () => {
        product.quantity++;
        saveProductIntoLocalStorage();
        renderCart();
      });

      decreaseBtn.addEventListener("click", () => {
        if (product.quantity > 1) {
          product.quantity--;
        }
        saveProductIntoLocalStorage();
        renderCart();
      });

      removeBtn.addEventListener("click", () => {
        cartData = cartData.filter((item) => item.id !== product.id);
        saveProductIntoLocalStorage();
        renderCart();
      });

      productShoppingCartSection.appendChild(cartItem);
    });
  } else {
    productShoppingCartSection.innerHTML = `  
     <div class="empty-cart-message">
                <div class="cart-icon">
                    <i class="fas fa-shopping-cart"></i>
                    <i class="fas fa-ban overlay-icon"></i>
                </div>
                <h1>Your Shopping Cart is Empty</h1>
                <p>It looks like you haven't added any items to your cart yet.</p>
                <p class="suggestion">Browse our products and discover something you'll love!</p>
                <a href="#" class="back-to-shop-btn">
                    <i class="fas fa-arrow-left"></i>
                    Continue Shopping
                </a>
            </div>`;

    const backToShopBtn =
      productShoppingCartSection.querySelector(".back-to-shop-btn");
    backToShopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      homePageBtn.click();
    });
  }

  const totalQty = cartData.reduce((sum, item) => sum + item.quantity, 0);
  totalProductText.textContent = totalQty;

  grandTotal.textContent = cartData
    .reduce((total, item) => total + item.quantity * item.price, 0)
    .toFixed(2);
};

checkoutBtn.addEventListener("click", () => {
  if (cartData.length > 0) {
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Your work has been saved",
      showConfirmButton: false,
      timer: 1000,
    });
    cartData = [];
    renderCart();
    saveCartToLocalStorage();
  } else {
    Swal.fire("Your shopping cart is empty. Add your products first.");
    homePageBtn.click();
  }
});

const saveProductIntoLocalStorage = () => {
  localStorage.setItem("cart", JSON.stringify(cartData));
};

renderCart();
getProduct();
