CREATE DATABASE AQUIFY
GO

USE AQUIFY
GO


CREATE TABLE CAMION
(
  id_camion  INT           NOT NULL IDENTITY(1,1),
  id_empresa INT           NOT NULL,
  placa      VARCHAR(10)   NOT NULL,
  capacidad  DECIMAL(10,2) NOT NULL CHECK(capacidad BETWEEN 1 AND 50),
  modelo     VARCHAR(50)   NOT NULL,
  estado     VARCHAR(30)   NOT NULL DEFAULT 'Operativo' CHECK(estado IN ('Operativo', 'En Mantenimiento', 'Fuera de Servicio')),
  CONSTRAINT PK_CAMION PRIMARY KEY (id_camion)
)
GO

ALTER TABLE CAMION
  ADD CONSTRAINT UQ_CAMION_placa UNIQUE (placa)
GO


CREATE TABLE CLIENTE
(
  id_cliente   INT          IDENTITY(1,1),
  id_zona      INT          NOT NULL,
  id_empresa   INT          NOT NULL,
  nombre       VARCHAR(150) NOT NULL,
  telefono     VARCHAR(20)  NOT NULL,
  direccion    VARCHAR(255) NOT NULL,
  tipo_cliente VARCHAR(50)  NOT NULL,
  estado       VARCHAR(20)  NOT NULL CHECK (estado IN ('Activo', 'Inactivo', 'Suspendido')),
  CONSTRAINT PK_CLIENTE PRIMARY KEY (id_cliente)
)
GO

ALTER TABLE CLIENTE
  ADD CONSTRAINT UQ_CLIENTE_telefono UNIQUE (telefono)
GO


CREATE TABLE COMPROBANTE
(
  id_comprobante     INT         NOT NULL IDENTITY(1,1),
  id_pago            INT         NOT NULL,
  numero_comprobante VARCHAR(20) NOT NULL,
  tipo_comprobante   VARCHAR(50) NOT NULL CHECK (tipo_comprobante IN ('Boleta', 'Factura')),
  fecha_emision      DATETIME    NOT NULL DEFAULT GETDATE(),
  CONSTRAINT PK_COMPROBANTE PRIMARY KEY (id_comprobante)
)
GO

ALTER TABLE COMPROBANTE
  ADD CONSTRAINT UQ_COMPROBANTE_id_pago UNIQUE (id_pago)
GO

ALTER TABLE COMPROBANTE
  ADD CONSTRAINT UQ_COMPROBANTE_numero_comprobante UNIQUE (numero_comprobante)
GO

CREATE TABLE CONDUCTOR
(
  id_conductor INT         NOT NULL IDENTITY(1,1),
  id_empresa   INT         NOT NULL,
  nombre       VARCHAR(30) NOT NULL,
  apellido     VARCHAR(30) NOT NULL,
  telefono     VARCHAR(15) NOT NULL,
  licencia     VARCHAR(20) NOT NULL,
  estado       VARCHAR(10) NOT NULL DEFAULT 'Activo' CHECK (estado IN ('Activo', 'Inactivo')),
  CONSTRAINT PK_CONDUCTOR PRIMARY KEY (id_conductor)
)
GO

ALTER TABLE CONDUCTOR
  ADD CONSTRAINT UQ_CONDUCTOR_telefono UNIQUE (telefono)
GO

ALTER TABLE CONDUCTOR
  ADD CONSTRAINT UQ_CONDUCTOR_licencia UNIQUE (licencia)
GO

CREATE TABLE EMPRESA
(
  id_empresa   INT          NOT NULL IDENTITY(1,1),
  razon_social VARCHAR(60)  NOT NULL,
  ruc          CHAR(11)     NOT NULL,
  telefono     VARCHAR(12)  NOT NULL,
  direccion    VARCHAR(150) NOT NULL,
  CONSTRAINT PK_EMPRESA PRIMARY KEY (id_empresa)
)
GO

ALTER TABLE EMPRESA
  ADD CONSTRAINT UQ_EMPRESA_ruc UNIQUE (ruc)
GO

ALTER TABLE EMPRESA
  ADD CONSTRAINT UQ_EMPRESA_telefono UNIQUE (telefono)
GO

CREATE TABLE ENTREGA
(
  id_entrega        INT           NOT NULL IDENTITY(1,1),
  id_pedido         INT           NOT NULL,
  id_conductor      INT           NOT NULL,
  id_camion         INT           NOT NULL,
  id_ruta           INT           NOT NULL,
  fecha_entrega     DATETIME      NOT NULL,
  volumen_entregado DECIMAL(10,2) NOT NULL CHECK (volumen_entregado >= 0),
  estado_entrega    VARCHAR(50)   NOT NULL DEFAULT 'Pendiente' CHECK (estado_entrega IN ('Pendiente', 'Parcial', 'Realizado', 'Cancelado')),
  CONSTRAINT PK_ENTREGA PRIMARY KEY (id_entrega)
)
GO

CREATE TABLE INCIDENCIA
(
  id_incidencia     INT          NOT NULL IDENTITY(1,1),
  id_entrega        INT          NOT NULL,
  tipo_incidencia   VARCHAR(50)  NOT NULL,
  descripcion       VARCHAR(500) NOT NULL,
  fecha_incidencia  DATETIME     NOT NULL,
  estado_incidencia VARCHAR(20)  NOT NULL DEFAULT 'Pendiente' CHECK (estado_incidencia IN ('Pendiente', 'Resuelta')),
  CONSTRAINT PK_INCIDENCIA PRIMARY KEY (id_incidencia)
)
GO


CREATE TABLE MANTENIMIENTO_CAMION
(
  id_mantenimiento    INT           NOT NULL IDENTITY(1,1),
  id_camion           INT           NOT NULL,
  tipo_mantenimiento  VARCHAR(20)   NOT NULL,
  fecha_mantenimiento DATE          NOT NULL,
  costo               DECIMAL(10,2) NOT NULL CHECK (costo >= 0),
  descripcion         VARCHAR(500)  NOT NULL,
  CONSTRAINT PK_MANTENIMIENTO_CAMION PRIMARY KEY (id_mantenimiento)
)
GO

CREATE TABLE METODO_PAGO
(
  id_metodo_pago INT         NOT NULL IDENTITY(1,1),
  nombre_metodo  VARCHAR(50) NOT NULL,
  CONSTRAINT PK_METODO_PAGO PRIMARY KEY (id_metodo_pago)
)
GO

ALTER TABLE METODO_PAGO
  ADD CONSTRAINT UQ_METODO_PAGO_nombre_metodo UNIQUE (nombre_metodo)
GO

CREATE TABLE PAGO
(
  id_pago        INT           NOT NULL IDENTITY(1,1),
  id_pedido      INT           NOT NULL,
  id_metodo_pago INT           NOT NULL,
  fecha_pago     DATETIME      NOT NULL DEFAULT GETDATE(),
  monto          DECIMAL(10,2) NOT NULL CHECK (monto > 0),
  estado_pago    VARCHAR(50)   NOT NULL CHECK (estado_pago IN ('Procesado', 'Pendiente', 'Cancelado')),
  CONSTRAINT PK_PAGO PRIMARY KEY (id_pago)
)
GO


CREATE TABLE PEDIDO
(
  id_pedido          INT           NOT NULL IDENTITY(1,1),
  id_cliente         INT           NOT NULL,
  id_tarifa          INT           NOT NULL,
  fecha_pedido       DATETIME      NOT NULL DEFAULT GETDATE(),
  volumen_solicitado DECIMAL(10,2) NOT NULL CHECK (volumen_solicitado > 0),
  direccion_pedido   VARCHAR(255)  NOT NULL,
  estado_pedido      VARCHAR(50)   NOT NULL DEFAULT 'Programado' CHECK (estado_pedido IN ('Programado', 'Pendiente', 'Realizado', 'Cancelado')),
  CONSTRAINT PK_PEDIDO PRIMARY KEY (id_pedido)
)
GO

CREATE TABLE RUTA
(
  id_ruta     INT           NOT NULL IDENTITY(1,1),
  id_zona     INT           NOT NULL,
  origen      VARCHAR(40)   NOT NULL,
  destino     VARCHAR(40)   NOT NULL,
  distancia   DECIMAL(10,2) NOT NULL CHECK (distancia > 0),
  descripcion VARCHAR(150) ,
  CONSTRAINT PK_RUTA PRIMARY KEY (id_ruta)
)
GO

CREATE TABLE TARIFA
(
  id_tarifa      INT           NOT NULL IDENTITY(1,1),
  id_zona        INT           NOT NULL,
  id_empresa     INT           NOT NULL,
  tipo_cliente   VARCHAR(40)   NOT NULL,
  precio_por_m3  DECIMAL(10,2) NOT NULL CHECK (precio_por_m3 > 0),
  fecha_vigencia DATE          NOT NULL,
  CONSTRAINT PK_TARIFA PRIMARY KEY (id_tarifa)
)
GO

CREATE TABLE TURNO
(
  id_turno     INT  NOT NULL IDENTITY(1,1),
  id_conductor INT  NOT NULL,
  fecha        DATE NOT NULL,
  hora_inicio  TIME NOT NULL,
  hora_fin     TIME NOT NULL,
  CONSTRAINT PK_TURNO PRIMARY KEY (id_turno)
)
GO

CREATE TABLE ZONA
(
  id_zona     INT          NOT NULL IDENTITY(1,1),
  nombre_zona VARCHAR(100) NOT NULL,
  descripcion VARCHAR(150),
  CONSTRAINT PK_ZONA PRIMARY KEY (id_zona)
)
GO

ALTER TABLE ZONA
  ADD CONSTRAINT UQ_ZONA_nombre_zona UNIQUE (nombre_zona)
GO

ALTER TABLE TURNO
  ADD CONSTRAINT FK_CONDUCTOR_TO_TURNO
    FOREIGN KEY (id_conductor)
    REFERENCES CONDUCTOR (id_conductor)
GO

ALTER TABLE CLIENTE
  ADD CONSTRAINT FK_ZONA_TO_CLIENTE
    FOREIGN KEY (id_zona)
    REFERENCES ZONA (id_zona)
GO

ALTER TABLE PAGO
  ADD CONSTRAINT FK_PEDIDO_TO_PAGO
    FOREIGN KEY (id_pedido)
    REFERENCES PEDIDO (id_pedido)
GO

ALTER TABLE ENTREGA
  ADD CONSTRAINT FK_CONDUCTOR_TO_ENTREGA
    FOREIGN KEY (id_conductor)
    REFERENCES CONDUCTOR (id_conductor)
GO

ALTER TABLE ENTREGA
  ADD CONSTRAINT FK_CAMION_TO_ENTREGA
    FOREIGN KEY (id_camion)
    REFERENCES CAMION (id_camion)
GO

ALTER TABLE ENTREGA
  ADD CONSTRAINT FK_RUTA_TO_ENTREGA
    FOREIGN KEY (id_ruta)
    REFERENCES RUTA (id_ruta)
GO

ALTER TABLE INCIDENCIA
  ADD CONSTRAINT FK_ENTREGA_TO_INCIDENCIA
    FOREIGN KEY (id_entrega)
    REFERENCES ENTREGA (id_entrega)
GO

ALTER TABLE PEDIDO
  ADD CONSTRAINT FK_CLIENTE_TO_PEDIDO
    FOREIGN KEY (id_cliente)
    REFERENCES CLIENTE (id_cliente)
GO

ALTER TABLE ENTREGA
  ADD CONSTRAINT FK_PEDIDO_TO_ENTREGA
    FOREIGN KEY (id_pedido)
    REFERENCES PEDIDO (id_pedido)
GO

ALTER TABLE CONDUCTOR
  ADD CONSTRAINT FK_EMPRESA_TO_CONDUCTOR
    FOREIGN KEY (id_empresa)
    REFERENCES EMPRESA (id_empresa)
GO

ALTER TABLE CAMION
  ADD CONSTRAINT FK_EMPRESA_TO_CAMION
    FOREIGN KEY (id_empresa)
    REFERENCES EMPRESA (id_empresa)
GO

ALTER TABLE RUTA
  ADD CONSTRAINT FK_ZONA_TO_RUTA
    FOREIGN KEY (id_zona)
    REFERENCES ZONA (id_zona)
GO

ALTER TABLE TARIFA
  ADD CONSTRAINT FK_ZONA_TO_TARIFA
    FOREIGN KEY (id_zona)
    REFERENCES ZONA (id_zona)
GO

ALTER TABLE MANTENIMIENTO_CAMION
  ADD CONSTRAINT FK_CAMION_TO_MANTENIMIENTO_CAMION
    FOREIGN KEY (id_camion)
    REFERENCES CAMION (id_camion)
GO

ALTER TABLE PAGO
  ADD CONSTRAINT FK_METODO_PAGO_TO_PAGO
    FOREIGN KEY (id_metodo_pago)
    REFERENCES METODO_PAGO (id_metodo_pago)
GO

ALTER TABLE COMPROBANTE
  ADD CONSTRAINT FK_PAGO_TO_COMPROBANTE
    FOREIGN KEY (id_pago)
    REFERENCES PAGO (id_pago)
GO

ALTER TABLE TARIFA
  ADD CONSTRAINT FK_EMPRESA_TO_TARIFA
    FOREIGN KEY (id_empresa)
    REFERENCES EMPRESA (id_empresa)
GO

ALTER TABLE CLIENTE
  ADD CONSTRAINT FK_EMPRESA_TO_CLIENTE
    FOREIGN KEY (id_empresa)
    REFERENCES EMPRESA (id_empresa)
GO

ALTER TABLE PEDIDO
  ADD CONSTRAINT FK_TARIFA_TO_PEDIDO
    FOREIGN KEY (id_tarifa)
    REFERENCES TARIFA (id_tarifa)
GO

-- 1. Búsqueda de clientes por empresa y zona geográfica (RF01, RF10)
CREATE NONCLUSTERED INDEX IX_CLIENTE_Empresa_Zona
ON CLIENTE (id_empresa, id_zona)
INCLUDE (nombre, tipo_cliente, estado);
GO

-- 2. Historial de pedidos por cliente para identificar clientes recurrentes (RF09)
CREATE NONCLUSTERED INDEX IX_PEDIDO_Cliente_Fecha
ON PEDIDO (id_cliente, fecha_pedido DESC)
INCLUDE (estado_pedido, volumen_solicitado, id_tarifa);
GO

-- 3. Filtrado operativo de pedidos pendientes o programados por fecha (RF04, RF10)
CREATE NONCLUSTERED INDEX IX_PEDIDO_Estado_Fecha
ON PEDIDO (estado_pedido, fecha_pedido)
INCLUDE (id_cliente, volumen_solicitado);
GO

-- 4. Verificación de entregas y entregas parciales asociadas a un pedido (RF05)
CREATE NONCLUSTERED INDEX IX_ENTREGA_Pedido
ON ENTREGA (id_pedido)
INCLUDE (fecha_entrega, volumen_entregado, estado_entrega);
GO

-- 5. Control de entregas por conductor y fecha (RF02, RF05, RF10)
CREATE NONCLUSTERED INDEX IX_ENTREGA_Conductor_Fecha
ON ENTREGA (id_conductor, fecha_entrega DESC)
INCLUDE (id_camion, id_ruta, volumen_entregado, estado_entrega);
GO

-- 6. Seguimiento de uso de camiones cisterna y rutas en entregas (RF03, RF06)
CREATE NONCLUSTERED INDEX IX_ENTREGA_Camion_Ruta
ON ENTREGA (id_camion, id_ruta)
INCLUDE (fecha_entrega, estado_entrega);
GO

-- 7. Seguimiento de pagos pendientes y estado de cobranza (RF07, RF08)
CREATE NONCLUSTERED INDEX IX_PAGO_Estado_Pedido
ON PAGO (estado_pago, id_pedido)
INCLUDE (monto, fecha_pago, id_metodo_pago);
GO

-- 8. Consolidación de pagos totales y parciales por pedido (RF07, RF08)
CREATE NONCLUSTERED INDEX IX_PAGO_Pedido
ON PAGO (id_pedido)
INCLUDE (monto, estado_pago, fecha_pago);
GO

-- 9. Búsqueda rápida de la tarifa vigente según empresa, zona y tipo de cliente (RF04)
CREATE NONCLUSTERED INDEX IX_TARIFA_Empresa_Zona_Tipo
ON TARIFA (id_empresa, id_zona, tipo_cliente, fecha_vigencia DESC)
INCLUDE (precio_por_m3);
GO

-- 10. Disponibilidad de conductores activos por empresa (RF02)
CREATE NONCLUSTERED INDEX IX_CONDUCTOR_Empresa_Estado
ON CONDUCTOR (id_empresa, estado)
INCLUDE (nombre, apellido);
GO

-- 11. Disponibilidad de camiones operativos por empresa (RF03)
CREATE NONCLUSTERED INDEX IX_CAMION_Empresa_Estado
ON CAMION (id_empresa, estado)
INCLUDE (placa, capacidad);
GO

-- 12. Consulta de turnos programados por conductor y fecha (RF02)
CREATE NONCLUSTERED INDEX IX_TURNO_Conductor_Fecha
ON TURNO (id_conductor, fecha)
INCLUDE (hora_inicio, hora_fin);
GO

-- 13. Historial cronológico de mantenimientos por camión cisterna (RF03)
CREATE NONCLUSTERED INDEX IX_MANTENIMIENTO_Camion_Fecha
ON MANTENIMIENTO_CAMION (id_camion, fecha_mantenimiento DESC)
INCLUDE (tipo_mantenimiento, costo);
GO

-- 14. Seguimiento de incidencias pendientes por entrega (RF05, RF10)
CREATE NONCLUSTERED INDEX IX_INCIDENCIA_Entrega_Estado
ON INCIDENCIA (id_entrega, estado_incidencia)
INCLUDE (tipo_incidencia, fecha_incidencia);
GO

-- 15. Consulta de rutas disponibles por zona geográfica (RF06)
CREATE NONCLUSTERED INDEX IX_RUTA_Zona
ON RUTA (id_zona)
INCLUDE (origen, destino, distancia);
GO

-- ============================================================================
-- 1. EMPRESA (IDs generados: 1 al 4)
-- ============================================================================
INSERT INTO EMPRESA (razon_social, ruc, telefono, direccion) VALUES
('Agua Pura Jicamarca S.A.C.',             '20604581231', '01-3894512', 'Av. Próceres de la Independencia 2450, San Juan de Lurigancho'),
('Transportes Cisterna Lima Sur E.I.R.L.', '20548912345', '01-2915640', 'Av. Pachacútec 1820, Villa María del Triunfo'),
('Distribuidora Hídrica Norte S.A.C.',     '20608714529', '01-5428910', 'Av. Túpac Amaru Km 18.5, Carabayllo'),
('Cisternas del Pacífico Callao S.A.C.',   '20609123874', '01-4537821', 'Av. Néstor Gambetta Km 14.2, Ventanilla');
GO

-- ============================================================================
-- 2. ZONA (IDs generados: 1 al 7)
-- ============================================================================
INSERT INTO ZONA (nombre_zona, descripcion) VALUES
('Jicamarca - Anexo 22',                   'Sector periférico en límite con SJL sin red pública, acceso por vía afirmada.'),
('San Juan de Lurigancho - Partes Altas',  'Asentamientos humanos en laderas de Bayóvar y Mariscal Cáceres con pendientes pronunciadas.'),
('Villa María del Triunfo - Ticlio Chico', 'Zona alta de José Carlos Mariátegui con abastecimiento dependiente de cisternas.'),
('Carabayllo - Lomas de Carabayllo',       'Sector en expansión urbana al norte de Lima sin conexión domiciliaria de agua potable.'),
('Ventanilla - Pachacútec',                'Proyecto Especial Ciudad Pachacútec, zona arenosa con alta demanda residencial y comercial.'),
('Pachacámac - Manchay',                   'Quebrada de Manchay con viviendas y obras civiles que requieren reparto periódico de agua.'),
('Ate - Huaycán Zona Z',                   'Sector alto de Huaycán con acceso limitado y dependencia diaria de camiones cisterna.');
GO

-- ============================================================================
-- 3. METODO_PAGO (IDs generados: 1 al 5)
-- ============================================================================
INSERT INTO METODO_PAGO (nombre_metodo) VALUES
('Efectivo'),
('Yape'),
('Plin'),
('Transferencia Bancaria'),
('Tarjeta de Débito');
GO

-- ============================================================================
-- 4. CAMION (IDs generados: 1 al 10 | Capacidad en m3: 1.00 a 50.00)
-- ============================================================================
INSERT INTO CAMION (id_empresa, placa, capacidad, modelo, estado) VALUES
(1, 'B4X-812', 15.00, 'Volvo FMX 2021',               'Operativo'),
(1, 'C9K-451', 20.00, 'Hino GH 500 2022',             'Operativo'),
(1, 'D2M-703', 10.00, 'Isuzu FVR 2019',               'En Mantenimiento'),
(2, 'F7P-319', 18.00, 'Mercedes-Benz Atego 2020',     'Operativo'),
(2, 'A5R-928', 30.00, 'Scania P410 Cisterna 2023',    'Operativo'),
(2, 'H1L-540', 12.00, 'Hino 500 GD 2021',             'Operativo'),
(3, 'E3T-614', 12.00, 'Mitsubishi Fuso Fighter 2018', 'Fuera de Servicio'),
(3, 'G8N-205', 16.00, 'Hino 500 FC 2023',             'Operativo'),
(4, 'J6V-889', 25.00, 'Volvo FH 460 Cisterna 2022',   'Operativo'),
(4, 'K3W-114', 14.00, 'Hyundai HD120 2020',           'En Mantenimiento');
GO

-- ============================================================================
-- 5. CONDUCTOR (IDs generados: 1 al 10)
-- ============================================================================
INSERT INTO CONDUCTOR (id_empresa, nombre, apellido, telefono, licencia, estado) VALUES
(1, 'Luis',     'Mendoza Quispe',   '987451203', 'Q42819345', 'Activo'),
(1, 'Carlos',   'Huamán Flores',    '945128760', 'Q45192038', 'Activo'),
(1, 'Jorge',    'Paredes Rojas',    '991234578', 'Q41029384', 'Inactivo'),
(2, 'Miguel',   'Chávez Salazar',   '982341567', 'Q43981276', 'Activo'),
(2, 'Roberto',  'Vargas Tello',     '976543218', 'Q46712389', 'Activo'),
(2, 'Diego',    'Ccahuana Morales', '968231490', 'Q47102934', 'Activo'),
(3, 'Pedro',    'Ramos Condori',    '963852741', 'Q44567812', 'Activo'),
(3, 'Fernando', 'Vilca Mamani',     '951753842', 'Q45829103', 'Activo'),
(4, 'Andrés',   'Lozano Peña',      '942819375', 'Q43198274', 'Activo'),
(4, 'Raúl',     'Sánchez Córdova',  '938471625', 'Q42918375', 'Inactivo');
GO

-- ============================================================================
-- 6. RUTA (IDs generados: 1 al 10 | Distancia en km)
-- ============================================================================
INSERT INTO RUTA (id_zona, origen, destino, distancia, descripcion) VALUES
(1, 'Surtidor SEDAPAL Campoy',            'Anexo 22 Jicamarca - El Valle',    14.50, 'Recorrido por Av. Wiesse y subida principal hacia el Anexo 22.'),
(1, 'Surtidor SEDAPAL Huachipa',          'Jicamarca - Sector Las Torres',    16.20, 'Ruta directa para cisternas pesadas hacia zona de obras en Jicamarca.'),
(2, 'Surtidor SEDAPAL Canto Grande',      'AA.HH. Bayóvar Parte Alta',         8.20, 'Acceso asfaltado hasta paradero 10, luego trocha con pendiente.'),
(3, 'Surtidor SEDAPAL Atocongo',          'AA.HH. Ticlio Chico - VMT',        11.80, 'Subida por Av. José Carlos Mariátegui hacia zona de laderas.'),
(3, 'Surtidor SEDAPAL Villa El Salvador', 'Nueva Esperanza Parte Alta',        9.40, 'Ruta alterna por Av. Pachacútec evitando congestión matutina.'),
(4, 'Surtidor SEDAPAL Punchauca',         'Lomas de Carabayllo - Sector B',   12.60, 'Tramo por Av. Túpac Amaru con desvío hacia zona de lomas.'),
(5, 'Surtidor SEDAPAL Ventanilla',        'Pachacútec - Grupo Residencial C', 10.30, 'Recorrido por Av. Néstor Gambetta hacia sector residencial.'),
(5, 'Surtidor SEDAPAL Mi Perú',           'Pachacútec - Zona Comercial',       8.90, 'Acceso rápido para abastecimiento de negocios y locales comerciales.'),
(6, 'Surtidor SEDAPAL Manchay',           'AA.HH. Portada de Manchay',         7.50, 'Ingreso por Av. Víctor Malásquez hacia quebrada alta de Manchay.'),
(7, 'Surtidor SEDAPAL Santa Clara',       'Huaycán - Zona Z Parte Alta',      11.10, 'Subida por Av. José Carlos Mariátegui de Huaycán hasta UCV 235.');
GO

-- ============================================================================
-- 7. TARIFA (IDs generados: 1 al 15 | Precio por m3 en soles)
-- ============================================================================
INSERT INTO TARIFA (id_zona, id_empresa, tipo_cliente, precio_por_m3, fecha_vigencia) VALUES
(1, 1, 'Vivienda', 18.00, '2026-01-01'),
(1, 1, 'Negocio',  20.00, '2026-01-01'),
(1, 1, 'Obra',     22.00, '2026-01-01'),
(2, 1, 'Vivienda', 17.50, '2026-06-01'),
(7, 1, 'Vivienda', 18.50, '2026-04-01'),
(3, 2, 'Vivienda', 19.00, '2026-01-01'),
(3, 2, 'Negocio',  21.00, '2026-01-01'),
(3, 2, 'Obra',     24.00, '2026-05-01'),
(6, 2, 'Vivienda', 19.50, '2026-03-01'),
(6, 2, 'Obra',     25.00, '2026-03-01'),
(4, 3, 'Vivienda', 16.50, '2026-03-01'),
(4, 3, 'Negocio',  18.50, '2026-03-01'),
(5, 4, 'Vivienda', 17.00, '2026-02-01'),
(5, 4, 'Negocio',  19.50, '2026-02-01'),
(1, 1, 'Vivienda', 20.00, '2026-11-01');
GO

-- ============================================================================
-- 8. CLIENTE (IDs generados: 1 al 16)
-- ============================================================================
INSERT INTO CLIENTE (id_zona, id_empresa, nombre, telefono, direccion, tipo_cliente, estado) VALUES
(1, 1, 'María Elena Quispe Rojas',             '987112233', 'Mz. C Lt. 14 Sector El Valle, Jicamarca',                  'Vivienda', 'Activo'),
(1, 1, 'Restaurante Sabor del Valle E.I.R.L.', '987223344', 'Av. Principal Mz. A Lt. 05 Anexo 22, Jicamarca',           'Negocio',  'Activo'),
(1, 1, 'Constructora Andina del Perú S.A.C.',  '987334455', 'Av. Las Torres Km 4.5, Jicamarca',                         'Obra',     'Activo'),
(2, 1, 'Rosa Luz Huamaní Torres',              '987445566', 'AA.HH. Bayóvar Mz. H Lt. 22, San Juan de Lurigancho',      'Vivienda', 'Activo'),
(2, 1, 'Juan Carlos Espinoza Díaz',            '987556677', 'AA.HH. Mariscal Cáceres Mz. K Lt. 08, SJL',                'Vivienda', 'Suspendido'),
(7, 1, 'Lucía Fernanda Cárdenas Cruz',         '987667788', 'UCV 235 Zona Z Mz. L Lt. 04, Huaycán, Ate',                'Vivienda', 'Activo'),
(3, 2, 'Carmen Rosa Delgado Silva',            '954112233', 'AA.HH. Ticlio Chico Mz. D Lt. 11, Villa María del Triunfo','Vivienda', 'Activo'),
(3, 2, 'Lavandería Express Sur S.R.L.',        '954223344', 'Av. José Carlos Mariátegui 1420, Villa María del Triunfo', 'Negocio',  'Activo'),
(3, 2, 'Consorcio Vial Lima Sur',              '954334455', 'Cruce Av. Pachacútec con Av. El Sol, VMT',                 'Obra',     'Activo'),
(6, 2, 'Julio César Palomino Soto',            '954445566', 'AA.HH. Portada de Manchay Mz. G Lt. 15, Pachacámac',       'Vivienda', 'Activo'),
(6, 2, 'Inmobiliaria Valle Verde S.A.C.',      '954556677', 'Av. Víctor Malásquez Km 6.2, Manchay, Pachacámac',         'Obra',     'Activo'),
(4, 3, 'Héctor Manuel Gutiérrez Vega',         '932112233', 'Asoc. Lomas de Carabayllo Mz. F Lt. 03, Carabayllo',       'Vivienda', 'Activo'),
(4, 3, 'Ferretería y Grifo El Norte E.I.R.L.', '932223344', 'Av. Túpac Amaru Km 21, Carabayllo',                        'Negocio',  'Activo'),
(5, 4, 'Silvia Marisol Navarro León',          '921112233', 'Grupo Residencial C Mz. J Lt. 07, Pachacútec, Ventanilla', 'Vivienda', 'Activo'),
(5, 4, 'Pollería El Buen Sabor Pachacútec',    '921223344', 'Av. Los Álamos Mz. B Lt. 19, Pachacútec, Ventanilla',      'Negocio',  'Activo'),
(5, 4, 'Bodega San Martín Pachacútec',         '921334455', 'Sector E Mz. N Lt. 12, Pachacútec, Ventanilla',            'Negocio',  'Inactivo');
GO

-- ============================================================================
-- 9. TURNO (IDs generados: 1 al 19 | Coincide con cada fecha de entrega)
-- ============================================================================
INSERT INTO TURNO (id_conductor, fecha, hora_inicio, hora_fin) VALUES
(1, '2026-09-13', '04:00:00', '12:00:00'),
(1, '2026-09-19', '04:00:00', '12:00:00'),
(4, '2026-09-25', '05:00:00', '13:00:00'),
(9, '2026-09-29', '05:30:00', '13:30:00'),
(1, '2026-10-15', '04:00:00', '12:00:00'),
(2, '2026-10-18', '07:00:00', '15:00:00'),
(1, '2026-10-22', '04:00:00', '12:00:00'),
(2, '2026-10-22', '06:00:00', '14:00:00'),
(4, '2026-10-25', '05:00:00', '13:00:00'),
(5, '2026-10-25', '07:00:00', '15:00:00'),
(5, '2026-10-30', '05:00:00', '13:00:00'),
(6, '2026-10-30', '07:00:00', '15:00:00'),
(7, '2026-11-02', '05:00:00', '13:00:00'),
(8, '2026-11-02', '06:00:00', '14:00:00'),
(1, '2026-11-05', '04:00:00', '12:00:00'),
(2, '2026-11-07', '06:00:00', '14:00:00'),
(4, '2026-11-10', '05:00:00', '13:00:00'),
(9, '2026-11-13', '06:00:00', '14:00:00'),
(7, '2026-11-19', '05:30:00', '13:30:00');
GO

-- ============================================================================
-- 10. MANTENIMIENTO_CAMION (IDs generados: 1 al 8)
-- ============================================================================
INSERT INTO MANTENIMIENTO_CAMION (id_camion, tipo_mantenimiento, fecha_mantenimiento, costo, descripcion) VALUES
( 3, 'Preventivo', '2026-09-10',  510.00, 'Inspección general del sistema de frenos neumáticos y cambio de filtros.'),
( 1, 'Preventivo', '2026-10-05',  620.00, 'Cambio de aceite de motor, filtros de combustible y revisión de mangueras.'),
( 3, 'Correctivo', '2026-10-10', 1850.00, 'Cambio de bomba de impulsión de agua y sellos hidráulicos por fuga.'),
( 9, 'Preventivo', '2026-10-15',  890.00, 'Desinfección interna del tanque cisterna y calibración de válvula de descarga.'),
( 2, 'Preventivo', '2026-10-20',  480.00, 'Limpieza y cloración del tanque cisterna según protocolo sanitario.'),
( 4, 'Preventivo', '2026-10-28',  750.00, 'Alineamiento, balanceo y reemplazo de mangueras de descarga de 3 pulgadas.'),
( 7, 'Correctivo', '2026-11-02', 3400.00, 'Reparación mayor del sistema de transmisión y suspensión trasera.'),
(10, 'Correctivo', '2026-11-08', 1420.00, 'Reemplazo de alternador y reparación del tablero eléctrico de bombeo.');
GO

-- ============================================================================
-- 11. PEDIDO (IDs generados: 1 al 22 | Volumen solicitado en m3)
-- ============================================================================
INSERT INTO PEDIDO (id_cliente, id_tarifa, fecha_pedido, volumen_solicitado, direccion_pedido, estado_pedido) VALUES
( 1,  1, '2026-09-12T17:30:00',  8.00, 'Mz. C Lt. 14 Sector El Valle, Jicamarca',                   'Realizado'),  
( 2,  2, '2026-09-18T18:00:00', 10.00, 'Av. Principal Mz. A Lt. 05 Anexo 22, Jicamarca',            'Realizado'),  
( 7,  6, '2026-09-24T16:15:00',  8.00, 'AA.HH. Ticlio Chico Mz. D Lt. 11, Villa María del Triunfo', 'Realizado'),  
(14, 13, '2026-09-28T19:00:00', 10.00, 'Grupo Residencial C Mz. J Lt. 07, Pachacútec, Ventanilla',  'Realizado'),  
( 1,  1, '2026-10-14T18:30:00',  8.00, 'Mz. C Lt. 14 Sector El Valle, Jicamarca',                   'Realizado'),
( 2,  2, '2026-10-14T19:15:00', 10.00, 'Av. Principal Mz. A Lt. 05 Anexo 22, Jicamarca',            'Realizado'),
( 5,  4, '2026-10-18T11:00:00',  5.00, 'AA.HH. Mariscal Cáceres Mz. K Lt. 08, SJL',                 'Cancelado'),  
( 3,  3, '2026-10-21T10:00:00', 25.00, 'Av. Las Torres Km 4.5, Jicamarca',                          'Realizado'),
( 4,  4, '2026-10-21T16:40:00',  6.00, 'AA.HH. Bayóvar Mz. H Lt. 22, San Juan de Lurigancho',       'Realizado'),  
( 7,  6, '2026-10-24T17:00:00',  8.00, 'AA.HH. Ticlio Chico Mz. D Lt. 11, Villa María del Triunfo', 'Realizado'),
( 8,  7, '2026-10-24T20:10:00', 12.00, 'Av. José Carlos Mariátegui 1420, Villa María del Triunfo',  'Realizado'),  
( 9,  8, '2026-10-25T08:00:00', 30.00, 'Cruce Av. Pachacútec con Av. El Sol, VMT',                  'Realizado'),
(11, 10, '2026-10-29T09:30:00', 40.00, 'Av. Víctor Malásquez Km 6.2, Manchay, Pachacámac',          'Realizado'),
(12, 11, '2026-11-01T17:20:00',  8.00, 'Asoc. Lomas de Carabayllo Mz. F Lt. 03, Carabayllo',        'Realizado'),  
(13, 12, '2026-11-02T08:45:00', 14.00, 'Av. Túpac Amaru Km 21, Carabayllo',                         'Realizado'),
( 1, 15, '2026-11-04T19:00:00',  8.00, 'Mz. C Lt. 14 Sector El Valle, Jicamarca',                   'Realizado'),
( 2,  2, '2026-11-05T07:30:00', 10.00, 'Av. Principal Mz. A Lt. 05 Anexo 22, Jicamarca',            'Pendiente'),
( 6,  5, '2026-11-06T16:00:00',  6.00, 'UCV 235 Zona Z Mz. L Lt. 04, Huaycán, Ate',                 'Realizado'),
( 7,  6, '2026-11-09T18:20:00',  6.00, 'AA.HH. Ticlio Chico Mz. D Lt. 11, Villa María del Triunfo', 'Realizado'),
(10,  9, '2026-11-10T15:10:00',  8.00, 'AA.HH. Portada de Manchay Mz. G Lt. 15, Pachacámac',        'Pendiente'),
(15, 14, '2026-11-12T10:30:00', 15.00, 'Av. Los Álamos Mz. B Lt. 19, Pachacútec, Ventanilla',       'Realizado'),
(12, 11, '2026-11-18T15:00:00',  8.00, 'Asoc. Lomas de Carabayllo Mz. F Lt. 03, Carabayllo',        'Programado');
GO

-- ============================================================================
-- 12. ENTREGA (IDs generados: 1 al 22 | Volumen entregado en m3 <= capacidad)
-- ============================================================================
INSERT INTO ENTREGA (id_pedido, id_conductor, id_camion, id_ruta, fecha_entrega, volumen_entregado, estado_entrega) VALUES
( 1, 1, 1,  1, '2026-09-13T06:15:00',  8.00, 'Realizado'),
( 2, 1, 1,  1, '2026-09-19T07:30:00', 10.00, 'Realizado'),
( 3, 4, 4,  4, '2026-09-25T07:00:00',  8.00, 'Realizado'),
( 4, 9, 9,  7, '2026-09-29T08:15:00', 10.00, 'Realizado'),
( 5, 1, 1,  1, '2026-10-15T06:30:00',  8.00, 'Realizado'),
( 6, 1, 1,  1, '2026-10-15T08:45:00', 10.00, 'Realizado'),
( 7, 2, 2,  3, '2026-10-18T14:00:00',  0.00, 'Cancelado'),
( 8, 1, 1,  2, '2026-10-22T06:00:00', 15.00, 'Parcial'),
( 8, 2, 2,  2, '2026-10-22T10:30:00', 10.00, 'Realizado'),
( 9, 2, 2,  3, '2026-10-22T13:00:00',  6.00, 'Realizado'),
(10, 4, 4,  4, '2026-10-25T07:15:00',  8.00, 'Realizado'),
(11, 4, 4,  5, '2026-10-25T10:00:00', 12.00, 'Realizado'),
(12, 5, 5,  4, '2026-10-25T12:30:00', 30.00, 'Realizado'),
(13, 5, 5,  9, '2026-10-30T07:30:00', 28.00, 'Parcial'),
(13, 6, 6,  9, '2026-10-30T11:15:00', 12.00, 'Realizado'),
(14, 7, 8,  6, '2026-11-02T07:00:00',  8.00, 'Realizado'),
(15, 8, 8,  6, '2026-11-02T11:30:00', 14.00, 'Realizado'),
(16, 1, 1,  1, '2026-11-05T06:45:00',  8.00, 'Realizado'),
(18, 2, 2, 10, '2026-11-07T08:20:00',  6.00, 'Realizado'),
(19, 4, 4,  4, '2026-11-10T08:00:00',  6.00, 'Realizado'),
(21, 9, 9,  8, '2026-11-13T09:10:00', 15.00, 'Realizado'),
(22, 7, 8,  6, '2026-11-19T09:00:00',  0.00, 'Pendiente');
GO

-- ============================================================================
-- 13. INCIDENCIA (IDs generados: 1 al 7)
-- ============================================================================
INSERT INTO INCIDENCIA (id_entrega, tipo_incidencia, descripcion, fecha_incidencia, estado_incidencia) VALUES
( 7, 'Reclamo', 'Acceso bloqueado por obra vecinal y cliente sin respuesta telefónica; se canceló la entrega.', '2026-10-18T14:15:00', 'Resuelta'),
( 8, 'Retraso', 'Congestión vehicular en Av. Wiesse retrasó 40 minutos la primera descarga parcial.',           '2026-10-22T06:45:00', 'Resuelta'),
(10, 'Reclamo', 'Cliente reportó baja presión al descargar hacia el tanque elevado del segundo piso.',          '2026-10-22T13:30:00', 'Resuelta'),
(11, 'Daño',    'Fisura menor en acople de manguera durante maniobra en pendiente de Ticlio Chico.',            '2026-10-25T07:50:00', 'Pendiente'),
(14, 'Retraso', 'Demora de 35 minutos en cola del surtidor SEDAPAL Manchay antes de salir a obra.',             '2026-10-30T08:10:00', 'Resuelta'),
(17, 'Daño',    'Desgaste en empaquetadura de válvula lateral detectado al finalizar la descarga.',             '2026-11-02T12:00:00', 'Pendiente'),
(21, 'Retraso', 'Desvío por mantenimiento vial en Av. Néstor Gambetta incrementó el tiempo de traslado.',       '2026-11-13T09:40:00', 'Resuelta');
GO

-- ============================================================================
-- 14. PAGO (IDs generados: 1 al 24)
-- ============================================================================
INSERT INTO PAGO (id_pedido, id_metodo_pago, fecha_pago, monto, estado_pago) VALUES
( 1, 2, '2026-09-13T06:25:00', 144.00, 'Procesado'),
( 2, 1, '2026-09-19T07:40:00', 200.00, 'Procesado'),
( 3, 1, '2026-09-25T07:10:00', 152.00, 'Procesado'),
( 4, 3, '2026-09-29T08:25:00', 170.00, 'Procesado'),
( 5, 2, '2026-10-15T06:40:00', 144.00, 'Procesado'),
( 6, 1, '2026-10-15T08:55:00', 200.00, 'Procesado'),
( 7, 1, '2026-10-18T11:05:00',  87.50, 'Cancelado'),
( 8, 4, '2026-10-22T06:30:00', 300.00, 'Procesado'), 
( 8, 4, '2026-10-22T11:00:00', 250.00, 'Procesado'), 
( 9, 3, '2026-10-22T13:10:00', 105.00, 'Procesado'),
(10, 1, '2026-10-25T07:30:00', 152.00, 'Procesado'),
(11, 5, '2026-10-25T10:15:00', 252.00, 'Procesado'),
(12, 4, '2026-10-25T13:00:00', 400.00, 'Procesado'), 
(12, 4, '2026-11-01T09:00:00', 320.00, 'Pendiente'), 
(13, 4, '2026-10-30T08:00:00', 600.00, 'Procesado'), 
(13, 4, '2026-10-30T11:45:00', 400.00, 'Procesado'), 
(14, 2, '2026-11-02T07:15:00', 132.00, 'Procesado'),
(15, 5, '2026-11-02T11:45:00', 259.00, 'Procesado'),
(16, 2, '2026-11-05T07:00:00', 160.00, 'Procesado'),
(17, 1, '2026-11-05T08:00:00', 200.00, 'Pendiente'), 
(18, 3, '2026-11-07T08:30:00', 111.00, 'Procesado'),
(19, 2, '2026-11-10T08:15:00', 114.00, 'Procesado'),
(20, 1, '2026-11-10T15:30:00', 156.00, 'Pendiente'), 
(21, 4, '2026-11-13T09:30:00', 292.50, 'Procesado');
GO

-- ============================================================================
-- 15. COMPROBANTE (IDs generados: 1 al 20 | Relación 1:1 para pagos 'Procesado')
-- ============================================================================
INSERT INTO COMPROBANTE (id_pago, numero_comprobante, tipo_comprobante, fecha_emision) VALUES
( 1, 'B001-00000101', 'Boleta',  '2026-09-13T06:30:00'),
( 2, 'F001-00000044', 'Factura', '2026-09-19T07:45:00'),
( 3, 'B002-00000209', 'Boleta',  '2026-09-25T07:15:00'),
( 4, 'B004-00000051', 'Boleta',  '2026-09-29T08:30:00'),
( 5, 'B001-00000102', 'Boleta',  '2026-10-15T06:45:00'),
( 6, 'F001-00000045', 'Factura', '2026-10-15T09:00:00'),
( 8, 'F001-00000046', 'Factura', '2026-10-22T06:35:00'),
( 9, 'F001-00000047', 'Factura', '2026-10-22T11:05:00'),
(10, 'B001-00000103', 'Boleta',  '2026-10-22T13:15:00'),
(11, 'B002-00000210', 'Boleta',  '2026-10-25T07:35:00'),
(12, 'F002-00000088', 'Factura', '2026-10-25T10:20:00'),
(13, 'F002-00000089', 'Factura', '2026-10-25T13:05:00'),
(15, 'F002-00000090', 'Factura', '2026-10-30T08:05:00'),
(16, 'F002-00000091', 'Factura', '2026-10-30T11:50:00'),
(17, 'B003-00000031', 'Boleta',  '2026-11-02T07:20:00'),
(18, 'F003-00000019', 'Factura', '2026-11-02T11:50:00'),
(19, 'B001-00000104', 'Boleta',  '2026-11-05T07:05:00'),
(21, 'B001-00000105', 'Boleta',  '2026-11-07T08:35:00'),
(22, 'B002-00000211', 'Boleta',  '2026-11-10T08:20:00'),
(24, 'F004-00000022', 'Factura', '2026-11-13T09:35:00');
GO

-- ============================================================================
-- Autor: Salvador Carrascal Avalos (U202511083)
-- Objeto: Función escalar dbo.fn_CalcularImporteTarifa
-- Propósito: Calcular el monto total en soles multiplicando el precio por m3
--            de una tarifa registrada por el volumen de agua especificado.
-- ============================================================================
CREATE OR ALTER FUNCTION dbo.fn_CalcularImporteTarifa
(
    @id_tarifa  INT,
    @volumen_m3 DECIMAL(10,2)
)
RETURNS DECIMAL(10,2)
AS
BEGIN
    DECLARE @precio_m3 DECIMAL(10,2);
    DECLARE @importe   DECIMAL(10,2);

    IF @volumen_m3 IS NULL OR @volumen_m3 <= 0
        RETURN 0.00;

    SELECT @precio_m3 = precio_por_m3
    FROM TARIFA
    WHERE id_tarifa = @id_tarifa;

    SET @importe = CAST(ISNULL(@precio_m3 * @volumen_m3, 0.00) AS DECIMAL(10,2));
    RETURN @importe;
END;
GO

