const express = require('express');
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ organization: req.user.orgId }).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, sku, description, quantityOnHand, costPrice, sellingPrice, lowStockThreshold } = req.body;
    const product = await Product.create({
      organization: req.user.orgId,
      name, sku, description,
      quantityOnHand: Number(quantityOnHand) || 0,
      costPrice: Number(costPrice) || 0,
      sellingPrice: Number(sellingPrice) || 0,
      lowStockThreshold: lowStockThreshold !== undefined ? Number(lowStockThreshold) : null
    });
    res.status(201).json(product);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'SKU already exists in this organization' });
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updates = req.body;
    updates.updatedAt = new Date();
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, organization: req.user.orgId },
      updates,
      { new: true }
    );
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, organization: req.user.orgId });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/:id/adjust', async (req, res) => {
  try {
    const { adjustment } = req.body;
    const product = await Product.findOne({ _id: req.params.id, organization: req.user.orgId });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    product.quantityOnHand = Math.max(0, product.quantityOnHand + Number(adjustment));
    product.updatedAt = new Date();
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
