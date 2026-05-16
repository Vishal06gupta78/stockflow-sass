const express = require('express');
const Product = require('../models/Product');
const Setting = require('../models/Setting');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const products = await Product.find({ organization: orgId });
    const settings = await Setting.findOne({ organization: orgId });
    const defaultThreshold = settings?.defaultLowStockThreshold || 5;
    const totalProducts = products.length;
    const totalQuantity = products.reduce((sum, p) => sum + (p.quantityOnHand || 0), 0);
    const lowStock = products.filter(p => {
      const threshold = p.lowStockThreshold !== null && p.lowStockThreshold !== undefined
        ? p.lowStockThreshold : defaultThreshold;
      return p.quantityOnHand <= threshold;
    }).map(p => ({
      _id: p._id,
      name: p.name,
      sku: p.sku,
      quantityOnHand: p.quantityOnHand,
      lowStockThreshold: p.lowStockThreshold !== null && p.lowStockThreshold !== undefined
        ? p.lowStockThreshold : defaultThreshold
    }));
    res.json({ totalProducts, totalQuantity, lowStock });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
