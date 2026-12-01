const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Nome do produto é obrigatório'], trim: true, maxlength: 100 },
  description: { type: String, trim: true, maxlength: 500, default: '' },
  category: { type: String, trim: true, maxlength: 60, default: 'Geral' },
  quantity: { type: Number, required: true, min: 0, default: 0 },
  minimumStock: { type: Number, min: 0, default: 5 },
  price: { type: Number, required: true, min: 0 },
}, { timestamps: true });

productSchema.index({ name: 'text', description: 'text', category: 'text' });
module.exports = mongoose.model('Product', productSchema);
