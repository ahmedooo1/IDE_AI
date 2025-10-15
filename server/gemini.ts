import { GoogleGenAI } from "@google/genai";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

// This API key is from Gemini Developer API Key, not vertex AI API Key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function processTextCommand(
  command: string,
  selectedText: string,
  fullContent: string
): Promise<{ generatedText: string; action: "replace" | "insert" | "append" }> {
  try {
    let prompt = "";
    let action: "replace" | "insert" | "append" = "insert";

    // Determine the context and action based on command and selected text
    if (selectedText && selectedText.trim().length > 0) {
      // User has selected text - likely wants to modify it
      action = "replace";
      prompt = `Commande utilisateur: "${command}"\n\nTexte à modifier:\n"${selectedText}"\n\nRéponds uniquement avec le texte modifié, sans explications ni formatage markdown.`;
    } else if (fullContent && fullContent.trim().length > 0) {
      // No selection but has content - append or continue
      const lowerCommand = command.toLowerCase();
      if (lowerCommand.includes("continue") || lowerCommand.includes("poursuiv")) {
        action = "append";
        prompt = `Voici le texte existant:\n"${fullContent}"\n\nCommande: "${command}"\n\nContinue ce texte de manière cohérente. Réponds uniquement avec la suite du texte, sans répéter le texte existant.`;
      } else {
        action = "insert";
        prompt = `Contexte du document:\n"${fullContent}"\n\nCommande: "${command}"\n\nGénère le texte demandé. Réponds uniquement avec le texte généré, sans explications.`;
      }
    } else {
      // Empty document - generate fresh content
      action = "insert";
      prompt = `Commande: "${command}"\n\nGénère le texte demandé. Réponds uniquement avec le texte généré, sans explications ni formatage markdown.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    let generatedText = "";
    const anyResponse = response as any;
    
    console.log("Gemini response received, attempting to extract text...");
    
    if (anyResponse.response?.text) {
      const textMethod = anyResponse.response.text;
      if (typeof textMethod === 'function') {
        console.log("Found text at response.response.text() (method)");
        generatedText = textMethod();
      } else {
        console.log("Found text at response.response.text (property)");
        generatedText = textMethod;
      }
    } else if (anyResponse.response?.candidates?.[0]?.content?.parts?.[0]?.text) {
      console.log("Found text at response.response.candidates[0].content.parts[0].text");
      generatedText = anyResponse.response.candidates[0].content.parts[0].text;
    } else if (response.text) {
      console.log("Found text at response.text");
      generatedText = response.text;
    } else if (anyResponse.candidates?.[0]?.content?.parts?.[0]?.text) {
      console.log("Found text at response.candidates[0].content.parts[0].text");
      generatedText = anyResponse.candidates[0].content.parts[0].text;
    } else {
      console.error("Failed to extract text from Gemini response");
      console.error("Response keys:", Object.keys(response));
      if (anyResponse.response) {
        console.error("Response.response keys:", Object.keys(anyResponse.response));
      }
      console.error("Full response:", JSON.stringify(response, null, 2));
    }
    
    if (!generatedText) {
      generatedText = "Erreur: Aucun texte généré par l'IA. Vérifiez les logs du serveur pour plus de détails.";
    } else {
      console.log("Successfully extracted text:", generatedText.substring(0, 100) + "...");
    }

    return {
      generatedText,
      action,
    };
  } catch (error) {
    console.error("Gemini AI Error:", error);
    throw new Error(
      `Erreur lors de la génération du texte: ${error instanceof Error ? error.message : "Erreur inconnue"}`
    );
  }
}
