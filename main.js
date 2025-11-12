// 1. Import ApexCharts
import ApexCharts from 'apexcharts';

// 2. This function contains all your chart code
function setupChart() {
  
  //==================================================================
  // DATA & CONFIGURATION FOR "gantt template.png"
  //==================================================================

  // These are our group headers. We'll use this list to add styles.
  const groupHeaders = ['PLANNING', 'DESIGN', 'DEVELOPMENT', 'LAUNCH'];
  
  // This is the full list of Y-axis labels, including group headers
  // This is the "x" axis in the data, as it's the categorical axis
  const xAxisCategories = [
    'PLANNING',
    'Project Assessment',
    'Feasibility Check',
    'DESIGN',
    'Wireframe',
    'Mock-up + Review',
    'DEVELOPMENT',
    'Technical Stack Research',
    'Pages Development',
    'Login/Signup Feature',
    'Combining Pages & Login',
    'LAUNCH',
    'Review + Refine',
    'Packaging Source File',
    'Lauch App' // Typo from image, "Lauch"
  ];

  // We create one series PER GROUP to match the colors in the image.
  const series = [
    // 0. PLANNING (Blue)
    {
      name: 'Planning',
      data: [
        // THE FIX:
        // x: 'Task Name' (Category)
        // y: [Start Week, End Week + 1] (Value Range)
        { x: 'Project Assessment', y: [1, 3] }, // Spans W1, W2
        { x: 'Feasibility Check', y: [2, 4] }  // Spans W2, W3
      ]
    },
    // 1. DESIGN (Ochre)
    {
      name: 'Design',
      data: [
        { x: 'Wireframe', y: [3, 5] },         // Spans W3, W4
        { x: 'Mock-up + Review', y: [4, 6] } // Spans W4, W5
      ]
    },
    // 2. DEVELOPMENT (Orange)
    {
      name: 'Development',
      data: [
        { x: 'Technical Stack Research', y: [4, 7] }, // W4, W5, W6
        { x: 'Pages Development', y: [5, 7] },      // W5, W6
        { x: 'Login/Signup Feature', y: [6, 9] },  // W6, W7, W8
        { x: 'Combining Pages & Login', y: [4, 9] } // W4 -> W8
      ]
    },
    // 3. LAUNCH (Green)
    {
      name: 'Launch',
      data: [
        { x: 'Review + Refine', y: [7, 8] },        // W7
        { x: 'Packaging Source File', y: [7, 9] }, // W7, W8
        { x: 'Lauch App', y: [8, 9] }           // W8
      ]
    }
  ];

  //==================================================================
  // APEXCHART OPTIONS OBJECT
  //==================================================================
  const options = {
    series: series,
    chart: {
      type: 'rangeBar',
      height: 600,
      fontFamily: "'Inter', sans-serif",
      toolbar: {
        show: false
      }
    },
    // Set the title from the image
    title: {
      text: 'Gantt Chart for App',
      align: 'center',
      style: {
        fontSize: '20px',
        fontWeight: 600,
        color: '#333'
      }
    },
    // Define the colors from the image
    colors: ['#008FFB', '#FEB019', '#FF4560', '#00E396'],
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 0, // "boxy" bars from template
        barHeight: '70%', // Makes bars a bit thinner
      }
    },
    //----------------------------------------------------------------
    // Y-AXIS (THE CATEGORICAL AXIS, "x" in data)
    //----------------------------------------------------------------
    yaxis: {
      labels: {
        style: {
          // This function makes the group headers bold and dark
          colors: xAxisCategories.map(cat => {
            return groupHeaders.includes(cat) ? '#000' : '#333';
          }),
          fontWeight: xAxisCategories.map(cat => {
            return groupHeaders.includes(cat) ? 600 : 400;
          }),
          fontSize: '13px'
        },
        // Aligns all labels to the left
        align: 'left',
        // Give labels enough space
        minWidth: 200, 
        maxWidth: 200
      }
    },
    //----------------------------------------------------------------
    // X-AXIS (THE NUMERIC AXIS, "y" in data)
    //----------------------------------------------------------------
    xaxis: {
      // Use our full list of categories (tasks + headers)
      categories: xAxisCategories,
      type: 'numeric',
      // We set 8 ticks, from 1 to 8.
      min: 1,
      max: 9, // Max is 9 so the bar for W8 (from 8 to 9) can draw
      tickAmount: 8,
      // This formatter function adds the "W" prefix
      labels: {
        formatter: (value) => {
          // We only want integer labels
          if (value % 1 === 0) {
            return 'W' + value;
          }
          return '';
        },
        style: {
          fontSize: '12px',
          fontWeight: 500,
        }
      },
      axisBorder: {
        show: false // No bottom line
      },
      axisTicks: {
        show: false // No ticks
      },
    },
    //----------------------------------------------------------------
    // GRID & LEGEND
    //----------------------------------------------------------------
    grid: {
      // This function colors the background for our group headers
      row: {
        colors: xAxisCategories.map(cat => {
          return groupHeaders.includes(cat) ? '#E5E7EB' : 'transparent';
        })
      },
      // Show vertical gridlines, hide horizontal
      xaxis: {
        lines: {
          show: true
        }
      },
      yaxis: {
        lines: {
          show: false
        }
      },
      padding: {
        top: -10,
        left: 20 // Add padding from the left
      }
    },
    // Hide the legend (e.g., "Planning", "Design")
    legend: {
      show: false
    },
    // Basic tooltip
    tooltip: {
      x: {
        // Formats the tooltip to show W(start) to W(end)
        formatter: (val, { w, dataPointIndex, seriesIndex }) => {
          const start = w.config.series[seriesIndex].data[dataPointIndex].y[0];
          const end = w.config.series[seriesIndex].data[dataPointIndex].y[1] - 1;
          if (start === end) {
            return `Week ${start}`;
          }
          return `Week ${start} - ${end}`;
        }
      },
      y: {
        // Hides the "Task Name:" from the tooltip title
        title: {
          formatter: () => ''
        }
      }
    }
  }; // End of Options

  //==================================================================
  // Render the Chart
  //==================================================================
  const chartElement = document.querySelector("#chart");

  if (chartElement) {
    const chart = new ApexCharts(chartElement, options);
    chart.render();
  } else {
    console.error("Error: Could not find chart element with id '#chart'");
  }
}

// Wait for the page to load before running the chart code
document.addEventListener("DOMContentLoaded", setupChart);