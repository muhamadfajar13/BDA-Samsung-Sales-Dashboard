// =====================================
// Samsung Sales Dashboard - app.js
// =====================================

fetch('sales.json')
  .then(response => response.json())
  .then(data => {

    // =====================================
    // 1. KPI - TOTAL REVENUE
    // =====================================
    const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);
    document.getElementById('totalRevenue').innerText =
      "Rp " + totalRevenue.toLocaleString('id-ID');

    // =====================================
    // 2. MONTHLY SALES (LINE CHART)
    // =====================================
    const monthlyRevenue = {};

    data.forEach(item => {
      monthlyRevenue[item.month] =
        (monthlyRevenue[item.month] || 0) + item.revenue;
    });

    new Chart(document.getElementById('monthlyChart'), {
      type: 'line',
      data: {
        labels: Object.keys(monthlyRevenue),
        datasets: [{
          label: 'Total Monthly Revenue',
          data: Object.values(monthlyRevenue),
          tension: 0.3
        }]
      }
    });

    // =====================================
    // 3. TOP 5 PRODUCTS (BAR CHART)
    // =====================================
    const productUnits = {};

    data.forEach(item => {
      productUnits[item.product] =
        (productUnits[item.product] || 0) + item.units;
    });

    const topProducts = Object.entries(productUnits)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    new Chart(document.getElementById('topProductChart'), {
      type: 'bar',
      data: {
        labels: topProducts.map(p => p[0]),
        datasets: [{
          label: 'Top 5 Products (Units Sold)',
          data: topProducts.map(p => p[1])
        }]
      }
    });

    // =====================================
    // 4. CLASSIFICATION (CATEGORY) - DONUT
    // =====================================
    const categoryRevenue = {};

    data.forEach(item => {
      categoryRevenue[item.category] =
        (categoryRevenue[item.category] || 0) + item.revenue;
    });

    new Chart(document.getElementById('categoryChart'), {
      type: 'doughnut',
      data: {
        labels: Object.keys(categoryRevenue),
        datasets: [{
          label: 'Revenue by Category',
          data: Object.values(categoryRevenue)
        }]
      }
    });

    // =====================================
    // 5. KPI - BEST PRODUCT
    // =====================================
    document.getElementById('bestProduct').innerText =
      topProducts[0][0];

    // =====================================
    // 6. KPI - BEST CATEGORY
    // =====================================
    const bestCategory = Object.entries(categoryRevenue)
      .sort((a, b) => b[1] - a[1])[0][0];

    document.getElementById('bestCategory').innerText =
      bestCategory;

    // =====================================
    // 7. KPI - HIGHEST SALES MONTH
    // =====================================
    const bestMonth = Object.entries(monthlyRevenue)
      .sort((a, b) => b[1] - a[1])[0][0];

    document.getElementById('bestMonth').innerText =
      bestMonth;

    // =====================================
    // 8. KPI - AVERAGE MONTHLY REVENUE
    // =====================================
    const avgRevenue =
      Object.values(monthlyRevenue).reduce((a, b) => a + b, 0) /
      Object.keys(monthlyRevenue).length;

    document.getElementById('avgRevenue').innerText =
      "Rp " + Math.round(avgRevenue).toLocaleString('id-ID');

  })
  .catch(error => {
    console.error("Error loading sales data:", error);
  });
