const reportarConsulta = (req, res, next) => {
  const fecha = new Date().toISOString();
  console.log(`[${fecha}] Consulta recibida en la ruta: ${req.originalUrl}`);
  next();
};

module.exports = reportarConsulta;