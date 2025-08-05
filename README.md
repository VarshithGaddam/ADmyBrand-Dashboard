# ADmyBRAND Insights Dashboard

## Project Description

This is a modern, responsive analytics dashboard built with React and Tailwind CSS. It provides real-time marketing insights and performance metrics through interactive charts, dynamic metric cards, and a feature-rich data table. The dashboard supports dark mode, data filtering, sorting, pagination, column visibility toggling, and data export functionalities.

## Features

*   **Modern UI/UX**: Clean and intuitive design with consistent colors, typography, and spacing.
*   **Smooth Animations**: Micro-interactions, hover effects, and loading states for a dynamic feel.
*   **Dark Mode**: Toggle between light and dark themes for enhanced user comfort.
*   **Metric Cards**: Displays key performance indicators (KPIs) like Total Revenue, Active Users, Conversions, and Growth Rate with current values, changes, and modern icons.
*   **Interactive Charts**: Visualizes data trends with Line, Bar, and Doughnut charts using Chart.js.
*   **Dynamic Data Table**: Shows detailed campaign performance data with:
    *   **Search/Filtering**: Filter data by any column.
    *   **Sorting**: Sort data by clicking on column headers.
    *   **Pagination**: Navigate through large datasets.
    *   **Column Visibility Toggle**: Show or hide specific columns.
    *   **Data Export**: Export table data to CSV and PDF formats.
*   **Mock Data Integration**: Uses generated mock data for demonstration purposes, easily swappable with real API data.
*   **Error Handling**: Graceful error display using React Error Boundaries.

## Technologies Used

*   **Frontend Framework**: React.js (v18.2.0)
*   **Build Tool**: Create React App (react-scripts v5.0.1)
*   **Styling**: Tailwind CSS (v3.x), PostCSS, Autoprefixer
*   **Charting Library**: Chart.js (v4.x)
*   **PDF Export**: html2pdf.js (v0.10.1)
*   **CSV Parsing/Export**: PapaParse (v5.x)
*   **Icons**: Lucide React (lucide-react)

## Setup and Installation

To get this project up and running on your local machine, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd admybrand-insights-dashboard
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

## Running the Development Server

To start the development server with live reloading:

```bash
npm start
```

This will typically open the application in your browser at `http://localhost:3000/`.

## Building for Production

To create an optimized production build of the application:

```bash
npm run build
```

The build artifacts will be generated in the `build/` directory.
