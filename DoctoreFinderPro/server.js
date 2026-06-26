const express = require('express');
const path = require('path');
const bcrypt = require('bcryptjs');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-secret-key-12345';

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(SESSION_SECRET));
app.use(express.static(__dirname));


// API: Get current user profile
app.get('/api/me', (req, res) => {
  const userId = req.signedCookies.userId;
  const email = req.signedCookies.email;
  const name = req.signedCookies.name;
  
  if (userId) {
    return res.status(200).json({ loggedIn: true, user: { id: userId, email, name } });
  }
  
  return res.status(401).json({ loggedIn: false });
});

// API: Register a new user
app.post('/api/register', async (req, res) => {
  const { email, password, fullName } = req.body;
  
  if (!email || !password || !fullName) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // Fallback if DB is not connected
  if (!db.isConnected()) {
    console.log(`[Demo Mode] Registering user: ${email} (${fullName})`);
    res.cookie('userId', 'demo-user-id', { signed: true, httpOnly: true });
    res.cookie('email', email, { signed: true, httpOnly: true });
    res.cookie('name', fullName, { signed: true, httpOnly: true });
    return res.status(200).json({ success: true, message: 'Registered successfully in Demo Mode!' });
  }

  try {
    // Check if user exists
    const checkUser = await db.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase().trim()]);
    if (checkUser.rows.length > 0) {
      return res.status(400).json({ error: 'Email already registered.' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);
    
    // Insert user
    const newUser = await db.query(
      'INSERT INTO users (email, password_hash, full_name) VALUES ($1, $2, $3) RETURNING id, email, full_name',
      [email.toLowerCase().trim(), passwordHash, fullName.trim()]
    );

    const user = newUser.rows[0];
    
    // Set session cookies
    res.cookie('userId', user.id.toString(), { signed: true, httpOnly: true });
    res.cookie('email', user.email, { signed: true, httpOnly: true });
    res.cookie('name', user.full_name, { signed: true, httpOnly: true });

    return res.status(200).json({ success: true, message: 'Registered successfully!' });
  } catch (err) {
    console.error('Registration Error:', err.message);
    return res.status(500).json({ error: 'Internal Server Error during registration.' });
  }
});

// API: Login user
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  // Fallback if DB is not connected
  if (!db.isConnected()) {
    console.log(`[Demo Mode] Logging in user: ${email}`);
    res.cookie('userId', 'demo-user-id', { signed: true, httpOnly: true });
    res.cookie('email', email, { signed: true, httpOnly: true });
    res.cookie('name', 'Demo User', { signed: true, httpOnly: true });
    return res.status(200).json({ success: true, message: 'Logged in successfully in Demo Mode!' });
  }

  try {
    // Find user
    const findUser = await db.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase().trim()]);
    if (findUser.rows.length === 0) {
      return res.status(400).json({ error: 'Invalid email or password.' });
    }

    const user = findUser.rows[0];
    
    // Compare password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid email or password.' });
    }

    // Set session cookies
    res.cookie('userId', user.id.toString(), { signed: true, httpOnly: true });
    res.cookie('email', user.email, { signed: true, httpOnly: true });
    res.cookie('name', user.full_name, { signed: true, httpOnly: true });

    return res.status(200).json({ success: true, message: 'Logged in successfully!' });
  } catch (err) {
    console.error('Login Error:', err.message);
    return res.status(500).json({ error: 'Internal Server Error during login.' });
  }
});

// API: Logout user
app.post('/api/logout', (req, res) => {
  res.clearCookie('userId');
  res.clearCookie('email');
  res.clearCookie('name');
  return res.status(200).json({ success: true, message: 'Logged out successfully!' });
});

// Route handlers for clean URLs
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ============================================
// API: AI Doctor Search (OpenRouter Proxy)
// ============================================
let storedApiKey = null; // In-memory storage for API key

// Save/Confirm API Key
app.post('/api/ai-key', (req, res) => {
  const { apiKey } = req.body;
  if (!apiKey || !apiKey.trim()) {
    storedApiKey = null;
    return res.status(400).json({ error: 'API Key is required.' });
  }
  storedApiKey = apiKey.trim();
  console.log('✅ OpenRouter API Key saved successfully.');
  return res.status(200).json({ success: true, message: 'API Key saved successfully!' });
});

// Check if API key is set
app.get('/api/ai-key/status', (req, res) => {
  return res.status(200).json({ hasKey: !!storedApiKey });
});

// AI Search endpoint
app.post('/api/ai-search', async (req, res) => {
  const { query, apiKey } = req.body;

  // Use provided key or fall back to stored key
  const activeKey = (apiKey && apiKey.trim()) || storedApiKey;

  if (!activeKey) {
    return res.status(400).json({ error: 'No API Key configured. Please confirm your OpenRouter API Key first.' });
  }

  if (!query || !query.trim()) {
    return res.status(400).json({ error: 'Please provide symptoms/location to search.' });
  }

  const systemPrompt = `You are a medical assistant for Bangladesh. The user will provide symptoms and optionally a location.
Your task is to recommend exactly ONE suitable specialist doctor for the given symptoms and location.
Use realistic Bangladeshi doctor names, real hospital names in Bangladesh (like Square Hospital, Dhaka Medical College, BIRDEM, National Heart Foundation, Popular Medical College, etc.), and realistic fees in BDT.
If the user mentions a specific city/area, use hospitals from that location.
If no location is mentioned, default to Dhaka.

You MUST reply with ONLY a valid JSON array containing exactly one object with these EXACT keys:
[
  {
    "name": "Dr. [Realistic Bangladeshi Name]",
    "specialty": "[Specialty]",
    "qualifications": "[e.g., MBBS, FCPS]",
    "experience": "[e.g., 12 years]",
    "hospital": "[Real Bangladesh Hospital Name]",
    "location": "[City/Area]",
    "fee": "৳ [Amount]",
    "schedule": "[e.g., Sat-Thu, 5PM-9PM]",
    "status": "free",
    "rating": "[e.g., 4.8]",
    "reviews": "[e.g., 142]"
  }
]
IMPORTANT: No extra text, no explanation, no markdown, ONLY the raw JSON array.`;

    // Currently available free models on OpenRouter (verified June 2026)
    const freeModels = [
      'google/gemma-4-31b-it:free',
      'meta-llama/llama-3.3-70b-instruct:free',
      'qwen/qwen3-coder:free',
      'openai/gpt-oss-20b:free',
      'meta-llama/llama-3.2-3b-instruct:free'
    ];

    let lastError = null;

    for (const model of freeModels) {
      try {
        console.log(`🤖 Trying model: ${model}`);
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${activeKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': `http://localhost:${PORT}`,
            'X-Title': 'Doctor Finder Pro'
          },
          body: JSON.stringify({
            model: model,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: query.trim() }
            ],
            temperature: 0.7
          })
        });

        const data = await response.json();

        if (!response.ok) {
          const errMsg = data.error?.message || data.error?.code || `HTTP ${response.status}`;
          console.warn(`⚠️ Model ${model} failed: ${errMsg}`);
          lastError = errMsg;
          continue; // Try next model
        }

        if (!data.choices || !data.choices[0] || !data.choices[0].message) {
          console.warn(`⚠️ Model ${model}: Invalid response structure`);
          lastError = 'Invalid response from AI model.';
          continue;
        }

        const content = data.choices[0].message.content.trim();
        
        // Clean up markdown fences if present
        const jsonStr = content
          .replace(/^```json\s*/i, '')
          .replace(/^```\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();

        try {
          const doctors = JSON.parse(jsonStr);
          if (!Array.isArray(doctors) || doctors.length === 0) {
            console.warn(`⚠️ Model ${model}: Parsed but empty/invalid array`);
            lastError = 'AI returned invalid format.';
            continue;
          }
          console.log(`✅ Success with model: ${model}`);
          return res.status(200).json({ success: true, doctors, model: model });
        } catch (parseErr) {
          console.warn(`⚠️ Model ${model}: JSON parse failed -`, parseErr.message);
          lastError = 'Failed to parse AI response.';
          continue;
        }

      } catch (fetchErr) {
        console.warn(`⚠️ Model ${model}: Fetch error -`, fetchErr.message);
        lastError = fetchErr.message;
        continue;
      }
    }

    // All models failed
    return res.status(500).json({ error: `All AI models failed. Last error: ${lastError}. Please try again.` });
});


// Start Server
app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 Server running on: http://localhost:${PORT}`);
  console.log(`📁 Static files being served from: ${__dirname}`);
  console.log(`======================================================\n`);
});
