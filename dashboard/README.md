# Dashboard de Ventas — TechTrends

Proyecto de taller: dashboard interactivo para análisis de ventas (HTML/CSS/JS).

Contenido
- `index.html` — página principal del dashboard
- `styles.css` — estilos
- `app.js` — lógica: carga CSV, limpieza, transformaciones y gráficos (Chart.js)
- `data/Datos.csv` — dataset incluido (simulado/real proporcionado)

Cómo usar
1. Abrir la carpeta `dashboard`.
2. Recomiendo servir los archivos con un servidor local (evita problemas de CORS al cargar CSV). Desde PowerShell en Windows, en la carpeta `dashboard` ejecuta:

```powershell
# desde PowerShell
python -m http.server 8000
# o con Node.js instalado
npx http-server -p 8000
```

Luego abrir en el navegador: `http://localhost:8000` y cargar `index.html`.

3. Opciones en la UI:
- `Cargar CSV de ventas`: selecciona tu archivo CSV local (soporte .csv).
- `Usar dataset incluido`: carga `data/Datos.csv` que ya está en la carpeta.
 - Filtros: rango de fecha y filtro por producto. Aplicar o resetear.

Formato esperado del CSV
El CSV debe contener, como mínimo, las columnas:
- `Fecha` (ej. 2024-01-05)
- `ID_Producto`
- `Nombre_Producto`
- `Categoria`
- `Cantidad` (numérica)
- `Precio_Unitario` (numérica)
- `Total_Venta` (numérica)
- `Pais`
- `Metodo_Pago`

El parser intenta normalizar fechas y números; filas con fecha inválida o cantidad <= 0 son descartadas y se reporta un conteo en la consola.

Qué implementé
- Carga de CSV (PapaParse) desde archivo o URL local.
- Limpieza básica y normalización de tipos.
- Cálculo de métricas: ventas totales por mes, top 5 productos por cantidad, distribución de métodos de pago.
- Dashboard con 3 gráficos (Chart.js) y KPIs.
- Filtros por fecha y producto.

Siguientes pasos sugeridos
- Añadir opción para descargar el dataset limpio (CSV).
- Añadir gráficos adicionales (ventas por país, revenue per product, heatmap por día).
- Mejorar accesibilidad y pruebas unitarias para funciones de transformación.

Si quieres, puedo:
- Generar una breve presentación (slide o guion) con los hallazgos clave del dataset.
- Añadir tests unitarios para `computeMonthlySales`, `computeTopProducts` y `computePaymentDistribution`.

