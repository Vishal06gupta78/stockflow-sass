const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
  name: { type: String, required: true },
  sku: { type: String, required: true },
  description: { type: String, default: '' },
  quantityOnHand: { type: Number, default: 0 },
  costPrice: { type: Number, default: 0 },
  sellingPrice: { type: Number, default: 0 },
  lowStockThreshold: { type: Number, default: null },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

ProductSchema.index({ organization: 1, sku: 1 }, { unique: true });

module.exports = mongoose.model('Product', ProductSchema);
