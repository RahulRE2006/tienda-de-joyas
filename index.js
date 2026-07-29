const express = require('express');
const reportarConsulta = require('./middlewares/logger');
const { obtenerJoyasModel, obtenerJoyasPorFiltrosModel } = require('./models/joyasModel');

const app = express();
app.use(express.json());

app.use(reportarConsulta);

app.get('/joyas', async (req, res) => {
  try {
    const queryParams = req.query;
    const joyasHateoas = await obtenerJoyasModel(queryParams);
    res.json(joyasHateoas);
  } catch (error) {
    res.status(500).json({ status: 'Error', message: error.message });
  }
});

app.get('/joyas/filtros', async (req, res) => {
  try {
    const queryParams = req.query;
    const joyasFiltradas = await obtenerJoyasPorFiltrosModel(queryParams);
    res.json(joyasFiltradas);
  } catch (error) {
    res.status(500).json({ status: 'Error', message: error.message });
  }
});

app.use( (req, res) => {
  res.status(404).json({ status: 'Error', message: 'Ruta no encontrada' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});