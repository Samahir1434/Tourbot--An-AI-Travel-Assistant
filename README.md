# TourBot – AI Travel Booking Assistant 🤖✈️

TourBot is an **AI-powered travel assistant** that allows users to book train and flight tickets using **natural language conversations**.  
Powered by **Google Gemini AI**, TourBot provides an interactive chat-based interface for seamless travel planning and booking.

This project demonstrates real-world usage of **AI integration, backend APIs, authentication, and database management**.

---

## 🚀 Features

- 🤖 AI-powered conversational chat interface
- 🎫 Smart ticket booking for trains and flights
- 🌍 Automatic travel mode suggestion (domestic / international)
- 🔐 Secure user authentication using Firebase
- 📊 Real-time ticket management (view & cancel bookings)
- 📱 Responsive and user-friendly UI
- ⚡ Fast backend powered by Node.js and Express

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript (ES6+)
- Tailwind CSS
- Font Awesome
- Firebase Client SDK

### Backend
- Node.js
- Express.js
- Google Gemini AI API
- Firebase Admin SDK

### Database & Authentication
- Firebase Authentication
- Cloud Firestore

---

## 📂 Project Structure


TourBot/
├── public/
│ ├── index.html # Main UI
│ ├── script.js # Frontend logic & Firebase integration
│ └── style.css # Styling and animations
├── server.js # Express server & Gemini AI logic
├── package.json # Dependencies and scripts
├── .env # Environment variables
├── .gitignore # Ignored files
└── README.md # Project documentation


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/TourBot.git
cd TourBot
2️⃣ Install dependencies
npm install
3️⃣ Environment Variables

Create a .env file in the root directory:

GEMINI_API_KEY=your_gemini_api_key
PORT=3000
4️⃣ Firebase Setup

Create a Firebase project

Enable Authentication and Firestore

Download serviceAccountKey.json

Place it in the root directory

Configure Firebase credentials in the project

5️⃣ Start the server
npm start

Open your browser and visit:

http://localhost:3000
💡 Usage

Open the application in your browser

Sign up or log in

Start chatting with the AI assistant

Book train or flight tickets using natural language

View and manage bookings from your account

🔐 Environment Variables
Variable	Description
GEMINI_API_KEY	Google Gemini AI API key
PORT	Server port (default: 3000)
