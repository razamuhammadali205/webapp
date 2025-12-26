#!/bin/bash

echo "Updating HTML files with backend integration..."

# Update products.html
if [ -f "products.html" ]; then
  # Add scripts after title
  if ! grep -q "public/app.js" products.html; then
    sed -i '/<title>Skincuticels<\/title>/a\  <script src="/public/app.js"><\/script>\n  <script src="/public/products-loader.js"><\/script>' products.html
  fi
  
  # Update login/register links
  sed -i 's/<a href="#">LOGIN<\/a>/<a href="#" data-login-btn>LOGIN<\/a>/g' products.html
  sed -i 's/<a href="#">REGISTER<\/a>/<a href="#" data-register-btn>REGISTER<\/a>/g' products.html
  
  echo "✓ Updated products.html"
fi

# Update cart.html
if [ -f "cart.html" ]; then
  if ! grep -q "public/app.js" cart.html; then
    sed -i '/<title>Skincuticels<\/title>/a\  <script src="/public/app.js"><\/script>\n  <script src="/public/cart-loader.js"><\/script>' cart.html
  fi
  
  sed -i 's/<a href="#">LOGIN<\/a>/<a href="#" data-login-btn>LOGIN<\/a>/g' cart.html
  sed -i 's/<a href="#">REGISTER<\/a>/<a href="#" data-register-btn>REGISTER<\/a>/g' cart.html
  
  echo "✓ Updated cart.html"
fi

# Update product-detail.html
if [ -f "product-detail.html" ]; then
  if ! grep -q "public/app.js" product-detail.html; then
    sed -i '/<title>Skincuticels<\/title>/a\  <script src="/public/app.js"><\/script>\n  <script src="/public/product-detail-loader.js"><\/script>' product-detail.html
  fi
  
  sed -i 's/<a href="#">LOGIN<\/a>/<a href="#" data-login-btn>LOGIN<\/a>/g' product-detail.html
  sed -i 's/<a href="#">REGISTER<\/a>/<a href="#" data-register-btn>REGISTER<\/a>/g' product-detail.html
  
  echo "✓ Updated product-detail.html"
fi

# Update index.html
if [ -f "index.html" ]; then
  if ! grep -q "public/app.js" index.html; then
    sed -i '/<title>Skincuticels<\/title>/a\  <script src="/public/app.js"><\/script>' index.html
  fi
  
  sed -i 's/<a href="#">LOGIN<\/a>/<a href="#" data-login-btn>LOGIN<\/a>/g' index.html
  sed -i 's/<a href="#">REGISTER<\/a>/<a href="#" data-register-btn>REGISTER<\/a>/g' index.html
  
  echo "✓ Updated index.html"
fi

# Update other HTML files
for file in aboutus.html blogs.html contactus.html privacy.html refundpolicy.html shippingpolicy.html terms.html article1.html; do
  if [ -f "$file" ]; then
    if ! grep -q "public/app.js" "$file"; then
      sed -i '/<title>Skincuticels<\/title>/a\  <script src="/public/app.js"><\/script>' "$file"
    fi
    
    sed -i 's/<a href="#">LOGIN<\/a>/<a href="#" data-login-btn>LOGIN<\/a>/g' "$file"
    sed -i 's/<a href="#">REGISTER<\/a>/<a href="#" data-register-btn>REGISTER<\/a>/g' "$file"
    
    echo "✓ Updated $file"
  fi
done

echo ""
echo "All HTML files have been updated!"
echo "Run 'pm2 start ecosystem.config.cjs' to start the server."
