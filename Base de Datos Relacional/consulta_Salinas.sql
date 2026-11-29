-- ============================================================================
-- Autor: Rodrigo Esteban Salinas Rodriguez (U202514201)
-- Consulta 1: Segmentación de pedidos por tamaño
-- ============================================================================
 
SELECT
	EM.razon_social AS Empresa_distribuidora,
	CASE
    	WHEN P.volumen_solicitado < 10 THEN 'Pequeño (menos de 10 m3)'
    	WHEN P.volumen_solicitado <= 20 THEN 'Mediano (10 a 20 m3)'
    	ELSE 'Grande (más de 20 m3)'
	END AS Categoria_pedido,
	COUNT(P.id_pedido) AS Total_pedidos,
	SUM(P.volumen_solicitado) AS Volumen_total_m3,
	SUM(P.volumen_solicitado * T.precio_por_m3) AS Ingreso_estimado_soles
 
FROM PEDIDO AS P
 
INNER JOIN CLIENTE AS CL
	ON P.id_cliente = CL.id_cliente
 
INNER JOIN EMPRESA AS EM
	ON CL.id_empresa = EM.id_empresa
 
INNER JOIN TARIFA AS T
	ON P.id_tarifa = T.id_tarifa
 
WHERE P.estado_pedido <> 'Cancelado'
 
GROUP BY
	EM.razon_social,
	CASE
    	WHEN P.volumen_solicitado < 10 THEN 'Pequeño (menos de 10 m3)'
    	WHEN P.volumen_solicitado <= 20 THEN 'Mediano (10 a 20 m3)'
    	ELSE 'Grande (más de 20 m3)'
	END
 
ORDER BY
	EM.razon_social ASC,
	Volumen_total_m3 DESC;
 
GO
-- ============================================================================
-- Autor: Rodrigo Esteban Salinas Rodriguez (U202514201)
-- Consulta 2: Pedidos atendidos con más de una entrega 
-- ============================================================================
 
SELECT
	P.id_pedido,
	EM.razon_social AS Empresa_distribuidora,
	Z.nombre_zona AS Zona,
	CL.nombre AS Cliente,
	P.volumen_solicitado AS Volumen_solicitado_m3,
	COUNT(E.id_entrega) AS Total_entregas,
	COUNT(DISTINCT E.id_camion) AS Camiones_utilizados,
	COUNT(DISTINCT E.id_conductor) AS Conductores_asignados,
	SUM(E.volumen_entregado) AS Volumen_entregado_m3,
	MIN(E.fecha_entrega) AS Primera_entrega,
	MAX(E.fecha_entrega) AS Ultima_entrega
 
FROM PEDIDO AS P
 
INNER JOIN CLIENTE AS CL
	ON P.id_cliente = CL.id_cliente
 
INNER JOIN EMPRESA AS EM
	ON CL.id_empresa = EM.id_empresa
 
INNER JOIN ZONA AS Z
	ON CL.id_zona = Z.id_zona
 
INNER JOIN ENTREGA AS E
	ON P.id_pedido = E.id_pedido
 
WHERE E.estado_entrega IN ('Realizado', 'Parcial')
 
GROUP BY
	P.id_pedido,
	EM.razon_social,
	Z.nombre_zona,
	CL.nombre,
	P.volumen_solicitado
 
HAVING COUNT(E.id_entrega) > 1
 
ORDER BY
	Total_entregas DESC,
	P.volumen_solicitado DESC;
 
GO

-- ============================================================================
-- Autor: Rodrigo Esteban Salinas Rodriguez (U202514201)
-- Consulta 3: Pedidos sin entrega registrada 
-- ============================================================================
SELECT
	P.id_pedido,
	EM.razon_social AS Empresa_distribuidora,
	Z.nombre_zona AS Zona,
	CL.nombre AS Cliente,
	CL.telefono AS Telefono_contacto,
	P.fecha_pedido,
	P.volumen_solicitado AS Volumen_m3,
	P.estado_pedido,
	DATEDIFF(DAY, P.fecha_pedido, GETDATE()) AS Dias_en_espera
 
FROM PEDIDO AS P
 
INNER JOIN CLIENTE AS CL
	ON P.id_cliente = CL.id_cliente
 
INNER JOIN EMPRESA AS EM
	ON CL.id_empresa = EM.id_empresa
 
INNER JOIN ZONA AS Z
	ON CL.id_zona = Z.id_zona
 
WHERE P.estado_pedido <> 'Cancelado'
	AND NOT EXISTS (
    	SELECT 1
    	FROM ENTREGA AS E
    	WHERE E.id_pedido = P.id_pedido
    	AND E.estado_entrega IN ('Realizado', 'Parcial')
	)
 
ORDER BY
	P.fecha_pedido ASC;
 GO
