// ===========================================================================
// Autor: Salvador Carrascal Avalos (U202511083)
// Consulta 1: Clientes recurrentes, volumen acumulado e importe total (RF09)
// ===========================================================================
use('Aquify');

db.pedidos.aggregate([
  { $match: { estadoPedido: { $ne: "Cancelado" } } },
  {
    $addFields: {
      importePedido: { $multiply: ["$volumenSolicitado", "$tarifa.precioPorM3"] }
    }
  },
  {
    $group: {
      _id: {
        idEmpresa: "$idEmpresa",
        idZona: "$tarifa.idZona",
        idCliente: "$cliente.idCliente",
        cliente: "$cliente.nombre",
        tipoCliente: "$cliente.tipoCliente"
      },
      totalPedidos: { $sum: 1 },
      volumenTotalM3: { $sum: "$volumenSolicitado" },
      promedioM3PorPedido: { $avg: "$volumenSolicitado" },
      importeTotalSoles: { $sum: "$importePedido" },
      ultimoPedido: { $max: "$fechaPedido" }
    }
  },
  { $match: { totalPedidos: { $gte: 2 } } },
  {
    $lookup: {
      from: "empresas",
      localField: "_id.idEmpresa",
      foreignField: "idEmpresa",
      as: "empresa"
    }
  },
  { $unwind: "$empresa" },
  {
    $lookup: {
      from: "zonas",
      localField: "_id.idZona",
      foreignField: "idZona",
      as: "zona"
    }
  },
  { $unwind: "$zona" },
  {
    $project: {
      _id: 0,
      empresaDistribuidora: "$empresa.razonSocial",
      zona: "$zona.nombreZona",
      cliente: "$_id.cliente",
      tipoCliente: "$_id.tipoCliente",
      totalPedidos: 1,
      volumenTotalM3: { $round: ["$volumenTotalM3", 2] },
      promedioM3PorPedido: { $round: ["$promedioM3PorPedido", 2] },
      importeTotalSoles: { $round: ["$importeTotalSoles", 2] },
      ultimoPedido: 1
    }
  },
  { $sort: { totalPedidos: -1, importeTotalSoles: -1 } }
]);

// ===========================================================================
// Autor: Salvador Carrascal Avalos (U202511083)
// Consulta 2: Control de pagos pendientes y saldo real por cobrar (RF08)
// ===========================================================================
use('Aquify');

db.pedidos.aggregate([
  { $match: { "pagos.estadoPago": "Pendiente" } },
  {
    $addFields: {
      costoTotalPedido: { $multiply: ["$volumenSolicitado", "$tarifa.precioPorM3"] },
      montoYaPagado: {
        $reduce: {
          input: {
            $filter: {
              input: "$pagos",
              as: "p",
              cond: { $eq: ["$$p.estadoPago", "Procesado"] }
            }
          },
          initialValue: NumberDecimal("0.00"),
          in: { $add: ["$$value", "$$this.monto"] }
        }
      }
    }
  },
  { $unwind: "$pagos" },
  { $match: { "pagos.estadoPago": "Pendiente" } },
  {
    $lookup: {
      from: "empresas",
      localField: "idEmpresa",
      foreignField: "idEmpresa",
      as: "empresa"
    }
  },
  { $unwind: "$empresa" },
  {
    $lookup: {
      from: "zonas",
      localField: "tarifa.idZona",
      foreignField: "idZona",
      as: "zona"
    }
  },
  { $unwind: "$zona" },
  {
    $lookup: {
      from: "clientes",
      localField: "cliente.idCliente",
      foreignField: "idCliente",
      as: "clienteInfo"
    }
  },
  { $unwind: "$clienteInfo" },
  {
    $project: {
      _id: 0,
      empresaDistribuidora: "$empresa.razonSocial",
      zona: "$zona.nombreZona",
      cliente: "$cliente.nombre",
      telefonoContacto: "$clienteInfo.telefono",
      idPedido: 1,
      fechaPedido: 1,
      estadoPedido: 1,
      volumenM3: "$volumenSolicitado",
      precioPorM3: "$tarifa.precioPorM3",
      costoTotalPedido: { $round: ["$costoTotalPedido", 2] },
      montoYaPagado: { $round: ["$montoYaPagado", 2] },
      montoPagoPendiente: "$pagos.monto",
      saldoRealPorCobrar: {
        $round: [{ $subtract: ["$costoTotalPedido", "$montoYaPagado"] }, 2]
      },
      metodoPago: "$pagos.metodoPago.nombreMetodo",
      fechaRegistroPago: "$pagos.fechaPago"
    }
  },
  { $sort: { saldoRealPorCobrar: -1, fechaRegistroPago: 1 } }
]);