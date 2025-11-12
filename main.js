// 1. Import ApexCharts
import ApexCharts from "apexcharts";

// 2. This function contains all your chart code
function setupChart() {
  //==================================================================
  // DATA & CONFIGURATION
  //==================================================================

  const groupHeaders = ["PLANNING", "DESIGN", "DEVELOPMENT", "LAUNCH"];

  // This is the raw list of labels. We will use this directly.
  const rawCategories = [
    "PLANNING",
    "Project Assessment",
    "Feasibility Check",
    "DESIGN",
    "Wireframe",
    "Mock-up + Review",
    "DEVELOPMENT",
    "Technical Stack Research",
    "Pages Development",
    "Login/Signup Feature",
    "Combining Pages & Login",
    "LAUNCH",
    "Review + Refine",
    "Packaging Source File",
    "Lauch App", // Typo from image, "Lauch"
  ];

  // ===================
  // We pre-calculate row colors. We know this part works.
  // ===================
  const rowColors = rawCategories.map((cat) => {
    return groupHeaders.includes(cat) ? "#E5E7EB" : "transparent";
  });

  const series = [
    // We use the CLEAN, original names in the series data.

    // 0. PLANNING (Blue)
    {
      name: "Planning",
      data: [
        { x: "Project Assessment", y: [1, 3] },
        { x: "Feasibility Check", y: [2, 4] },
      ],
    },
    // 1. DESIGN (Ochre)
    {
      name: "Design",
      data: [
        { x: "Wireframe", y: [3, 5] },
        { x: "Mock-up + Review", y: [4, 6] },
      ],
    },
    // 2. DEVELOPMENT (Orange)
    {
      name: "Development",
      data: [
        { x: "Technical Stack Research", y: [4, 7] },
        { x: "Pages Development", y: [5, 7] },
        { x: "Login/Signup Feature", y: [6, 9] },
        { x: "Combining Pages & Login", y: [4, 9] },
      ],
    },
    // 3. LAUNCH (Green)
    {
      name: "Launch",
      data: [
        { x: "Review + Refine", y: [7, 8] },
        { x: "Packaging Source File", y: [7, 9] },
        { x: "Lauch App", y: [8, 9] },
      ],
    },
  ];

  //==================================================================
  // APEXCHART OPTIONS OBJECT
  //==================================================================
  const options = {
    series: series,
    chart: {
      type: "rangeBar",
      height: 600,
      fontFamily: "'Inter', sans-serif",
      toolbar: {
        show: false,
      },
    },
    title: {
      text: "Gantt Chart for App",
      align: "center",
      style: {
        fontSize: "20px",
        fontWeight: 600,
        color: "#333",
      },
    },
    colors: ["#008FFB", "#FEB019", "#FF4560", "#00E396"],
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 0,
        barHeight: "70%",
      },
    },
    //----------------------------------------------------------------
    // Y-AXIS (THE CATEGORICAL AXIS)
    //----------------------------------------------------------------
    yaxis: {
      // Use the clean, original categories
      categories: rawCategories,
      labels: {
        // ===================
        // THE CRITICAL FIX:
        // We MUST tell ApexCharts to render the HTML we return
        // from the formatter.
        // ===================
        useHtml: true,

        // ===================
        // This formatter returns a string of HTML.
        // Because useHtml is true, the chart will render it.
        // ===================
        formatter: (value) => {
          // Guard clause for safety
          if (typeof value !== "string") {
            return "";
          }

          if (groupHeaders.includes(value)) {
            // This is a swimlane header. Make it bold.
            return `<div style="font-weight: 600; font-size: 13px; color: #000; text-align: left; padding: 0 5px;">${value}</div>`;
          } else {
            // This is a task. Indent it with padding.
            return `<div style="padding-left: 20px; font-size: 13px; color: #333; text-align: left; padding: 0 5px;">${value}</div>`;
          }
        },
        align: "left",
        minWidth: 200,
        maxWidth: 200,
        // We MUST remove the style object, as it conflicts
        // with the 'useHtml: true' formatter.
      },
    },
    //----------------------------------------------------------------
    // X-AXIS (THE NUMERIC AXIS)
    //----------------------------------------------------------------
    xaxis: {
      position: "top",
      type: "numeric",
      min: 1,
      max: 9,
      tickAmount: 8,
      labels: {
        formatter: (value) => {
          if (value % 1 === 0) {
            return "W" + value;
          }
          return "";
        },
        style: {
          fontSize: "12px",
          fontWeight: 500,
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    //----------------------------------------------------------------
    // GRID & LEGEND
    //----------------------------------------------------------------
    grid: {
      row: {
        // Assign our pre-calculated row colors
        colors: rowColors,
      },
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: false,
        },
      },
      padding: {
        top: 0,
        // We set left padding to 0 and control the label
        // position entirely with the minWidth/maxWidth on the yaxis.
        left: 0,
      },
    },
    legend: {
      show: false,
    },
    tooltip: {
      x: {
        formatter: (val, opts = {}) => {
          const { w, dataPointIndex, seriesIndex } = opts;

          // Guard clause to prevent crash
          if (
            w === undefined ||
            dataPointIndex === undefined ||
            seriesIndex === undefined
          ) {
            return val;
          }

          const start = w.config.series[seriesIndex].data[dataPointIndex].y[0];
          const end =
            w.config.series[seriesIndex].data[dataPointIndex].y[1] - 1;

          if (start === end) {
            return `Week ${start}`;
          }
          return `Week ${start} - ${end}`;
        },
      },
      y: {
        title: {
          formatter: (seriesName, opts) => {
            // Get the clean category name from the main y-axis config
            const categoryName =
              opts.w.config.yaxis[0].categories[opts.dataPointIndex];
            return categoryName + ":"; // e.g., "Project Assessment:"
          },
        },
      },
    },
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
