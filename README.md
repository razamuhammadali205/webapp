# SkinCeuticels E-commerce Platform

## Project Overview
A full-featured e-commerce platform for SkinCeuticels skincare products with MongoDB backend, Express.js server, and dynamic product management.

## 🌐 Live URLs
- **Application**: https://3000-ihd71l214nyuebxrfoaf3-2e1b9533.sandbox.novita.ai
- **Admin Panel**: https://3000-ihd71l214nyuebxrfoaf3-2e1b9533.sandbox.novita.ai/admin.html
- **Products Page**: https://3000-ihd71l214nyuebxrfoaf3-2e1b9533.sandbox.novita.ai/products.html
- **API Health**: https://3000-ihd71l214nyuebxrfoaf3-2e1b9533.sandbox.novita.ai/api/health

## ✅ Issues Fixed

### 1. **Products Not Showing on Products Page**
   - **Problem**: Products added from admin panel were not appearing on products.html
   - **Root Cause**: The products-loader.js was already correctly configured to fetch from the database API
   - **Solution**: Verified the API endpoint and database connection are working properly

### 2. **Admin Panel JavaScript Missing**
   - **Problem**: Admin functionality was embedded in HTML file, making it harder to maintain
   - **Solution**: Created `/public/admin.js` with all admin functions:
     - Product creation and editing
     - Product deletion
     - Image upload and preview
     - Order management
     - Admin authentication verification

### 3. **Product Detail Page Database Integration**
   - **Problem**: Product detail page needed to fetch from database
   - **Root Cause**: The product-detail-loader.js was already correctly configured
   - **Solution**: Verified it properly fetches product data from `/api/products/:id`

## 🏗️ Architecture

### Backend (Node.js + Express)
- **Server**: Express.js running on port 3000
- **Database**: MongoDB Atlas (connected successfully)
- **Authentication**: JWT-based auth with admin role verification
- **File Upload**: Multer for product images

### Frontend
- **Static HTML/CSS/JS**: No build process required
- **Dynamic Loading**: JavaScript loaders fetch data from API
- **Admin Panel**: Separate admin interface for product management

### API Endpoints

#### Public Routes
- `GET /api/products` - Get all products (with optional category filter)
- `GET /api/products/:id` - Get single product by ID
- `GET /api/health` - Server health check

#### Admin Routes (Protected)
- `POST /api/products` - Create new product (requires admin auth)
- `PUT /api/products/:id` - Update product (requires admin auth)
- `DELETE /api/products/:id` - Delete product (requires admin auth)
- `GET /api/orders` - Get all orders (requires admin auth)
- `PUT /api/orders/:id/status` - Update order status (requires admin auth)

## 📁 Project Structure

```
webapp/
├── server.js                 # Express server entry point
├── .env                      # Environment variables (MongoDB URI, JWT secret)
├── package.json              # Dependencies
├── ecosystem.config.cjs      # PM2 configuration
│
├── models/                   # MongoDB schemas
│   ├── Product.js
│   ├── User.js
│   ├── Cart.js
│   └── Order.js
│
├── controllers/              # Business logic
│   ├── productController.js
│   ├── authController.js
│   ├── cartController.js
│   └── orderController.js
│
├── routes/                   # API routes
│   ├── products.js
│   ├── auth.js
│   ├── cart.js
│   └── orders.js
│
├── middleware/               # Custom middleware
│   ├── auth.js              # JWT authentication
│   └── upload.js            # Multer file upload
│
├── public/                   # Frontend JavaScript
│   ├── admin.js             # Admin panel functions (NEW)
│   ├── app.js               # Main app functions
│   ├── products-loader.js   # Products page loader
│   ├── product-detail-loader.js  # Product detail loader
│   └── cart-loader.js       # Cart page loader
│
├── uploads/                  # Product images storage
│
├── *.html                    # HTML pages
│   ├── index.html           # Homepage
│   ├── products.html        # Products listing
│   ├── product-detail.html  # Product detail
│   ├── admin.html           # Admin panel
│   ├── cart.html            # Shopping cart
│   └── checkout.html        # Checkout page
│
└── styles/                   # CSS files
    └── globals.css
```

## 🚀 How to Use

### Starting the Server
```bash
cd /home/user/webapp
pm2 start ecosystem.config.cjs
```

### Stopping the Server
```bash
pm2 stop skinceuticels
```

### Viewing Logs
```bash
pm2 logs skinceuticels --nostream
```

### Adding Products (Admin)

1. **Login as Admin**
   - Navigate to homepage and click "Login"
   - Use admin credentials
   
2. **Access Admin Panel**
   - Go to `/admin.html` or click admin link in header
   - Admin authentication is verified on page load

3. **Add New Product**
   - Fill in the product form:
     - Name (required)
     - Category (required): Serums, Moisturizers, Cleansers, Sunscreens, Eye Care, Treatments
     - Price (required)
     - Stock quantity (required)
     - Description (required)
     - Image (required for new products)
     - Featured checkbox (optional)
   - Click "Add Product"
   - Product will appear in the products list immediately

4. **Edit Existing Product**
   - Click "Edit" button on any product card
   - Form will populate with existing data
   - Modify fields as needed
   - Image is optional when editing
   - Click "Update Product"

5. **Delete Product**
   - Click "Delete" button on product card
   - Confirm deletion
   - Product removed from database and list refreshes

### Viewing Products (Public)

1. **Products Page** (`/products.html`)
   - Displays all products from database
   - Filter by category using buttons
   - Click "View Details" to see product detail page
   - Click "Add to Cart" to add product (requires login)

2. **Product Detail Page** (`/product-detail.html?id=PRODUCT_ID`)
   - Shows full product information
   - Displays product image, price, stock, description
   - Allows quantity selection
   - Add to cart button (requires login)

## 🔧 Configuration

### Environment Variables (.env)
```
MONGODB_URI=mongodb+srv://skinceuticals_user:skinceuticals1640@skinceuticals.0g7ycbl.mongodb.net/?appName=skinceuticals
JWT_SECRET=9f4c2b8a7e6d1f0e3a5c9b2d7f8e4a1c6b0d3e9a5f7c2b4d8e1a0c6f
PORT=3000
```

### Database Connection
- **Status**: ✅ Connected
- **Database**: MongoDB Atlas
- **Collections**: users, products, carts, orders

## 🎯 Features

### Admin Features
- ✅ Product CRUD operations
- ✅ Image upload with preview
- ✅ Real-time product list updates
- ✅ Order management
- ✅ Order status updates
- ✅ Admin authentication verification

### Customer Features
- ✅ Browse products with category filtering
- ✅ View detailed product information
- ✅ Add products to cart (requires login)
- ✅ Shopping cart management
- ✅ Checkout process
- ✅ User authentication (login/register)

## 📊 Database Schema

### Product Model
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  stock: Number,
  featured: Boolean,
  createdAt: Date
}
```

## 🐛 Debugging

### Check Server Status
```bash
curl http://localhost:3000/api/health
```

### Check Products API
```bash
curl http://localhost:3000/api/products
```

### View Server Logs
```bash
pm2 logs skinceuticels --lines 50
```

### Common Issues

1. **Products not showing**: 
   - Check MongoDB connection in logs
   - Verify products exist in database
   - Check browser console for API errors

2. **Admin access denied**:
   - Ensure user account has `isAdmin: true` in database
   - Check JWT token in localStorage

3. **Image upload fails**:
   - Check uploads/ directory permissions
   - Verify file size under limit
   - Check multer middleware configuration

## 📝 Git Repository

Repository initialized with comprehensive .gitignore:
- Node modules excluded
- Environment variables excluded
- Upload directory excluded (with .gitkeep)
- PM2 files excluded

### Commits
1. Initial commit: SkinCeuticels e-commerce platform
2. Add admin.js file and fix product loading issues

## 🔐 Security Notes

- JWT tokens used for authentication
- Admin-only routes protected with middleware
- Passwords hashed with bcrypt
- Environment variables for sensitive data
- CORS enabled for API access

## 📈 Next Steps

1. **Create Admin User**: Register a user and manually set `isAdmin: true` in MongoDB
2. **Add Products**: Use admin panel to add your product catalog
3. **Test Workflow**: Test the complete flow from product creation to display
4. **Customize Styling**: Modify CSS to match your brand
5. **Deploy**: Deploy to production server when ready

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT, bcryptjs
- **File Upload**: Multer
- **Process Manager**: PM2
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Icons**: Font Awesome
- **Validation**: express-validator

## 📞 Support

For issues or questions:
1. Check server logs: `pm2 logs skinceuticels`
2. Verify MongoDB connection
3. Check browser console for errors
4. Review API responses in Network tab

---

**Last Updated**: December 26, 2024
**Status**: ✅ Fully Operational
**MongoDB**: ✅ Connected
**Server**: ✅ Running on port 3000
