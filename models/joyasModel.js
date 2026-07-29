const pool = require('../db/connection');
const format = require('pg-format');

const obtenerJoyasModel = async ({ limits = 6, page = 1, order_by = 'id_ASC' }) => {
  const [campo, direccion] = order_by.split('_');
  const offset = (page - 1) * limits;

  const query = format(
    'SELECT * FROM inventario ORDER BY %I %s LIMIT %s OFFSET %s;',
    campo,
    direccion,
    limits,
    offset
  );

  const { rows: joyas } = await pool.query(query);

  const results = joyas.map((j) => ({
    name: j.nombre,
    href: `/joyas/joya/${j.id}`
  }));

  return {
    totalJoyas: joyas.length,
    stockTotal: joyas.reduce((acc, j) => acc + j.stock, 0),
    results
  };
};

const obtenerJoyasPorFiltrosModel = async ({ precio_min, precio_max, categoria, metal }) => {
  let filtros = [];
  const values = [];

  const agregarFiltro = (campo, comparador, valor) => {
    values.push(valor);
    filtros.push(`${campo} ${comparador} $${values.length}`);
  };

  if (precio_min) agregarFiltro('precio', '>=', precio_min);
  if (precio_max) agregarFiltro('precio', '<=', precio_max);
  if (categoria)  agregarFiltro('categoria', '=', categoria);
  if (metal)      agregarFiltro('metal', '=', metal);

  let consulta = 'SELECT * FROM inventario';
  if (filtros.length > 0) {
    consulta += ` WHERE ${filtros.join(' AND ')}`;
  }

  const { rows } = await pool.query(consulta, values);
  return rows;
};

module.exports = {
  obtenerJoyasModel,
  obtenerJoyasPorFiltrosModel
};