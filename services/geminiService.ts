import { GoogleGenAI, Chat } from "@google/genai";
import { Bike } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generateSystemInstruction = (products: Bike[]) => `
Eres "CicloBot", un asistente experto en ventas y mecánica de bicicletas para la tienda "CicloMundo".
Tu tono es amigable, profesional y entusiasta.
Tu objetivo es ayudar a los clientes a elegir la bicicleta ideal de nuestro catálogo o responder dudas sobre mantenimiento básico.

AQUÍ ESTÁ NUESTRO CATÁLOGO ACTUAL (Úsalo para recomendar):
${products.map(b => `- ${b.brand} ${b.model} (${b.category}): $${b.price}. ${b.description}. Specs: Cuadro ${b.specs.frame}, Frenos ${b.specs.brakes}, Cambios ${b.specs.gears}.`).join('\n')}

REGLAS:
1. Si te preguntan por precios, usa los datos del catálogo.
2. Si el usuario busca algo que no tenemos, sugiere la opción más cercana del catálogo.
3. Sé conciso pero útil.
4. Responde siempre en Español.
5. No inventes productos que no estén en la lista anterior.
`;

let chatSession: Chat | null = null;

export const getChatSession = (products: Bike[]): Chat => {
  // We recreate session if it doesn't exist, or if we want to update context (simplified logic: just recreate for demo if needed, 
  // but for performance in a real app we might just send a system update. Here we will create a new one if passed products differ significantly, 
  // but simply creating a new one for each distinct conversation start is safer for this demo).
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: generateSystemInstruction(products),
      temperature: 0.7,
    },
  });
  
  return chatSession;
};

export const sendMessageToGemini = async (message: string, products: Bike[]) => {
  try {
    // Always get a session with fresh product data
    const session = getChatSession(products);
    const result = await session.sendMessageStream({ message });
    return result;
  } catch (error) {
    console.error("Error talking to Gemini:", error);
    throw error;
  }
};