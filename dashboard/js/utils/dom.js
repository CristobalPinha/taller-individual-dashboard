import { computeKPIs } from '../services/analytics.js';
import { chartState } from '../ui/charts.js';

/**
 * Escapa caracteres HTML para prevenir inyección de XSS.
 * @param {string} s - La cadena a escapar.
 * @returns {string}
 */
export function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/**
 * Llena el selector de productos con nombres únicos.
 * @param {Array<Object>} data - Los datos normalizados.
 */
export function populateProductSelect(data) {
  const sel = document.getElementById('productSelect');
  const names = Array.from(new Set(data.map(d => d.nombre_producto).filter(Boolean))).sort();
  sel.innerHTML = '<option value="">Todos</option>' + names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
}

/**
 * Actualiza los KPIs en la UI.
 * @param {Array<Object>} data - Los datos filtrados.
 */
export function updateKPIs(data) {
  const k = computeKPIs(data);
  document.getElementById('kpi-total-sales').textContent = `$${k.totalSales.toFixed(2)}`;
  document.getElementById('kpi-transactions').textContent = `${k.transactions}`;
  document.getElementById('kpi-top-product').textContent = k.topProduct;
}

/**
 * Limpia todos los datos y resetea la UI.
 * @param {string} sourcePath - La ruta del origen de datos.
 */
export function clearAllData(sourcePath = '(ninguno)') {
  document.getElementById('dataPath').textContent = sourcePath;
  populateProductSelect([]);

  // Destruir instancias de Chart.js
  Object.keys(chartState).forEach(key => {
    if (chartState[key]) {
      chartState[key].destroy();
      chartState[key] = null;
    }
  });

  // Limpiar los canvas
  ['chartMonthly', 'chartTopProducts', 'chartPayment', 'chartByCountry'].forEach(id => {
    const canvas = document.getElementById(id);
    if (canvas && canvas.getContext) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  });

  updateKPIs([]);
}
