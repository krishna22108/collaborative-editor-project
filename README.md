# Real-Time Collaborative Document Editor

A cutting-edge application designed to facilitate simultaneous editing of shared documents by multiple users in real time. Built with NestJS, React, and Socket.io.

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- **Node.js**: Version 16.x or higher
- **NPM**: Version 7.x or higher
- **MongoDB**: A running MongoDB instance (Local or Atlas)

---

### 📂 Project Structure

```text
Realtime-collaborative-doc-editor/
├── backend-sever/   # NestJS Backend Application
└── frontend-app/    # React Frontend Application
```

---

### 🛠️ Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend-sever
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the `backend-sever` directory:
   ```env
   PORT=4000
   MONGO_USERNAME=your_username
   MONGO_PASSWORD=your_password
   JWT_SECRET=your_jwt_secret
   DATABASE_URL=mongodb+srv://your_connection_string
   ```
   *(Note: The project has been updated to use port 4000 for the backend to avoid conflicts with the frontend.)*

4. **Start the backend server**:
   ```bash
   npm run start:dev
   ```

---

### 🎨 Frontend Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the frontend application**:
   ```bash
   npm start
   ```
   The application will run on `http://localhost:3000` by default.

---

### 🧪 How to Test Real-Time Collaboration

1. **Open the Application**: Go to `http://localhost:3000` in your browser.
2. **Register/Login**: Create two different accounts or use the same one in different sessions.
3. **Open Multiple Windows**:
   - Open a browser tab and log in.
   - Open a **second tab** (or an Incognito window) and log in again.
4. **Select a Document**: Both users should open the same document from the dashboard.
5. **Start Editing**:
   - Type in the editor in Tab 1.
   - Observe the changes appearing **instantly** in Tab 2.
   - Type in Tab 2 and watch Tab 1 update.
6. **Real-Time Indicators**: You should see the cursor and text updates reflected in real-time across all connected clients.

---

### 🔑 Key Features

- **Real-Time Collaboration**: Powered by WebSockets (Socket.io).
- **Authentication**: Secure JWT-based login and registration.
- **Document Management**: Create, view, and delete documents.
- **Responsive UI**: Styled with TailwindCSS and Reactstrap.

---

### 🛠️ Troubleshooting

- **Database Connection**: Ensure your `DATABASE_URL` in `.env` is correct and accessible. If you see `ECONNREFUSED`, check your MongoDB service status.
- **Port Conflict**: If port 3000 or 4000 is taken, update the `.env` (backend) and the API URLs in the frontend components.
