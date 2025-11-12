// 1. Import ApexCharts (this only works because we used 'npm install')
import ApexCharts from "apexcharts";

// 2. Define the Chart Options
// This is a "Timeline" or "RangeBar" chart, which is how ApexCharts does Gantts
const options = {
  // The 'series' is your project data
  series: [
    {
      name: "Project Team",
      data: [
        {
          x: "Phase 1: Discovery",
          y: [
            new Date("2025-11-01").getTime(), // Start Date
            new Date("2025-11-15").getTime(), // End Date
          ],
        },
        {
          x: "Phase 2: Design",
          y: [
            new Date("2025-11-14").getTime(),
            new Date("2025-11-28").getTime(),
          ],
        },
        {
          x: "Phase 3: Development",
          y: [
            new Date("2025-11-25").getTime(),
            new Date("2025-12-20").getTime(),
          ],
        },
        {
          x: "Phase 4: C-Suite Review",
          y: [
            new Date("2025-12-21").getTime(),
            new Date("2025-12-30").getTime(),
          ],
        },
      ],
    },
  ],
  // This is the C-suite formatting
  chart: {
    type: "rangeBar", // This creates the Gantt/Timeline chart
    height: 350,
    fontFamily: "Helvetica, Arial, sans-serif",
    toolbar: {
      show: true, // Show zoom/pan tools
    },
  },
  plotOptions: {
    bar: {
      horizontal: true, // This makes it a horizontal Gantt
      barHeight: "70%",
      borderRadius: 4, // Sharp, modern rounded corners
      distributed: true, // Gives each bar a different color
    },
  },
  xaxis: {
    type: "datetime", // Use datetime for timelines
    labels: {
      style: {
        fontSize: "12px",
        fontWeight: 600,
        colors: "#333", // Easy-to-read dark text
      },
    },
  },
  yaxis: {
    labels: {
      style: {
        fontSize: "14px",
        fontWeight: 600,
        colors: "#333",
      },
    },
  },
  title: {
    text: "C-Suite Ready Project Timeline",
    align: "left",
    style: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#263238",
    },
  },
  grid: {
    borderColor: "#e0e0e0", // Light grid lines for a clean look
    row: {
      colors: ["#f9f9f9", "transparent"], // Subtle zebra striping
      opacity: 0.5,
    },
  },
  tooltip: {
    x: {
      format: "dd MMM yyyy", // Clean date format on hover
    },
  },
};

// 3. Render the Chart
// Find the <div id="chart">...</div> in your HTML
const chartElement = document.querySelector("#chart");

// Create the chart instance
const chart = new ApexCharts(chartElement, options);

// And render it!
chart.render();
// 1. Import ApexCharts (this only works because we used 'npm install')
import ApexCharts from "apexcharts";

// 2. Define the Chart Options
// This is a "Timeline" or "RangeBar" chart, which is how ApexCharts does Gantts
const options = {
  // The 'series' is your project data
  series: [
    {
      name: "Project Team",
      data: [
        {
          x: "Phase 1: Discovery",
          y: [
            new Date("2025-11-01").getTime(), // Start Date
            new Date("2025-11-15").getTime(), // End Date
          ],
        },
        {
          x: "Phase 2: Design",
          y: [
            new Date("2025-11-14").getTime(),
            new Date("2025-11-28").getTime(),
          ],
        },
        {
          x: "Phase 3: Development",
          y: [
            new Date("2025-11-25").getTime(),
            new Date("2025-12-20").getTime(),
          ],
        },
        {
          x: "Phase 4: C-Suite Review",
          y: [
            new Date("2025-12-21").getTime(),
            new Date("2025-12-30").getTime(),
          ],
        },
      ],
    },
  ],
  // This is the C-suite formatting
  chart: {
    type: "rangeBar", // This creates the Gantt/Timeline chart
    height: 350,
    fontFamily: "Helvetica, Arial, sans-serif",
    toolbar: {
      show: true, // Show zoom/pan tools
    },
  },
  plotOptions: {
    bar: {
      horizontal: true, // This makes it a horizontal Gantt
      barHeight: "70%",
      borderRadius: 4, // Sharp, modern rounded corners
      distributed: true, // Gives each bar a different color
    },
  },
  xaxis: {
    type: "datetime", // Use datetime for timelines
    labels: {
      style: {
        fontSize: "12px",
        fontWeight: 600,
        colors: "#333", // Easy-to-read dark text
      },
    },
  },
  yaxis: {
    labels: {
      style: {
        fontSize: "14px",
        fontWeight: 600,
        colors: "#333",
      },
    },
  },
  title: {
    text: "C-Suite Ready Project Timeline",
    align: "left",
    style: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#263238",
    },
  },
  grid: {
    borderColor: "#e0e0e0", // Light grid lines for a clean look
    row: {
      colors: ["#f9f9f9", "transparent"], // Subtle zebra striping
      opacity: 0.5,
    },
  },
  tooltip: {
    x: {
      format: "dd MMM yyyy", // Clean date format on hover
    },
  },
};

// 3. Render the Chart
// Find the <div id="chart">...</div> in your HTML
const chartElement = document.querySelector("#chart");

// Create the chart instance
const chart = new ApexCharts(chartElement, options);

// And render it!
chart.render();
