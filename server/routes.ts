import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { aiCommandSchema, insertDocumentSchema } from "@shared/schema";
import { processTextCommand } from "./gemini";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI generation endpoint
  app.post("/api/ai/generate", async (req, res) => {
    try {
      const validatedData = aiCommandSchema.parse(req.body);
      
      const result = await processTextCommand(
        validatedData.command,
        validatedData.selectedText || "",
        validatedData.fullContent
      );

      res.json(result);
    } catch (error) {
      console.error("AI generation error:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Erreur lors de la génération",
      });
    }
  });

  // Document CRUD endpoints
  app.get("/api/documents", async (_req, res) => {
    try {
      const documents = await storage.getAllDocuments();
      res.json(documents);
    } catch (error) {
      console.error("Get documents error:", error);
      res.status(500).json({ error: "Erreur lors de la récupération des documents" });
    }
  });

  app.get("/api/documents/:id", async (req, res) => {
    try {
      const doc = await storage.getDocument(req.params.id);
      if (!doc) {
        return res.status(404).json({ error: "Document non trouvé" });
      }
      res.json(doc);
    } catch (error) {
      console.error("Get document error:", error);
      res.status(500).json({ error: "Erreur lors de la récupération du document" });
    }
  });

  app.post("/api/documents", async (req, res) => {
    try {
      const validatedData = insertDocumentSchema.parse(req.body);
      const doc = await storage.createDocument(validatedData);
      res.json(doc);
    } catch (error) {
      console.error("Create document error:", error);
      res.status(400).json({
        error: error instanceof Error ? error.message : "Erreur lors de la création",
      });
    }
  });

  app.patch("/api/documents/:id", async (req, res) => {
    try {
      const updates = insertDocumentSchema.partial().parse(req.body);
      const doc = await storage.updateDocument(req.params.id, updates);
      if (!doc) {
        return res.status(404).json({ error: "Document non trouvé" });
      }
      res.json(doc);
    } catch (error) {
      console.error("Update document error:", error);
      res.status(400).json({
        error: error instanceof Error ? error.message : "Erreur lors de la mise à jour",
      });
    }
  });

  app.delete("/api/documents/:id", async (req, res) => {
    try {
      const success = await storage.deleteDocument(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Document non trouvé" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Delete document error:", error);
      res.status(500).json({ error: "Erreur lors de la suppression" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
