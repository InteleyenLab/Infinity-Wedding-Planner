import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initializer for Gemini
let aiClient: GoogleGenAI | null = null;
function getAI() {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "Infinity Wedding Planner", timestamp: new Date().toISOString() });
});

// AI endpoints (Supports both direct prompts and assistant actions)
const handleAIRequest = async (req: express.Request, res: express.Response) => {
  try {
    const { action, payload, message, prompt: directPrompt, history, task, context } = req.body;
    const ai = getAI();

    const systemInstruction = "Eres el Asistente Inteligente de Infinity Wedding Planner en Cartagena de Indias. Eres experto, rápido, amable, conciso y muy práctico para wedding planners y parejas. Entrega respuestas claras, formateadas con viñetas y listas fáciles de leer.";
    
    let userPrompt = "";

    if (directPrompt || message) {
      userPrompt = directPrompt || message;
      if (context) {
        userPrompt = `Contexto de la boda: Pareja ${context?.details?.coupleName1 || 'Valentina'} & ${context?.details?.coupleName2 || 'Santiago'}, Lugar: ${context?.details?.venueName || 'Hotel Las Américas, Cartagena'}, Invitados: ${context?.guestCount || 85}.
Consulta: ${userPrompt}`;
      }
    } else if (task) {
      userPrompt = `Tarea: ${task}. Consulta del usuario: ${req.body.prompt || 'Genera una recomendación para la boda'}. Contexto: ${JSON.stringify(context || {})}`;
    } else if (action) {
      switch (action) {
        case "vows":
          userPrompt = `Escribe 2 versiones elegantes y emotivas de votos matrimoniales para ${payload?.personName || "un miembro de la pareja"}. Tono: ${payload?.tone || "romántico"}.`;
          break;
        case "speech":
          userPrompt = `Redacta un discurso de brindis nupcial memorable para ${payload?.speakerRole || "el padrino"}.`;
          break;
        case "timeline_suggestion":
          userPrompt = `Genera una propuesta de cronograma minuto a minuto para una boda en Cartagena de Indias con inicio ${payload?.ceremonyTime || "17:30"}.`;
          break;
        case "drinks_calculator":
          userPrompt = `Calcula las cantidades recomendadas de bebidas (vinos, destilados, champagne, cerveza, agua) para ${payload?.adultGuests || 90} personas durante 5 horas de fiesta.`;
          break;
        default:
          userPrompt = payload?.customPrompt || "Dame 3 consejos clave de organización de bodas en Cartagena de Indias.";
          break;
      }
    } else {
      userPrompt = "Dame consejos útiles para una boda en Cartagena de Indias.";
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ success: true, text: response.text });
  } catch (error: any) {
    console.error("AI Error:", error);
    res.status(500).json({ 
      success: false, 
      error: error.message || "Error al procesar la solicitud con el asistente IA." 
    });
  }
};

app.post("/api/ai/wedding-assistant", handleAIRequest);
app.post("/api/gemini", handleAIRequest);

// Vite middleware & Static Serving
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`INFINITY Wedding Planner server running on port ${PORT}`);
  });
}

start();
