// Admin Panel JavaScript
const API_URL = window.location.origin;
let authToken = localStorage.getItem('authToken');
let currentEditProductId = null;

// Check authentication
if (!authToken) {
  alert('Please login first');
  window.location.href = '/index.html';
}

// Verify admin access
async function verifyAdmin() {
  try {
    const response = await fetch(`${API_URL}/api/auth/me`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    const data = await response.json();
    
    if (!data.success || !data.user.isAdmin) {
      alert('Access denied. Admin privileges required.');
      window.location.href = '/index.html';
      return false;
    }
    return true;
  } catch (error) {
    console.error('Admin verification failed:', error);
    window.location.href = '/index.html';
    return false;
  }
}

// Initialize admin panel
document.addEventListener('DOMContentLoaded', async () => {
  const isAdmin = await verifyAdmin();
  if (isAdmin) {
    loadProducts();
    setupEventListeners();
  }
});

// Setup event listeners
function setupEventListeners() {
  // Image preview
  const imageInput = document.getElementById('productImage');
  if (imageInput) {
    imageInput.addEventListener('change', handleImagePreview);
  }

  // Form submission
  const productForm = document.getElementById('productForm');
  if (productForm) {
    productForm.addEventListener('submit', handleProductSubmit);
  }
}

// Tab switching
function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  
  // Find the clicked button and add active class
  const buttons = document.querySelectorAll('.tab-btn');
  buttons.forEach(btn => {
    if (btn.textContent.toLowerCase().includes(tabName)) {
      btn.classList.add('active');
    }
  });
  
  document.getElementById(`${tabName}-tab`).classList.add('active');

  if (tabName === 'products') {
    loadProducts();
  } else if (tabName === 'orders') {
    loadOrders();
  }
}

// Logout
function logout() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userData');
  window.location.href = '/index.html';
}

// Show alert
function showAlert(message, type) {
  const alertDiv = document.getElementById('product-alert');
  if (alertDiv) {
    alertDiv.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    setTimeout(() => {
      alertDiv.innerHTML = '';
    }, 5000);
  } else {
    alert(message);
  }
}

// Handle image preview
function handleImagePreview(e) {
  const file = e.target.files[0];
  const preview = document.getElementById('imagePreview');
  
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      preview.innerHTML = `<img src="${e.target.result}" alt="Preview" style="max-width: 200px; border-radius: 8px;">`;
    };
    reader.readAsDataURL(file);
  } else {
    preview.innerHTML = '';
  }
}

// Handle product form submission
async function handleProductSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const productId = document.getElementById('productId').value;
  
  // Convert featured checkbox to string
  const featuredCheckbox = document.getElementById('productFeatured');
  formData.set('featured', featuredCheckbox.checked ? 'true' : 'false');
  
  // Check if image is required for new products
  if (!productId && !formData.get('image')) {
    showAlert('Please select a product image', 'error');
    return;
  }
  
  try {
    const url = productId 
      ? `${API_URL}/api/products/${productId}`
      : `${API_URL}/api/products`;
    
    const method = productId ? 'PUT' : 'POST';
    
    const response = await fetch(url, {
      method: method,
      headers: {
        'Authorization': `Bearer ${authToken}`
      },
      body: formData
    });

    const data = await response.json();
    
    if (data.success) {
      showAlert(data.message, 'success');
      resetProductForm();
      loadProducts(); // Reload products to show updated list
    } else {
      showAlert(data.message || 'Error saving product', 'error');
    }
  } catch (error) {
    console.error('Error saving product:', error);
    showAlert('Failed to save product. Please try again.', 'error');
  }
}

// Reset product form
function resetProductForm() {
  const form = document.getElementById('productForm');
  if (form) {
    form.reset();
  }
  
  const productId = document.getElementById('productId');
  if (productId) {
    productId.value = '';
  }
  
  const imagePreview = document.getElementById('imagePreview');
  if (imagePreview) {
    imagePreview.innerHTML = '';
  }
  
  const submitBtnText = document.getElementById('submitBtnText');
  if (submitBtnText) {
    submitBtnText.textContent = 'Add Product';
  }
  
  currentEditProductId = null;
}

// Load products
async function loadProducts() {
  const container = document.getElementById('productsContainer');
  const loading = document.getElementById('productsLoading');
  
  if (!container) return;
  
  if (loading) {
    loading.style.display = 'block';
  }
  container.innerHTML = '';
  
  try {
    const response = await fetch(`${API_URL}/api/products`);
    const data = await response.json();
    
    if (loading) {
      loading.style.display = 'none';
    }
    
    console.log('Products loaded:', data); // Debug log
    
    if (data.success && data.products && data.products.length > 0) {
      container.innerHTML = data.products.map(product => `
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}" onerror="this.src='/public/skincare-product-display.png'">
          <div class="product-card-body">
            <h3>${product.name}</h3>
            <div class="price">$${product.price.toFixed(2)}</div>
            <div class="stock">Stock: ${product.stock} | ${product.category}</div>
            ${product.featured ? '<span class="badge" style="background: #f39c12; color: white; padding: 2px 8px; border-radius: 4px; font-size: 12px;">Featured</span>' : ''}
            <div class="product-card-actions">
              <button class="btn btn-primary" onclick="editProduct('${product._id}')">
                <i class="fas fa-edit"></i> Edit
              </button>
              <button class="btn btn-danger" onclick="deleteProduct('${product._id}')">
                <i class="fas fa-trash"></i> Delete
              </button>
            </div>
          </div>
        </div>
      `).join('');
    } else {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1/-1; text-align: center; padding: 60px;">
          <i class="fas fa-box-open" style="font-size: 64px; color: #ddd;"></i>
          <h3>No Products Yet</h3>
          <p>Add your first product using the form above</p>
        </div>
      `;
    }
  } catch (error) {
    console.error('Error loading products:', error);
    if (loading) {
      loading.style.display = 'none';
    }
    container.innerHTML = '<div class="alert alert-error">Failed to load products. Make sure the server is running and MongoDB is connected.</div>';
  }
}

// Edit product
async function editProduct(productId) {
  try {
    // Fetch product details
    const response = await fetch(`${API_URL}/api/products/${productId}`);
    const data = await response.json();
    
    if (data.success && data.product) {
      const product = data.product;
      
      // Fill form fields
      document.getElementById('productId').value = product._id;
      document.getElementById('productName').value = product.name;
      document.getElementById('productCategory').value = product.category;
      document.getElementById('productPrice').value = product.price;
      document.getElementById('productStock').value = product.stock;
      document.getElementById('productDescription').value = product.description;
      document.getElementById('productFeatured').checked = product.featured || false;
      document.getElementById('submitBtnText').textContent = 'Update Product';
      
      // Show current image
      document.getElementById('imagePreview').innerHTML = `<img src="${product.image}" alt="Current" style="max-width: 200px; border-radius: 8px;" onerror="this.src='/public/skincare-product-display.png'">`;
      
      currentEditProductId = product._id;
      
      // Scroll to form
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      showAlert('Failed to load product details', 'error');
    }
  } catch (error) {
    console.error('Error loading product for edit:', error);
    showAlert('Failed to load product details', 'error');
  }
}

// Delete product
async function deleteProduct(productId) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  
  try {
    const response = await fetch(`${API_URL}/api/products/${productId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });

    const data = await response.json();
    
    if (data.success) {
      showAlert('Product deleted successfully', 'success');
      loadProducts(); // Reload products after deletion
    } else {
      showAlert(data.message || 'Error deleting product', 'error');
    }
  } catch (error) {
    console.error('Error deleting product:', error);
    showAlert('Failed to delete product', 'error');
  }
}

// Load orders
async function loadOrders() {
  const container = document.getElementById('ordersContainer');
  const loading = document.getElementById('ordersLoading');
  
  if (!container) return;
  
  if (loading) {
    loading.style.display = 'block';
  }
  container.innerHTML = '';
  
  try {
    const response = await fetch(`${API_URL}/api/orders`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    const data = await response.json();
    
    if (loading) {
      loading.style.display = 'none';
    }
    
    if (data.success && data.orders && data.orders.length > 0) {
      container.innerHTML = `
        <table class="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${data.orders.map(order => `
              <tr>
                <td>#${order._id.slice(-8)}</td>
                <td>${order.user ? order.user.name : 'N/A'}<br><small>${order.user ? order.user.email : ''}</small></td>
                <td>${order.items ? order.items.length : 0} items</td>
                <td><strong>$${order.totalAmount ? order.totalAmount.toFixed(2) : '0.00'}</strong></td>
                <td><span class="status-badge status-${order.orderStatus}">${order.orderStatus}</span></td>
                <td>${new Date(order.createdAt).toLocaleDateString()}</td>
                <td>
                  <select onchange="updateOrderStatus('${order._id}', this.value)" style="padding: 5px; border-radius: 4px;">
                    <option value="">Change Status</option>
                    <option value="pending" ${order.orderStatus === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="processing" ${order.orderStatus === 'processing' ? 'selected' : ''}>Processing</option>
                    <option value="shipped" ${order.orderStatus === 'shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="delivered" ${order.orderStatus === 'delivered' ? 'selected' : ''}>Delivered</option>
                    <option value="cancelled" ${order.orderStatus === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                  </select>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else {
      container.innerHTML = `
        <div class="empty-state" style="text-align: center; padding: 60px;">
          <i class="fas fa-shopping-bag" style="font-size: 64px; color: #ddd;"></i>
          <h3>No Orders Yet</h3>
          <p>Orders will appear here once customers start placing them</p>
        </div>
      `;
    }
  } catch (error) {
    console.error('Error loading orders:', error);
    if (loading) {
      loading.style.display = 'none';
    }
    container.innerHTML = '<div class="alert alert-error">Failed to load orders</div>';
  }
}

// Update order status
async function updateOrderStatus(orderId, newStatus) {
  if (!newStatus) return;
  
  try {
    const response = await fetch(`${API_URL}/api/orders/${orderId}/status`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ orderStatus: newStatus })
    });

    const data = await response.json();
    
    if (data.success) {
      showAlert('Order status updated successfully', 'success');
      loadOrders();
    } else {
      showAlert(data.message || 'Error updating order status', 'error');
    }
  } catch (error) {
    console.error('Error updating order status:', error);
    showAlert('Failed to update order status', 'error');
  }
}

// Make functions globally available
window.switchTab = switchTab;
window.logout = logout;
window.resetProductForm = resetProductForm;
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.updateOrderStatus = updateOrderStatus;
