
-- ============================================================================
-- Autor: Sebastian Gonzalo Davila Fuentes Castro (U202511772)
-- Consulta 1: Control de costos de mantenimiento de camiones
-- ============================================================================

SELECT
    EM.razon_social AS Empresa_distribuidora,
    CA.placa AS Placa_camion,
    CA.modelo AS Modelo_camion,
    CA.estado AS Estado_camion,
    COUNT(MC.id_mantenimiento) AS Total_mantenimientos,
    SUM(MC.costo) AS Costo_total_mantenimiento,
    CAST(AVG(MC.costo) AS DECIMAL(10,2)) AS
        Promedio_costo_mantenimiento,
    MAX(MC.fecha_mantenimiento) AS Ultimo_mantenimiento

FROM CAMION AS CA

INNER JOIN EMPRESA AS EM
    ON CA.id_empresa = EM.id_empresa

INNER JOIN MANTENIMIENTO_CAMION AS MC
    ON CA.id_camion = MC.id_camion

GROUP BY
    EM.razon_social,
    CA.id_camion,
    CA.placa,
    CA.modelo,
    CA.estado

HAVING COUNT(MC.id_mantenimiento) >= 1

ORDER BY
    Costo_total_mantenimiento DESC;

GO


-- ============================================================================
-- Autor: Sebastian Gonzalo Davila Fuentes Castro (U202511772)
-- Consulta 2: Control de jornadas laborales por conductor
-- ============================================================================

SELECT
    CO.id_conductor,
    CONCAT(CO.nombre, ' ', CO.apellido) AS Conductor,
    CO.telefono AS Telefono_contacto,
    CO.estado AS Estado_conductor,
    COUNT(TU.id_turno) AS Total_turnos,
    SUM(DATEDIFF(MINUTE, TU.hora_inicio, TU.hora_fin)) / 60.0
        AS Total_horas_trabajadas,
    MIN(TU.fecha) AS Primer_turno,
    MAX(TU.fecha) AS Ultimo_turno

FROM CONDUCTOR AS CO

INNER JOIN TURNO AS TU
    ON CO.id_conductor = TU.id_conductor

GROUP BY
    CO.id_conductor,
    CO.nombre,
    CO.apellido,
    CO.telefono,
    CO.estado

HAVING COUNT(TU.id_turno) >= 2

ORDER BY
    Total_horas_trabajadas DESC;

GO

-- ============================================================================
-- Autor: Sebastian Gonzalo Davila Fuentes Castro (U202511772)
-- Consulta 3: Comparación de tarifas por zona y tipo de cliente
-- ============================================================================

SELECT
    EM.razon_social AS Empresa_distribuidora,
    Z.nombre_zona AS Zona,
    T.tipo_cliente AS Tipo_cliente,
    COUNT(T.id_tarifa) AS Total_tarifas,
    MIN(T.precio_por_m3) AS Precio_minimo_m3,
    MAX(T.precio_por_m3) AS Precio_maximo_m3,
    CAST(AVG(T.precio_por_m3) AS DECIMAL(10,2))
        AS Precio_promedio_m3,
    MAX(T.fecha_vigencia) AS Ultima_fecha_vigencia

FROM TARIFA AS T

INNER JOIN EMPRESA AS EM
    ON T.id_empresa = EM.id_empresa

INNER JOIN ZONA AS Z
    ON T.id_zona = Z.id_zona

GROUP BY
    EM.razon_social,
    Z.nombre_zona,
    T.tipo_cliente

ORDER BY
    EM.razon_social ASC,
    Z.nombre_zona ASC,
    Precio_promedio_m3 DESC;

GO