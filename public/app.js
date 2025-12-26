// Global API configuration
const API_URL = window.location.origin

// Authentication state
let currentUser = null
let authToken = localStorage.getItem("authToken")

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  checkAuthStatus()
  setupAuthModals()
  setupCartIcon()
})

// Check authentication status
async function checkAuthStatus() {
  if (authToken) {
    try {
      const response = await fetch(`${API_URL}/api/auth/me`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      })

      const data = await response.json()

      if (data.success) {
        currentUser = data.user
        updateAuthUI(true)
        loadCartCount()
      } else {
        localStorage.removeItem("authToken")
        localStorage.removeItem("userData")
        authToken = null
        updateAuthUI(false)
      }
    } catch (error) {
      console.error("Auth check failed:", error)
      updateAuthUI(false)
    }
  } else {
    updateAuthUI(false)
  }
}

// Update authentication UI
function updateAuthUI(isLoggedIn) {
  const loginBtn = document.querySelector("[data-login-btn]")
  const registerBtn = document.querySelector("[data-register-btn]")

  if (isLoggedIn && currentUser) {
    if (loginBtn) {
      loginBtn.textContent = currentUser.name.toUpperCase()
      loginBtn.href = "#"
      loginBtn.onclick = (e) => {
        e.preventDefault()
        showUserMenu()
      }
    }
    if (registerBtn) {
      registerBtn.style.display = "none"
    }
  } else {
    if (loginBtn) {
      loginBtn.textContent = "LOGIN"
      loginBtn.onclick = (e) => {
        e.preventDefault()
        openAuthModal("login")
      }
    }
    if (registerBtn) {
      registerBtn.style.display = "inline"
      registerBtn.onclick = (e) => {
        e.preventDefault()
        openAuthModal("register")
      }
    }
  }
}

// Setup authentication modals
function setupAuthModals() {
  // Check if modal already exists
  if (document.getElementById("authModal")) return

  // Create modal HTML
  const modalHTML = `
    <!-- Auth Modal -->
    <div id="authModal" class="auth-modal" style="display: none;">
      <div class="auth-modal-content">
        <span class="auth-close" onclick="closeAuthModal()">&times;</span>
        
        <!-- Login Form -->
        <div id="loginForm" class="auth-form">
          <h2>Welcome Back</h2>
          <p class="auth-subtitle">Login to your account</p>
          <div id="loginAlert" class="auth-alert"></div>
          
          <form onsubmit="handleLogin(event)">
            <div class="auth-form-group">
              <input type="email" id="loginEmail" placeholder="Email" required>
            </div>
            <div class="auth-form-group">
              <input type="password" id="loginPassword" placeholder="Password" required>
            </div>
            <button type="submit" class="auth-btn">Login</button>
          </form>
          
          <p class="auth-switch">
            Don't have an account? 
            <a href="#" onclick="switchAuthForm('register')">Register here</a>
          </p>
        </div>

        <!-- Register Form -->
        <div id="registerForm" class="auth-form" style="display: none;">
          <h2>Create Account</h2>
          <p class="auth-subtitle">Join us today</p>
          <div id="registerAlert" class="auth-alert"></div>
          
          <form onsubmit="handleRegister(event)">
            <div class="auth-form-group">
              <input type="text" id="registerName" placeholder="Full Name" required>
            </div>
            <div class="auth-form-group">
              <input type="email" id="registerEmail" placeholder="Email" required>
            </div>
            <div class="auth-form-group">
              <input type="password" id="registerPassword" placeholder="Password (min 6 characters)" required minlength="6">
            </div>
            <button type="submit" class="auth-btn">Register</button>
          </form>
          
          <p class="auth-switch">
            Already have an account? 
            <a href="#" onclick="switchAuthForm('login')">Login here</a>
          </p>
        </div>
      </div>
    </div>
  `

  // Add modal to body
  document.body.insertAdjacentHTML("beforeend", modalHTML)

  // Add modal styles
  const modalStyles = `
    <style>
      .auth-modal {
        position: fixed;
        z-index: 10000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .auth-modal-content {
        background-color: #fff;
        padding: 40px;
        border-radius: 10px;
        width: 90%;
        max-width: 450px;
        position: relative;
        box-shadow: 0 5px 25px rgba(0,0,0,0.3);
      }

      .auth-close {
        position: absolute;
        right: 20px;
        top: 15px;
        font-size: 30px;
        font-weight: bold;
        color: #aaa;
        cursor: pointer;
      }

      .auth-close:hover {
        color: #000;
      }

      .auth-form h2 {
        margin: 0 0 10px 0;
        color: #333;
        font-size: 28px;
      }

      .auth-subtitle {
        color: #666;
        margin-bottom: 25px;
      }

      .auth-form-group {
        margin-bottom: 20px;
      }

      .auth-form-group input {
        width: 100%;
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 5px;
        font-size: 14px;
        box-sizing: border-box;
      }

      .auth-form-group input:focus {
        outline: none;
        border-color: #3a6f91;
      }

      .auth-btn {
        width: 100%;
        padding: 12px;
        background: #3a6f91;
        color: #fff;
        border: none;
        border-radius: 5px;
        font-size: 16px;
        cursor: pointer;
        transition: background 0.3s;
      }

      .auth-btn:hover {
        background: #2c5a75;
      }

      .auth-switch {
        text-align: center;
        margin-top: 20px;
        color: #666;
      }

      .auth-switch a {
        color: #3a6f91;
        text-decoration: none;
        font-weight: bold;
      }

      .auth-switch a:hover {
        text-decoration: underline;
      }

      .auth-alert {
        padding: 12px;
        border-radius: 5px;
        margin-bottom: 20px;
        display: none;
      }

      .auth-alert.success {
        background: #d4edda;
        color: #155724;
        border: 1px solid #c3e6cb;
        display: block;
      }

      .auth-alert.error {
        background: #f8d7da;
        color: #721c24;
        border: 1px solid #f5c6cb;
        display: block;
      }

      .user-menu {
        position: absolute;
        top: 100%;
        right: 0;
        background: #fff;
        border: 1px solid #ddd;
        border-radius: 5px;
        padding: 10px 0;
        min-width: 180px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        z-index: 1000;
      }

      .user-menu a {
        display: block;
        padding: 10px 20px;
        color: #333 !important;
        text-decoration: none;
        transition: background 0.3s;
      }

      .user-menu a:hover {
        background: #f5f5f5;
      }
    </style>
  `

  document.head.insertAdjacentHTML("beforeend", modalStyles)
}

// Open authentication modal
function openAuthModal(formType) {
  const modal = document.getElementById("authModal")
  if (modal) {
    modal.style.display = "flex"
    switchAuthForm(formType)
  }
}

// Close authentication modal
function closeAuthModal() {
  const modal = document.getElementById("authModal")
  if (modal) {
    modal.style.display = "none"
    clearAuthForms()
  }
}

// Switch between login and register forms
function switchAuthForm(formType) {
  const loginForm = document.getElementById("loginForm")
  const registerForm = document.getElementById("registerForm")

  if (formType === "login") {
    if (loginForm) loginForm.style.display = "block"
    if (registerForm) registerForm.style.display = "none"
  } else {
    if (loginForm) loginForm.style.display = "none"
    if (registerForm) registerForm.style.display = "block"
  }

  clearAuthForms()
}

// Clear authentication forms
function clearAuthForms() {
  const loginEmail = document.getElementById("loginEmail")
  const loginPassword = document.getElementById("loginPassword")
  const registerName = document.getElementById("registerName")
  const registerEmail = document.getElementById("registerEmail")
  const registerPassword = document.getElementById("registerPassword")
  const loginAlert = document.getElementById("loginAlert")
  const registerAlert = document.getElementById("registerAlert")

  if (loginEmail) loginEmail.value = ""
  if (loginPassword) loginPassword.value = ""
  if (registerName) registerName.value = ""
  if (registerEmail) registerEmail.value = ""
  if (registerPassword) registerPassword.value = ""
  if (loginAlert) loginAlert.className = "auth-alert"
  if (registerAlert) registerAlert.className = "auth-alert"
}

// Show authentication alert
function showAuthAlert(alertId, message, type) {
  const alert = document.getElementById(alertId)
  if (alert) {
    alert.textContent = message
    alert.className = `auth-alert ${type}`
  }
}

// Handle login
async function handleLogin(event) {
  event.preventDefault()

  const email = document.getElementById("loginEmail").value
  const password = document.getElementById("loginPassword").value

  try {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (data.success) {
      localStorage.setItem("authToken", data.token)
      localStorage.setItem("userData", JSON.stringify(data.user))
      authToken = data.token
      currentUser = data.user

      showAuthAlert("loginAlert", "Login successful! Redirecting...", "success")

      setTimeout(() => {
        closeAuthModal()
        updateAuthUI(true)
        loadCartCount()

        // Reload if on cart or products page
        if (window.location.pathname.includes("cart") || window.location.pathname.includes("products")) {
          location.reload()
        }
      }, 1000)
    } else {
      showAuthAlert("loginAlert", data.message || "Login failed", "error")
    }
  } catch (error) {
    console.error("Login error:", error)
    showAuthAlert("loginAlert", "An error occurred. Please try again.", "error")
  }
}

// Handle register
async function handleRegister(event) {
  event.preventDefault()

  const name = document.getElementById("registerName").value
  const email = document.getElementById("registerEmail").value
  const password = document.getElementById("registerPassword").value

  try {
    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    })

    const data = await response.json()

    if (data.success) {
      localStorage.setItem("authToken", data.token)
      localStorage.setItem("userData", JSON.stringify(data.user))
      authToken = data.token
      currentUser = data.user

      showAuthAlert("registerAlert", "Registration successful! Redirecting...", "success")

      setTimeout(() => {
        closeAuthModal()
        updateAuthUI(true)
        loadCartCount()
      }, 1000)
    } else {
      showAuthAlert("registerAlert", data.message || "Registration failed", "error")
    }
  } catch (error) {
    console.error("Register error:", error)
    showAuthAlert("registerAlert", "An error occurred. Please try again.", "error")
  }
}

// Show user menu
function showUserMenu() {
  // Remove existing menu if any
  const existingMenu = document.querySelector(".user-menu")
  if (existingMenu) {
    existingMenu.remove()
    return
  }

  const menu = document.createElement("div")
  menu.className = "user-menu"
  menu.innerHTML = `
    ${currentUser && currentUser.isAdmin ? '<a href="/admin.html">Admin Panel</a>' : ""}
    <a href="#" onclick="handleLogout(event)">Logout</a>
  `

  const loginBtn = document.querySelector("[data-login-btn]")
  if (loginBtn) {
    loginBtn.parentElement.style.position = "relative"
    loginBtn.parentElement.appendChild(menu)

    // Close menu when clicking outside
    setTimeout(() => {
      document.addEventListener("click", function closeMenu(e) {
        if (!menu.contains(e.target) && e.target !== loginBtn) {
          menu.remove()
          document.removeEventListener("click", closeMenu)
        }
      })
    }, 0)
  }
}

// Handle logout
function handleLogout(event) {
  if (event) event.preventDefault()

  localStorage.removeItem("authToken")
  localStorage.removeItem("userData")
  authToken = null
  currentUser = null

  updateAuthUI(false)

  // Remove user menu
  const existingMenu = document.querySelector(".user-menu")
  if (existingMenu) {
    existingMenu.remove()
  }

  if (window.location.pathname.includes("cart") || window.location.pathname.includes("admin")) {
    window.location.href = "/index.html"
  }
}

// Setup cart icon
function setupCartIcon() {
  const cartIcon = document.querySelector('a[href="cart.html"]')
  if (cartIcon && !document.getElementById("cartBadge")) {
    cartIcon.style.position = "relative"
    const badge = document.createElement("span")
    badge.id = "cartBadge"
    badge.style.cssText = `
      position: absolute;
      top: -8px;
      right: -8px;
      background: #e74c3c;
      color: white;
      border-radius: 50%;
      padding: 2px 6px;
      font-size: 11px;
      font-weight: bold;
      display: none;
    `
    cartIcon.appendChild(badge)
  }
}

// Load cart count
async function loadCartCount() {
  if (!authToken) return

  try {
    const response = await fetch(`${API_URL}/api/cart`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    })

    const data = await response.json()

    if (data.success && data.cart) {
      const badge = document.getElementById("cartBadge")
      if (badge) {
        const itemCount = data.cart.items.reduce((sum, item) => sum + item.quantity, 0)
        if (itemCount > 0) {
          badge.textContent = itemCount
          badge.style.display = "block"
        } else {
          badge.style.display = "none"
        }
      }
    }
  } catch (error) {
    console.error("Error loading cart count:", error)
  }
}

// Add to cart function (global)
async function addToCart(productId, quantity = 1) {
  if (!authToken) {
    alert("Please login to add items to cart")
    openAuthModal("login")
    return
  }

  try {
    const response = await fetch(`${API_URL}/api/cart/add`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId, quantity }),
    })

    const data = await response.json()

    if (data.success) {
      alert("Product added to cart!")
      loadCartCount()
    } else {
      alert(data.message || "Failed to add product to cart")
    }
  } catch (error) {
    console.error("Error adding to cart:", error)
    alert("An error occurred. Please try again.")
  }
}

// Close modal when clicking outside
window.onclick = (event) => {
  const modal = document.getElementById("authModal")
  if (event.target === modal) {
    closeAuthModal()
  }
}

window.openAuthModal = openAuthModal
window.closeAuthModal = closeAuthModal
window.switchAuthForm = switchAuthForm
window.handleLogin = handleLogin
window.handleRegister = handleRegister
window.handleLogout = handleLogout
window.addToCart = addToCart
window.loadCartCount = loadCartCount
