function notFound(req, res) {
  res.status(404).json({ message: `Endpoint não encontrado: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: 'Dados inválidos', errors: Object.values(err.errors).map(e => e.message) });
  }
  if (err.name === 'CastError') return res.status(400).json({ message: 'Identificador ou valor inválido.' });
  res.status(err.status || 500).json({ message: err.message || 'Erro interno do servidor.' });
}
module.exports = { notFound, errorHandler };
