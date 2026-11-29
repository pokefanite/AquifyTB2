-- ============================================================================
-- Autor: Mantilla Gutiérrez, Aldo Joel (U202520995)
-- Consulta 1: Ranking de conductores por volumen entregado, cumplimiento e incidencias (RF02, RF05)
-- ============================================================================
SELECT
    co.id_conductor,
    co.nombre,
    co.apellido,
    em.razon_social                AS empresa,
    COUNT(en.id_entrega)           AS total_entregas,
    (SELECT COUNT(*)
       FROM ENTREGA AS e2
      WHERE e2.id_conductor = co.id_conductor
        AND e2.estado_entrega = 'Realizado') AS entregas_realizadas,
    100.0 * (SELECT COUNT(*)
               FROM ENTREGA AS e2
              WHERE e2.id_conductor = co.id_conductor
                AND e2.estado_entrega = 'Realizado')
          / COUNT(en.id_entrega)   AS porcentaje_cumplimiento,
    SUM(en.volumen_entregado)      AS volumen_total_entregado,
    (SELECT COUNT(*)
       FROM INCIDENCIA AS i
       JOIN ENTREGA AS e3
         ON i.id_entrega = e3.id_entrega
      WHERE e3.id_conductor = co.id_conductor) AS total_incidencias
FROM CONDUCTOR AS co
JOIN EMPRESA AS em
  ON co.id_empresa = em.id_empresa
JOIN ENTREGA AS en
  ON en.id_conductor = co.id_conductor
WHERE co.estado = 'Activo'
GROUP BY co.id_conductor, co.nombre, co.apellido, em.razon_social
ORDER BY volumen_total_entregado DESC;

-- ============================================================================
-- Autor: Mantilla Gutiérrez, Aldo Joel (U202520995)
-- Consulta 2: Nivel de ocupación de los camiones cisterna (RF03, RF05)
-- ============================================================================


SELECT
    ca.id_camion,
    ca.placa,
    ca.modelo,
    ca.capacidad                                          AS capacidad_litros,
    COUNT(en.id_entrega)                                  AS viajes_realizados,
    SUM(en.volumen_entregado)                             AS volumen_total_m3,
    AVG(en.volumen_entregado * 1000 * 100.0 / ca.capacidad) AS ocupacion_promedio_pct,
    MIN(en.volumen_entregado * 1000 * 100.0 / ca.capacidad) AS ocupacion_minima_pct,
    MAX(en.volumen_entregado * 1000 * 100.0 / ca.capacidad) AS ocupacion_maxima_pct
FROM CAMION AS ca
JOIN ENTREGA AS en
  ON en.id_camion = ca.id_camion
WHERE ca.estado = 'Operativo'
  AND en.estado_entrega IN ('Realizado', 'Parcial')
GROUP BY ca.id_camion, ca.placa, ca.modelo, ca.capacidad
HAVING AVG(en.volumen_entregado * 1000 * 100.0 / ca.capacidad) < (
    SELECT AVG(e2.volumen_entregado * 1000 * 100.0 / c2.capacidad)
      FROM ENTREGA AS e2
      JOIN CAMION AS c2
        ON e2.id_camion = c2.id_camion
     WHERE e2.estado_entrega IN ('Realizado', 'Parcial')
)
ORDER BY ocupacion_promedio_pct ASC;

-- ============================================================================
-- Autor: Mantilla Gutiérrez, Aldo Joel (U202520995)
-- Consulta 3: Brecha entre volumen solicitado y entregado por cliente (RF01, RF04, RF05)
-- ============================================================================
SELECT
    cl.id_cliente,
    cl.nombre                       AS cliente,
    cl.tipo_cliente,
    z.nombre_zona                   AS zona,
    COUNT(p.id_pedido)              AS total_pedidos,
    SUM(p.volumen_solicitado)       AS volumen_solicitado,
    (SELECT SUM(en.volumen_entregado)
       FROM ENTREGA AS en
       JOIN PEDIDO AS p2
         ON en.id_pedido = p2.id_pedido
      WHERE p2.id_cliente = cl.id_cliente
        AND p2.estado_pedido != 'Cancelado'
        AND en.estado_entrega != 'Cancelado') AS volumen_entregado
FROM CLIENTE AS cl
JOIN ZONA AS z
  ON cl.id_zona = z.id_zona
JOIN PEDIDO AS p
  ON p.id_cliente = cl.id_cliente
WHERE p.estado_pedido != 'Cancelado'
  AND EXISTS (
      SELECT *
        FROM ENTREGA AS en
        JOIN PEDIDO AS p3
          ON en.id_pedido = p3.id_pedido
       WHERE p3.id_cliente = cl.id_cliente
         AND en.estado_entrega != 'Cancelado'
  )
GROUP BY cl.id_cliente, cl.nombre, cl.tipo_cliente, z.nombre_zona
HAVING SUM(p.volumen_solicitado) > (
    SELECT SUM(en.volumen_entregado)
      FROM ENTREGA AS en
      JOIN PEDIDO AS p2
        ON en.id_pedido = p2.id_pedido
     WHERE p2.id_cliente = cl.id_cliente
       AND p2.estado_pedido != 'Cancelado'
       AND en.estado_entrega != 'Cancelado'
)
ORDER BY volumen_solicitado DESC;
