const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:4200', 'http://127.0.0.1:4200', 'http://localhost:5000'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory messages store or file log
const MESSAGES_FILE = path.join(__dirname, 'messages.json');
const getMessages = () => {
  if (fs.existsSync(MESSAGES_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
    } catch (e) {
      return [];
    }
  }
  return [];
};

const saveMessage = (msg) => {
  const list = getMessages();
  list.push(msg);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(list, null, 2), 'utf8');
};

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    service: 'Samruddhi Patil Developer Portfolio Backend (Node.js)'
  });
});

// Contact Form API
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message, service } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Please provide name, email, and message.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.'
    });
  }

  const newEntry = {
    id: 'msg_' + Date.now(),
    name: name.trim(),
    email: email.trim(),
    subject: (subject || 'Portfolio Inquiry').trim(),
    service: service || 'General Inquiry',
    message: message.trim(),
    receivedAt: new Date().toISOString()
  };

  saveMessage(newEntry);
  console.log('📨 New contact message received from:', newEntry.name, `<${newEntry.email}>`);

  return res.status(200).json({
    success: true,
    message: `Thank you, ${newEntry.name}! Your message has been received. I will get back to you shortly.`,
    data: {
      id: newEntry.id,
      receivedAt: newEntry.receivedAt
    }
  });
});

// Serve frontend static build if built
const frontendDistPath = path.join(__dirname, '../frontend/dist/frontend/browser');
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Node.js Portfolio Server running on http://localhost:${PORT}`);
  console.log(`📡 Contact API: http://localhost:${PORT}/api/contact`);
  console.log(`🩺 Health API: http://localhost:${PORT}/api/health`);
});
