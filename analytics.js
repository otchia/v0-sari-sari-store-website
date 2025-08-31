document.addEventListener("DOMContentLoaded", () => {
  const ctx = document.getElementById('salesChart').getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Daily Sales (₱)',
        data: [500, 700, 400, 800, 1000, 1200, 900],
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
        borderRadius: 6,
        hoverBackgroundColor: 'rgba(75, 192, 192, 0.8)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#333', font: { size: 14 } } },
        tooltip: {
          callbacks: {
            label: (context) => `₱${context.formattedValue}`
          }
        }
      },
      scales: {
        x: { ticks: { color: '#333' }, grid: { display: false } },
        y: {
          beginAtZero: true,
          ticks: { color: '#333', callback: (val) => `₱${val}` },
          grid: { color: 'rgba(200, 200, 200, 0.2)' }
        }
      }
    }
  });
});
