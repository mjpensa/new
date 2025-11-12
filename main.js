// 1. Import ApexCharts (ONCE, at the top)
import ApexCharts from 'apexcharts';

// 2. This function contains all your chart code
function setupChart() {
  // Define the Chart Options
  const options = {
    series: [
      {
        name: 'Project Team',
        data: [
          {
            x: 'Phase 1: Discovery',
            y: [
              new Date('2025-11-01').getTime(), // Start Date
              new Date('2025-11-15').getTime()  // End Date
            ]
          },
          {
            x: 'Phase 2: Design',
            y: [
              new Date('2025-11-14').getTime(),
              new Date('2025-11-28').getTime()
            ]
          },
          {
            x: 'Phase 3: Development',
            y: [
              new Date('2025-11-25').getTime(),
              new Date('2025-12-20').getTime()
            ]
          },
          {
            x: 'Phase 4: C-Suite Review',
            y: [
              new Date('2025-12-21').getTime(),
              new Date('2025-12-30').getTime()
            ]
          }
        ]
      }
    ],
    chart: {
      type: 'rangeBar',
      height: 350,
      fontFamily: 'Helvetica, Arial, sans-serif',
      toolbar: {
        show: true
      }
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: '70%',
        borderRadius: 4,
        distributed: true,
      }
    },
    xaxis: {
      type: 'datetime',
      labels: {
        style: {
          fontSize: '12px',
          fontWeight: 600,
          colors: '#333'
        }
      }
    },
    yaxis: {
      labels: {
        style: {
          fontSize: '14px',
          fontWeight: 600,
          colors: '#333'
        }
      }
    },
    title: {
      text: 'C-Suite Ready Project Timeline',
      align: 'left',
      style: {
        fontSize: '20px',
        fontWeight: 'bold',
        color: '#263238'
      }
    },
    grid: {
      borderColor: '#e0e0e0',
      row: {
        colors: ['#f9f9f9', 'transparent'],
        opacity: 0.5
      },
    },
    tooltip: {
      x: {
        format: 'dd MMM yyyy'
      }
    }
  };

  // 3. Find the chart element on the page
  const chartElement = document.querySelector("#chart");

  // 4. Render the chart (only if the element was found)
  if (chartElement) {
    const chart = new ApexCharts(chartElement, options);
    chart.render();
  } else {
    // This will print a clear error if the div is missing
    console.error("Error: Could not find chart element with id '#chart'");
  }
}

// 5. This command waits until the entire HTML page is loaded
// before it runs your setupChart() function.
document.addEventListener("DOMContentLoaded", setupChart);