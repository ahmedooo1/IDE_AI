import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkles, X, Loader2, CheckCircle2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { AICommand, AIResponse } from "@shared/schema";

interface AIAssistantPanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedText: string;
  fullContent: string;
  onApplyText: (text: string, action: "replace" | "insert" | "append") => void;
}

export function AIAssistantPanel({
  isOpen,
  onClose,
  selectedText,
  fullContent,
  onApplyText,
}: AIAssistantPanelProps) {
  const [command, setCommand] = useState("");
  const [generatedText, setGeneratedText] = useState("");
  const [action, setAction] = useState<"replace" | "insert" | "append">("insert");

  const aiMutation = useMutation({
    mutationFn: async (data: AICommand) => {
      const res = await apiRequest("POST", "/api/ai/generate", data);
      return await res.json() as AIResponse;
    },
    onSuccess: (response: AIResponse) => {
      setGeneratedText(response.generatedText);
      setAction(response.action);
    },
  });

  const handleQuickAction = (quickCommand: string) => {
    setCommand(quickCommand);
    handleSubmit(quickCommand);
  };

  const handleSubmit = (cmdText?: string) => {
    const finalCommand = cmdText || command;
    if (!finalCommand.trim()) return;

    aiMutation.mutate({
      command: finalCommand,
      selectedText,
      fullContent,
    });
  };

  const handleApply = () => {
    if (generatedText) {
      onApplyText(generatedText, action);
      setGeneratedText("");
      setCommand("");
    }
  };

  const quickActions = [
    { label: "Résumer", command: "Résume ce texte de manière concise" },
    { label: "Améliorer", command: "Améliore le style et la clarté de ce texte" },
    { label: "Traduire en anglais", command: "Traduis ce texte en anglais" },
    { label: "Continuer", command: "Continue d'écrire ce texte de manière cohérente" },
    { label: "Reformuler", command: "Reformule ce texte différemment" },
    { label: "Simplifier", command: "Simplifie ce texte pour le rendre plus accessible" },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 z-20 h-screen w-full border-l-4 border-primary bg-sidebar shadow-2xl transition-transform duration-300 md:w-[380px]">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b bg-gradient-to-r from-primary/10 to-transparent px-4 py-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold" data-testid="text-panel-title">
              Assistant IA
            </h2>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClose}
            data-testid="button-close-panel"
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="space-y-4 p-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Que souhaitez-vous faire ?
              </label>
              <Textarea
                placeholder="Demandez à l'IA de modifier votre texte..."
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.ctrlKey) {
                    handleSubmit();
                  }
                }}
                className="min-h-24 resize-none"
                data-testid="textarea-ai-command"
              />
              <p className="text-xs text-muted-foreground">
                Appuyez sur Ctrl+Entrée pour envoyer
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Actions rapides</label>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((qa) => (
                  <Badge
                    key={qa.label}
                    variant="outline"
                    className="cursor-pointer hover-elevate active-elevate-2"
                    onClick={() => handleQuickAction(qa.command)}
                    data-testid={`badge-quick-${qa.label.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    {qa.label}
                  </Badge>
                ))}
              </div>
            </div>

            <Button
              onClick={() => handleSubmit()}
              disabled={!command.trim() || aiMutation.isPending}
              className="w-full"
              data-testid="button-generate-ai"
            >
              {aiMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Génération...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Générer
                </>
              )}
            </Button>

            {aiMutation.isError && (
              <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3">
                <p className="text-sm text-destructive" data-testid="text-error-message">
                  Erreur: {(aiMutation.error as Error).message}
                </p>
              </div>
            )}

            {generatedText && (
              <div className="space-y-3 rounded-lg border bg-card p-4 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-medium text-chart-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Texte généré
                </div>
                <div
                  className="prose prose-sm max-w-none leading-relaxed text-foreground"
                  data-testid="text-ai-response"
                >
                  {generatedText}
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleApply}
                    size="sm"
                    className="flex-1"
                    data-testid="button-apply-text"
                  >
                    Appliquer
                  </Button>
                  <Button
                    onClick={() => setGeneratedText("")}
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    data-testid="button-discard-text"
                  >
                    Ignorer
                  </Button>
                </div>
              </div>
            )}

            {selectedText && (
              <div className="rounded-lg border bg-muted/50 p-3">
                <p className="text-xs font-medium text-muted-foreground">
                  Texte sélectionné
                </p>
                <p className="mt-1 text-sm" data-testid="text-selected-content">
                  {selectedText.length > 100
                    ? `${selectedText.substring(0, 100)}...`
                    : selectedText}
                </p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
