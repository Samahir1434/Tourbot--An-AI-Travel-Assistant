const express = require('express');
const path = require('path');
const admin = require('firebase-admin');
require('dotenv').config();

// --- INITIALIZE APP & FIREBASE ADMIN ---
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

// --- HELPER FUNCTIONS ---
function extractTicketDetails(text) {
  try {
    const jsonStart = text.indexOf('{');
    const jsonEnd = text.lastIndexOf('}');
    if (jsonStart === -1 || jsonEnd === -1) return null;
    const jsonString = text.substring(jsonStart, jsonEnd + 1);
    const parsedJson = JSON.parse(jsonString);
    if (parsedJson.action === 'bookTicket' && parsedJson.details) {
      return parsedJson.details;
    }
    return null;
  } catch (error) {
    console.error("Error extracting or parsing JSON:", error);
    return null;
  }
}

function generateRandomTime(preference) {
  let hour;
  if (preference.toLowerCase().includes('morning')) {
    hour = Math.floor(Math.random() * 4) + 7; // 7 AM - 10 AM
  } else if (preference.toLowerCase().includes('afternoon')) {
    hour = Math.floor(Math.random() * 4) + 12; // 12 PM - 3 PM
  } else if (preference.toLowerCase().includes('evening')) {
    hour = Math.floor(Math.random() * 4) + 17; // 5 PM - 8 PM
  } else {
    hour = Math.floor(Math.random() * 5) + 20; // 8 PM - 12 AM
  }
  const minute = ['00', '15', '30', '45'][Math.floor(Math.random() * 4)];
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
  return `${displayHour}:${minute} ${ampm}`;
}

// --- AI CHAT ENDPOINT ---
app.post('/api/chat', async (req, res) => {
  const { userId, messages } = req.body;
  if (!userId) return res.status(401).json({ error: 'User not authenticated.' });

  const lastMessage = messages[messages.length - 1]?.parts?.[0]?.text?.toLowerCase() || "";

  // 🔹 If user confirms booking
  if (["confirm", "proceed", "proceed to payment", "yes", "okay"].some(p => lastMessage.includes(p))) {
    return res.json({
      reply: "Redirecting to payment page...",
      redirect: "/payment.html"
    });
  }

  const systemPrompt = `/**
  * Kai – Travel Agent Chatbot Rules
  * Goal: Collect SIX required details before booking a trip.
  * Required Details: source, destination, date, guests, departurePreference, transportMode.
  * Once all are collected, output ONLY JSON:
  * {
  *  "action": "bookTicket",
  *  "details": {
  *    "source": "...", "destination": "...", "date": "...", "guests": "...",
  *    "departurePreference": "...", "transportMode": "..."
  *  }
  * }
  */`;

  try {
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    const payload = {
      contents: [...messages],
      systemInstruction: { parts: [{ text: systemPrompt }] }
    };

    const apiResponse = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!apiResponse.ok) throw new Error(`API failed: ${await apiResponse.text()}`);
    const data = await apiResponse.json();

    const botResponseText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, something went wrong.";
    const ticketDetails = extractTicketDetails(botResponseText);

    if (ticketDetails) {
      const isInternational = !['india', 'nepal', 'bhutan', 'bangladesh', 'sri lanka', 'maldives'].some(
        country =>
          ticketDetails.destination.toLowerCase().includes(country) &&
          ticketDetails.source.toLowerCase().includes(country)
      );

      const userPref = ticketDetails.transportMode?.toLowerCase() || 'any';
      const travelType = (userPref === 'flight' || isInternational) ? 'flight' : 'train';
      const departureTime = generateRandomTime(ticketDetails.departurePreference);

      const journeyDetails = travelType === 'flight'
        ? {
            type: 'flight',
            flightNo: `${['AI', '6E', 'UK'][Math.floor(Math.random() * 3)]}${Math.floor(Math.random() * 900) + 100}`,
            terminal: `T${Math.floor(Math.random() * 3) + 1}`,
            departureTime,
            arrivalTime: generateRandomTime('any')
          }
        : {
            type: 'train',
            trainName: `${['Rajdhani', 'Shatabdi', 'Duronto'][Math.floor(Math.random() * 3)]} Express (${Math.floor(Math.random() * 90000) + 10000})`,
            pnr: `${Math.floor(Math.random() * 9000000000) + 1000000000}`,
            platform: `Platform ${Math.floor(Math.random() * 12) + 1}`,
            departureTime,
            arrivalTime: generateRandomTime('any')
          };

      const newTicket = {
        ...ticketDetails,
        ...journeyDetails,
        price: `₹${(Math.floor(Math.random() * 40) + 15) * 100}`,
        createdAt: new Date(),
        status: 'pending_payment',
        paid: false
      };

      const ticketRef = await db.collection('users').doc(userId).collection('tickets').add(newTicket);

      return res.json({
        reply: `Your ticket is ready! Please confirm your booking to proceed with payment.`,
        ticketId: ticketRef.id,
        paymentLink: '/payment.html'
      });
    } else {
      res.json({ reply: botResponseText });
    }
  } catch (err) {
    console.error('Chat API error:', err);
    res.status(500).json({ error: 'AI request failed.' });
  }
});

// --- PAYMENT ROUTES ---
app.post('/api/payment/start', async (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(401).json({ error: 'User not authenticated.' });

  try {
    const ticketRef = await db.collection('users').doc(userId).collection('tickets')
      .orderBy('createdAt', 'desc').limit(1).get();

    if (ticketRef.empty) return res.status(404).json({ error: 'No ticket found for payment.' });
    const ticketDoc = ticketRef.docs[0];
    const ticketData = ticketDoc.data();

    res.json({
      message: "Proceeding to payment...",
      ticketId: ticketDoc.id,
      amount: ticketData.price,
      source: ticketData.source,
      destination: ticketData.destination
    });
  } catch (err) {
    console.error("Payment start error:", err);
    res.status(500).json({ error: 'Failed to start payment.' });
  }
});

app.post('/api/payment/confirm', async (req, res) => {
  const { userId, ticketId, method, details } = req.body;
  if (!userId || !ticketId) return res.status(400).json({ error: 'Missing details.' });

  try {
    const ref = db.collection('users').doc(userId).collection('tickets').doc(ticketId);
    await ref.update({
      payment: { method, details, confirmedAt: new Date() },
      status: 'BOOKED',
      paid: true
    });
    res.json({ message: "✅ Payment successful! Your ticket is BOOKED." });
  } catch (err) {
    console.error("Payment confirm error:", err);
    res.status(500).json({ error: 'Payment failed.' });
  }
});

// --- FRONTEND ROUTE (fallback) ---
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- SERVER START ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
