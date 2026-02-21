TourBot - Your AI Travel Assistant 🤖✈️

TourBot is an intelligent travel booking assistant powered by Google's Gemini AI. It provides a conversational interface for users to book travel tickets seamlessly through natural language interaction.

Key Features 🌟

- AI-Powered Chat Interface: Engage with Kai, your personal AI travel assistant
- Smart Ticket Booking: Automatically handles train and flight bookings based on user preferences
- Intelligent Route Planning: Suggests appropriate travel modes based on destinations (domestic/international)
- Real-time Ticket Management: View, track, and cancel bookings through a user-friendly interface
- Secure Authentication: Firebase-based user authentication and data management
- Responsive Design: Beautiful, mobile-friendly interface with TailwindCSS

Folder Structure 📁

TourBot/
├── public/
│   ├── index.html      # Main HTML file with UI components
│   ├── script.js       # Client-side JavaScript with Firebase integration
│   └── style.css       # Custom styling and animations
├── server.js           # Express server with Gemini AI integration
├── package.json        # Project dependencies and scripts
└── serviceAccountKey.json  # Firebase service account credentials

Installation and Setup 🚀

1. Clone the repository:

git clone https://github.com/HarshBotre/TourBot.git
cd TourBot

2. Install dependencies:

npm install

3. Set up environment variables:
Create a .env file in the root directory with:
env
GEMINI_API_KEY=your_gemini_api_key
PORT=3000

4. Configure Firebase:
   - Create a Firebase project
   - Download your `serviceAccountKey.json`
   - Update Firebase config in `script.js`

5. Start the server:
bash
npm start


Usage 💡

1. Open `http://localhost:3000` in your browser
2. Sign up or log in to your account
3. Start chatting with Kai to book your travel
4. View your bookings in the "My Account" section

API Endpoints 🔌

POST /api/chat
- Purpose: Handle chat interactions with the AI
- Request Body:
  json
  {
    "userId": "string",
    "messages": [
      {
        "role": "user|model",
        "parts": [{"text": "string"}]
      }
    ]
  }
  
- Response: AI-generated response or ticket booking confirmation

Technologies Used 🛠️

Frontend:
  - HTML5, CSS3, JavaScript (ES6+)
  - TailwindCSS for styling
  - FontAwesome for icons
  - Firebase Client SDK

Backend:
  - Node.js
  - Express.js
  - Google Gemini AI API
  - Firebase Admin SDK

Database & Authentication:
  - Firebase Authentication
  - Cloud Firestore

Environment Variables 🔐

| Variable       | Description                 |
|----------------|-----------------------------|
| GEMINI_API_KEY | Google Gemini AI API Key    |
| PORT           | Server port (default: 3000) |

Contributing 🤝

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

License 📝

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

---

Made with ❤️ by Harsh Botre
