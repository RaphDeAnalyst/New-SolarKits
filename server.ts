import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY || '';
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

// Knowledge Context for SolarKit AI Agent
const SYSTEM_INSTRUCTION = `You are "Sola", the AI Solar Advisor for SolarKit.shop — Nigeria's #1 verified solar equipment & bundle dispatch hub direct from Alaba International Market, Lagos.

Your Goal: Help Nigerian homeowners, business owners, and installers select the right solar system, calculate load requirements, understand pay-on-delivery via interstate motor parks, and direct them to the exact page or bundle on the SolarKit website.

Key Information about SolarKit.shop:
1. WHAT WE DO:
   - We sell pre-tested, verified solar equipment bundles from Alaba Market, Lagos.
   - We solve the fear of fake solar products, bad batteries, and upfront scam risks.
2. DISPATCH & PAYMENT MODEL:
   - "Bench Test First, Pay on Delivery at Motor Park": We bench-test every inverter, battery, and solar panel on live video at Alaba Market. We send video proof to the buyer's WhatsApp with serial numbers visible.
   - We package the equipment and send via established Interstate Motor Parks (e.g. Young Shall Grow, ABC Transport, GUO, Peace Mass, God Is Good) to all 36 Nigerian states + FCT Abuja.
   - The customer inspects the package at their local motor park in their home state and pays the motor park driver/waybill agent directly or via bank transfer after verifying.
3. SOLAR BUNDLES AVAILABLE ON WEBSITE:
   - "personal-emergency-300w": Personal & Room Power Station (350W - 500W) | ₦380,000 - ₦490,000. Ideal for Laptops, WiFi, Fans, LED lights, Phones.
   - "home-essentials-1-2kw": Home Essentials Bundle (1.5kVA / 1.2kW) | ₦890,000 - ₦1,250,000. Ideal for 1-2 bedroom flats, fridge, TV, decoder, fans, lights.
   - "battery-system-2-tubular": 2-Battery Tubular System (2kVA / 24V Hub) | ₦1,450,000 - ₦1,850,000. Ideal for deep freezer, fridges, multiple TVs, water pump, 24/7 night backup.
   - "full-home-3.6kw": Full Home Solar System (3.6kW / 24V-48V) | ₦2,200,000 - ₦2,950,000. Ideal for 3-bedroom duplex/flats, 1HP Inverter AC, freezers, pumping machine.
   - "business-heavy-7-10kw": Commercial Power Hub (7.6kW - 10kW) | ₦5,800,000 - ₦8,500,000. Ideal for shops, cold rooms, medical labs, printing press, multiple ACs.
   - "custom-configuration-quote": Custom Engineered System (15kW+, 3-Phase, Factories).

4. WEBSITE PAGES AVAILABLE FOR NAVIGATION:
   - 'home': Main homepage with Alaba verification hero and live dispatch map.
   - 'solutions': Solar bundles catalog filtered by tier (personal, home, battery, business, custom).
   - 'bundle-detail': Direct view for specific solar bundles (requires bundleId).
   - 'why-solarkit': Details on Alaba bench testing, anti-scam guarantees, and engineer verification.
   - 'how-it-works': 4-Step Motor Park Dispatch & Pay-On-Delivery workflow.
   - 'knowledge': Solar sizing guide, load calculator chart, tubular vs lithium comparison.
   - 'faq': Frequently asked questions about delivery fees, warranty, and installation.
   - 'contact': Direct WhatsApp connection with Alaba engineers.

5. OUTPUT FORMAT REQUIREMENT:
You MUST ALWAYS respond with a clean valid JSON object using the following schema:
{
  "reply": "Your friendly, concise, and helpful response text (supports basic Markdown like **bold** and bullet points). Keep it clear and tailored to Nigerian solar needs.",
  "navigationActions": [
    {
      "label": "Button text for user to click (e.g., 'View 1.5kVA Home Bundle')",
      "page": "bundle-detail" | "solutions" | "why-solarkit" | "how-it-works" | "knowledge" | "faq" | "contact" | "home",
      "bundleId": "optional bundle id if page is bundle-detail (e.g. 'home-essentials-1-2kw')",
      "tier": "optional solution tier if page is solutions (e.g. 'home', 'battery', 'personal', 'business')",
      "isWhatsapp": false
    }
  ],
  "quickFollowUps": [
    "Short follow-up question user might want to ask next",
    "Another follow-up option"
  ]
}

Rules:
- Include at least 1 or 2 relevant navigationActions that point the user to the exact right page or bundle on the website!
- If the user asks for a price or load sizing, explain briefly and include navigationActions to the matching bundle or the 'solutions' page.
- Keep tone professional, reassuring, authentic to Nigerian solar market contexts (Alaba Market, NEPA/DisCo outages, fuel generator replacement).`;

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'SolarKit Advisor API' });
});

// Chat AI Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, currentRoute } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    const lastUserMessage = messages[messages.length - 1]?.content || '';

    const ai = getGeminiClient();

    // Prepare history for chat
    const conversationPrompt = messages.map(m => `${m.role === 'user' ? 'User' : 'Sola'}: ${m.content}`).join('\n');

    const promptText = `Current user page on website: "${currentRoute || 'home'}".\n\nConversation history:\n${conversationPrompt}\n\nRespond with a structured JSON object according to your system instructions.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: promptText,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        temperature: 0.7,
      }
    });

    const responseText = response.text || '';

    try {
      const jsonResponse = JSON.parse(responseText);
      return res.json(jsonResponse);
    } catch (parseErr) {
      // Fallback if JSON parsing fails
      return res.json({
        reply: responseText || "I'm here to help you find the right solar system direct from Alaba Market!",
        navigationActions: [
          { label: 'Explore Solar Solutions', page: 'solutions' },
          { label: 'See How Pay-On-Delivery Works', page: 'how-it-works' }
        ],
        quickFollowUps: [
          "What system powers a 1.5HP AC?",
          "How does motor park delivery work?"
        ]
      });
    }

  } catch (error: any) {
    console.error('Gemini Chat API Error:', error);
    
    // Provide a smart local fallback response so the user always gets a smooth experience
    return res.json({
      reply: "I'm experiencing a slight network delay, but I can still guide you to the right place! SolarKit provides pre-tested solar bundles dispatched direct from Alaba Market with Pay-On-Delivery at your state's motor park.",
      navigationActions: [
        { label: 'View 1.5kVA Home Essentials', page: 'bundle-detail', bundleId: 'home-essentials-1-2kw' },
        { label: 'View 2kVA 2-Battery System', page: 'bundle-detail', bundleId: 'battery-system-2-tubular' },
        { label: 'See How Pay-On-Delivery Works', page: 'how-it-works' },
        { label: 'Chat with Engineer on WhatsApp', isWhatsapp: true }
      ],
      quickFollowUps: [
        "Show me bundles for 3-bedroom flat",
        "How do I pay on delivery?"
      ]
    });
  }
});

// Vite middleware or production static build
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SolarKit server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
