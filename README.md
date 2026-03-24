# SmartEdu - Educational Management System

## Problem Statement

Traditional educational institutions often rely on fragmented systems, paperwork, and manual processes to manage student records, teacher assignments, course materials, and daily administrative tasks. This lack of integration leads to inefficiencies, data silos, communication gaps, and an increased administrative burden on staff. Consequently, it creates a disconnected experience that detracts from the core mission of delivering quality education. 

There is a growing need for a centralized, scalable, and intuitive platform that seamlessly connects administrators, teachers, and students. A unified system can streamline institutional operations, provide actionable insights through data, and foster a more engaging and organized learning environment.

---

## Frontend Phase

This repository contains the **Frontend Phase** of the SmartEdu project. It represents the user-facing interface of the platform, focusing on delivering a highly responsive, performant, and intuitive experience tailored to different user roles within an educational institution.

### Key Highlights & Features

1. **Role-Based Interfaces & Dashboards**
   The application architecture routes users to dedicated, purpose-built dashboards based on their roles, ensuring they only interact with tools relevant to their responsibilities:
   - **Administrators:** Access to system-wide settings, user management (students, teachers, staff), and high-level platform analytics.
   - **Teachers:** Tools for course management, tracking student progress, grading, and organizing class materials.
   - **Students:** A streamlined view of their enrolled courses, assignments, grades, and schedules.

2. **Modern Technology Stack**
   - **React (v19):** Built using the latest progressive features of React for robust state management and component lifecycle handling.
   - **Vite:** Handled via Vite for lightning-fast hot module replacement (HMR) during development and highly optimized production builds.
   - **Tailwind CSS:** Fully customized, utility-first styling to guarantee a clean, systematic, and fully responsive design language across all devices.
   - **Recharts:** Integrated to provide engaging and interactive data visualization (e.g., student performance trends, system usage statistics) directly on the dashboards.
   - **Lucide React:** A comprehensive suite of beautiful, scalable vector icons to enhance the UI/UX.

3. **Component-Driven Architecture**
   The codebase follows strict modularity. UI elements like Sidebars, Navbars, Data Tables, and Stat Cards are abstracted into reusable components. This approach ensures visual consistency and significantly reduces development time for future features.

### Running the Project Locally

To run the frontend of the SmartEdu project on your local machine:

1. Ensure you have [Node.js](https://nodejs.org/) installed.
2. Clone the repository and navigate into the project directory:
   ```bash
   git clone https://github.com/ssinega/SmartEdu.git
   cd SmartEdu
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to the local URL provided in your terminal (typically `http://localhost:5173`).
