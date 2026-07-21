# 🍽️ Restaurant Menu Normalizer

A full-stack web application that allows users to upload restaurant menu CSV files, normalize the menu data into a consistent structure, and manage uploaded menus through a clean dashboard.

---

## 📌 Features

- Upload restaurant menus as CSV files
- Parse CSV data automatically
- Normalize menu items into a consistent format
- Store menu data in MongoDB Atlas
- View upload history
- View original and normalized menu details
- Delete uploaded menus
- Responsive and user-friendly interface

---

## 🛠️ Tech Stack

### Frontend

- React
- React Router
- Axios
- CSS

### Backend

- Node.js
- Express.js
- Multer
- csv-parser
- Mongoose

### Database

- MongoDB Atlas

### AI

- Anthropic Claude SDK (integration included)
- Local normalization fallback (used when Claude API is unavailable)

---

## 📂 Project Structure

```text
Restaurant-Menu-Normalizer/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── app.js
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   └── App.jsx
│
└── README.md
```

---

## 🏗️ System Architecture

```text
React Frontend
       │
       ▼
Axios API Requests
       │
       ▼
Express.js Backend
       │
 ┌─────┴──────────┐
 ▼                ▼
CSV Parser   Menu Normalizer
       │
       ▼
MongoDB Atlas
```

---

## 🚀 Installation

### Clone the repository

```bash
git clone <repository-url>
```

### Backend

```bash
cd backend

npm install

npm run dev
```

### Frontend

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the **backend** folder.

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

ANTHROPIC_API_KEY=your_anthropic_api_key
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/menus | API Status |
| POST | /api/menus/upload | Upload CSV |
| GET | /api/menus/all | Get all menus |
| GET | /api/menus/:id | Get menu by ID |
| DELETE | /api/menus/:id | Delete menu |

---

## 📷 Screenshots

### Home

![Homepage](image.png)

### Upload

![Upload Page](image-1.png)

### History

![History Page](image-2.png)

### Menu Details

![Menu Details](image-3.png)

---

## 🔮 Future Improvements

- AI-powered normalization using Claude API
- Search and filtering
- Edit uploaded menus
- Export normalized menu as JSON/CSV
- User authentication
- Drag-and-drop CSV upload

---

## 👨‍💻 Author

**Deepanjan Das**

- MCA Graduate
- Full Stack Developer
- UI/UX Designer