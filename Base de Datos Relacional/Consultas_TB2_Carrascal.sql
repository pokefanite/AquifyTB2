USE AQUIFY

-- ============================================================================
-- Autor: Salvador Carrascal Avalos (U202511083)
-- Consulta 1: Clientes recurrentes, volumen acumulado e importe total (RF09)
-- ============================================================================
SELECT
    EM.razon_social                                                    AS Empresa_distribuidora,
    Z.nombre_zona                                                      AS Zona,
    CL.nombre                                                          AS Cliente,
    CL.tipo_cliente,
    COUNT(P.id_pedido)                                                 AS Total_pedidos,
    SUM(P.volumen_solicitado)                                          AS Volumen_total_m3,
    CAST(AVG(P.volumen_solicitado) AS DECIMAL(10,2))                   AS Promedio_m3_por_pedido,
    SUM(dbo.fn_CalcularImporteTarifa(P.id_tarifa, P.volumen_solicitado)) AS Importe_total_soles,
    MAX(P.fecha_pedido)                                                AS Ultimo_pedido
FROM CLIENTE AS CL
INNER JOIN EMPRESA AS EM
    ON CL.id_empresa = EM.id_empresa
INNER JOIN ZONA AS Z
    ON CL.id_zona = Z.id_zona
INNER JOIN PEDIDO AS P
    ON CL.id_cliente = P.id_cliente
INNER JOIN TARIFA AS T
    ON P.id_tarifa = T.id_tarifa
WHERE P.estado_pedido <> 'Cancelado'
GROUP BY
    EM.razon_social,
    Z.nombre_zona,
    CL.id_cliente,
    CL.nombre,
    CL.tipo_cliente
HAVING COUNT(P.id_pedido) >= 2
ORDER BY
    total_pedidos DESC,
    importe_total_soles DESC;
GO

-- ============================================================================
-- Autor: Salvador Carrascal Avalos (U202511083)
-- Consulta 2: Control de pagos pendientes y saldo real por cobrar (RF08)
-- ============================================================================
SELECT
    EM.razon_social                                                 AS Empresa_distribuidora,
    Z.nombre_zona                                                   AS Zona,
    CL.nombre                                                       AS Cliente,
    CL.telefono                                                     AS Telefono_contacto,
    P.id_pedido,
    P.fecha_pedido,
    P.estado_pedido,
    P.volumen_solicitado                                            AS Volumen_m3,
    T.precio_por_m3,
    dbo.fn_CalcularImporteTarifa(P.id_tarifa, P.volumen_solicitado) AS Costo_total_pedido,
    ISNULL((
        SELECT SUM(PG2.monto)
        FROM PAGO AS PG2
        WHERE PG2.id_pedido = P.id_pedido
          AND PG2.estado_pago = 'Procesado'
    ), 0.00)                                                        AS Monto_ya_pagado,
    PG.monto                                                        AS Monto_pago_pendiente,
    dbo.fn_CalcularImporteTarifa(P.id_tarifa, P.volumen_solicitado)
        - ISNULL((
            SELECT SUM(PG2.monto)
            FROM PAGO AS PG2
            WHERE PG2.id_pedido = P.id_pedido
              AND PG2.estado_pago = 'Procesado'
        ), 0.00)                                                    AS Saldo_real_por_cobrar,
    MP.nombre_metodo                                                AS Metodo_pago,
    PG.fecha_pago                                                   AS Fecha_registro_pago
FROM PAGO AS PG
INNER JOIN METODO_PAGO AS MP
    ON PG.id_metodo_pago = MP.id_metodo_pago
INNER JOIN PEDIDO AS P
    ON PG.id_pedido = P.id_pedido
INNER JOIN TARIFA AS T
    ON P.id_tarifa = T.id_tarifa
INNER JOIN CLIENTE AS CL
    ON P.id_cliente = CL.id_cliente
INNER JOIN EMPRESA AS EM
    ON CL.id_empresa = EM.id_empresa
INNER JOIN ZONA AS Z
    ON CL.id_zona = Z.id_zona
WHERE PG.estado_pago = 'Pendiente'
ORDER BY
    saldo_real_por_cobrar DESC,
    PG.fecha_pago ASC;
GO

-- ============================================================================
-- Autor: Salvador Carrascal Avalos (U202511083)
-- Consulta 3: Desempeño operativo de flota, rutas e incidencias por zona (RF05, RF10)
-- ============================================================================
SELECT
    EM.razon_social                                                    AS Empresa_distribuidora,
    Z.nombre_zona                                                      AS Zona_atendida,
    CONCAT(CO.nombre, ' ', CO.apellido)                                AS Conductor,
    CA.placa                                                           AS Placa_camion,
    CA.capacidad                                                       AS Capacidad_m3,
    COUNT(E.id_entrega)                                                AS Total_entregas,
    SUM(E.volumen_entregado)                                           AS Volumen_entregado_m3,
    SUM(R.distancia)                                                   AS Distancia_recorrida_km,
    CAST(AVG((E.volumen_entregado / CA.capacidad) * 100.0) AS DECIMAL(5,2)) AS Porcentaje_uso_cisterna,
    SUM(dbo.fn_CalcularImporteTarifa(P.id_tarifa, E.volumen_entregado)) AS Valor_entregado_soles,
    (
        SELECT COUNT(I.id_incidencia)
        FROM INCIDENCIA AS I
        INNER JOIN ENTREGA AS E2
            ON I.id_entrega = E2.id_entrega
        INNER JOIN RUTA AS R2
            ON E2.id_ruta = R2.id_ruta
        WHERE E2.id_conductor = CO.id_conductor
          AND E2.id_camion = CA.id_camion
          AND R2.id_zona = Z.id_zona
          AND E2.estado_entrega IN ('Realizado', 'Parcial')
    )                                                                  AS total_incidencias
FROM ENTREGA AS E
INNER JOIN PEDIDO AS P
    ON E.id_pedido = P.id_pedido
INNER JOIN CONDUCTOR AS CO
    ON E.id_conductor = CO.id_conductor
INNER JOIN CAMION AS CA
    ON E.id_camion = CA.id_camion
INNER JOIN EMPRESA AS EM
    ON CA.id_empresa = EM.id_empresa
INNER JOIN RUTA AS R
    ON E.id_ruta = R.id_ruta
INNER JOIN ZONA AS Z
    ON R.id_zona = Z.id_zona
WHERE E.estado_entrega IN ('Realizado', 'Parcial')
GROUP BY
    EM.razon_social,
    Z.id_zona,
    Z.nombre_zona,
    CO.id_conductor,
    CO.nombre,
    CO.apellido,
    CA.id_camion,
    CA.placa,
    CA.capacidad
ORDER BY
    EM.razon_social ASC,
    volumen_entregado_m3 DESC;
GO

