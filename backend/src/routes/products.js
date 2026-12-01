const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

// GET /api/products?search=... — list and search inventory
router.get('/', async (req, res, next) => {
  try {
    const { search } = req.query;
    const filter = search ? { $or: [
      { name: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ] } : {};
    const products = await Product.find(filter).sort({ updatedAt: -1 });
    res.json(products);
  } catch (err) { next(err); }
});

// GET /api/products/:id — fetch a single product
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Produto não encontrado.' });
    res.json(product);
  } catch (err) { next(err); }
});

// POST /api/products — create
router.post('/', async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) { next(err); }
});

// PUT /api/products/:id — update
router.put('/:id', async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true, overwrite: false,
    });
    if (!product) return res.status(404).json({ message: 'Produto não encontrado.' });
    res.json(product);
  } catch (err) { next(err); }
});

// DELETE /api/products/:id — remove
router.delete('/:id', async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Produto não encontrado.' });
    res.json({ message: 'Produto excluído com sucesso.', id: product._id });
  } catch (err) { next(err); }
});

module.exports = router;
