use('Aquify');

// ============================================================================
// GENERACIÓN DE ObjectIds PARA MANTENER INTEGRIDAD REFERENCIAL
// ============================================================================
const z1 = new ObjectId(), z2 = new ObjectId(), z3 = new ObjectId(), z4 = new ObjectId(),
      z5 = new ObjectId(), z6 = new ObjectId(), z7 = new ObjectId();

const r1 = new ObjectId(), r2 = new ObjectId(), r3 = new ObjectId(), r4 = new ObjectId(),
      r5 = new ObjectId(), r6 = new ObjectId(), r7 = new ObjectId(), r8 = new ObjectId(),
      r9 = new ObjectId(), r10 = new ObjectId();

const e1 = new ObjectId(), e2 = new ObjectId(), e3 = new ObjectId(), e4 = new ObjectId();

const t1 = new ObjectId(), t2 = new ObjectId(), t3 = new ObjectId(), t4 = new ObjectId(),
      t5 = new ObjectId(), t6 = new ObjectId(), t7 = new ObjectId(), t8 = new ObjectId(),
      t9 = new ObjectId(), t10 = new ObjectId(), t11 = new ObjectId(), t12 = new ObjectId(),
      t13 = new ObjectId(), t14 = new ObjectId(), t15 = new ObjectId();

const mp1 = new ObjectId(), mp2 = new ObjectId(), mp3 = new ObjectId(),
      mp4 = new ObjectId(), mp5 = new ObjectId();

const cam1 = new ObjectId(), cam2 = new ObjectId(), cam3 = new ObjectId(), cam4 = new ObjectId(),
      cam5 = new ObjectId(), cam6 = new ObjectId(), cam7 = new ObjectId(), cam8 = new ObjectId(),
      cam9 = new ObjectId(), cam10 = new ObjectId();

const con1 = new ObjectId(), con2 = new ObjectId(), con3 = new ObjectId(), con4 = new ObjectId(),
      con5 = new ObjectId(), con6 = new ObjectId(), con7 = new ObjectId(), con8 = new ObjectId(),
      con9 = new ObjectId(), con10 = new ObjectId();

const cli1 = new ObjectId(), cli2 = new ObjectId(), cli3 = new ObjectId(), cli4 = new ObjectId(),
      cli5 = new ObjectId(), cli6 = new ObjectId(), cli7 = new ObjectId(), cli8 = new ObjectId(),
      cli9 = new ObjectId(), cli10 = new ObjectId(), cli11 = new ObjectId(), cli12 = new ObjectId(),
      cli13 = new ObjectId(), cli14 = new ObjectId(), cli15 = new ObjectId(), cli16 = new ObjectId();

const ped1 = new ObjectId(), ped2 = new ObjectId(), ped3 = new ObjectId(), ped4 = new ObjectId(),
      ped5 = new ObjectId(), ped6 = new ObjectId(), ped7 = new ObjectId(), ped8 = new ObjectId(),
      ped9 = new ObjectId(), ped10 = new ObjectId(), ped11 = new ObjectId(), ped12 = new ObjectId(),
      ped13 = new ObjectId(), ped14 = new ObjectId(), ped15 = new ObjectId(), ped16 = new ObjectId(),
      ped17 = new ObjectId(), ped18 = new ObjectId(), ped19 = new ObjectId(), ped20 = new ObjectId(),
      ped21 = new ObjectId(), ped22 = new ObjectId();

// ============================================================================
// 1. ZONAS (7 zonas + 10 rutas embebidas)
// ============================================================================
db.zonas.insertMany([
  {
    _id: z1,
    idZona: z1,
    nombreZona: "Jicamarca - Anexo 22",
    descripcion: "Sector periférico en límite con SJL sin red pública, acceso por vía afirmada.",
    rutas: [
      { idRuta: r1, origen: "Surtidor SEDAPAL Campoy",   destino: "Anexo 22 Jicamarca - El Valle", distancia: NumberDecimal("14.50"), descripcion: "Recorrido por Av. Wiesse y subida principal hacia el Anexo 22." },
      { idRuta: r2, origen: "Surtidor SEDAPAL Huachipa", destino: "Jicamarca - Sector Las Torres", distancia: NumberDecimal("16.20"), descripcion: "Ruta directa para cisternas pesadas hacia zona de obras en Jicamarca." }
    ]
  },
  {
    _id: z2,
    idZona: z2,
    nombreZona: "San Juan de Lurigancho - Partes Altas",
    descripcion: "Asentamientos humanos en laderas de Bayóvar y Mariscal Cáceres con pendientes pronunciadas.",
    rutas: [
      { idRuta: r3, origen: "Surtidor SEDAPAL Canto Grande", destino: "AA.HH. Bayóvar Parte Alta", distancia: NumberDecimal("8.20"), descripcion: "Acceso asfaltado hasta paradero 10, luego trocha con pendiente." }
    ]
  },
  {
    _id: z3,
    idZona: z3,
    nombreZona: "Villa María del Triunfo - Ticlio Chico",
    descripcion: "Zona alta de José Carlos Mariátegui con abastecimiento dependiente de cisternas.",
    rutas: [
      { idRuta: r4, origen: "Surtidor SEDAPAL Atocongo",          destino: "AA.HH. Ticlio Chico - VMT",  distancia: NumberDecimal("11.80"), descripcion: "Subida por Av. José Carlos Mariátegui hacia zona de laderas." },
      { idRuta: r5, origen: "Surtidor SEDAPAL Villa El Salvador", destino: "Nueva Esperanza Parte Alta", distancia: NumberDecimal("9.40"),  descripcion: "Ruta alterna por Av. Pachacútec evitando congestión matutina." }
    ]
  },
  {
    _id: z4,
    idZona: z4,
    nombreZona: "Carabayllo - Lomas de Carabayllo",
    descripcion: "Sector en expansión urbana al norte de Lima sin conexión domiciliaria de agua potable.",
    rutas: [
      { idRuta: r6, origen: "Surtidor SEDAPAL Punchauca", destino: "Lomas de Carabayllo - Sector B", distancia: NumberDecimal("12.60"), descripcion: "Tramo por Av. Túpac Amaru con desvío hacia zona de lomas." }
    ]
  },
  {
    _id: z5,
    idZona: z5,
    nombreZona: "Ventanilla - Pachacútec",
    descripcion: "Proyecto Especial Ciudad Pachacútec, zona arenosa con alta demanda residencial y comercial.",
    rutas: [
      { idRuta: r7, origen: "Surtidor SEDAPAL Ventanilla", destino: "Pachacútec - Grupo Residencial C", distancia: NumberDecimal("10.30"), descripcion: "Recorrido por Av. Néstor Gambetta hacia sector residencial." },
      { idRuta: r8, origen: "Surtidor SEDAPAL Mi Perú",    destino: "Pachacútec - Zona Comercial",      distancia: NumberDecimal("8.90"),  descripcion: "Acceso rápido para abastecimiento de negocios y locales comerciales." }
    ]
  },
  {
    _id: z6,
    idZona: z6,
    nombreZona: "Pachacámac - Manchay",
    descripcion: "Quebrada de Manchay con viviendas y obras civiles que requieren reparto periódico de agua.",
    rutas: [
      { idRuta: r9, origen: "Surtidor SEDAPAL Manchay", destino: "AA.HH. Portada de Manchay", distancia: NumberDecimal("7.50"), descripcion: "Ingreso por Av. Víctor Malásquez hacia quebrada alta de Manchay." }
    ]
  },
  {
    _id: z7,
    idZona: z7,
    nombreZona: "Ate - Huaycán Zona Z",
    descripcion: "Sector alto de Huaycán con acceso limitado y dependencia diaria de camiones cisterna.",
    rutas: [
      { idRuta: r10, origen: "Surtidor SEDAPAL Santa Clara", destino: "Huaycán - Zona Z Parte Alta", distancia: NumberDecimal("11.10"), descripcion: "Subida por Av. José Carlos Mariátegui de Huaycán hasta UCV 235." }
    ]
  }
]);

// ============================================================================
// 2. EMPRESAS (4 empresas + 15 tarifas embebidas)
// ============================================================================
db.empresas.insertMany([
  {
    _id: e1,
    idEmpresa: e1,
    razonSocial: "Agua Pura Jicamarca S.A.C.",
    ruc: "20604581231",
    telefono: "01-3894512",
    direccion: "Av. Próceres de la Independencia 2450, San Juan de Lurigancho",
    tarifas: [
      { idTarifa: t1,  idZona: z1, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("18.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
      { idTarifa: t2,  idZona: z1, tipoCliente: "Negocio",  precioPorM3: NumberDecimal("20.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
      { idTarifa: t3,  idZona: z1, tipoCliente: "Obra",     precioPorM3: NumberDecimal("22.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
      { idTarifa: t4,  idZona: z2, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("17.50"), fechaVigencia: ISODate("2026-06-01T00:00:00Z") },
      { idTarifa: t5,  idZona: z7, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("18.50"), fechaVigencia: ISODate("2026-04-01T00:00:00Z") },
      { idTarifa: t15, idZona: z1, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("20.00"), fechaVigencia: ISODate("2026-11-01T00:00:00Z") }
    ]
  },
  {
    _id: e2,
    idEmpresa: e2,
    razonSocial: "Transportes Cisterna Lima Sur E.I.R.L.",
    ruc: "20548912345",
    telefono: "01-2915640",
    direccion: "Av. Pachacútec 1820, Villa María del Triunfo",
    tarifas: [
      { idTarifa: t6,  idZona: z3, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("19.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
      { idTarifa: t7,  idZona: z3, tipoCliente: "Negocio",  precioPorM3: NumberDecimal("21.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
      { idTarifa: t8,  idZona: z3, tipoCliente: "Obra",     precioPorM3: NumberDecimal("24.00"), fechaVigencia: ISODate("2026-05-01T00:00:00Z") },
      { idTarifa: t9,  idZona: z6, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("19.50"), fechaVigencia: ISODate("2026-03-01T00:00:00Z") },
      { idTarifa: t10, idZona: z6, tipoCliente: "Obra",     precioPorM3: NumberDecimal("25.00"), fechaVigencia: ISODate("2026-03-01T00:00:00Z") }
    ]
  },
  {
    _id: e3,
    idEmpresa: e3,
    razonSocial: "Distribuidora Hídrica Norte S.A.C.",
    ruc: "20608714529",
    telefono: "01-5428910",
    direccion: "Av. Túpac Amaru Km 18.5, Carabayllo",
    tarifas: [
      { idTarifa: t11, idZona: z4, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("16.50"), fechaVigencia: ISODate("2026-03-01T00:00:00Z") },
      { idTarifa: t12, idZona: z4, tipoCliente: "Negocio",  precioPorM3: NumberDecimal("18.50"), fechaVigencia: ISODate("2026-03-01T00:00:00Z") }
    ]
  },
  {
    _id: e4,
    idEmpresa: e4,
    razonSocial: "Cisternas del Pacífico Callao S.A.C.",
    ruc: "20609123874",
    telefono: "01-4537821",
    direccion: "Av. Néstor Gambetta Km 14.2, Ventanilla",
    tarifas: [
      { idTarifa: t13, idZona: z5, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("17.00"), fechaVigencia: ISODate("2026-02-01T00:00:00Z") },
      { idTarifa: t14, idZona: z5, tipoCliente: "Negocio",  precioPorM3: NumberDecimal("19.50"), fechaVigencia: ISODate("2026-02-01T00:00:00Z") }
    ]
  }
]);

// ============================================================================
// 3. METODOS DE PAGO (5 registros)
// ============================================================================
db.metodosPago.insertMany([
  { _id: mp1, idMetodoPago: mp1, nombreMetodo: "Efectivo" },
  { _id: mp2, idMetodoPago: mp2, nombreMetodo: "Yape" },
  { _id: mp3, idMetodoPago: mp3, nombreMetodo: "Plin" },
  { _id: mp4, idMetodoPago: mp4, nombreMetodo: "Transferencia Bancaria" },
  { _id: mp5, idMetodoPago: mp5, nombreMetodo: "Tarjeta de Débito" }
]);

// ============================================================================
// 4. CAMIONES (10 camiones en m3 + 8 mantenimientos embebidos)
// ============================================================================
db.camiones.insertMany([
  {
    _id: cam1, idCamion: cam1, idEmpresa: e1, placa: "B4X-812", capacidad: NumberDecimal("15.00"), modelo: "Volvo FMX 2021", estado: "Operativo",
    mantenimientos: [
      { idMantenimiento: new ObjectId(), tipoMantenimiento: "Preventivo", fechaMantenimiento: ISODate("2026-10-05T00:00:00Z"), costo: NumberDecimal("620.00"), descripcion: "Cambio de aceite de motor, filtros de combustible y revisión de mangueras." }
    ]
  },
  {
    _id: cam2, idCamion: cam2, idEmpresa: e1, placa: "C9K-451", capacidad: NumberDecimal("20.00"), modelo: "Hino GH 500 2022", estado: "Operativo",
    mantenimientos: [
      { idMantenimiento: new ObjectId(), tipoMantenimiento: "Preventivo", fechaMantenimiento: ISODate("2026-10-20T00:00:00Z"), costo: NumberDecimal("480.00"), descripcion: "Limpieza y cloración del tanque cisterna según protocolo sanitario." }
    ]
  },
  {
    _id: cam3, idCamion: cam3, idEmpresa: e1, placa: "D2M-703", capacidad: NumberDecimal("10.00"), modelo: "Isuzu FVR 2019", estado: "En Mantenimiento",
    mantenimientos: [
      { idMantenimiento: new ObjectId(), tipoMantenimiento: "Preventivo", fechaMantenimiento: ISODate("2026-09-10T00:00:00Z"), costo: NumberDecimal("510.00"),  descripcion: "Inspección general del sistema de frenos neumáticos y cambio de filtros." },
      { idMantenimiento: new ObjectId(), tipoMantenimiento: "Correctivo", fechaMantenimiento: ISODate("2026-10-10T00:00:00Z"), costo: NumberDecimal("1850.00"), descripcion: "Cambio de bomba de impulsión de agua y sellos hidráulicos por fuga." }
    ]
  },
  {
    _id: cam4, idCamion: cam4, idEmpresa: e2, placa: "F7P-319", capacidad: NumberDecimal("18.00"), modelo: "Mercedes-Benz Atego 2020", estado: "Operativo",
    mantenimientos: [
      { idMantenimiento: new ObjectId(), tipoMantenimiento: "Preventivo", fechaMantenimiento: ISODate("2026-10-28T00:00:00Z"), costo: NumberDecimal("750.00"), descripcion: "Alineamiento, balanceo y reemplazo de mangueras de descarga de 3 pulgadas." }
    ]
  },
  {
    _id: cam5, idCamion: cam5, idEmpresa: e2, placa: "A5R-928", capacidad: NumberDecimal("30.00"), modelo: "Scania P410 Cisterna 2023", estado: "Operativo",
    mantenimientos: []
  },
  {
    _id: cam6, idCamion: cam6, idEmpresa: e2, placa: "H1L-540", capacidad: NumberDecimal("12.00"), modelo: "Hino 500 GD 2021", estado: "Operativo",
    mantenimientos: []
  },
  {
    _id: cam7, idCamion: cam7, idEmpresa: e3, placa: "E3T-614", capacidad: NumberDecimal("12.00"), modelo: "Mitsubishi Fuso Fighter 2018", estado: "Fuera de Servicio",
    mantenimientos: [
      { idMantenimiento: new ObjectId(), tipoMantenimiento: "Correctivo", fechaMantenimiento: ISODate("2026-11-02T00:00:00Z"), costo: NumberDecimal("3400.00"), descripcion: "Reparación mayor del sistema de transmisión y suspensión trasera." }
    ]
  },
  {
    _id: cam8, idCamion: cam8, idEmpresa: e3, placa: "G8N-205", capacidad: NumberDecimal("16.00"), modelo: "Hino 500 FC 2023", estado: "Operativo",
    mantenimientos: []
  },
  {
    _id: cam9, idCamion: cam9, idEmpresa: e4, placa: "J6V-889", capacidad: NumberDecimal("25.00"), modelo: "Volvo FH 460 Cisterna 2022", estado: "Operativo",
    mantenimientos: [
      { idMantenimiento: new ObjectId(), tipoMantenimiento: "Preventivo", fechaMantenimiento: ISODate("2026-10-15T00:00:00Z"), costo: NumberDecimal("890.00"), descripcion: "Desinfección interna del tanque cisterna y calibración de válvula de descarga." }
    ]
  },
  {
    _id: cam10, idCamion: cam10, idEmpresa: e4, placa: "K3W-114", capacidad: NumberDecimal("14.00"), modelo: "Hyundai HD120 2020", estado: "En Mantenimiento",
    mantenimientos: [
      { idMantenimiento: new ObjectId(), tipoMantenimiento: "Correctivo", fechaMantenimiento: ISODate("2026-11-08T00:00:00Z"), costo: NumberDecimal("1420.00"), descripcion: "Reemplazo de alternador y reparación del tablero eléctrico de bombeo." }
    ]
  }
]);

// ============================================================================
// 5. CONDUCTORES (10 conductores + 19 turnos embebidos)
// ============================================================================
db.conductores.insertMany([
  {
    _id: con1, idConductor: con1, idEmpresa: e1, nombre: "Luis", apellido: "Mendoza Quispe", telefono: "987451203", licencia: "Q42819345", estado: "Activo",
    turnos: [
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-09-13T04:00:00-05:00"), finTurno: new Date("2026-09-13T12:00:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-09-19T04:00:00-05:00"), finTurno: new Date("2026-09-19T12:00:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-10-15T04:00:00-05:00"), finTurno: new Date("2026-10-15T12:00:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-10-22T04:00:00-05:00"), finTurno: new Date("2026-10-22T12:00:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-11-05T04:00:00-05:00"), finTurno: new Date("2026-11-05T12:00:00-05:00") }
    ]
  },
  {
    _id: con2, idConductor: con2, idEmpresa: e1, nombre: "Carlos", apellido: "Huamán Flores", telefono: "945128760", licencia: "Q45192038", estado: "Activo",
    turnos: [
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-10-18T07:00:00-05:00"), finTurno: new Date("2026-10-18T15:00:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-10-22T06:00:00-05:00"), finTurno: new Date("2026-10-22T14:00:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-11-07T06:00:00-05:00"), finTurno: new Date("2026-11-07T14:00:00-05:00") }
    ]
  },
  {
    _id: con3, idConductor: con3, idEmpresa: e1, nombre: "Jorge", apellido: "Paredes Rojas", telefono: "991234578", licencia: "Q41029384", estado: "Inactivo",
    turnos: []
  },
  {
    _id: con4, idConductor: con4, idEmpresa: e2, nombre: "Miguel", apellido: "Chávez Salazar", telefono: "982341567", licencia: "Q43981276", estado: "Activo",
    turnos: [
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-09-25T05:00:00-05:00"), finTurno: new Date("2026-09-25T13:00:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-10-25T05:00:00-05:00"), finTurno: new Date("2026-10-25T13:00:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-11-10T05:00:00-05:00"), finTurno: new Date("2026-11-10T13:00:00-05:00") }
    ]
  },
  {
    _id: con5, idConductor: con5, idEmpresa: e2, nombre: "Roberto", apellido: "Vargas Tello", telefono: "976543218", licencia: "Q46712389", estado: "Activo",
    turnos: [
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-10-25T07:00:00-05:00"), finTurno: new Date("2026-10-25T15:00:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-10-30T05:00:00-05:00"), finTurno: new Date("2026-10-30T13:00:00-05:00") }
    ]
  },
  {
    _id: con6, idConductor: con6, idEmpresa: e2, nombre: "Diego", apellido: "Ccahuana Morales", telefono: "968231490", licencia: "Q47102934", estado: "Activo",
    turnos: [
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-10-30T07:00:00-05:00"), finTurno: new Date("2026-10-30T15:00:00-05:00") }
    ]
  },
  {
    _id: con7, idConductor: con7, idEmpresa: e3, nombre: "Pedro", apellido: "Ramos Condori", telefono: "963852741", licencia: "Q44567812", estado: "Activo",
    turnos: [
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-11-02T05:00:00-05:00"), finTurno: new Date("2026-11-02T13:00:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-11-19T05:30:00-05:00"), finTurno: new Date("2026-11-19T13:30:00-05:00") }
    ]
  },
  {
    _id: con8, idConductor: con8, idEmpresa: e3, nombre: "Fernando", apellido: "Vilca Mamani", telefono: "951753842", licencia: "Q45829103", estado: "Activo",
    turnos: [
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-11-02T06:00:00-05:00"), finTurno: new Date("2026-11-02T14:00:00-05:00") }
    ]
  },
  {
    _id: con9, idConductor: con9, idEmpresa: e4, nombre: "Andrés", apellido: "Lozano Peña", telefono: "942819375", licencia: "Q43198274", estado: "Activo",
    turnos: [
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-09-29T05:30:00-05:00"), finTurno: new Date("2026-09-29T13:30:00-05:00") },
      { idTurno: new ObjectId(), inicioTurno: new Date("2026-11-13T06:00:00-05:00"), finTurno: new Date("2026-11-13T14:00:00-05:00") }
    ]
  },
  {
    _id: con10, idConductor: con10, idEmpresa: e4, nombre: "Raúl", apellido: "Sánchez Córdova", telefono: "938471625", licencia: "Q42918375", estado: "Inactivo",
    turnos: []
  }
]);

// ============================================================================
// 6. CLIENTES (16 clientes)
// ============================================================================
db.clientes.insertMany([
  { _id: cli1,  idCliente: cli1,  idZona: z1, idEmpresa: e1, nombre: "María Elena Quispe Rojas",             telefono: "987112233", direccion: "Mz. C Lt. 14 Sector El Valle, Jicamarca",                  tipoCliente: "Vivienda", estado: "Activo" },
  { _id: cli2,  idCliente: cli2,  idZona: z1, idEmpresa: e1, nombre: "Restaurante Sabor del Valle E.I.R.L.", telefono: "987223344", direccion: "Av. Principal Mz. A Lt. 05 Anexo 22, Jicamarca",           tipoCliente: "Negocio",  estado: "Activo" },
  { _id: cli3,  idCliente: cli3,  idZona: z1, idEmpresa: e1, nombre: "Constructora Andina del Perú S.A.C.",  telefono: "987334455", direccion: "Av. Las Torres Km 4.5, Jicamarca",                         tipoCliente: "Obra",     estado: "Activo" },
  { _id: cli4,  idCliente: cli4,  idZona: z2, idEmpresa: e1, nombre: "Rosa Luz Huamaní Torres",              telefono: "987445566", direccion: "AA.HH. Bayóvar Mz. H Lt. 22, San Juan de Lurigancho",      tipoCliente: "Vivienda", estado: "Activo" },
  { _id: cli5,  idCliente: cli5,  idZona: z2, idEmpresa: e1, nombre: "Juan Carlos Espinoza Díaz",            telefono: "987556677", direccion: "AA.HH. Mariscal Cáceres Mz. K Lt. 08, SJL",                tipoCliente: "Vivienda", estado: "Suspendido" },
  { _id: cli6,  idCliente: cli6,  idZona: z7, idEmpresa: e1, nombre: "Lucía Fernanda Cárdenas Cruz",         telefono: "987667788", direccion: "UCV 235 Zona Z Mz. L Lt. 04, Huaycán, Ate",                tipoCliente: "Vivienda", estado: "Activo" },
  { _id: cli7,  idCliente: cli7,  idZona: z3, idEmpresa: e2, nombre: "Carmen Rosa Delgado Silva",            telefono: "954112233", direccion: "AA.HH. Ticlio Chico Mz. D Lt. 11, Villa María del Triunfo",tipoCliente: "Vivienda", estado: "Activo" },
  { _id: cli8,  idCliente: cli8,  idZona: z3, idEmpresa: e2, nombre: "Lavandería Express Sur S.R.L.",        telefono: "954223344", direccion: "Av. José Carlos Mariátegui 1420, Villa María del Triunfo", tipoCliente: "Negocio",  estado: "Activo" },
  { _id: cli9,  idCliente: cli9,  idZona: z3, idEmpresa: e2, nombre: "Consorcio Vial Lima Sur",              telefono: "954334455", direccion: "Cruce Av. Pachacútec con Av. El Sol, VMT",                 tipoCliente: "Obra",     estado: "Activo" },
  { _id: cli10, idCliente: cli10, idZona: z6, idEmpresa: e2, nombre: "Julio César Palomino Soto",            telefono: "954445566", direccion: "AA.HH. Portada de Manchay Mz. G Lt. 15, Pachacámac",       tipoCliente: "Vivienda", estado: "Activo" },
  { _id: cli11, idCliente: cli11, idZona: z6, idEmpresa: e2, nombre: "Inmobiliaria Valle Verde S.A.C.",      telefono: "954556677", direccion: "Av. Víctor Malásquez Km 6.2, Manchay, Pachacámac",         tipoCliente: "Obra",     estado: "Activo" },
  { _id: cli12, idCliente: cli12, idZona: z4, idEmpresa: e3, nombre: "Héctor Manuel Gutiérrez Vega",         telefono: "932112233", direccion: "Asoc. Lomas de Carabayllo Mz. F Lt. 03, Carabayllo",       tipoCliente: "Vivienda", estado: "Activo" },
  { _id: cli13, idCliente: cli13, idZona: z4, idEmpresa: e3, nombre: "Ferretería y Grifo El Norte E.I.R.L.", telefono: "932223344", direccion: "Av. Túpac Amaru Km 21, Carabayllo",                        tipoCliente: "Negocio",  estado: "Activo" },
  { _id: cli14, idCliente: cli14, idZona: z5, idEmpresa: e4, nombre: "Silvia Marisol Navarro León",          telefono: "921112233", direccion: "Grupo Residencial C Mz. J Lt. 07, Pachacútec, Ventanilla", tipoCliente: "Vivienda", estado: "Activo" },
  { _id: cli15, idCliente: cli15, idZona: z5, idEmpresa: e4, nombre: "Pollería El Buen Sabor Pachacútec",    telefono: "921223344", direccion: "Av. Los Álamos Mz. B Lt. 19, Pachacútec, Ventanilla",      tipoCliente: "Negocio",  estado: "Activo" },
  { _id: cli16, idCliente: cli16, idZona: z5, idEmpresa: e4, nombre: "Bodega San Martín Pachacútec",         telefono: "921334455", direccion: "Sector E Mz. N Lt. 12, Pachacútec, Ventanilla",            tipoCliente: "Negocio",  estado: "Inactivo" }
]);

// ============================================================================
// 7. PEDIDOS (22 pedidos + 22 entregas + 7 incidencias + 24 pagos + 20 comprobantes)
// ============================================================================
db.pedidos.insertMany([
  {
    _id: ped1, idPedido: ped1, idEmpresa: e1,
    cliente: { idCliente: cli1, nombre: "María Elena Quispe Rojas", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t1, idZona: z1, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("18.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
    fechaPedido: new Date("2026-09-12T17:30:00-05:00"), volumenSolicitado: NumberDecimal("8.00"),
    direccionPedido: "Mz. C Lt. 14 Sector El Valle, Jicamarca", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con1, nombreCompleto: "Luis Mendoza Quispe" },
        camion:    { idCamion: cam1, placa: "B4X-812" },
        ruta:      { idRuta: r1, idZona: z1, origen: "Surtidor SEDAPAL Campoy", destino: "Anexo 22 Jicamarca - El Valle" },
        fechaEntrega: new Date("2026-09-13T06:15:00-05:00"), volumenEntregado: NumberDecimal("8.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp2, nombreMetodo: "Yape" },
        fechaPago: new Date("2026-09-13T06:25:00-05:00"), monto: NumberDecimal("144.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "B001-00000101", tipoComprobante: "Boleta", fechaEmision: new Date("2026-09-13T06:30:00-05:00") }
      }
    ]
  },
  {
    _id: ped2, idPedido: ped2, idEmpresa: e1,
    cliente: { idCliente: cli2, nombre: "Restaurante Sabor del Valle E.I.R.L.", tipoCliente: "Negocio" },
    tarifa:  { idTarifa: t2, idZona: z1, tipoCliente: "Negocio", precioPorM3: NumberDecimal("20.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
    fechaPedido: new Date("2026-09-18T18:00:00-05:00"), volumenSolicitado: NumberDecimal("10.00"),
    direccionPedido: "Av. Principal Mz. A Lt. 05 Anexo 22, Jicamarca", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con1, nombreCompleto: "Luis Mendoza Quispe" },
        camion:    { idCamion: cam1, placa: "B4X-812" },
        ruta:      { idRuta: r1, idZona: z1, origen: "Surtidor SEDAPAL Campoy", destino: "Anexo 22 Jicamarca - El Valle" },
        fechaEntrega: new Date("2026-09-19T07:30:00-05:00"), volumenEntregado: NumberDecimal("10.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp1, nombreMetodo: "Efectivo" },
        fechaPago: new Date("2026-09-19T07:40:00-05:00"), monto: NumberDecimal("200.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "F001-00000044", tipoComprobante: "Factura", fechaEmision: new Date("2026-09-19T07:45:00-05:00") }
      }
    ]
  },
  {
    _id: ped3, idPedido: ped3, idEmpresa: e2,
    cliente: { idCliente: cli7, nombre: "Carmen Rosa Delgado Silva", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t6, idZona: z3, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("19.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
    fechaPedido: new Date("2026-09-24T16:15:00-05:00"), volumenSolicitado: NumberDecimal("8.00"),
    direccionPedido: "AA.HH. Ticlio Chico Mz. D Lt. 11, Villa María del Triunfo", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con4, nombreCompleto: "Miguel Chávez Salazar" },
        camion:    { idCamion: cam4, placa: "F7P-319" },
        ruta:      { idRuta: r4, idZona: z3, origen: "Surtidor SEDAPAL Atocongo", destino: "AA.HH. Ticlio Chico - VMT" },
        fechaEntrega: new Date("2026-09-25T07:00:00-05:00"), volumenEntregado: NumberDecimal("8.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp1, nombreMetodo: "Efectivo" },
        fechaPago: new Date("2026-09-25T07:10:00-05:00"), monto: NumberDecimal("152.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "B002-00000209", tipoComprobante: "Boleta", fechaEmision: new Date("2026-09-25T07:15:00-05:00") }
      }
    ]
  },
  {
    _id: ped4, idPedido: ped4, idEmpresa: e4,
    cliente: { idCliente: cli14, nombre: "Silvia Marisol Navarro León", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t13, idZona: z5, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("17.00"), fechaVigencia: ISODate("2026-02-01T00:00:00Z") },
    fechaPedido: new Date("2026-09-28T19:00:00-05:00"), volumenSolicitado: NumberDecimal("10.00"),
    direccionPedido: "Grupo Residencial C Mz. J Lt. 07, Pachacútec, Ventanilla", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con9, nombreCompleto: "Andrés Lozano Peña" },
        camion:    { idCamion: cam9, placa: "J6V-889" },
        ruta:      { idRuta: r7, idZona: z5, origen: "Surtidor SEDAPAL Ventanilla", destino: "Pachacútec - Grupo Residencial C" },
        fechaEntrega: new Date("2026-09-29T08:15:00-05:00"), volumenEntregado: NumberDecimal("10.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp3, nombreMetodo: "Plin" },
        fechaPago: new Date("2026-09-29T08:25:00-05:00"), monto: NumberDecimal("170.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "B004-00000051", tipoComprobante: "Boleta", fechaEmision: new Date("2026-09-29T08:30:00-05:00") }
      }
    ]
  },
  {
    _id: ped5, idPedido: ped5, idEmpresa: e1,
    cliente: { idCliente: cli1, nombre: "María Elena Quispe Rojas", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t1, idZona: z1, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("18.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
    fechaPedido: new Date("2026-10-14T18:30:00-05:00"), volumenSolicitado: NumberDecimal("8.00"),
    direccionPedido: "Mz. C Lt. 14 Sector El Valle, Jicamarca", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con1, nombreCompleto: "Luis Mendoza Quispe" },
        camion:    { idCamion: cam1, placa: "B4X-812" },
        ruta:      { idRuta: r1, idZona: z1, origen: "Surtidor SEDAPAL Campoy", destino: "Anexo 22 Jicamarca - El Valle" },
        fechaEntrega: new Date("2026-10-15T06:30:00-05:00"), volumenEntregado: NumberDecimal("8.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp2, nombreMetodo: "Yape" },
        fechaPago: new Date("2026-10-15T06:40:00-05:00"), monto: NumberDecimal("144.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "B001-00000102", tipoComprobante: "Boleta", fechaEmision: new Date("2026-10-15T06:45:00-05:00") }
      }
    ]
  },
  {
    _id: ped6, idPedido: ped6, idEmpresa: e1,
    cliente: { idCliente: cli2, nombre: "Restaurante Sabor del Valle E.I.R.L.", tipoCliente: "Negocio" },
    tarifa:  { idTarifa: t2, idZona: z1, tipoCliente: "Negocio", precioPorM3: NumberDecimal("20.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
    fechaPedido: new Date("2026-10-14T19:15:00-05:00"), volumenSolicitado: NumberDecimal("10.00"),
    direccionPedido: "Av. Principal Mz. A Lt. 05 Anexo 22, Jicamarca", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con1, nombreCompleto: "Luis Mendoza Quispe" },
        camion:    { idCamion: cam1, placa: "B4X-812" },
        ruta:      { idRuta: r1, idZona: z1, origen: "Surtidor SEDAPAL Campoy", destino: "Anexo 22 Jicamarca - El Valle" },
        fechaEntrega: new Date("2026-10-15T08:45:00-05:00"), volumenEntregado: NumberDecimal("10.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp1, nombreMetodo: "Efectivo" },
        fechaPago: new Date("2026-10-15T08:55:00-05:00"), monto: NumberDecimal("200.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "F001-00000045", tipoComprobante: "Factura", fechaEmision: new Date("2026-10-15T09:00:00-05:00") }
      }
    ]
  },
  {
    _id: ped7, idPedido: ped7, idEmpresa: e1,
    cliente: { idCliente: cli5, nombre: "Juan Carlos Espinoza Díaz", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t4, idZona: z2, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("17.50"), fechaVigencia: ISODate("2026-06-01T00:00:00Z") },
    fechaPedido: new Date("2026-10-18T11:00:00-05:00"), volumenSolicitado: NumberDecimal("5.00"),
    direccionPedido: "AA.HH. Mariscal Cáceres Mz. K Lt. 08, SJL", estadoPedido: "Cancelado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con2, nombreCompleto: "Carlos Huamán Flores" },
        camion:    { idCamion: cam2, placa: "C9K-451" },
        ruta:      { idRuta: r3, idZona: z2, origen: "Surtidor SEDAPAL Canto Grande", destino: "AA.HH. Bayóvar Parte Alta" },
        fechaEntrega: new Date("2026-10-18T14:00:00-05:00"), volumenEntregado: NumberDecimal("0.00"), estadoEntrega: "Cancelado",
        incidencias: [
          {
            idIncidencia: new ObjectId(), tipoIncidencia: "Reclamo",
            descripcion: "Acceso bloqueado por obra vecinal y cliente sin respuesta telefónica; se canceló la entrega.",
            fechaIncidencia: new Date("2026-10-18T14:15:00-05:00"), estadoIncidencia: "Resuelta"
          }
        ]
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp1, nombreMetodo: "Efectivo" },
        fechaPago: new Date("2026-10-18T11:05:00-05:00"), monto: NumberDecimal("87.50"), estadoPago: "Cancelado",
        comprobante: null
      }
    ]
  },
  {
    _id: ped8, idPedido: ped8, idEmpresa: e1,
    cliente: { idCliente: cli3, nombre: "Constructora Andina del Perú S.A.C.", tipoCliente: "Obra" },
    tarifa:  { idTarifa: t3, idZona: z1, tipoCliente: "Obra", precioPorM3: NumberDecimal("22.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
    fechaPedido: new Date("2026-10-21T10:00:00-05:00"), volumenSolicitado: NumberDecimal("25.00"),
    direccionPedido: "Av. Las Torres Km 4.5, Jicamarca", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con1, nombreCompleto: "Luis Mendoza Quispe" },
        camion:    { idCamion: cam1, placa: "B4X-812" },
        ruta:      { idRuta: r2, idZona: z1, origen: "Surtidor SEDAPAL Huachipa", destino: "Jicamarca - Sector Las Torres" },
        fechaEntrega: new Date("2026-10-22T06:00:00-05:00"), volumenEntregado: NumberDecimal("15.00"), estadoEntrega: "Parcial",
        incidencias: [
          {
            idIncidencia: new ObjectId(), tipoIncidencia: "Retraso",
            descripcion: "Congestión vehicular en Av. Wiesse retrasó 40 minutos la primera descarga parcial.",
            fechaIncidencia: new Date("2026-10-22T06:45:00-05:00"), estadoIncidencia: "Resuelta"
          }
        ]
      },
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con2, nombreCompleto: "Carlos Huamán Flores" },
        camion:    { idCamion: cam2, placa: "C9K-451" },
        ruta:      { idRuta: r2, idZona: z1, origen: "Surtidor SEDAPAL Huachipa", destino: "Jicamarca - Sector Las Torres" },
        fechaEntrega: new Date("2026-10-22T10:30:00-05:00"), volumenEntregado: NumberDecimal("10.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp4, nombreMetodo: "Transferencia Bancaria" },
        fechaPago: new Date("2026-10-22T06:30:00-05:00"), monto: NumberDecimal("300.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "F001-00000046", tipoComprobante: "Factura", fechaEmision: new Date("2026-10-22T06:35:00-05:00") }
      },
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp4, nombreMetodo: "Transferencia Bancaria" },
        fechaPago: new Date("2026-10-22T11:00:00-05:00"), monto: NumberDecimal("250.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "F001-00000047", tipoComprobante: "Factura", fechaEmision: new Date("2026-10-22T11:05:00-05:00") }
      }
    ]
  },
  {
    _id: ped9, idPedido: ped9, idEmpresa: e1,
    cliente: { idCliente: cli4, nombre: "Rosa Luz Huamaní Torres", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t4, idZona: z2, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("17.50"), fechaVigencia: ISODate("2026-06-01T00:00:00Z") },
    fechaPedido: new Date("2026-10-21T16:40:00-05:00"), volumenSolicitado: NumberDecimal("6.00"),
    direccionPedido: "AA.HH. Bayóvar Mz. H Lt. 22, San Juan de Lurigancho", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con2, nombreCompleto: "Carlos Huamán Flores" },
        camion:    { idCamion: cam2, placa: "C9K-451" },
        ruta:      { idRuta: r3, idZona: z2, origen: "Surtidor SEDAPAL Canto Grande", destino: "AA.HH. Bayóvar Parte Alta" },
        fechaEntrega: new Date("2026-10-22T13:00:00-05:00"), volumenEntregado: NumberDecimal("6.00"), estadoEntrega: "Realizado",
        incidencias: [
          {
            idIncidencia: new ObjectId(), tipoIncidencia: "Reclamo",
            descripcion: "Cliente reportó baja presión al descargar hacia el tanque elevado del segundo piso.",
            fechaIncidencia: new Date("2026-10-22T13:30:00-05:00"), estadoIncidencia: "Resuelta"
          }
        ]
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp3, nombreMetodo: "Plin" },
        fechaPago: new Date("2026-10-22T13:10:00-05:00"), monto: NumberDecimal("105.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "B001-00000103", tipoComprobante: "Boleta", fechaEmision: new Date("2026-10-22T13:15:00-05:00") }
      }
    ]
  },
  {
    _id: ped10, idPedido: ped10, idEmpresa: e2,
    cliente: { idCliente: cli7, nombre: "Carmen Rosa Delgado Silva", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t6, idZona: z3, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("19.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
    fechaPedido: new Date("2026-10-24T17:00:00-05:00"), volumenSolicitado: NumberDecimal("8.00"),
    direccionPedido: "AA.HH. Ticlio Chico Mz. D Lt. 11, Villa María del Triunfo", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con4, nombreCompleto: "Miguel Chávez Salazar" },
        camion:    { idCamion: cam4, placa: "F7P-319" },
        ruta:      { idRuta: r4, idZona: z3, origen: "Surtidor SEDAPAL Atocongo", destino: "AA.HH. Ticlio Chico - VMT" },
        fechaEntrega: new Date("2026-10-25T07:15:00-05:00"), volumenEntregado: NumberDecimal("8.00"), estadoEntrega: "Realizado",
        incidencias: [
          {
            idIncidencia: new ObjectId(), tipoIncidencia: "Daño",
            descripcion: "Fisura menor en acople de manguera durante maniobra en pendiente de Ticlio Chico.",
            fechaIncidencia: new Date("2026-10-25T07:50:00-05:00"), estadoIncidencia: "Pendiente"
          }
        ]
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp1, nombreMetodo: "Efectivo" },
        fechaPago: new Date("2026-10-25T07:30:00-05:00"), monto: NumberDecimal("152.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "B002-00000210", tipoComprobante: "Boleta", fechaEmision: new Date("2026-10-25T07:35:00-05:00") }
      }
    ]
  },
  {
    _id: ped11, idPedido: ped11, idEmpresa: e2,
    cliente: { idCliente: cli8, nombre: "Lavandería Express Sur S.R.L.", tipoCliente: "Negocio" },
    tarifa:  { idTarifa: t7, idZona: z3, tipoCliente: "Negocio", precioPorM3: NumberDecimal("21.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
    fechaPedido: new Date("2026-10-24T20:10:00-05:00"), volumenSolicitado: NumberDecimal("12.00"),
    direccionPedido: "Av. José Carlos Mariátegui 1420, Villa María del Triunfo", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con4, nombreCompleto: "Miguel Chávez Salazar" },
        camion:    { idCamion: cam4, placa: "F7P-319" },
        ruta:      { idRuta: r5, idZona: z3, origen: "Surtidor SEDAPAL Villa El Salvador", destino: "Nueva Esperanza Parte Alta" },
        fechaEntrega: new Date("2026-10-25T10:00:00-05:00"), volumenEntregado: NumberDecimal("12.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp5, nombreMetodo: "Tarjeta de Débito" },
        fechaPago: new Date("2026-10-25T10:15:00-05:00"), monto: NumberDecimal("252.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "F002-00000088", tipoComprobante: "Factura", fechaEmision: new Date("2026-10-25T10:20:00-05:00") }
      }
    ]
  },
  {
    _id: ped12, idPedido: ped12, idEmpresa: e2,
    cliente: { idCliente: cli9, nombre: "Consorcio Vial Lima Sur", tipoCliente: "Obra" },
    tarifa:  { idTarifa: t8, idZona: z3, tipoCliente: "Obra", precioPorM3: NumberDecimal("24.00"), fechaVigencia: ISODate("2026-05-01T00:00:00Z") },
    fechaPedido: new Date("2026-10-25T08:00:00-05:00"), volumenSolicitado: NumberDecimal("30.00"),
    direccionPedido: "Cruce Av. Pachacútec con Av. El Sol, VMT", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con5, nombreCompleto: "Roberto Vargas Tello" },
        camion:    { idCamion: cam5, placa: "A5R-928" },
        ruta:      { idRuta: r4, idZona: z3, origen: "Surtidor SEDAPAL Atocongo", destino: "AA.HH. Ticlio Chico - VMT" },
        fechaEntrega: new Date("2026-10-25T12:30:00-05:00"), volumenEntregado: NumberDecimal("30.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp4, nombreMetodo: "Transferencia Bancaria" },
        fechaPago: new Date("2026-10-25T13:00:00-05:00"), monto: NumberDecimal("400.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "F002-00000089", tipoComprobante: "Factura", fechaEmision: new Date("2026-10-25T13:05:00-05:00") }
      },
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp4, nombreMetodo: "Transferencia Bancaria" },
        fechaPago: new Date("2026-11-01T09:00:00-05:00"), monto: NumberDecimal("320.00"), estadoPago: "Pendiente",
        comprobante: null
      }
    ]
  },
  {
    _id: ped13, idPedido: ped13, idEmpresa: e2,
    cliente: { idCliente: cli11, nombre: "Inmobiliaria Valle Verde S.A.C.", tipoCliente: "Obra" },
    tarifa:  { idTarifa: t10, idZona: z6, tipoCliente: "Obra", precioPorM3: NumberDecimal("25.00"), fechaVigencia: ISODate("2026-03-01T00:00:00Z") },
    fechaPedido: new Date("2026-10-29T09:30:00-05:00"), volumenSolicitado: NumberDecimal("40.00"),
    direccionPedido: "Av. Víctor Malásquez Km 6.2, Manchay, Pachacámac", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con5, nombreCompleto: "Roberto Vargas Tello" },
        camion:    { idCamion: cam5, placa: "A5R-928" },
        ruta:      { idRuta: r9, idZona: z6, origen: "Surtidor SEDAPAL Manchay", destino: "AA.HH. Portada de Manchay" },
        fechaEntrega: new Date("2026-10-30T07:30:00-05:00"), volumenEntregado: NumberDecimal("28.00"), estadoEntrega: "Parcial",
        incidencias: [
          {
            idIncidencia: new ObjectId(), tipoIncidencia: "Retraso",
            descripcion: "Demora de 35 minutos en cola del surtidor SEDAPAL Manchay antes de salir a obra.",
            fechaIncidencia: new Date("2026-10-30T08:10:00-05:00"), estadoIncidencia: "Resuelta"
          }
        ]
      },
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con6, nombreCompleto: "Diego Ccahuana Morales" },
        camion:    { idCamion: cam6, placa: "H1L-540" },
        ruta:      { idRuta: r9, idZona: z6, origen: "Surtidor SEDAPAL Manchay", destino: "AA.HH. Portada de Manchay" },
        fechaEntrega: new Date("2026-10-30T11:15:00-05:00"), volumenEntregado: NumberDecimal("12.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp4, nombreMetodo: "Transferencia Bancaria" },
        fechaPago: new Date("2026-10-30T08:00:00-05:00"), monto: NumberDecimal("600.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "F002-00000090", tipoComprobante: "Factura", fechaEmision: new Date("2026-10-30T08:05:00-05:00") }
      },
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp4, nombreMetodo: "Transferencia Bancaria" },
        fechaPago: new Date("2026-10-30T11:45:00-05:00"), monto: NumberDecimal("400.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "F002-00000091", tipoComprobante: "Factura", fechaEmision: new Date("2026-10-30T11:50:00-05:00") }
      }
    ]
  },
  {
    _id: ped14, idPedido: ped14, idEmpresa: e3,
    cliente: { idCliente: cli12, nombre: "Héctor Manuel Gutiérrez Vega", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t11, idZona: z4, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("16.50"), fechaVigencia: ISODate("2026-03-01T00:00:00Z") },
    fechaPedido: new Date("2026-11-01T17:20:00-05:00"), volumenSolicitado: NumberDecimal("8.00"),
    direccionPedido: "Asoc. Lomas de Carabayllo Mz. F Lt. 03, Carabayllo", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con7, nombreCompleto: "Pedro Ramos Condori" },
        camion:    { idCamion: cam8, placa: "G8N-205" },
        ruta:      { idRuta: r6, idZona: z4, origen: "Surtidor SEDAPAL Punchauca", destino: "Lomas de Carabayllo - Sector B" },
        fechaEntrega: new Date("2026-11-02T07:00:00-05:00"), volumenEntregado: NumberDecimal("8.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp2, nombreMetodo: "Yape" },
        fechaPago: new Date("2026-11-02T07:15:00-05:00"), monto: NumberDecimal("132.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "B003-00000031", tipoComprobante: "Boleta", fechaEmision: new Date("2026-11-02T07:20:00-05:00") }
      }
    ]
  },
  {
    _id: ped15, idPedido: ped15, idEmpresa: e3,
    cliente: { idCliente: cli13, nombre: "Ferretería y Grifo El Norte E.I.R.L.", tipoCliente: "Negocio" },
    tarifa:  { idTarifa: t12, idZona: z4, tipoCliente: "Negocio", precioPorM3: NumberDecimal("18.50"), fechaVigencia: ISODate("2026-03-01T00:00:00Z") },
    fechaPedido: new Date("2026-11-02T08:45:00-05:00"), volumenSolicitado: NumberDecimal("14.00"),
    direccionPedido: "Av. Túpac Amaru Km 21, Carabayllo", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con8, nombreCompleto: "Fernando Vilca Mamani" },
        camion:    { idCamion: cam8, placa: "G8N-205" },
        ruta:      { idRuta: r6, idZona: z4, origen: "Surtidor SEDAPAL Punchauca", destino: "Lomas de Carabayllo - Sector B" },
        fechaEntrega: new Date("2026-11-02T11:30:00-05:00"), volumenEntregado: NumberDecimal("14.00"), estadoEntrega: "Realizado",
        incidencias: [
          {
            idIncidencia: new ObjectId(), tipoIncidencia: "Daño",
            descripcion: "Desgaste en empaquetadura de válvula lateral detectado al finalizar la descarga.",
            fechaIncidencia: new Date("2026-11-02T12:00:00-05:00"), estadoIncidencia: "Pendiente"
          }
        ]
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp5, nombreMetodo: "Tarjeta de Débito" },
        fechaPago: new Date("2026-11-02T11:45:00-05:00"), monto: NumberDecimal("259.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "F003-00000019", tipoComprobante: "Factura", fechaEmision: new Date("2026-11-02T11:50:00-05:00") }
      }
    ]
  },
  {
    _id: ped16, idPedido: ped16, idEmpresa: e1,
    cliente: { idCliente: cli1, nombre: "María Elena Quispe Rojas", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t15, idZona: z1, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("20.00"), fechaVigencia: ISODate("2026-11-01T00:00:00Z") },
    fechaPedido: new Date("2026-11-04T19:00:00-05:00"), volumenSolicitado: NumberDecimal("8.00"),
    direccionPedido: "Mz. C Lt. 14 Sector El Valle, Jicamarca", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con1, nombreCompleto: "Luis Mendoza Quispe" },
        camion:    { idCamion: cam1, placa: "B4X-812" },
        ruta:      { idRuta: r1, idZona: z1, origen: "Surtidor SEDAPAL Campoy", destino: "Anexo 22 Jicamarca - El Valle" },
        fechaEntrega: new Date("2026-11-05T06:45:00-05:00"), volumenEntregado: NumberDecimal("8.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp2, nombreMetodo: "Yape" },
        fechaPago: new Date("2026-11-05T07:00:00-05:00"), monto: NumberDecimal("160.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "B001-00000104", tipoComprobante: "Boleta", fechaEmision: new Date("2026-11-05T07:05:00-05:00") }
      }
    ]
  },
  {
    _id: ped17, idPedido: ped17, idEmpresa: e1,
    cliente: { idCliente: cli2, nombre: "Restaurante Sabor del Valle E.I.R.L.", tipoCliente: "Negocio" },
    tarifa:  { idTarifa: t2, idZona: z1, tipoCliente: "Negocio", precioPorM3: NumberDecimal("20.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
    fechaPedido: new Date("2026-11-05T07:30:00-05:00"), volumenSolicitado: NumberDecimal("10.00"),
    direccionPedido: "Av. Principal Mz. A Lt. 05 Anexo 22, Jicamarca", estadoPedido: "Pendiente",
    entregas: [],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp1, nombreMetodo: "Efectivo" },
        fechaPago: new Date("2026-11-05T08:00:00-05:00"), monto: NumberDecimal("200.00"), estadoPago: "Pendiente",
        comprobante: null
      }
    ]
  },
  {
    _id: ped18, idPedido: ped18, idEmpresa: e1,
    cliente: { idCliente: cli6, nombre: "Lucía Fernanda Cárdenas Cruz", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t5, idZona: z7, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("18.50"), fechaVigencia: ISODate("2026-04-01T00:00:00Z") },
    fechaPedido: new Date("2026-11-06T16:00:00-05:00"), volumenSolicitado: NumberDecimal("6.00"),
    direccionPedido: "UCV 235 Zona Z Mz. L Lt. 04, Huaycán, Ate", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con2, nombreCompleto: "Carlos Huamán Flores" },
        camion:    { idCamion: cam2, placa: "C9K-451" },
        ruta:      { idRuta: r10, idZona: z7, origen: "Surtidor SEDAPAL Santa Clara", destino: "Huaycán - Zona Z Parte Alta" },
        fechaEntrega: new Date("2026-11-07T08:20:00-05:00"), volumenEntregado: NumberDecimal("6.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp3, nombreMetodo: "Plin" },
        fechaPago: new Date("2026-11-07T08:30:00-05:00"), monto: NumberDecimal("111.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "B001-00000105", tipoComprobante: "Boleta", fechaEmision: new Date("2026-11-07T08:35:00-05:00") }
      }
    ]
  },
  {
    _id: ped19, idPedido: ped19, idEmpresa: e2,
    cliente: { idCliente: cli7, nombre: "Carmen Rosa Delgado Silva", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t6, idZona: z3, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("19.00"), fechaVigencia: ISODate("2026-01-01T00:00:00Z") },
    fechaPedido: new Date("2026-11-09T18:20:00-05:00"), volumenSolicitado: NumberDecimal("6.00"),
    direccionPedido: "AA.HH. Ticlio Chico Mz. D Lt. 11, Villa María del Triunfo", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con4, nombreCompleto: "Miguel Chávez Salazar" },
        camion:    { idCamion: cam4, placa: "F7P-319" },
        ruta:      { idRuta: r4, idZona: z3, origen: "Surtidor SEDAPAL Atocongo", destino: "AA.HH. Ticlio Chico - VMT" },
        fechaEntrega: new Date("2026-11-10T08:00:00-05:00"), volumenEntregado: NumberDecimal("6.00"), estadoEntrega: "Realizado",
        incidencias: []
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp2, nombreMetodo: "Yape" },
        fechaPago: new Date("2026-11-10T08:15:00-05:00"), monto: NumberDecimal("114.00"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "B002-00000211", tipoComprobante: "Boleta", fechaEmision: new Date("2026-11-10T08:20:00-05:00") }
      }
    ]
  },
  {
    _id: ped20, idPedido: ped20, idEmpresa: e2,
    cliente: { idCliente: cli10, nombre: "Julio César Palomino Soto", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t9, idZona: z6, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("19.50"), fechaVigencia: ISODate("2026-03-01T00:00:00Z") },
    fechaPedido: new Date("2026-11-10T15:10:00-05:00"), volumenSolicitado: NumberDecimal("8.00"),
    direccionPedido: "AA.HH. Portada de Manchay Mz. G Lt. 15, Pachacámac", estadoPedido: "Pendiente",
    entregas: [],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp1, nombreMetodo: "Efectivo" },
        fechaPago: new Date("2026-11-10T15:30:00-05:00"), monto: NumberDecimal("156.00"), estadoPago: "Pendiente",
        comprobante: null
      }
    ]
  },
  {
    _id: ped21, idPedido: ped21, idEmpresa: e4,
    cliente: { idCliente: cli15, nombre: "Pollería El Buen Sabor Pachacútec", tipoCliente: "Negocio" },
    tarifa:  { idTarifa: t14, idZona: z5, tipoCliente: "Negocio", precioPorM3: NumberDecimal("19.50"), fechaVigencia: ISODate("2026-02-01T00:00:00Z") },
    fechaPedido: new Date("2026-11-12T10:30:00-05:00"), volumenSolicitado: NumberDecimal("15.00"),
    direccionPedido: "Av. Los Álamos Mz. B Lt. 19, Pachacútec, Ventanilla", estadoPedido: "Realizado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con9, nombreCompleto: "Andrés Lozano Peña" },
        camion:    { idCamion: cam9, placa: "J6V-889" },
        ruta:      { idRuta: r8, idZona: z5, origen: "Surtidor SEDAPAL Mi Perú", destino: "Pachacútec - Zona Comercial" },
        fechaEntrega: new Date("2026-11-13T09:10:00-05:00"), volumenEntregado: NumberDecimal("15.00"), estadoEntrega: "Realizado",
        incidencias: [
          {
            idIncidencia: new ObjectId(), tipoIncidencia: "Retraso",
            descripcion: "Desvío por mantenimiento vial en Av. Néstor Gambetta incrementó el tiempo de traslado.",
            fechaIncidencia: new Date("2026-11-13T09:40:00-05:00"), estadoIncidencia: "Resuelta"
          }
        ]
      }
    ],
    pagos: [
      {
        idPago: new ObjectId(), metodoPago: { idMetodoPago: mp4, nombreMetodo: "Transferencia Bancaria" },
        fechaPago: new Date("2026-11-13T09:30:00-05:00"), monto: NumberDecimal("292.50"), estadoPago: "Procesado",
        comprobante: { idComprobante: new ObjectId(), numeroComprobante: "F004-00000022", tipoComprobante: "Factura", fechaEmision: new Date("2026-11-13T09:35:00-05:00") }
      }
    ]
  },
  {
    _id: ped22, idPedido: ped22, idEmpresa: e3,
    cliente: { idCliente: cli12, nombre: "Héctor Manuel Gutiérrez Vega", tipoCliente: "Vivienda" },
    tarifa:  { idTarifa: t11, idZona: z4, tipoCliente: "Vivienda", precioPorM3: NumberDecimal("16.50"), fechaVigencia: ISODate("2026-03-01T00:00:00Z") },
    fechaPedido: new Date("2026-11-18T15:00:00-05:00"), volumenSolicitado: NumberDecimal("8.00"),
    direccionPedido: "Asoc. Lomas de Carabayllo Mz. F Lt. 03, Carabayllo", estadoPedido: "Programado",
    entregas: [
      {
        idEntrega: new ObjectId(),
        conductor: { idConductor: con7, nombreCompleto: "Pedro Ramos Condori" },
        camion:    { idCamion: cam8, placa: "G8N-205" },
        ruta:      { idRuta: r6, idZona: z4, origen: "Surtidor SEDAPAL Punchauca", destino: "Lomas de Carabayllo - Sector B" },
        fechaEntrega: new Date("2026-11-19T09:00:00-05:00"), volumenEntregado: NumberDecimal("0.00"), estadoEntrega: "Pendiente",
        incidencias: []
      }
    ],
    pagos: []
  }
]);

// Verificación rápida del conteo final
["zonas", "empresas", "metodosPago", "camiones", "conductores", "clientes", "pedidos"].map(c => ({
  coleccion: c,
  documentos: db.getCollection(c).countDocuments()
}));