// Cart page functionality
const CART_API_URL = window.location.origin

document.addEventListener("DOMContentLoaded", () => {
  // Check authentication
  const cartAuthToken = localStorage.getItem("authToken")
  if (!cartAuthToken) {
    alert("Please login to view your cart")
    window.location.href = "/index.html"
    return
  }

  loadCart()
})

// Load cart from API
async function loadCart() {
  const cartAuthToken = localStorage.getItem("authToken")

  try {
    const response = await fetch(`${CART_API_URL}/api/cart`, {
      headers: {
        Authorization: `Bearer ${cartAuthToken}`,
      },
    })

    const data = await response.json()

    if (data.success && data.cart) {
      displayCart(data.cart)
    } else {
      showEmptyCart()
    }
  } catch (error) {
    console.error("Error loading cart:", error)
    const cartContainer = document.getElementById("cartContainer")
    if (cartContainer) {
      cartContainer.innerHTML = `
        <div style="text-align: center; padding: 60px;">
          <p style="color: #e74c3c;">Error loading cart. Please try again.</p>
        </div>
      `
    }
  }
}

// Display cart
function displayCart(cart) {
  const cartBody = document.getElementById("cartBody")
  const totalElement = document.getElementById("cartTotal")
  const checkoutBtn = document.getElementById("checkoutBtn")

  if (!cartBody) return

  if (!cart.items || cart.items.length === 0) {
    showEmptyCart()
    return
  }

  cartBody.innerHTML = cart.items
    .map((item) => {
      if (!item.product) {
        return ""
      }
      return `
    <tr>
      <td><img src="${item.product.image}" alt="${item.product.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;" onerror="this.src='/diverse-products-still-life.png'"></td>
      <td>${item.product.name}</td>
      <td>
        <div style="display: flex; align-items: center; gap: 10px;">
          <button onclick="updateQuantity('${item.product._id}', ${item.quantity - 1})" style="padding: 5px 10px; background: #3a6f91; color: white; border: none; border-radius: 3px; cursor: pointer;">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity('${item.product._id}', ${item.quantity + 1})" style="padding: 5px 10px; background: #3a6f91; color: white; border: none; border-radius: 3px; cursor: pointer;">+</button>
        </div>
      </td>
      <td>$${item.price.toFixed(2)}</td>
      <td>$${(item.price * item.quantity).toFixed(2)}</td>
      <td>
        <button onclick="removeFromCart('${item.product._id}')" style="padding: 5px 10px; background: #e74c3c; color: white; border: none; border-radius: 3px; cursor: pointer;">
          <i class="fas fa-trash"></i> Remove
        </button>
      </td>
    </tr>
  `
    })
    .join("")

  if (totalElement) {
    totalElement.textContent = `$${cart.totalAmount.toFixed(2)}`
  }
  if (checkoutBtn) {
    checkoutBtn.style.display = "inline-block"
  }
}

// Show empty cart
function showEmptyCart() {
  const cartContainer = document.getElementById("cartContainer")
  if (cartContainer) {
    cartContainer.innerHTML = `
      <div style="text-align: center; padding: 60px;">
        <i class="fas fa-shopping-cart" style="font-size: 64px; color: #ddd;"></i>
        <h2 style="margin-top: 20px; color: #666;">Your Cart is Empty</h2>
        <p style="color: #999; margin-bottom: 30px;">Add some products to get started!</p>
        <a href="/products.html" style="display: inline-block; padding: 12px 30px; background: #3a6f91; color: white; text-decoration: none; border-radius: 5px;">
          Browse Products
        </a>
      </div>
    `
  }
}

// Update quantity
async function updateQuantity(productId, newQuantity) {
  if (newQuantity < 1) {
    removeFromCart(productId)
    return
  }

  const cartAuthToken = localStorage.getItem("authToken")

  try {
    const response = await fetch(`${CART_API_URL}/api/cart/update/${productId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${cartAuthToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quantity: newQuantity }),
    })

    const data = await response.json()

    if (data.success) {
      loadCart()
      // Update cart count in header if function exists
      if (window.loadCartCount && typeof window.loadCartCount === "function") {
        window.loadCartCount()
      }
    } else {
      alert(data.message || "Failed to update quantity")
    }
  } catch (error) {
    console.error("Error updating quantity:", error)
    alert("Failed to update quantity")
  }
}

// Remove from cart
async function removeFromCart(productId) {
  if (!confirm("Remove this item from cart?")) return

  const cartAuthToken = localStorage.getItem("authToken")

  try {
    const response = await fetch(`${CART_API_URL}/api/cart/remove/${productId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${cartAuthToken}`,
      },
    })

    const data = await response.json()

    if (data.success) {
      loadCart()
      // Update cart count in header if function exists
      if (window.loadCartCount && typeof window.loadCartCount === "function") {
        window.loadCartCount()
      }
    } else {
      alert(data.message || "Failed to remove item")
    }
  } catch (error) {
    console.error("Error removing item:", error)
    alert("Failed to remove item")
  }
}

// Proceed to checkout
function proceedToCheckout() {
  window.location.href = "/checkout.html"
}

// Make functions globally available
window.updateQuantity = updateQuantity
window.removeFromCart = removeFromCart
window.proceedToCheckout = proceedToCheckout

// Declare loadCartCount function if it doesn't exist
if (typeof window.loadCartCount !== "function") {
  window.loadCartCount = () => {
    console.warn("loadCartCount function is not defined")
  }
}
