/**
 * Convierte una cadena a un número.
 * @param {string|number} v - El valor a convertir.
 * @returns {number}
 */
function parseNumber(v) {
  if (v === undefined || v === null) return 0;
  v = String(v).replace(/[,\s]/g, '');
  const n = parseFloat(v);
  return isNaN(n) ? 0 : n;
}

/**
 * Convierte una cadena a un objeto Date.
 * @param {string} v - La cadena de fecha.
 * @returns {Date|null}
 */
function parseDate(v) {
  if (!v) return null;
  const d = new Date(v);
  if (!isNaN(d)) return d;
  const parts = String(v).split('/');
  if (parts.length === 3) {
    const [d1, m1, y1] = parts;
    const iso = `${y1}-${m1.padStart(2, '0')}-${d1.padStart(2, '0')}`;
    const d2 = new Date(iso);
    return isNaN(d2) ? null : d2;
  }
  return null;
}

/**
 * Normaliza una fila de datos del CSV.
 * @param {Object} row - La fila original.
 * @returns {Object} La fila normalizada.
 */
export function normalizeRow(row) {
  const date = parseDate(row['Fecha'] || row['fecha'] || row['Date']);
  const cantidad = parseInt(parseNumber(row['Cantidad'] || row['cantidad'] || row['Quantity']), 10) || 0;
  const total = parseNumber(row['Total_Venta'] || row['TotalVenta'] || row['total_venta'] || row['Total']);
  return {
    fecha: date,
    id_producto: row['ID_Producto'] || row['ID'] || '',
    nombre_producto: (row['Nombre_Producto'] || row['Product'] || '').toString().trim(),
    categoria: (row['Categoria'] || row['categoria'] || '').toString().trim(),
    cantidad: cantidad,
    precio_unitario: parseNumber(row['Precio_Unitario'] || row['Precio'] || row['Unit_Price']),
    total_venta: total,
    pais: (row['Pais'] || row['Country'] || '').toString().trim(),
    metodo_pago: (row['Metodo_Pago'] || row['Payment'] || '').toString().trim(),
    raw: row
  };
}

/**
 * Carga y parsea un archivo CSV desde una URL.
 * @param {string} url - La URL del archivo CSV.
 * @returns {Promise<Array<Object>>}
 */
export function loadCSVFromUrl(url) {
  return new Promise((resolve, reject) => {
    Papa.parse(url, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: results => resolve(results.data),
      error: err => reject(err)
    });
  });
}

/**
 * Carga y parsea un archivo CSV local.
 * @param {File} file - El archivo a parsear.
 * @returns {Promise<Array<Object>>}
 */
export function loadCSVFromFile(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: results => resolve(results.data),
      error: err => reject(err)
    });
  });
}
