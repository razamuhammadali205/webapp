const Product = require('../models/Product');
const fs = require('fs').promises;
const path = require('path');

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const { category, featured, search } = req.query;
    let query = {};

    if (category) {
      query.category = category;
    }

    if (featured === 'true') {
      query.featured = true;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error while fetching products' 
    });
  }
};

// Get single product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    res.json({
      success: true,
      product
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error while fetching product' 
    });
  }
};

// Create new product (Admin only)
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock, featured } = req.body;

    // Check if image was uploaded
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        message: 'Product image is required' 
      });
    }

    const imageUrl = `/uploads/${req.file.filename}`;

    const product = await Product.create({
      name,
      description,
      price: parseFloat(price),
      category,
      image: imageUrl,
      stock: parseInt(stock) || 0,
      featured: featured === 'true'
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    console.error('Create product error:', error);
    
    // Delete uploaded file if product creation fails
    if (req.file) {
      await fs.unlink(req.file.path).catch(err => console.error('Error deleting file:', err));
    }

    res.status(500).json({ 
      success: false, 
      message: 'Server error while creating product' 
    });
  }
};

// Update product (Admin only)
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      // Delete uploaded file if product not found
      if (req.file) {
        await fs.unlink(req.file.path).catch(err => console.error('Error deleting file:', err));
      }
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    const { name, description, price, category, stock, featured } = req.body;

    // Update fields
    if (name) product.name = name;
    if (description) product.description = description;
    if (price) product.price = parseFloat(price);
    if (category) product.category = category;
    if (stock !== undefined) product.stock = parseInt(stock);
    if (featured !== undefined) product.featured = featured === 'true';

    // Update image if new one was uploaded
    if (req.file) {
      // Delete old image
      const oldImagePath = path.join(__dirname, '..', product.image);
      await fs.unlink(oldImagePath).catch(err => console.error('Error deleting old image:', err));
      
      product.image = `/uploads/${req.file.filename}`;
    }

    await product.save();

    res.json({
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    console.error('Update product error:', error);
    
    // Delete uploaded file if update fails
    if (req.file) {
      await fs.unlink(req.file.path).catch(err => console.error('Error deleting file:', err));
    }

    res.status(500).json({ 
      success: false, 
      message: 'Server error while updating product' 
    });
  }
};

// Delete product (Admin only)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    // Delete product image
    const imagePath = path.join(__dirname, '..', product.image);
    await fs.unlink(imagePath).catch(err => console.error('Error deleting image:', err));

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error while deleting product' 
    });
  }
};
