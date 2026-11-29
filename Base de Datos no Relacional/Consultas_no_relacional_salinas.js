// ===========================================================================
// Autor: Rodrigo Estaban Salinas Rodriguez (U202514201)
// Consulta 1: Uso y recorrido acumulado de las rutas de cada zona (RF06, RF10)
// ===========================================================================

use('Aquify')
db.pedidos.aggregate([
  { $unwind: "$entregas" },
  { $match: { "entregas.estadoEntrega": { $in: ["Realizado", "Parcial"] } } },
  {
    $group: {
      _id: { origen: "$entregas.ruta.origen", destino: "$entregas.ruta.destino" },
      totalEntregas: { $sum: 1 },
      volumenEntregadoM3: { $sum: "$entregas.volumenEntregado" },
      ultimaEntrega: { $max: "$entregas.fechaEntrega" }
    }
  },
  {
    $project: {
      _id: 0,
      origen: "$_id.origen",
      destino: "$_id.destino",
      totalEntregas: 1,
      volumenEntregadoM3: 1,
      ultimaEntrega: 1
    }
  },
  { $sort: { totalEntregas: -1 } }
])

// ===========================================================================
// Autor: Rodrigo Estaban Salinas Rodriguez (U202514201)
// Consulta 2: Clientes activos sin pedidos en los últimos 30 días (RF01, RF10)
// ===========================================================================
use('Aquify')
db.clientes.aggregate([
  { $match: { estado: "Activo" } },
  {
    $lookup: {
      from: "pedidos",
      localField: "idCliente",
      foreignField: "cliente.idCliente",
      as: "pedidos"
    }
  },
  {
    $addFields: {
      totalPedidos: { $size: "$pedidos" },
      ultimoPedido: { $max: "$pedidos.fechaPedido" }
    }
  },
  {
    $addFields: {
      diasSinPedir: { $dateDiff: { startDate: "$ultimoPedido", endDate: "$$NOW", unit: "day" } }
    }
  },
  { $match: { diasSinPedir: { $gt: 30 } } },
  {
    $project: {
      _id: 0,
      cliente: "$nombre",
      tipoCliente: 1,
      telefono: 1,
      totalPedidos: 1,
      ultimoPedido: 1,
      diasSinPedir: 1
    }
  },
  { $sort: { diasSinPedir: -1 } }
])
