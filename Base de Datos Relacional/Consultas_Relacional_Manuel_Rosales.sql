\xef\xbb\xbfUSE AQUIFY
GO

-- ============================================================================
-- Autor: Manuel Toribio Rosales Gómez (U20251H393)
-- Consulta 1: Recaudación por método de pago y comprobantes emitidos (RF07, RF08)
-- ============================================================================
SELECT
    EM.razon_social                                       AS Empresa_distribuidora,
    MP.nombre_metodo                                      AS Metodo_pago,
    COUNT(PG.id_pago)                                     AS Total_pagos,
    SUM(PG.monto)                                         AS Monto_recaudado_soles,
    CAST(AVG(PG.monto) AS DECIMAL(10,2))                  AS Promedio_por_pago,
    SUM(CASE WHEN CP.tipo_comprobante = 'Boleta'  THEN 1 ELSE 0 END) AS Boletas_emitidas,
    SUM(CASE WHEN CP.tipo_comprobante = 'Factura' THEN 1 ELSE 0 END) AS Facturas_emitidas,
    CAST(SUM(PG.monto) * 100.0
         / SUM(SUM(PG.monto)) OVER (PARTITION BY EM.id_empresa) AS DECIMAL(5,2)) AS Porcentaje_recaudacion_empresa
FROM PAGO AS PG
INNER JOIN METODO_PAGO AS MP
    ON PG.id_metodo_pago = MP.id_metodo_pago
INNER JOIN PEDIDO AS P
    ON PG.id_pedido = P.id_pedido
INNER JOIN CLIENTE AS CL
    ON P.id_cliente = CL.id_cliente
INNER JOIN EMPRESA AS EM
    ON CL.id_empresa = EM.id_empresa
LEFT JOIN COMPROBANTE AS CP
    ON PG.id_pago = CP.id_pago
WHERE PG.estado_pago = 'Procesado'
GROUP BY
    EM.id_empresa,
    EM.razon_social,
    MP.id_metodo_pago,
    MP.nombre_metodo
ORDER BY
    EM.razon_social ASC,
    Monto_recaudado_soles DESC;
GO

-- ============================================================================
-- Autor: Manuel Toribio Rosales Gómez (U20251H393)
-- Consulta 2: Evolución mensual de pedidos e ingresos por zona (RF04, RF10)
-- ============================================================================
WITH Resumen_mensual AS
(
    SELECT
        EM.razon_social                                  AS Empresa_distribuidora,
        Z.nombre_zona                                    AS Zona,
        YEAR(P.fecha_pedido)                             AS Anio,
        MONTH(P.fecha_pedido)                            AS Mes,
        COUNT(P.id_pedido)                               AS Total_pedidos,
        SUM(P.volumen_solicitado)                        AS Volumen_total_m3,
        SUM(P.volumen_solicitado * T.precio_por_m3)      AS Ingreso_estimado_soles
    FROM PEDIDO AS P
    INNER JOIN CLIENTE AS CL
        ON P.id_cliente = CL.id_cliente
    INNER JOIN EMPRESA AS EM
        ON CL.id_empresa = EM.id_empresa
    INNER JOIN ZONA AS Z
        ON CL.id_zona = Z.id_zona
    INNER JOIN TARIFA AS T
        ON P.id_tarifa = T.id_tarifa
    WHERE P.estado_pedido <> 'Cancelado'
    GROUP BY
        EM.razon_social,
        Z.nombre_zona,
        YEAR(P.fecha_pedido),
        MONTH(P.fecha_pedido)
)
SELECT
    Empresa_distribuidora,
    Zona,
    Anio,
    Mes,
    Total_pedidos,
    Volumen_total_m3,
    Ingreso_estimado_soles,
    LAG(Ingreso_estimado_soles) OVER (
        PARTITION BY Empresa_distribuidora, Zona
        ORDER BY Anio, Mes
    )                                                    AS Ingreso_mes_anterior,
    CAST((Ingreso_estimado_soles - LAG(Ingreso_estimado_soles) OVER (
            PARTITION BY Empresa_distribuidora, Zona
            ORDER BY Anio, Mes)) * 100.0
         / NULLIF(LAG(Ingreso_estimado_soles) OVER (
            PARTITION BY Empresa_distribuidora, Zona
            ORDER BY Anio, Mes), 0) AS DECIMAL(10,2))   AS Variacion_porcentual
FROM Resumen_mensual
ORDER BY
    Empresa_distribuidora ASC,
    Zona ASC,
    Anio ASC,
    Mes ASC;
GO

-- ============================================================================
-- Autor: Manuel Toribio Rosales Gómez (U20251H393)
-- Consulta 3: Incidencias pendientes por camión y su último mantenimiento (RF03, RF05, RF10)
-- ============================================================================
SELECT
    EM.razon_social                                      AS Empresa_distribuidora,
    CA.placa                                             AS Placa_camion,
    CA.modelo                                            AS Modelo_camion,
    CA.estado                                            AS Estado_camion,
    CONCAT(CO.nombre, ' ', CO.apellido)                  AS Conductor,
    Z.nombre_zona                                        AS Zona,
    I.tipo_incidencia,
    I.descripcion                                        AS Descripcion_incidencia,
    I.fecha_incidencia,
    ISNULL(UM.tipo_mantenimiento, 'Sin mantenimiento registrado') AS Tipo_ultimo_mantenimiento,
    UM.fecha_mantenimiento                               AS Fecha_ultimo_mantenimiento,
    DATEDIFF(DAY, UM.fecha_mantenimiento, I.fecha_incidencia)      AS Dias_desde_ultimo_mantenimiento
FROM INCIDENCIA AS I
INNER JOIN ENTREGA AS E
    ON I.id_entrega = E.id_entrega
INNER JOIN CAMION AS CA
    ON E.id_camion = CA.id_camion
INNER JOIN EMPRESA AS EM
    ON CA.id_empresa = EM.id_empresa
INNER JOIN CONDUCTOR AS CO
    ON E.id_conductor = CO.id_conductor
INNER JOIN RUTA AS R
    ON E.id_ruta = R.id_ruta
INNER JOIN ZONA AS Z
    ON R.id_zona = Z.id_zona
OUTER APPLY
(
    SELECT TOP 1
        MC.tipo_mantenimiento,
        MC.fecha_mantenimiento
    FROM MANTENIMIENTO_CAMION AS MC
    WHERE MC.id_camion = CA.id_camion
    ORDER BY MC.fecha_mantenimiento DESC
) AS UM
WHERE I.estado_incidencia = 'Pendiente'
ORDER BY
    I.fecha_incidencia ASC;
GO
