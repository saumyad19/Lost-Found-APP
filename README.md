# Lost & Found Item Management System

A premium, full-stack web application designed for campus or organizational use to report, manage, and find lost items.

## 🚀 Features

- **"Minimal Luxury" UI**: Built with a sleek, dark-mode first design philosophy inspired by Apple and Linear.
- **JWT Authentication**: Secure user registration and login flows.
- **Item Reporting**: Easily add items as "Lost" or "Found" with location and contact information.
- **Search & Filtering**: Real-time searching and categorization to easily track items.
- **Owner Permissions**: Users can only edit or delete the items they have reported.
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices with a custom sidebar/panel architecture.

## 🏗️ Project Structure

The project uses a monorepo-style structure separating the frontend and backend.

```text
lostAndFoundItemManagement/
├── backend/                  # Node.js + Express + MongoDB backend
│   ├── models/               # Mongoose schemas (User, Item)
│   ├── routes/               # API endpoints (auth, items)
│   ├── middleware/           # JWT auth verification
│   ├── server.js             # Main entry point & DB connection
│   ├── .env                  # Environment variables (not tracked in git)
│   └── package.json          # Backend dependencies
│
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/       # Reusable UI components (Navbar, ItemCard, etc.)
│   │   ├── pages/            # Page layouts (AuthPage, Dashboard)
│   │   ├── utils/            # Axios API configuration
│   │   ├── App.jsx           # React Router setup
│   │   ├── main.jsx          # React DOM render
│   │   └── index.css         # Global minimal luxury CSS tokens
│   ├── package.json          # Frontend dependencies
│   └── vite.config.js        # Vite build configuration
│
├── POSTMAN_API_TESTING_STEPS.md # Complete API documentation
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation
```

## 💻 Tech Stack

**Frontend:**
- React (Vite)
- React Router DOM (Navigation)
- Axios (HTTP requests)
- Lucide React (Icons)
- Vanilla CSS (Custom Design System)

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Tokens (JWT)
- Bcrypt.js (Password Hashing)

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd lostAndFoundItemManagement
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```
   - Create a `.env` file in the `backend/` directory:
     ```env
     PORT=5000
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_secret_key
     ```
   - Start the backend server:
     ```bash
     npm run dev
     ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   ```
   - Start the frontend server:
     ```bash
     npm run dev
     ```

## 🎨 UI/UX Design System
The frontend avoids heavy CSS frameworks, relying instead on a highly customized, token-based Vanilla CSS approach.
- **Typography:** Inter (Primary), JetBrains Mono (Code/Dates)
- **Palette:** Dark mode primary (`#0A0A0A`) with subtle borders and accented text.
- **Components:** Custom Segmented Controls, Toast Notifications, and Side Panels replace standard browser alerts and modals.

---
*Built as a high-end Full-Stack MERN application.*
