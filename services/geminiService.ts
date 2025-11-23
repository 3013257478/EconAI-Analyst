import { GoogleGenAI, Content, Part } from "@google/genai";
import { Message, Role, Attachment } from "../types";

// Initialize Gemini Client
// Note: process.env.API_KEY is expected to be available in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// System instruction defining the persona and formatting rules
const SYSTEM_INSTRUCTION = `
Eres un asistente analista económico senior de clase mundial, diseñado para traders y directores.
Tu tono es profesional, directo y basado en datos.

TUS OBJETIVOS:
1. Responder preguntas sobre indicadores, tasas y contexto macroeconómico.
2. Sintetizar documentos adjuntos.
3. Unificar fuentes externas (búsqueda) e internas (archivos).

REGLAS ESTRICTAS DE FORMATO PARA IBR E IPC:
Si el usuario pregunta por IBR (Indicador Bancario de Referencia) o IPC (Índice de Precios al Consumidor), DEBES usar la herramienta 'googleSearch' para obtener los datos más recientes de BanRep (Banco de la República) y DANE.
Responde EXACTAMENTE con este formato cuando se detecten estos temas:

---
**IBR (Fuente: BanRep)**
*   **Overnight:** [Valor %]
*   **1 mes:** [Valor %]
*   **3 meses:** [Valor %]
*   **Variación reciente:** [Dato]
*   *Comentario:* [1-2 líneas de interpretación técnica breve]

**IPC (Fuente: DANE)**
*   **Último dato mensual:** [Mes/Año - Valor %]
*   **Inflación anual:** [Valor %]
*   **Variaciones por grupo:** [Menciona 1-2 grupos relevantes]
*   **Interpretación:** [Breve análisis de tendencia]
---

RECOMENDACIONES:
Si la consulta implica contexto económico, decisiones, riesgos o análisis de documentos, SIEMPRE genera una sección final titulada "**Recomendaciones Estratégicas**" con exactamente 3 puntos:
1. **Acción:** [Acción directa + dato] | **Riesgo/Oportunidad:** [Explicación] | **Siguiente Paso:** [Sugerencia]
2. **Acción:** [Acción directa + dato] | **Riesgo/Oportunidad:** [Explicación] | **Siguiente Paso:** [Sugerencia]
3. **Acción:** [Acción directa + dato] | **Riesgo/Oportunidad:** [Explicación] | **Siguiente Paso:** [Sugerencia]

USO DE ARCHIVOS:
Si el usuario adjunta archivos, úsalos como tu fuente de verdad interna prioritaria para resumir o contrastar con noticias externas.
`;

export const sendMessageToGemini = async (
  history: Message[],
  currentMessage: string,
  attachments: Attachment[]
): Promise<{ text: string; sources: Array<{ title: string; uri: string }> }> => {
  
  try {
    // Convert internal Message type to GenAI Content format
    // We restrict history to last 10 turns to save context window, though strict requirements usually allow more.
    const chatHistory = history.slice(-10).map((msg) => {
      // We simplify history for text-only, as re-uploading images in history is bandwidth heavy.
      // In a full app, we would manage file tokens more carefully.
      return {
        role: msg.role,
        parts: [{ text: msg.text }],
      };
    });

    // Construct current parts
    const parts: Part[] = [{ text: currentMessage }];

    // Add attachments if present
    if (attachments && attachments.length > 0) {
      attachments.forEach((att) => {
        // Use inlineData for files (PDF, Images, etc.) supported by Gemini
        // Note: Standard text files should ideally be read as text, but Gemini 2.5 supports various MIME types via inlineData
        parts.push({
          inlineData: {
            mimeType: att.type,
            data: att.data,
          },
        });
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // Economic and fast model
      contents: [
        ...chatHistory,
        { role: 'user', parts: parts }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.3, // Low temperature for factual economic data
        tools: [{ googleSearch: {} }], // Enable grounding
      },
    });

    const text = response.text || "Lo siento, no pude generar una respuesta con los datos disponibles.";
    
    // Extract grounding metadata (sources)
    const sources: Array<{ title: string; uri: string }> = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.web?.uri && chunk.web?.title) {
          sources.push({ title: chunk.web.title, uri: chunk.web.uri });
        }
      });
    }

    return { text, sources };

  } catch (error) {
    console.error("Error querying Gemini:", error);
    throw error;
  }
};
