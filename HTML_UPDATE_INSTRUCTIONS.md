# HTML Files Update Instructions

## Important: Manual Updates Required

The following HTML files need to be updated to work with the backend system. Due to their size, these updates need to be done manually or with careful editing.

## Universal Changes (Apply to ALL HTML files)

### 1. Add Required Scripts to `<head>` section
Add these lines after the `<title>` tag in every HTML file:

\`\`\`html
<script src="/public/app.js"></script>
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
\`\`\`

### 2. Update LOGIN and REGISTER Links
Find these lines in the header:
\`\`\`html
<a href="#">LOGIN</a>
<a href="#">REGISTER</a>
\`\`\`

Replace with:
\`\`\`html
<a href="#" data-login-btn>LOGIN</a>
<a href="#" data-register-btn>REGISTER</a>
\`\`\`

## File-Specific Updates

### products.html
1. Add after FontAwesome link:
\`\`\`html
<script src="/public/products-loader.js"></script>
\`\`\`

2. Replace the entire `.products-grid` div content with:
\`\`\`html
<div class="products-grid">
  <!-- Products will be loaded dynamically from database -->
</div>
\`\`\`

3. Update category buttons to match database categories:
\`\`\`html
<button class="cat-btn active">All</button>
<button class="cat-btn">Serums</button>
<button class="cat-btn">Moisturizers</button>
<button class="cat-btn">Cleansers</button>
<button class="cat-btn">Sunscreens</button>
<button class="cat-btn">Eye Care</button>
<button class="cat-btn">Treatments</button>
\`\`\`

### cart.html
1. Add after FontAwesome link:
\`\`\`html
<script src="/public/cart-loader.js"></script>
\`\`\`

2. Update the cart table structure:
\`\`\`html
<div id="cartContainer" class="cart-container">
  <h1>Your Shopping Cart</h1>
  <table>
    <thead>
      <tr>
        <th>Product</th>
        <th>Name</th>
        <th>Quantity</th>
        <th>Price</th>
        <th>Subtotal</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody id="cartBody">
      <!-- Cart items will be loaded dynamically -->
    </tbody>
  </table>

  <div class="total">Total: <span id="cartTotal">$0.00</span></div>
  <div style="text-align:right; margin-top:15px;">
    <button id="checkoutBtn" onclick="proceedToCheckout()" class="checkout-btn" style="display:none;">
      Proceed to Checkout
    </button>
  </div>
</div>
\`\`\`

### product-detail.html
1. Add after FontAwesome link:
\`\`\`html
<script src="/public/product-detail-loader.js"></script>
\`\`\`

2. Replace the main content area with:
\`\`\`html
<div id="productDetailContainer">
  <!-- Product details will be loaded dynamically -->
</div>
\`\`\`

### index.html
1. Update featured products section (if any) to load dynamically:
\`\`\`html
<div id="featuredProducts">
  <!-- Will be populated by JavaScript -->
</div>

<script>
// Load featured products on homepage
async function loadFeaturedProducts() {
  try {
    const response = await fetch('/api/products?featured=true');
    const data = await response.json();
    
    if (data.success && data.products.length > 0) {
      const container = document.getElementById('featuredProducts');
      container.innerHTML = data.products.slice(0, 4).map(product => `
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>$${product.price.toFixed(2)}</p>
          <button onclick="window.location.href='/product-detail.html?id=${product._id}'">
            View Details
          </button>
        </div>
      `).join('');
    }
  } catch (error) {
    console.error('Error loading featured products:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadFeaturedProducts);
</script>
\`\`\`

## Quick Update Script

You can also use this approach to update all files automatically:

Create a file `/home/user/webapp/update-html.sh`:

\`\`\`bash
#!/bin/bash

# Add scripts to all HTML files
for file in *.html; do
  if [ "$file" != "admin.html" ] && [ "$file" != "checkout.html" ]; then
    # Check if app.js is not already included
    if ! grep -q "public/app.js" "$file"; then
      # Add after <title> tag
      sed -i '/<title>/a\  <script src="/public/app.js"></script>\n  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">' "$file"
    fi
    
    # Update login/register links
    sed -i 's/<a href="#">LOGIN<\/a>/<a href="#" data-login-btn>LOGIN<\/a>/g' "$file"
    sed -i 's/<a href="#">REGISTER<\/a>/<a href="#" data-register-btn>REGISTER<\/a>/g' "$file"
  fi
done

echo "HTML files updated!"
\`\`\`

Run it with:
\`\`\`bash
chmod +x /home/user/webapp/update-html.sh
/home/user/webapp/update-html.sh
\`\`\`

## Testing After Updates

1. Start the server:
\`\`\`bash
pm2 start ecosystem.config.cjs
\`\`\`

2. Test each page:
- Visit http://localhost:3000/index.html
- Click LOGIN/REGISTER - modals should appear
- Navigate to products.html - products should load from database
- Click on a product - should go to detail page
- Add to cart - should work after login
- View cart - should show cart items
- Proceed to checkout - should show checkout form

## Troubleshooting

### Scripts Not Loading
- Check browser console for errors
- Ensure paths start with `/public/`
- Clear browser cache (Ctrl+Shift+R)

### Authentication Not Working
- Check that authToken is being stored in localStorage
- Verify API endpoints are responding (check Network tab)
- Ensure MongoDB is connected

### Products Not Loading
- Check server logs: `pm2 logs`
- Verify MongoDB connection in `.env`
- Add some products through admin panel first

### Cart Issues
- Ensure user is logged in
- Check that cart API endpoints are working
- Verify product IDs are valid

## Complete Example: products.html Header Section

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Products - Skincuticels</title>
  <script src="/public/app.js"></script>
  <script src="/public/products-loader.js"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <style>
    /* Existing styles */
  </style>
</head>
\`\`\`

## Complete Example: Cart Table Section

\`\`\`html
<div id="cartContainer" class="cart-container">
  <h1>Your Shopping Cart</h1>
  <table>
    <thead>
      <tr>
        <th>Product</th>
        <th>Name</th>
        <th>Quantity</th>
        <th>Price</th>
        <th>Subtotal</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody id="cartBody">
      <!-- Cart items loaded by cart-loader.js -->
    </tbody>
  </table>

  <div class="total">Total: <span id="cartTotal">$0.00</span></div>
  <div style="text-align:right; margin-top:15px;">
    <button id="checkoutBtn" onclick="proceedToCheckout()" class="checkout-btn" style="display:none;">
      Proceed to Checkout
    </button>
  </div>
</div>
\`\`\`

---

After making these changes, all features will be fully functional!
