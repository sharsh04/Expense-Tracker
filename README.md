# Full-Stack Expense Tracker (MERN)

A comprehensive financial management dashboard built with the MERN stack. This application allows users to track their daily expenses, visualize spending trends, and manage monthly budgets with localized currency support (₹).

##  Key Features

- **Dynamic Budget Tracker:** Set a monthly spending limit and monitor progress with a color-coded bar (Emerald/Amber/Red) that resets every 1st of the month.
- **Data Visualization:** - **Cash Flow Trend:** Line chart showing weekly Income vs. Expense patterns.
  - **Spending Breakdown:** Pie chart categorizing expenses for better financial insights.
- **INR Localization:** All currency values are formatted for the Indian Numbering System (e.g., ₹1,00,000).
- **Secure Authentication:** JWT-based login and registration with Bcrypt password hashing.
- **Responsive Design:** Fully mobile-responsive UI built with Tailwind CSS and Lucide Icons.

## Tech Stack

- **Frontend:** React.js, Tailwind CSS, Chart.js, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)
- **State Management:** React Context API

##  Project Structure

```text
├── backend/            # Express server, MongoDB models, and Auth logic
├── frontend/           # React application, Tailwind styles, and Charts
└── README.md           # Documentation