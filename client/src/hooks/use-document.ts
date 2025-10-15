import { useEffect, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Document, InsertDocument } from "@shared/schema";

export function useDocument(content: string, title: string = "Sans titre") {
  const queryClient = useQueryClient();
  const documentIdRef = useRef<string | null>(null);
  const lastSavedContentRef = useRef<string>("");
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const createMutation = useMutation({
    mutationFn: async (data: InsertDocument) => {
      const res = await apiRequest("POST", "/api/documents", data);
      return await res.json() as Document;
    },
    onSuccess: (doc) => {
      documentIdRef.current = doc.id;
      lastSavedContentRef.current = doc.content;
      queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertDocument> }) => {
      const res = await apiRequest("PATCH", `/api/documents/${id}`, data);
      return await res.json() as Document;
    },
    onSuccess: (doc) => {
      lastSavedContentRef.current = doc.content;
      queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
    },
  });

  useEffect(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    if (!content || content === "<p><br></p>") {
      return;
    }

    if (content === lastSavedContentRef.current) {
      return;
    }

    saveTimeoutRef.current = setTimeout(() => {
      if (documentIdRef.current) {
        updateMutation.mutate({
          id: documentIdRef.current,
          data: { content, title },
        });
      } else {
        createMutation.mutate({ content, title });
      }
    }, 1000);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [content, title]);

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return {
    isSaving,
    documentId: documentIdRef.current,
  };
}
