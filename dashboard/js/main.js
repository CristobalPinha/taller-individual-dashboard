import { loadCSVFromUrl, loadCSVFromFile, normalizeRow } from './utils/csv.js';
import { populateProductSelect, updateKPIs, clearAllData } from './utils/dom.js';
import { computeMonthlySales, computeTopProducts, computePaymentDistribution, computeSalesByCountry } from './services/analytics.js';
import { ensureChartMonthly, ensureChartTopProducts, ensureChartPayment, ensureChartCountry } from './ui/charts.js';

const CSV_DEFAULT = 'data/Datos.csv';
const CSV_EMPTY = 'data/Vacio.csv';

let rawData = [];
let filteredData = [];

/**
 * Aplica los filtros de la UI a los datos.
 */
function applyFiltersToData() {
  const from = document.getElementById('dateFrom').value;
  const to = document.getElementById('dateTo').value;
  const prod = document.getElementById('productSelect').value;

  filteredData = rawData.filter(r => {
    if (!r.fecha) return false;
    if (from && r.fecha < new Date(from)) return false;
    if (to) {
      const dTo = new Date(to);
      dTo.setHours(23, 59, 59, 999);
      if (r.fecha > dTo) return false;
    }
    if (prod && r.nombre_producto !== prod) return false;
    return true;
  });
}

/**
 * Actualiza todas las visualizaciones con los datos actuales.
 */
function updateAllVisuals() {
  if (!filteredData || filteredData.length === 0) {
    clearAllData();
    return;
  }

  const monthly = computeMonthlySales(filteredData);
  const top = computeTopProducts(filteredData, 5);
  const payment = computePaymentDistribution(filteredData);
  const country = computeSalesByCountry(filteredData);

  ensureChartMonthly(monthly.labels, monthly.values);
  ensureChartTopProducts(top.labels, top.values);
  ensureChartPayment(payment.labels, payment.values);
  ensureChartCountry(country.labels, country.values);
  updateKPIs(filteredData);
}

/**
 * Maneja la carga de datos, normalización y actualización inicial.
 * @param {Array<Object>} rows - Filas de datos crudos.
 * @param {string} sourcePath - Origen de los datos.
 */
async function handleDataLoad(rows, sourcePath) {
  const norm = rows.map(normalizeRow).filter(r => r.fecha && r.cantidad > 0);

  if (norm.length === 0) {
    clearAllData(sourcePath);
    return;
  }

  rawData = norm.sort((a, b) => a.fecha - b.fecha);
  filteredData = [...rawData];

  document.getElementById('dataPath').textContent = sourcePath;
  populateProductSelect(rawData);
  updateAllVisuals();
}

/**
 * Inicializa los manejadores de eventos.
 */
function initializeEventListeners() {
  document.getElementById('loadDefault').addEventListener('click', async () => {
    try {
      const url = `${CSV_DEFAULT}?_=${Date.now()}`;
      const rows = await loadCSVFromUrl(url);
      await handleDataLoad(rows, CSV_DEFAULT);
    } catch (err) {
      alert('Error cargando dataset por defecto: ' + err);
    }
  });

  document.getElementById('fileInput').addEventListener('change', async (ev) => {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    try {
      const rows = await loadCSVFromFile(file);
      await handleDataLoad(rows, file.name);
    } catch (err) {
      alert('Error leyendo archivo: ' + err);
    }
  });

  document.getElementById('fileInput').addEventListener('click', (e) => {
    e.target.value = null;
  });

  document.getElementById('applyFilters').addEventListener('click', () => {
    applyFiltersToData();
    updateAllVisuals();
  });

  document.getElementById('resetFilters').addEventListener('click', () => {
    document.getElementById('dateFrom').value = '';
    document.getElementById('dateTo').value = '';
    document.getElementById('productSelect').value = '';
    filteredData = [...rawData];
    updateAllVisuals();
  });
}

/**
 * Función de inicialización principal.
 */
async function init() {
  initializeEventListeners();
  try {
    const url = `${CSV_EMPTY}?_=${Date.now()}`;
    const rows = await loadCSVFromUrl(url);
    await handleDataLoad(rows, '(ninguno)');
  } catch (err) {
    console.warn('No se pudo cargar el CSV vacío al inicio: ' + err);
    clearAllData('(inicio)');
  }
}

// Iniciar la aplicación
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
