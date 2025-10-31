// Estado para mantener las instancias de los gráficos
export const chartState = {
  chartMonthly: null,
  chartTopProducts: null,
  chartPayment: null,
  chartCountry: null,
};

// Paleta de colores para los gráficos
const PALETTE = {
  primary: '#3498DB',
  secondary: '#2ECC71',
  tertiary: '#E74C3C',
  textPrimary: '#2C3E50',
  textSecondary: '#7F8C8D',
  border: '#D7DBDD'
};

// Configuración global de Chart.js
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = PALETTE.textSecondary;
Chart.defaults.plugins.legend.display = false;
Chart.defaults.plugins.tooltip.backgroundColor = '#FFFFFF';
Chart.defaults.plugins.tooltip.titleColor = PALETTE.textPrimary;
Chart.defaults.plugins.tooltip.bodyColor = PALETTE.textPrimary;
Chart.defaults.plugins.tooltip.borderColor = PALETTE.border;
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.cornerRadius = 8;

/**
 * Crea o actualiza el gráfico de ventas mensuales.
 * @param {Array<string>} labels - Etiquetas para el eje X.
 * @param {Array<number>} values - Valores para el eje Y.
 */
export function ensureChartMonthly(labels, values) {
  const ctx = document.getElementById('chartMonthly').getContext('2d');
  if (chartState.chartMonthly) chartState.chartMonthly.destroy();

  const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
  gradient.addColorStop(0, 'rgba(52, 152, 219, 0.3)');
  gradient.addColorStop(1, 'rgba(52, 152, 219, 0)');

  chartState.chartMonthly = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Ventas',
        data: values,
        borderColor: PALETTE.primary,
        backgroundColor: gradient,
        tension: 0.4,
        fill: true,
        borderWidth: 4,
        pointBackgroundColor: PALETTE.primary,
        pointRadius: 0,
        pointHoverRadius: 6,
      }]
    },
    options: {
      responsive: true,
      scales: {
        x: { grid: { drawOnChartArea: false, color: PALETTE.border }, ticks: { color: PALETTE.textSecondary } },
        y: { beginAtZero: true, grid: { color: PALETTE.border }, ticks: { color: PALETTE.textSecondary } }
      }
    }
  });
}

/**
 * Crea o actualiza el gráfico de productos más vendidos.
 * @param {Array<string>} labels - Nombres de los productos.
 * @param {Array<number>} values - Cantidades vendidas.
 */
export function ensureChartTopProducts(labels, values) {
  const ctx = document.getElementById('chartTopProducts').getContext('2d');
  if (chartState.chartTopProducts) chartState.chartTopProducts.destroy();
  chartState.chartTopProducts = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Cantidad vendida',
        data: values,
        backgroundColor: PALETTE.primary,
        borderRadius: 4,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      scales: {
        x: { grid: { drawOnChartArea: false, color: PALETTE.border }, ticks: { color: PALETTE.textSecondary } },
        y: { grid: { display: false }, ticks: { color: PALETTE.textSecondary } }
      }
    }
  });
}

/**
 * Crea o actualiza el gráfico de distribución de métodos de pago.
 * @param {Array<string>} labels - Métodos de pago.
 * @param {Array<number>} values - Frecuencia de uso.
 */
export function ensureChartPayment(labels, values) {
  const ctx = document.getElementById('chartPayment').getContext('2d');
  if (chartState.chartPayment) chartState.chartPayment.destroy();
  chartState.chartPayment = new Chart(ctx, {
    type: 'pie',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: [PALETTE.primary, PALETTE.secondary, PALETTE.tertiary, '#5DADE2', '#58D68D'],
        borderWidth: 0,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
          position: 'right',
          labels: {
            color: PALETTE.textPrimary,
            boxWidth: 12,
            padding: 20,
          }
        }
      }
    }
  });
}

/**
 * Crea o actualiza el gráfico de ventas por país.
 * @param {Array<string>} labels - Nombres de los países.
 * @param {Array<number>} values - Total de ventas.
 */
export function ensureChartCountry(labels, values) {
  const el = document.getElementById('chartByCountry');
  if (!el) return;
  const ctx = el.getContext('2d');
  if (chartState.chartCountry) chartState.chartCountry.destroy();
  chartState.chartCountry = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: [PALETTE.primary, PALETTE.secondary, PALETTE.tertiary, '#5DADE2', '#58D68D', '#F5B7B1', '#AED6F1'],
        borderWidth: 0,
      }]
    },
    options: {
      responsive: true,
      cutout: '70%',
      plugins: {
        legend: {
          display: true,
          position: 'right',
          labels: {
            color: PALETTE.textPrimary,
            boxWidth: 12,
            padding: 20,
          }
        },
        tooltip: {
          callbacks: {
            label: function(ctx) {
              const val = ctx.raw || 0;
              return `${ctx.label}: $${Number(val).toFixed(2)}`;
            }
          }
        }
      }
    }
  });
}
