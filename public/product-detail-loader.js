// Product detail page functionality
const API_URL = window.location.origin;

document.addEventListener('DOMContentLoaded', function() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  
  if (!productId) {
    alert('Product not found');
    window.location.href = '/products.html';
    return;
  }
  
  loadProductDetail(productId);
});

// Load product details
async function loadProductDetail(productId) {
  const detailContainer = document.getElementById('productDetailContainer');
  
  if (!detailContainer) return;
  
  // Show loading
  detailContainer.innerHTML = `
    <div style="text-align: center; padding: 100px;">
      <i class="fas fa-spinner fa-spin" style="font-size: 48px; color: #3a6f91;"></i>
      <p style="margin-top: 20px; color: #666;">Loading product...</p>
    </div>
  `;
  
  try {
    const response = await fetch(`${API_URL}/api/products/${productId}`);
    const data = await response.json();
    
    if (data.success && data.product) {
      displayProductDetail(data.product);
    } else {
      detailContainer.innerHTML = `
        <div style="text-align: center; padding: 100px;">
          <i class="fas fa-exclamation-triangle" style="font-size: 48px; color: #e74c3c;"></i>
          <h2 style="margin-top: 20px; color: #666;">Product Not Found</h2>
          <a href="/products.html" style="display: inline-block; margin-top: 20px; padding: 12px 30px; background: #3a6f91; color: white; text-decoration: none; border-radius: 5px;">
            Back to Products
          </a>
        </div>
      `;
    }
  } catch (error) {
    console.error('Error loading product:', error);
    detailContainer.innerHTML = `
      <div style="text-align: center; padding: 100px;">
        <p style="color: #e74c3c;">Error loading product. Please try again.</p>
      </div>
    `;
  }
}

// Display product detail
function displayProductDetail(product) {
  const detailContainer = document.getElementById('productDetailContainer');
  
  detailContainer.innerHTML = `
    <div style="max-width: 1200px; margin: 40px auto; padding: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; background: white; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
      <div>
        <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 10px;" onerror="this.src='/about us/download.png'">
      </div>
      <div>
        <h1 style="margin-bottom: 10px; color: #333;">${product.name}</h1>
        <p style="color: #666; margin-bottom: 20px; font-size: 14px;">${product.category}</p>
        <div style="font-size: 32px; color: #27ae60; font-weight: bold; margin-bottom: 20px;">
          $${product.price.toFixed(2)}
        </div>
        <p style="color: ${product.stock > 0 ? '#27ae60' : '#e74c3c'}; font-weight: bold; margin-bottom: 20px;">
          ${product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
        </p>
        <div style="margin-bottom: 30px;">
          <h3 style="margin-bottom: 10px;">Description</h3>
          <p style="line-height: 1.6; color: #666;">${product.description}</p>
        </div>
        <div style="display: flex; gap: 10px; margin-bottom: 20px;">
          <label style="font-weight: bold;">Quantity:</label>
          <input type="number" id="productQuantity" value="1" min="1" max="${product.stock}" style="width: 80px; padding: 8px; border: 1px solid #ddd; border-radius: 5px;">
        </div>
        ${product.stock > 0 
          ? `<button onclick="addProductToCart('${product._id}')" style="padding: 15px 40px; background: #3a6f91; color: white; border: none; border-radius: 5px; font-size: 16px; cursor: pointer; width: 100%;">
              <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>`
          : `<button disabled style="padding: 15px 40px; background: #999; color: white; border: none; border-radius: 5px; font-size: 16px; width: 100%; cursor: not-allowed;">
              Out of Stock
            </button>`
        }
        <a href="/products.html" style="display: block; text-align: center; margin-top: 20px; color: #3a6f91; text-decoration: none;">
          <i class="fas fa-arrow-left"></i> Back to Products
        </a>
      </div>
    </div>
  `;
}

// Add product to cart
async function addProductToCart(productId) {
  const quantity = parseInt(document.getElementById('productQuantity').value);
  
  if (quantity < 1) {
    alert('Please select a valid quantity');
    return;
  }
  
  await addToCart(productId, quantity);
}
