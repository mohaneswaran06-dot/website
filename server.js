const express = require('express');
const axios = require('axios');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Google Sheets URL for saving registration data
// const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbw-X5VSreXOtPWzT5Q_VHg3WFG0L788BTQznf83uCn7XVu3EBz26XPDEgTXDiFP_-Xm/exec';

// TEST MODE - Uncomment to test without Google Sheets (for development)
// const TEST_MODE = true;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage for duplicate email checking (since we can't query Google Sheets)
const registeredEmails = new Set();

// Function to generate unique registration ID
function generateRegistrationId() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `MECHFIL-${timestamp}-${random}`.toUpperCase();
}

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'MECHFIL 2026 Registration API - Google Sheets Integration' });
});

// Registration endpoint - saves to Google Sheets
app.post('/api/register', async (req, res) => {
  try {
    const {
      fullName,
      department,
      email,
      phone,
      year,
      event,
      teamMembers,
      message
    } = req.body;

    // Validate required fields
    if (!fullName || !department || !email || !phone || !year || !event) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be filled'
      });
    }

    // Check if email already exists (in-memory check)
    if (registeredEmails.has(email.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: 'This email is already registered'
      });
    }

    // Generate unique registration ID
    const registrationId = generateRegistrationId();

    // Prepare data for Google Sheets
    const registrationData = {
      registrationId,
      fullName,
      department,
      email: email.toLowerCase(),
      phone,
      year,
      event,
      teamMembers: teamMembers || '',
      message: message || '',
      registrationDate: new Date().toISOString(),
      status: 'pending'
    };

    // Send data to Google Sheets
    const response = await axios.post(GOOGLE_SHEETS_URL, registrationData, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Add email to registered set
    registeredEmails.add(email.toLowerCase());

    console.log('✅ Registration saved to Google Sheets:', fullName, '-', event);

    res.status(201).json({
      success: true,
      message: `Registration successful! Your Registration ID: ${registrationId}`,
      registrationId: registrationId,
      registrationData: registrationData
    });

  } catch (error) {
    console.error('❌ Registration error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.'
    });
  }
});

// Get registered emails (for checking duplicates)
app.get('/api/registered-emails', (req, res) => {
  res.json({
    success: true,
    emails: Array.from(registeredEmails)
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 MECHFIL 2026 Server running on port ${PORT}`);
  console.log(`📊 Google Sheets Integration Active`);
  console.log(`📱 API endpoints:`);
  console.log(`   POST /api/register - Register for events (saves to Google Sheets)`);
  console.log(`   GET  /api/registered-emails - Check registered emails`);
});
