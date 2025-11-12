// 1. Import ApexCharts
import ApexCharts from "apexcharts";

// 2. This function contains all your chart code
function setupChart() {
  //==================================================================
  // DATA & CONFIGURATION FOR "gantt template.png"
  //==================================================================

  const groupHeaders = ["PLANNING", "DESIGN", "DEVELOPMENT", "LAUNCH"];

  // This is the raw list of labels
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
  // This code handles the Y-axis label indentation
  // We are now using 6 spaces for a more obvious indent
  const yAxisCategories = rawCategories.map((cat) => {
    if (groupHeaders.includes(cat)) {
      return cat; // It's a swimlane, no indent
    }
    return "      " + cat; // It's a task, add 6 spaces for indentation
  });
  // ===================

  // ==========================================================
  // LOGIC FOR SWIMLANE BACKGROUNDS
  // ==========================================================
  // Using White and a visible Gray
  const swimlaneColors = ["#FFFFFF", "#E5E7EB"]; // Alternating White and Light Gray
  let currentColorIndex = -1;
  let lastColor = swimlaneColors[1];

  const gridRowColors = yAxisCategories.map((cat) => {
    const categoryName = cat.trim();
    if (groupHeaders.includes(categoryName)) {
      // This is a new swimlane header, swap to the next color
      currentColorIndex = (currentColorIndex + 1) % swimlaneColors.length;
      lastColor = swimlaneColors[currentColorIndex];
    }
    // Return the current swimlane's color (either for the header or its tasks)
    return lastColor;
  });
  // =================== END LOGIC ========================

  const series = [
    // 0. PLANNING (Blue)
    {
      name: "Planning",
      data: [
        // UPDATED with 6-space indent
        { x: "      Project Assessment", y: [1, 3] },
        { x: "      Feasibility Check", y: [2, 4] },
      ],
    },
    // 1. DESIGN (Ochre)
    {
      name: "Design",
      data: [
        // UPDATED with 6-space indent
        { x: "      Wireframe", y: [3, 5] },
        { x: "      Mock-up + Review", y: [4, 6] },
      ],
    },
    // 2. DEVELOPMENT (Orange)
    {
      name: "Development",
      data: [
        // UPDATED with 6-space indent
        { x: "      Technical Stack Research", y: [4, 7] },
        { x: "      Pages Development", y: [5, 7] },
        { x: "      Login/Signup Feature", y: [6, 9] },
        { x: "      Combining Pages & Login", y: [4, 9] },
      ],
    },
    // 3. LAUNCH (Green)
    {
      name: "Launch",
      data: [
        // UPDATED with 6-space indent
        { x: "      Review + Refine", y: [7, 8] },
        { x: "      Packaging Source File", y: [7, 9] },
        { x: "      Lauch App", y: [8, 9] },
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
      // Use our 6-space indented list
      categories: yAxisCategories,
      labels: {
        style: {
          colors: yAxisCategories.map((cat) => {
            return groupHeaders.includes(cat.trim()) ? "#000" : "#333";
          }),
          // UPDATED to 700 for "bolder"
          fontWeight: yAxisCategories.map((cat) => {
            return groupHeaders.includes(cat.trim()) ? 700 : 400; // 700=Bold, 400=Regular
          }),
          fontSize: "13px",
        },
        align: "left",
        minWidth: 200,
        maxWidth: 200,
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
        // Use our new dynamically generated color array
        colors: gridRowColors,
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
        left: 20,
      },
    },
    legend: {
      show: false,
    },
    tooltip: {
      x: {
        formatter: (val, { w, dataPointIndex, seriesIndex }) => {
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
          formatter: () => "",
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
