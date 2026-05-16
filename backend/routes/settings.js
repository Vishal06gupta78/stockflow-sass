const express = require('express');
const Setting = require('../models/Setting');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  try {
    let setting = await Setting.findOne({ organization: req.user.orgId });
    if (!setting) {
      setting = await Setting.create({ organization: req.user.orgId, defaultLowStockThreshold: 5 });
    }
    res.json(setting);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/', async (req, res) => {
  try {
    const { defaultLowStockThreshold } = req.body;
    const setting = await Setting.findOneAndUpdate(
      { organization: req.user.orgId },
      { defaultLowStockThreshold: Number(defaultLowStockThreshold) },
      { new: true, upsert: true }
    );
    res.json(setting);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
