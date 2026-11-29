use('Aquify')

// ============================================================================
// Autor: Manuel Toribio Rosales Gómez (U20251H393)
// Consulta 1: Recaudación por método de pago y comprobantes emitidos (RF07, RF08)
// ============================================================================
db.pedidos.aggregate([
  { $unwind: "$pagos" },
  { $match: { "pagos.estadoPago": "Procesado" } },
  {
    $group: {
      _id: {
        idEmpresa: "$idEmpresa",
        metodoPago: "$pagos.metodoPago.nombreMetodo"
      },
      totalPagos: { $sum: 1 },
      montoRecaudado: { $sum: "$pagos.monto" },
      boletasEmitidas: {
        $sum: { $cond: [{ $eq: ["$pagos.comprobante.tipoComprobante", "Boleta"] }, 1, 0] }
      },
      facturasEmitidas: {
        $sum: { $cond: [{ $eq: ["$pagos.comprobante.tipoComprobante", "Factura"] }, 1, 0] }
      }
    }
  },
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
    $project: {
      _id: 0,
      empresaDistribuidora: "$empresa.razonSocial",
      metodoPago: "$_id.metodoPago",
      totalPagos: 1,
      montoRecaudado: 1,
      promedioPorPago: { $round: [{ $divide: ["$montoRecaudado", "$totalPagos"] }, 2] },
      boletasEmitidas: 1,
      facturasEmitidas: 1
    }
  },
  { $sort: { empresaDistribuidora: 1, montoRecaudado: -1 } }
]);

// ============================================================================
// Autor: Manuel Toribio Rosales Gómez (U20251H393)
// Consulta 2: Incidencias pendientes por camión y su último mantenimiento (RF03, RF05, RF10)
// ============================================================================
db.pedidos.aggregate([
  { $unwind: "$entregas" },
  { $unwind: "$entregas.incidencias" },
  { $match: { "entregas.incidencias.estadoIncidencia": "Pendiente" } },
  {
    $lookup: {
      from: "camiones",
      localField: "entregas.camion.idCamion",
      foreignField: "idCamion",
      as: "camionInfo"
    }
  },
  { $unwind: "$camionInfo" },
  {
    $lookup: {
      from: "empresas",
      localField: "camionInfo.idEmpresa",
      foreignField: "idEmpresa",
      as: "empresaInfo"
    }
  },
  { $unwind: "$empresaInfo" },
  {
    $lookup: {
      from: "zonas",
      localField: "entregas.ruta.idZona",
      foreignField: "idZona",
      as: "zonaInfo"
    }
  },
  { $unwind: "$zonaInfo" },
  {
    $addFields: {
      ultimoMantenimiento: {
        $arrayElemAt: [
          { $sortArray: { input: "$camionInfo.mantenimientos", sortBy: { fechaMantenimiento: -1 } } },
          0
        ]
      }
    }
  },
  {
    $project: {
      _id: 0,
      empresaDistribuidora: "$empresaInfo.razonSocial",
      placaCamion: "$entregas.camion.placa",
      modeloCamion: "$camionInfo.modelo",
      estadoCamion: "$camionInfo.estado",
      conductor: "$entregas.conductor.nombreCompleto",
      zona: "$zonaInfo.nombreZona",
      tipoIncidencia: "$entregas.incidencias.tipoIncidencia",
      descripcionIncidencia: "$entregas.incidencias.descripcion",
      fechaIncidencia: "$entregas.incidencias.fechaIncidencia",
      tipoUltimoMantenimiento: {
        $ifNull: ["$ultimoMantenimiento.tipoMantenimiento", "Sin mantenimiento registrado"]
      },
      fechaUltimoMantenimiento: "$ultimoMantenimiento.fechaMantenimiento"
    }
  },
  { $sort: { fechaIncidencia: 1 } }
]);
