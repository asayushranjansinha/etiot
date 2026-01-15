# etiot - BPCL Pipeline Management Dashboard

A high-fidelity project template for Enterprise IoT and Pipeline Management, built with **React (Vite)**, **TypeScript**, and **Tailwind CSS v4**. This dashboard is designed for O&M (Operations & Maintenance) engineers to manage patrols, route inspections, and anomaly reporting.

## 🚀 Technology Stack

- **Core**: [React 19](https://react.dev/), [Vite 7](https://vite.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/), [Vanilla CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **Navigation**: [React Router 7](https://reactrouter.com/)
- **Maps**: [@arcgis/core](https://developers.arcgis.com/javascript/latest/) (ArcGIS Maps SDK)
- **Tables**: [@tanstack/react-table](https://tanstack.com/table/latest) (Shadcn UI Table)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Mocking**: Custom Axios-based mock API layers

## 📁 Project Structure

```text
src/
├── api/             # Mock API data and service layers
├── app/             # Application entry, styles, and layouts
│   ├── layouts/     # Main layouts (AppLayout)
│   └── providers/   # Global context providers
├── components/      # Reusable UI components
│   ├── common/      # Generic data tables, headers
│   ├── map/         # ArcGIS Map integrations
│   ├── navigation/  # Sidebar and header components
│   └── ui/          # Low-level Shadcn UI components
├── config/          # Navigation and routing configurations
├── features/        # Business logic organized by feature (BPCL)
├── hooks/           # Typed Redux and React hooks
├── lib/             # Utility functions (Tailwind merge, etc.)
├── store/           # Redux store configuration and slices
├── types/           # Global TypeScript interfaces
└── index.css        # Global styles and CSS variables
```

## 🛠️ Features

### 1. Enterprise Navigation

- **Role-based Sidebar**: Dynamic menu items supporting collapsing states and active routing.
- **Dynamic Breadcrumbs**: Automatically generated breadcrumbs based on route configuration.
- **Gas Utility Branding**: Customized theme for BPCL/GAS enterprise standards.

### 2. Patrol Management

- **Live vs. Completed Tabs**: Segmented view of patrols with status counts.
- **High-Fidelity Tables**: Custom multi-line cells for detailed technician and area information.
- **Server-side Mocking**: Simulated pagination and filtering support.

### 3. Route Completion Reports

- **ArcGIS Integration**: Interactive map views for route visualization.
- **Anomaly Reporting**: Detailed logging for leaks, excavations, and custom incidents.
- **Media Upload Previews**: Mock support for report file management.
- **Vertical Timelines**: Progress tracking through route checkpoints.

## 🛠️ Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or pnpm

### Installation

1. Clone or download the template.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 🎨 Design System

The project uses a custom enterprise blue theme defined in `src/index.css`. It features:

- **Zero Border Radius**: Clean, sharp enterprise look.
- **Blue Palette**: Specific `#1556B8` brand blue.
- **Rich Aesthetics**: Vibrant gradients, micro-animations, and glassmorphism touches.

## 📄 License

Privately held by USER. Code structure follows industry-standard modular architecture.
