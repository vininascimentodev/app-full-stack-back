require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const productsRouter = require('./routes/products');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'StockUp API' }));
app.use('/api/products', productsRouter);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
async function start() {
  if (!process.env.MONGODB_URI) throw new Error('Configure MONGODB_URI no arquivo .env');
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB conectado.');
  app.listen(PORT, '0.0.0.0', () => console.log(`StockUp API rodando na porta ${PORT}`));
}
start().catch(err => { console.error('Falha ao iniciar API:', err.message); process.exit(1); });
