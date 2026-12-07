const ctx = document.getElementById('myChart').getContext('2d');
const ctx2 = document.getElementById('myChart2').getContext('2d');
const ctx3 = document.getElementById('myChart3').getContext('2d');

new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [],
      datasets: [{
        label: '',
        data: [850, 1600, 420, 310],
        backgroundColor: [
          '#3b82f6',
          '#10b981',
          '#f59e0b',
          '#8b5cf6'
        ],
        borderColor: '#ffffff',
        borderWidth: 2,
        borderRadius: 6,
        spacing: 2,
        hoverOffset: 8,
        hoverOffset: 0
      }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false 
            },
            title: {
                display: false 
            },
            tooltip: {
                enabled: false 
            }
        },
    },
    scales: {
        x: {
            display: false, 
            grid: { display: false },
            border: { display: false },
            ticks: { display: false }
        },
        y: {
            display: false, 
            grid: { display: false },
            border: { display: false }, 
            ticks: { display: false }
        }
    }
});

new Chart(ctx2, {
  type: 'bar',
  data: {
    labels: ['', '', '', '', '', '', '', ''],
    datasets: [{
      label: '',
      data: [850, 1600, 420, 310, 200, 500, 100, 270],
      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#8b5cf6'
      ],
      borderColor: '#1e293b',
      borderWidth: .8,
      borderRadius: 4,      
      borderSkipped: false, 
      barPercentage: 1.4,  
      categoryPercentage: .5,
    }]
  },
  options: {
    responsive: true,
    plugins: {
        legend: {
            display: false 
        },
        title: {
            display: false 
        },
        tooltip: {
            enabled: false 
        }
    },
    scales: {
        x: {
            display: false, 
            grid: { display: false },
            border: { display: false },
            ticks: { display: false }
        },
        y: {
            display: false, 
            grid: { display: false },
            border: { display: false }, 
            ticks: { display: false }
        }
    }
  }
});

new Chart(ctx3, {
  type: 'bar',
  data: {
    labels: ['', '', '', '', '', '', '', ''],
    datasets: [{
      label: '',
      data: [850, 1600, 420, 310, 200, 500, 100, 270],
      backgroundColor: [
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#8b5cf6'
      ],
      borderColor: '#1e293b',
      borderWidth: .8,
      borderRadius: 4,      
      borderSkipped: false, 
      barPercentage: 1.4,  
      categoryPercentage: .5,
    }]
  },
  options: {
    responsive: true,
  }
});