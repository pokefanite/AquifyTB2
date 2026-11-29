// ===========================================================================
// Autor: Sebastian Gonzalo Davila Fuentes Castro (U202511772)
// Consulta 1: Pedidos con tarifa anterior frente a la tarifa vigente de la empresa (RF02, RF04, RF10)
// ===========================================================================
use('Aquify');

db.pedidos.aggregate([
  { $match: { estadoPedido: { $ne: "Cancelado" } } },
  {
    $lookup: {
      from: "empresas",
      localField: "idEmpresa",
      foreignField: "idEmpresa",
      as: "empresa"
    }
  },
  { $unwind: "$empresa" },
  { $unwind: "$empresa.tarifas" },
  {
    $match: {
      $expr: {
        $and: [
          { $eq: ["$empresa.tarifas.idZona", "$tarifa.idZona"] },
          { $eq: ["$empresa.tarifas.tipoCliente", "$tarifa.tipoCliente"] },
          { $gt: ["$empresa.tarifas.fechaVigencia", "$tarifa.fechaVigencia"] }
        ]
      }
    }
  },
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
    $project: {
      _id: 0,
      empresaDistribuidora: "$empresa.razonSocial",
      zona: "$zona.nombreZona",
      cliente: "$cliente.nombre",
      tipoCliente: "$tarifa.tipoCliente",
      fechaPedido: 1,
      volumenSolicitado: 1,
      precioAplicadoM3: "$tarifa.precioPorM3",
      precioVigenteM3: "$empresa.tarifas.precioPorM3",
      diferenciaPorM3: {
        $subtract: ["$empresa.tarifas.precioPorM3", "$tarifa.precioPorM3"]
      },
      impactoEstimado: {
        $multiply: [
          "$volumenSolicitado",
          { $subtract: ["$empresa.tarifas.precioPorM3", "$tarifa.precioPorM3"] }
        ]
      }
    }
  },
  { $sort: { empresaDistribuidora: 1, fechaPedido: 1 } }
]);

// ===========================================================================
// Autor: Sebastian Gonzalo Davila Fuentes Castro (U202511772)
// Consulta 2: Productividad de conductores: entregas y volumen por turno registrado (RF02, RF05, RF10)
// ===========================================================================
use('Aquify');

db.pedidos.aggregate([
  { $unwind: "$entregas" },
  { $match: { "entregas.estadoEntrega": { $in: ["Realizado", "Parcial"] } } },
  {
    $group: {
      _id: "$entregas.conductor.idConductor",
      conductor: { $first: "$entregas.conductor.nombreCompleto" },
      totalEntregas: { $sum: 1 },
      volumenEntregado: { $sum: "$entregas.volumenEntregado" }
    }
  },
  {
    $lookup: {
      from: "conductores",
      localField: "_id",
      foreignField: "idConductor",
      as: "datosConductor"
    }
  },
  { $unwind: "$datosConductor" },
  {
    $project: {
      _id: 0,
      conductor: 1,
      estadoConductor: "$datosConductor.estado",
      turnosRegistrados: { $size: "$datosConductor.turnos" },
      totalEntregas: 1,
      volumenEntregado: 1,
      volumenPorTurno: {
        $round: [
          { $divide: ["$volumenEntregado", { $size: "$datosConductor.turnos" }] },
          2
        ]
      }
    }
  },
  { $sort: { volumenPorTurno: -1 } }
]);