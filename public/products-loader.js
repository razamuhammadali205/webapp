// Products page specific functionality
const API_URL = window.location.origin

// Load all products on page load
document.addEventListener("DOMContentLoaded", () => {
  loadProducts()
  setupCategoryFilter()
})

// Load products from API
async function loadProducts(category = null) {
  const productsGrid = document.querySelector(".products-grid")

  if (!productsGrid) return

  // Show loading
  productsGrid.innerHTML =
    '<div style="grid-column: 1/-1; text-align: center; padding: 60px;"><i class="fas fa-spinner fa-spin" style="font-size: 48px; color: #3a6f91;"></i><p style="margin-top: 20px; color: #666;">Loading products...</p></div>'

  try {
    let url = `${API_URL}/api/products`
    if (category && category !== "All") {
      url += `?category=${encodeURIComponent(category)}`
    }

    const response = await fetch(url)
    const data = await response.json()

    if (data.success && data.products.length > 0) {
      productsGrid.innerHTML = data.products
        .map(
          (product) => `
        <div class="product-card" data-category="${product.category}">
          ${product.featured ? '<span class="badge hot">Featured</span>' : ""}
          ${product.stock === 0 ? '<span class="badge sold">Sold Out</span>' : ""}
          <img src="${product.image}" alt="${product.name}" onerror="this.src='/skincare-product-display.png'" />
          <h3>${product.name}</h3>
          <p class="category">${product.category}</p>
          <div class="price">
            <span class="current">$${product.price.toFixed(2)}</span>
          </div>
          ${
            product.stock > 0
              ? `<button class="cart-btn" onclick="handleAddToCart('${product._id}')">Add to cart</button>`
              : `<button class="cart-btn" style="background: #999; cursor: not-allowed;" disabled>Out of Stock</button>`
          }
          <button class="cart-btn" style="background: #2c5a75; margin-top: 10px;" onclick="viewProductDetail('${product._id}')">View Details</button>
        </div>
      `,
        )
        .join("")
    } else {
      productsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px;">
          <i class="fas fa-box-open" style="font-size: 64px; color: #ddd;"></i>
          <h3 style="margin-top: 20px; color: #666;">No Products Available</h3>
          <p style="color: #999;">Check back soon for new products!</p>
        </div>
      `
    }
  } catch (error) {
    console.error("Error loading products:", error)
    productsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px;">
        <i class="fas fa-exclamation-triangle" style="font-size: 64px; color: #e74c3c;"></i>
        <h3 style="margin-top: 20px; color: #666;">Error Loading Products</h3>
        <p style="color: #999;">Please try again later.</p>
      </div>
    `
  }
}

// Setup category filter
function setupCategoryFilter() {
  const categoryButtons = document.querySelectorAll(".cat-btn")

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      // Remove active class from all buttons
      categoryButtons.forEach((b) => b.classList.remove("active"))

      // Add active class to clicked button
      this.classList.add("active")

      // Get category
      const category = this.textContent.trim()

      // Load products
      loadProducts(category === "All" ? null : category)
    })
  })
}

// View product detail
function viewProductDetail(productId) {
  window.location.href = `/product-detail.html?id=${productId}`
}

async function handleAddToCart(productId) {
  // Check if user is logged in
  const authToken = localStorage.getItem("authToken")

  if (!authToken) {
    alert("Please login to add items to cart")
    // Open login modal if it exists
    const openAuthModal = window.openAuthModal // Declare the variable before using it
    if (typeof openAuthModal === "function") {
      openAuthModal("login")
    }
    return
  }

  try {
    const response = await fetch(`${API_URL}/api/cart/add`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId, quantity: 1 }),
    })

    const data = await response.json()

    if (data.success) {
      alert("Product added to cart!")
      // Update cart count if function exists
      const loadCartCount = window.loadCartCount // Declare the variable before using it
      if (typeof loadCartCount === "function") {
        loadCartCount()
      }
    } else {
      alert(data.message || "Failed to add product to cart")
    }
  } catch (error) {
    console.error("Error adding to cart:", error)
    alert("An error occurred. Please try again.")
  }
}

// Make handleAddToCart globally available
window.handleAddToCart = handleAddToCart
