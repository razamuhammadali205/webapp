# SkinCeuticels E-Commerce Setup Guide

## 🎯 Complete Setup Instructions

This guide will walk you through setting up your SkinCeuticels e-commerce website step by step.

---

## 📋 Prerequisites

Before you begin, ensure you have:
- Node.js installed (v14 or higher)
- MongoDB database connection (already configured in `.env`)
- Text editor or IDE (VS Code recommended)
- Terminal/Command prompt access

---

## 🚀 Step 1: Install Dependencies

```bash
# Navigate to project directory
cd /home/user/webapp

# Install all required packages
npm install
```

**Expected output:** You should see npm installing packages like express, mongoose, bcryptjs, etc.

---

## 🗄️ Step 2: Start MongoDB Connection

Your MongoDB connection is already configured in the `.env` file:

```
MONGODB_URI=mongodb+srv://skinceuticals_user:skinceuticals1640@skinceuticals.0g7ycbl.mongodb.net/?appName=skinceuticals
```

**Note:** This database is already set up and ready to use!

---

## 🏃 Step 3: Start the Server

```bash
# Start the development server
npm start
```

**Expected output:**
```
🚀 Server running on port 3000
📱 Local: http://localhost:3000
🌐 Network: http://0.0.0.0:3000
✅ MongoDB Connected Successfully
```

**If you see these messages, your server is running correctly!** ✅

---

## 👤 Step 4: Create Admin Account

1. Open your browser and go to: `http://localhost:3000`
2. Click "REGISTER" in the top right corner
3. Fill in the registration form:
   - **Name:** Admin
   - **Email:** admin@skinceuticels.com
   - **Password:** Admin123!
   - **Confirm Password:** Admin123!
4. Click "Register"

**Important:** After registration, you need to manually set this user as admin in the database.

### Make User Admin (Choose ONE method):

#### Method A: Using MongoDB Compass (GUI - Easiest)
1. Open MongoDB Compass
2. Connect using the connection string from `.env`
3. Navigate to Database: `skinceuticels` → Collection: `users`
4. Find your user (admin@skinceuticels.com)
5. Click "Edit" (pencil icon)
6. Add field: `isAdmin: true`
7. Click "Update"

#### Method B: Using Mongo Shell (Command Line)
```bash
# Connect to MongoDB
mongosh "mongodb+srv://skinceuticals_user:skinceuticals1640@skinceuticals.0g7ycbl.mongodb.net/skinceuticels"

# Run this command (replace with your actual email)
db.users.updateOne(
  { email: "admin@skinceuticels.com" },
  { $set: { isAdmin: true } }
)

# Exit
exit
```

---

## 📦 Step 5: Add Products

Now let's add the 7 products from your Christmas sale!

### Access Admin Panel

1. Go to: `http://localhost:3000`
2. Login with your admin account (admin@skinceuticels.com / Admin123!)
3. Go to: `http://localhost:3000/admin.html`

### Add Each Product

Use the "Add New Product" form to add these 7 products:

---

### ✨ Product 1: C E Ferulic® with 15% L-Ascorbic Acid

**Product Name:** C E Ferulic® with 15% L-Ascorbic Acid

**Category:** Serums

**Price:** 135.00

**Stock Quantity:** 50

**Description:**
C E Ferulic® is a revolutionary antioxidant combination that delivers advanced environmental protection by neutralizing free radicals caused by UVA/UVB, infrared radiation (IRA), and ozone pollution (O3). This potent serum features a synergistic antioxidant combination of 15% pure vitamin C (L-ascorbic acid), 1% vitamin E (alpha tocopherol), and 0.5% ferulic acid. Beyond its protective benefits, it significantly improves the appearance of lines and wrinkles, the loss of firmness, and brightens the skin's overall complexion. Once absorbed, this vitamin C serum remains effective for a minimum of 72 hours, making it an essential first step in any morning skincare routine. It is ideal for normal, dry, and sensitive skin types experiencing aging concerns or discoloration.

**Image:** Upload a product image (you can use any serum bottle image for now)

**Featured Product:** ✓ Check this box

---

### ✨ Product 2: A.G.E. Interrupter Ultra Serum

**Product Name:** A.G.E. Interrupter Ultra Serum

**Category:** Serums

**Price:** 170.00

**Stock Quantity:** 50

**Description:**
A.G.E. Interrupter Ultra is a highly concentrated anti-aging serum designed to target the visible signs of aging caused by advanced glycation end-products (A.G.E.). Glycation occurs when excess sugar molecules bind to collagen and elastin fibers, causing them to become rigid and prone to breaking. This advanced formula features a high concentration of Proxylane, wild fruit flavonoids, and glycyrrhetinic acid to help restore water and nutrients to the skin while supporting the skin's natural barrier. This serum specifically addresses the thinning of the skin, deep wrinkles, and the loss of elasticity and firmness associated with the glycation process. Regular use helps to "interrupt" the aging cycle, resulting in a significantly more resilient, plumped, and youthful-looking complexion.

**Image:** Upload a product image

**Featured Product:** ☐ Leave unchecked

---

### ✨ Product 3: Hyaluronic Acid Intensifier Multi-Glycan

**Product Name:** Hyaluronic Acid Intensifier Multi-Glycan

**Category:** Serums

**Price:** 115.00

**Stock Quantity:** 50

**Description:**
The Hyaluronic Acid Intensifier (H.A.) is a multi-beneficial corrective serum proven to amplify the skin's hyaluronic acid levels. This unique formulation contains a high concentration of pure hyaluronic acid, proxylane™, and botanical extracts of licorice root and purple rice to support skin's hyaluronic acid levels and deliver surface hydration. Unlike standard HA serums that only hydrate the surface, this "multi-glycan" formula helps improve the visible appearance of firmness, smoothness, and facial plumpness by stimulating the skin's internal moisture reservoirs. It effectively targets concerns such as "crow's feet," nasolabial folds, and marionette lines for a smoother, tighter surface. This serum is suitable for all skin types and can be used as part of a home skincare regimen after dermal fillers.

**Image:** Upload a product image

**Featured Product:** ✓ Check this box

---

### ✨ Product 4: A.G.E. Advanced Eye for Dark Circles 15ml

**Product Name:** A.G.E. Advanced Eye for Dark Circles 15ml

**Category:** Eye Care

**Price:** 116.00

**Stock Quantity:** 50

**Description:**
Specifically formulated for the delicate skin around the eyes, A.G.E. Advanced Eye is a multi-dimensional treatment designed to fight the appearance of dark circles, puffiness, and crow's feet. Utilizing the same "anti-glycation" technology as the face serum, this cream targets the glycation process that leads to sagging and thinning of the under-eye skin. It is enriched with optical diffusers to immediately diffuse light and improve the radiance of tired-looking eyes. Key ingredients work to strengthen the skin's support structure, reducing the appearance of deep-seated wrinkles and fine lines. The rich, hydrating texture helps to soothe the dry, sensitive eye area while active botanicals work to diminish the blue and brown undertones of dark circles.

**Image:** Upload a product image

**Featured Product:** ☐ Leave unchecked

---

### ✨ Product 5: P-TIOX 30ml

**Product Name:** P-TIOX 30ml

**Category:** Serums

**Price:** 140.00

**Stock Quantity:** 50

**Description:**
P-TIOX is a state-of-the-art peptide-powered serum designed to reduce the appearance of expression lines and improve overall skin texture. Often referred to as a topical alternative to injectable neurotoxins, this serum utilizes a concentrated complex of advanced peptides to modulate muscle contractions that lead to dynamic wrinkles, such as forehead lines, frown lines, and "bunny lines" on the nose. The formula is further enhanced with PHA (gluconolactone) to gently exfoliate the skin's surface, promoting a smoother and more glass-like finish. P-TIOX is ideal for those who want to prolong the effects of professional cosmetic procedures or for those seeking a non-invasive way to soften the face's more active expression areas.

**Image:** Upload a product image

**Featured Product:** ☐ Leave unchecked

---

### ✨ Product 6: Best Sellers Discovery Set

**Product Name:** Best Sellers Discovery Set

**Category:** Treatments

**Price:** 400.00

**Stock Quantity:** 50

**Description:**
The Best Sellers Discovery Set is a curated collection of the brand's most iconic and effective formulas, providing a complete, high-performance skincare routine in one package. This set is designed to introduce users to a comprehensive regimen that cleanses, prevents, corrects, and moisturizes. Typically including the flagship C E Ferulic antioxidant serum, a high-potency corrective treatment like the H.A. Intensifier or A.G.E. Interrupter, and a premium moisturizer or eye treatment, this set addresses all major skin concerns from environmental damage to aging and dehydration. It offers a significant value compared to purchasing the items individually. This discovery set is perfect for skincare enthusiasts looking to upgrade their entire routine or as a luxury gift for the holidays.

**Image:** Upload a product image

**Featured Product:** ✓ Check this box

---

### ✨ Product 7: Advanced RGN-6 50ml

**Product Name:** Advanced RGN-6 50ml

**Category:** Moisturizers

**Price:** 195.00

**Stock Quantity:** 50

**Description:**
Advanced RGN-6 is an intensive, regenerative night cream designed to support the skin's natural repair cycle during sleep. Formulated with a proprietary complex of six regenerative peptides and growth factors, this moisturizer works deep within the skin's layers to stimulate collagen production and cellular turnover. It is specifically engineered to address advanced signs of aging, including deep wrinkles, significant loss of density, and uneven skin tone. The rich, emollient base reinforces the skin's moisture barrier, preventing transepidermal water loss and leaving the skin feeling incredibly soft and supple by morning. Advanced RGN-6 also contains soothing botanical agents to calm inflammation and redness, making it suitable for post-procedure skin or extremely dry, mature skin types.

**Image:** Upload a product image

**Featured Product:** ☐ Leave unchecked

---

## 📸 Step 6: Upload Product Images

For each product, you'll need to upload an image. You have two options:

### Option A: Use Placeholder Images (Quick Start)
The system will automatically use placeholder images if you don't upload one initially.

### Option B: Upload Real Product Images
1. Find product images online (Google Images, official SkinCeuticals website, etc.)
2. Save images to your computer
3. When adding products in admin panel, click "Choose File" under "Product Image"
4. Select the image from your computer
5. The image will be uploaded automatically when you save the product

**Recommended Image Specifications:**
- Format: JPG or PNG
- Size: 800x800 pixels (or similar square ratio)
- File size: Under 2MB
- Background: White or transparent

---

## ✅ Step 7: Verify Products Are Visible

1. **On Admin Panel:** Go to `http://localhost:3000/admin.html`
   - You should see all 7 products listed in the "All Products" section
   - Each product should show image, name, price, and stock

2. **On Products Page:** Go to `http://localhost:3000/products.html`
   - All products should be visible to everyone (logged in or not)
   - Products should display in a grid layout
   - Each product should have an "Add to cart" button (if in stock)

3. **Test Product Detail Page:**
   - Click "View Details" on any product
   - Should redirect to `http://localhost:3000/product-detail.html?id=PRODUCT_ID`
   - Should show full product information with proper styling
   - Should match website color scheme (#3a6f91, #64c4e2)

---

## 🎨 Step 8: Customize (Optional)

### Update Logo
Replace the placeholder logo images:
- Header logo: `/about us/download.png`
- Or update the `<img>` src in HTML files

### Update Colors
The website uses these primary colors:
- Primary Blue: `#3a6f91`
- Accent Blue: `#64c4e2`
- Dark Background: `#111` and `#0b0b0b`
- White Background: `#ffffff`

These colors are already applied throughout the site for consistency!

---

## 🐛 Troubleshooting

### Problem: Products not showing on products.html

**Solution 1:** Check if products exist in database
- Go to admin panel: `http://localhost:3000/admin.html`
- If no products are shown, add them using the form above

**Solution 2:** Check browser console
- Press F12 in browser
- Go to "Console" tab
- Look for any red error messages
- Common issue: MongoDB not connected

**Solution 3:** Restart server
```bash
# Stop server (Ctrl+C)
# Start again
npm start
```

### Problem: "Please login first" when accessing admin panel

**Solution:**
1. Make sure you've created an account
2. Make sure you set `isAdmin: true` in MongoDB (see Step 4)
3. Clear browser cache and cookies
4. Login again with admin credentials

### Problem: Cannot add products - "Authentication failed"

**Solution:**
1. Logout and login again
2. Check that your account has `isAdmin: true` in database
3. Check browser console for specific error message

### Problem: Images not displaying

**Solution:**
- Images uploaded in admin panel are saved to `/uploads/` directory
- Default fallback image is `/public/skincare-product-display.png`
- Make sure uploaded images are under 5MB
- Accepted formats: JPG, PNG, WEBP

### Problem: Product detail page shows "Product Not Found"

**Solution:**
1. Check the URL has a valid product ID: `?id=XXXXXXXXX`
2. Verify product exists in admin panel
3. Check browser console for API errors
4. Verify MongoDB connection is active

---

## 🔐 Security Notes

### Important Security Reminders:

1. **Change Default Admin Password**
   - After first login, change the password to something secure
   - Don't use simple passwords like "admin123"

2. **Environment Variables**
   - Never commit `.env` file to git
   - Keep MongoDB credentials private
   - Change JWT_SECRET in production

3. **HTTPS in Production**
   - Use HTTPS when deploying to production
   - Never send passwords over HTTP

---

## 📱 Testing Checklist

Use this checklist to ensure everything works:

- [ ] Server starts without errors
- [ ] MongoDB connects successfully
- [ ] Can register new user account
- [ ] Admin account has `isAdmin: true` in database
- [ ] Can access admin panel at `/admin.html`
- [ ] Can add new products with all fields
- [ ] Can upload product images
- [ ] All 7 products are added successfully
- [ ] Products visible on `/products.html` (without login)
- [ ] Can filter products by category
- [ ] Can click "View Details" on any product
- [ ] Product detail page shows correct information
- [ ] Product detail page styling matches website (blue colors)
- [ ] Can add products to cart (requires login)
- [ ] Can update product from admin panel
- [ ] Can delete product from admin panel

---

## 🎉 Success!

If you've completed all steps above, your SkinCeuticels e-commerce website is now fully functional!

### What You've Accomplished:
✅ Server running successfully
✅ Database connected
✅ Admin account created
✅ 7 products added with complete descriptions
✅ Products visible on website
✅ Product detail pages working
✅ Add to cart functionality active
✅ Professional styling matching brand colors

### Next Steps:
1. Test the shopping experience from a user's perspective
2. Add more products as needed
3. Customize the design further if desired
4. Deploy to production when ready

---

## 📞 Need Help?

If you encounter any issues not covered in this guide:

1. Check the browser console (F12) for JavaScript errors
2. Check server terminal for backend errors
3. Verify MongoDB connection is active
4. Make sure all dependencies are installed (`npm install`)
5. Try restarting the server

---

## 🚀 Quick Start Commands

```bash
# Start server
npm start

# Access website
http://localhost:3000

# Access admin panel
http://localhost:3000/admin.html

# View products page
http://localhost:3000/products.html

# Check if server is healthy
http://localhost:3000/api/health
```

---

**Last Updated:** December 27, 2025
**Version:** 1.0.0
**Platform:** SkinCeuticels E-Commerce
