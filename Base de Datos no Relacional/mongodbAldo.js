// ===========================================================================
// Autor: Mantilla Gutiérrez, Aldo Joel (U202520995)
Consulta 1: Nivel de ocupación de los camiones cisterna (RF03, RF05, RF10)
// ===========================================================================
use('Aquify')
db.pedidos.aggregate([
  { unwind:"entregas" },
  { $match: { "entregas.estadoEntrega": { $in: ["Realizado", "Parcial"] } } },
  { $lookup: {
      from: "camiones",
      localField: "entregas.camion.idCamion",
      foreignField: "idCamion",
      as: "camionInfo"
  } },
  { unwind:"camionInfo" },
  { $project: {
      placa: "$camionInfo.placa",
      modelo: "$camionInfo.modelo",
      estadoCamion: "$camionInfo.estado",
      capacidad: "$camionInfo.capacidad",
      volumen: "$entregas.volumenEntregado",
      ocupacion: {
        $multiply: [ { divide:["entregas.volumenEntregado", "$camionInfo.capacidad"] }, 100 ]
      }
  } },
  { $group: {
      _id: "$placa",
      modelo: { first:"modelo" },
      estadoCamion: { first:"estadoCamion" },
      capacidadM3: { first:"capacidad" },
      viajesRealizados: { $sum: 1 },
      volumenTotalM3: { sum:"volumen" },
      ocupacionPromedio: { avg:"ocupacion" },
      ocupacionMinima: { min:"ocupacion" },
      ocupacionMaxima: { max:"ocupacion" }
  } },
  { $project: {
      _id: 0,
      placa: "$_id",
      modelo: 1,
      estadoCamion: 1,
      capacidadM3: 1,
      viajesRealizados: 1,
      volumenTotalM3: 1,
      ocupacionPromedioPct: { round:["ocupacionPromedio", 2] },
      ocupacionMinimaPct: { round:["ocupacionMinima", 2] },
      ocupacionMaximaPct: { round:["ocupacionMaxima", 2] },
      clasificacionUso: {
        $switch: {
          branches: [
            { case: { lt:["ocupacionPromedio", 50] }, then: "Subutilizado" },
            { case: { lt:["ocupacionPromedio", 85] }, then: "Uso adecuado" }
          ],
          default: "Uso óptimo"
        }
      }
  } },
  { $sort: { ocupacionPromedioPct: 1 } }
]);

// ===========================================================================
// Autor: Mantilla Gutiérrez, Aldo Joel (U202520995)
//(Consulta 2: Brecha entre volumen solicitado y entregado por zona(RF04, RF05, RF10)
// ===========================================================================
db.pedidos.aggregate([
  { $match: { estadoPedido: { $ne: "Cancelado" } } },
  { $project: {
      idZona: "$tarifa.idZona",
      estadoPedido: 1,
      volumenSolicitado: 1,
      volumenEntregado: {
        $sum: {
          $map: {
            input: {
              $filter: {
                input: "$entregas",
                as: "e",
                cond: { ne:["$e.estadoEntrega", "Cancelado"] }
              }
            },
            as: "e",
            in: "$$e.volumenEntregado"
          }
        }
      }
  } },
  { $lookup: {
      from: "zonas",
      localField: "idZona",
      foreignField: "idZona",
      as: "zona"
  } },
  { unwind:"zona" },
  { $group: {
      _id: "$zona.nombreZona",
      totalPedidos: { $sum: 1 },
      pedidosIncompletos: {
        $sum: { $cond: [ { lt:["volumenEntregado", "$volumenSolicitado"] }, 1, 0 ] }
      },
      volumenSolicitado: { sum:"volumenSolicitado" },
      volumenEntregado: { sum:"volumenEntregado" }
  } },
  { $project: {
      _id: 0,
      zona: "$_id",
      totalPedidos: 1,
      pedidosIncompletos: 1,
      volumenSolicitado: 1,
      volumenEntregado: 1,
      volumenFaltante: { subtract:["volumenSolicitado", "$volumenEntregado"] },
      porcentajeAtendido: {
        $round: [
          { $multiply: [ { divide:["volumenEntregado", "$volumenSolicitado"] }, 100 ] },
          2
        ]
      }
  } },
  { $sort: { volumenFaltante: -1 } }
]);
// ===========================================================================
// Autor: Mantilla Gutiérrez, Aldo Joel (U202520995)
Consulta 3: Tipos de incidencia más frecuentes y tasa de resolución (RF05, RF10)
// ===========================================================================
db.pedidos.aggregate([
  { unwind:"entregas" },
  { unwind:"entregas.incidencias" },
  { $group: {
      _id: "$entregas.incidencias.tipoIncidencia",
      totalIncidencias: { $sum: 1 },
      resueltas: {
        $sum: { $cond: [ { eq:["entregas.incidencias.estadoIncidencia", "Resuelta"] }, 1, 0 ] }
      },
      pendientes: {
        $sum: { $cond: [ { eq:["entregas.incidencias.estadoIncidencia", "Pendiente"] }, 1, 0 ] }
      },
      conductores: { addToSet:"entregas.conductor.nombreCompleto" },
      camiones: { addToSet:"entregas.camion.placa" },
      ultimaIncidencia: { max:"entregas.incidencias.fechaIncidencia" }
  } },
  { $project: {
      _id: 0,
      tipoIncidencia: "$_id",
      totalIncidencias: 1,
      resueltas: 1,
      pendientes: 1,
      tasaResolucionPct: {
        $round: [ { $multiply: [ { divide:["resueltas", "$totalIncidencias"] }, 100 ] }, 2 ]
      },
      conductoresInvolucrados: "$conductores",
      camionesInvolucrados: "$camiones",
      ultimaIncidencia: 1
  } },
  { $sort: { totalIncidencias: -1 } }
]);
