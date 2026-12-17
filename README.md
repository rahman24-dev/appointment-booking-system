```Appointment Booking System```

A full-stack Appointment Booking System built with React, Redux Toolkit, Bootstrap, Node.js, Express 5, GraphQL (Apollo Server), MySQL, and Sequelize ORM.

```Tech Stack```

Frontend:

-React.js (Vite)
-Redux Toolkit (createAsyncThunk & slices)
-React Router DOM
-Bootstrap 5

Backend:

-Node.js & Express.js (v5)
-Apollo Server (@as-integrations/express5) & GraphQL
-MySQL & Sequelize ORM
-dotenv & cors

```Features```

-Dashboard View: Summary cards for Total Customers, Total Staff, Pending Appointments, and Completed Appointments, plus a list of upcoming (Pending / Confirmed) appointments.

-Customer Management: Add, view, edit, delete, and search customers by name or email. (Mandatory: Name, Email, Phone; Optional: Address)

-Staff Management: Add, view, edit, delete, and search staff members by name or email. (Mandatory: Name, Email, Phone, Role)

-Appointment Management: Create, view, edit, cancel, and delete appointments with customer/staff assignment, status updates (Pending, Confirmed, Completed, Cancelled), search by title or customer name, status filter, and date filter.

-Interactive Calendar Integration: Custom monthly calendar grid and clickable time slot selector with a live date/time preview inside the appointment form.

```Project Structure```

appointment-booking-system/
├── backend/
│   ├── config/db.js          # MySQL & Sequelize connection
│   ├── graphql/
│   │   ├── typeDefs.js       # GraphQL schema (Types, Queries, Mutations)
│   │   └── resolvers.js      # Database logic & Sequelize operations
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Staff.js
│   │   ├── Appointment.js
│   │   └── index.js          # Sequelize associations (foreign keys)
│   └── server.js             # Express 5 + Apollo Server entry point
└── frontend/
    └── src/
        ├── api/graphqlClient.js
        ├── components/Layout.jsx
        ├── pages/
        │   ├── Dashboard.jsx
        │   ├── Customers.jsx
        │   ├── Staff.jsx
        │   └── Appointments.jsx
        ├── store/
        │   ├── store.js
        │   ├── customerSlice.js
        │   ├── staffSlice.js
        │   └── appointmentSlice.js
        ├── App.jsx
        └── main.jsx


````Getting Started````

1. Prerequisites

Node.js (v18+ recommended)

MySQL Server

2. Create the MySQL Database

Open MySQL Workbench:

CREATE DATABASE appointment_db;


3. Backend Setup

cd backend
npm install


Create a .env file inside backend/ with your MySQL credentials:

DB_NAME=appointment_db
DB_USER=root
DB_PASS=your_mysql_password
DB_HOST=localhost
PORT=5000


Start the backend server (Sequelize will automatically sync the tables on startup):

npm nodemon server.js

The GraphQL API and Apollo Sandbox will be available at:
http://localhost:5000/graphql

4. Frontend Setup

Open a new terminal window:

cd frontend
npm install
npm run dev


Open http://localhost:5173 in your browser to use the application.

