// Product detail page functionality
const API_URL = window.location.origin;

document.addEventListener('DOMContentLoaded', function() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  
  if (!productId) {
    showError('Product ID not found', 'Please select a product from the products page.');
    return;
  }
  
  loadProductDetail(productId);
});

// Tab switching function
function switchTabContent(tabName) {
  // Remove active class from all tabs and tab contents
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  
  // Add active class to selected tab and content
  event.target.classList.add('active');
  document.getElementById(`${tabName}-tab`).classList.add('active');
}

// Make function globally available
window.switchTabContent = switchTabContent;

// Load product details from API
async function loadProductDetail(productId) {
  const container = document.getElementById('productDetailContainer');
  
  if (!container) return;
  
  // Show loading state
  container.innerHTML = `
    <div class="loading-container">
      <i class="fas fa-spinner fa-spin"></i>
      <p style="margin-top: 20px; color: #666; font-size: 16px;">Loading product details...</p>
    </div>
  `;
  
  try {
    const response = await fetch(`${API_URL}/api/products/${productId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.success && data.product) {
      displayProductDetail(data.product);
    } else {
      showError('Product Not Found', data.message || 'The product you are looking for could not be found.');
    }
  } catch (error) {
    console.error('Error loading product:', error);
    showError('Error Loading Product', 'There was a problem loading the product details. Please try again later.');
  }
}

// Display product details
function displayProductDetail(product) {
  const container = document.getElementById('productDetailContainer');
  
  // Update page title
  document.title = `${product.name} - SkinCeuticels`;
  
  // Build stock status HTML
  const stockStatusClass = product.stock > 0 ? 'in-stock' : 'out-of-stock';
  const stockStatusText = product.stock > 0 
    ? `<i class="fas fa-check-circle"></i> In Stock (${product.stock} available)` 
    : `<i class="fas fa-times-circle"></i> Out of Stock`;
  
  // Build action buttons HTML
  let actionButtonsHTML = '';
  if (product.stock > 0) {
    actionButtonsHTML = `
      <div class="action-buttons">
        <button class="btn btn-primary" onclick="addProductToCart('${product._id}')">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    `;
  } else {
    actionButtonsHTML = `
      <div class="action-buttons">
        <button class="btn btn-disabled" disabled>
          <i class="fas fa-ban"></i> Out of Stock
        </button>
      </div>
    `;
  }
  
  // Display main product container
  container.innerHTML = `
    <div class="product-detail-container">
      <div class="product-image-section">
        <img 
          src="${product.image}" 
          alt="${product.name}" 
          class="product-main-image"
          onerror="this.src='/public/skincare-product-display.png'"
        >
      </div>
      
      <div class="product-info-section">
        <div class="breadcrumb">
          <a href="/index.html">Home</a> / 
          <a href="/products.html">Products</a> / 
          <span>${product.name}</span>
        </div>
        
        <h1 class="product-title">${product.name}</h1>
        
        <span class="product-category">${product.category}</span>
        
        <div class="product-price">$${product.price.toFixed(2)}</div>
        
        <div class="product-stock ${stockStatusClass}">
          ${stockStatusText}
        </div>
        
        <div class="product-description">
          <h3><i class="fas fa-info-circle"></i> Product Overview</h3>
          <p>${product.description}</p>
        </div>
        
        ${product.stock > 0 ? `
        <div class="quantity-selector">
          <label for="productQuantity"><i class="fas fa-sort-numeric-up"></i> Quantity:</label>
          <input 
            type="number" 
            id="productQuantity" 
            class="quantity-input" 
            value="1" 
            min="1" 
            max="${product.stock}"
          >
        </div>
        ` : ''}
        
        ${actionButtonsHTML}
        
        <a href="/products.html" class="back-to-products">
          <i class="fas fa-arrow-left"></i> Back to Products
        </a>
      </div>
    </div>
  `;
  
  // Update tab content with product description
  const fullDescriptionEl = document.getElementById('fullDescription');
  if (fullDescriptionEl) {
    fullDescriptionEl.textContent = product.description;
  }
  
  // Update ingredients tab based on category
  updateIngredientsContent(product.category);
  
  // Update usage tab based on category
  updateUsageContent(product.category);
}

// Update ingredients content based on product category
function updateIngredientsContent(category) {
  const ingredientsContent = document.getElementById('ingredientsContent');
  
  const ingredientsByCategory = {
    'Serums': `
      <ul>
        <li><strong>L-Ascorbic Acid (Vitamin C):</strong> Powerful antioxidant that brightens skin and reduces fine lines</li>
        <li><strong>Ferulic Acid:</strong> Enhances stability and effectiveness of vitamins C and E</li>
        <li><strong>Hyaluronic Acid:</strong> Provides intense hydration and plumps skin</li>
        <li><strong>Peptides:</strong> Support collagen production and skin repair</li>
      </ul>
    `,
    'Moisturizers': `
      <ul>
        <li><strong>Ceramides:</strong> Strengthen skin barrier and retain moisture</li>
        <li><strong>Glycerin:</strong> Attracts water to keep skin hydrated</li>
        <li><strong>Niacinamide:</strong> Improves skin texture and minimizes pores</li>
        <li><strong>Shea Butter:</strong> Nourishes and softens skin</li>
      </ul>
    `,
    'Cleansers': `
      <ul>
        <li><strong>Salicylic Acid:</strong> Gently exfoliates and unclogs pores</li>
        <li><strong>Glycolic Acid:</strong> Removes dead skin cells for brighter complexion</li>
        <li><strong>Aloe Vera:</strong> Soothes and calms irritated skin</li>
        <li><strong>Green Tea Extract:</strong> Provides antioxidant protection</li>
      </ul>
    `,
    'Sunscreens': `
      <ul>
        <li><strong>Zinc Oxide:</strong> Broad-spectrum mineral UV protection</li>
        <li><strong>Titanium Dioxide:</strong> Physical sunblock that reflects UV rays</li>
        <li><strong>Vitamin E:</strong> Antioxidant that protects from free radicals</li>
        <li><strong>Algae Extract:</strong> Provides additional UV protection</li>
      </ul>
    `,
    'Eye Care': `
      <ul>
        <li><strong>Caffeine:</strong> Reduces puffiness and dark circles</li>
        <li><strong>Peptides:</strong> Firm and tighten delicate eye area</li>
        <li><strong>Hyaluronic Acid:</strong> Hydrates and plumps fine lines</li>
        <li><strong>Vitamin K:</strong> Improves circulation and reduces discoloration</li>
      </ul>
    `,
    'Treatments': `
      <ul>
        <li><strong>Retinol:</strong> Accelerates cell turnover and reduces wrinkles</li>
        <li><strong>Alpha Hydroxy Acids:</strong> Exfoliates and brightens skin</li>
        <li><strong>Niacinamide:</strong> Minimizes pores and evens skin tone</li>
        <li><strong>Botanical Extracts:</strong> Soothes and nourishes skin</li>
      </ul>
    `
  };
  
  ingredientsContent.innerHTML = ingredientsByCategory[category] || ingredientsByCategory['Serums'];
}

// Update usage content based on product category
function updateUsageContent(category) {
  const usageContent = document.getElementById('usageContent');
  
  const usageByCategory = {
    'Serums': `
      <p><strong>Morning Routine:</strong></p>
      <ol>
        <li>Cleanse your face with a gentle cleanser</li>
        <li>Apply 4-5 drops of serum to face, neck, and chest</li>
        <li>Allow to absorb completely before applying moisturizer</li>
        <li>Follow with broad-spectrum sunscreen (SPF 30+)</li>
      </ol>
      <p style="margin-top: 20px;"><strong>Tips:</strong> For best results, use once daily in the morning. Store in a cool, dark place to maintain potency.</p>
    `,
    'Moisturizers': `
      <p><strong>Day & Night Use:</strong></p>
      <ol>
        <li>Apply to clean, dry skin after serums</li>
        <li>Use gentle upward motions to massage into face and neck</li>
        <li>Allow to fully absorb (2-3 minutes)</li>
        <li>Use morning and evening for optimal hydration</li>
      </ol>
      <p style="margin-top: 20px;"><strong>Tips:</strong> Can be used twice daily. For extra dry skin, apply a thicker layer at night.</p>
    `,
    'Cleansers': `
      <p><strong>Daily Cleansing:</strong></p>
      <ol>
        <li>Wet face with lukewarm water</li>
        <li>Apply cleanser and gently massage in circular motions</li>
        <li>Focus on areas prone to oil and congestion</li>
        <li>Rinse thoroughly and pat dry</li>
      </ol>
      <p style="margin-top: 20px;"><strong>Tips:</strong> Use morning and evening. Follow with toner and serum for complete routine.</p>
    `,
    'Sunscreens': `
      <p><strong>Sun Protection:</strong></p>
      <ol>
        <li>Apply as the last step of your morning skincare routine</li>
        <li>Use about a nickel-sized amount for face and neck</li>
        <li>Apply 15 minutes before sun exposure</li>
        <li>Reapply every 2 hours or after swimming/sweating</li>
      </ol>
      <p style="margin-top: 20px;"><strong>Tips:</strong> Use daily, even on cloudy days. Essential for preventing premature aging and skin damage.</p>
    `,
    'Eye Care': `
      <p><strong>Eye Area Application:</strong></p>
      <ol>
        <li>Use after cleansing and applying serum</li>
        <li>Dot a small amount (rice grain size) around orbital bone</li>
        <li>Gently pat with ring finger until absorbed</li>
        <li>Avoid pulling or tugging delicate skin</li>
      </ol>
      <p style="margin-top: 20px;"><strong>Tips:</strong> Use morning and night. Store in refrigerator for added de-puffing effect.</p>
    `,
    'Treatments': `
      <p><strong>Treatment Application:</strong></p>
      <ol>
        <li>Apply to clean, dry skin in the evening</li>
        <li>Use a pea-sized amount for entire face</li>
        <li>Allow to absorb before applying moisturizer</li>
        <li>Start with 2-3 times per week, gradually increase</li>
      </ol>
      <p style="margin-top: 20px;"><strong>Tips:</strong> Always use sunscreen during the day when using treatment products. May cause initial sensitivity.</p>
    `
  };
  
  usageContent.innerHTML = usageByCategory[category] || usageByCategory['Serums'];
}

// Show error message
function showError(title, message) {
  const container = document.getElementById('productDetailContainer');
  container.innerHTML = `
    <div class="error-container">
      <i class="fas fa-exclamation-triangle"></i>
      <h2>${title}</h2>
      <p style="color: #666; margin-bottom: 30px;">${message}</p>
      <a href="/products.html" class="btn btn-primary" style="text-decoration: none;">
        <i class="fas fa-arrow-left"></i> Back to Products
      </a>
    </div>
  `;
}

// Add product to cart
async function addProductToCart(productId) {
  const quantityInput = document.getElementById('productQuantity');
  const quantity = quantityInput ? parseInt(quantityInput.value) : 1;
  
  if (quantity < 1) {
    alert('Please select a valid quantity');
    return;
  }
  
  // Check if user is logged in
  const authToken = localStorage.getItem('authToken');
  
  if (!authToken) {
    alert('Please login to add items to cart');
    // Try to open login modal if function exists
    if (typeof window.openAuthModal === 'function') {
      window.openAuthModal('login');
    } else {
      // Redirect to home page where they can login
      window.location.href = '/index.html';
    }
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/api/cart/add`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ productId, quantity })
    });
    
    const data = await response.json();
    
    if (data.success) {
      alert(`✅ Added ${quantity} item(s) to cart!`);
      
      // Update cart count if function exists
      if (typeof window.loadCartCount === 'function') {
        window.loadCartCount();
      }
      
      // Optionally redirect to cart page
      const goToCart = confirm('Product added to cart! Would you like to view your cart?');
      if (goToCart) {
        window.location.href = '/cart.html';
      }
    } else {
      alert('❌ ' + (data.message || 'Failed to add product to cart'));
    }
  } catch (error) {
    console.error('Error adding to cart:', error);
    alert('❌ An error occurred. Please try again.');
  }
}

// Make function globally available
window.addProductToCart = addProductToCart;
