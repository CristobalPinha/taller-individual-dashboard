/**
 * Agrupa las ventas por mes.
 * @param {Array<Object>} data - Datos normalizados.
 * @returns {{labels: Array<string>, values: Array<number>}}
 */
export function computeMonthlySales(data) {
  const map = new Map();
  data.forEach(r => {
    if (!r.fecha) return;
    const key = `${r.fecha.getFullYear()}-${String(r.fecha.getMonth() + 1).padStart(2, '0')}`;
    map.set(key, (map.get(key) || 0) + (r.total_venta || 0));
  });
  const keys = Array.from(map.keys()).sort();
  const values = keys.map(k => map.get(k));
  return { labels: keys, values };
}

/**
 * Calcula los productos más vendidos.
 * @param {Array<Object>} data - Datos normalizados.
 * @param {number} topN - El número de productos a devolver.
 * @returns {{labels: Array<string>, values: Array<number>}}
 */
export function computeTopProducts(data, topN = 5) {
  const map = new Map();
  data.forEach(r => {
    const name = r.nombre_producto || r.id_producto || 'Sin nombre';
    map.set(name, (map.get(name) || 0) + (r.cantidad || 0));
  });
  const arr = Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, topN);
  return { labels: arr.map(a => a[0]), values: arr.map(a => a[1]) };
}

/**
 * Calcula la distribución de métodos de pago.
 * @param {Array<Object>} data - Datos normalizados.
 * @returns {{labels: Array<string>, values: Array<number>}}
 */
export function computePaymentDistribution(data) {
  const map = new Map();
  data.forEach(r => {
    const m = r.metodo_pago || 'Desconocido';
    map.set(m, (map.get(m) || 0) + 1);
  });
  const arr = Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  return { labels: arr.map(a => a[0]), values: arr.map(a => a[1]) };
}

/**
 * Agrupa las ventas por país.
 * @param {Array<Object>} data - Datos normalizados.
 * @returns {{labels: Array<string>, values: Array<number>}}
 */
export function computeSalesByCountry(data) {
  const map = new Map();
  data.forEach(r => {
    const p = r.pais || 'Desconocido';
    map.set(p, (map.get(p) || 0) + (r.total_venta || 0));
  });
  const arr = Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  return { labels: arr.map(a => a[0]), values: arr.map(a => a[1]) };
}

/**
 * Calcula los KPIs principales.
 * @param {Array<Object>} data - Datos normalizados.
 * @returns {{totalSales: number, transactions: number, topProduct: string}}
 */
export function computeKPIs(data) {
  const totalSales = data.reduce((s, r) => s + (r.total_venta || 0), 0);
  const transactions = data.length;
  const productMap = new Map();
  data.forEach(r => {
    const p = r.nombre_producto || r.id_producto || 'Sin nombre';
    productMap.set(p, (productMap.get(p) || 0) + (r.cantidad || 0));
  });
  const top = Array.from(productMap.entries()).sort((a, b) => b[1] - a[1])[0];
  return { totalSales, transactions, topProduct: top ? `${top[0]} (${top[1]})` : '-' };
}
