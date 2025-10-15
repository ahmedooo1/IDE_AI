import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Sparkles, Loader2, Check } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { EditorToolbar } from "@/components/editor-toolbar";
import { AIAssistantPanel } from "@/components/ai-assistant-panel";
import { useToast } from "@/hooks/use-toast";
import { useDocument } from "@/hooks/use-document";

export default function Editor() {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const editorRef = useRef<HTMLDivElement>(null);
  const selectionRangeRef = useRef<Range | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [selectedText, setSelectedText] = useState("");
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("Sans titre");
  const { isSaving } = useDocument(content, title);

  useEffect(() => {
    if (editorRef.current && !editorRef.current.innerHTML) {
      editorRef.current.innerHTML = "<p><br></p>";
    }
  }, []);

  const handleFormat = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const handleSelectionChange = () => {
    const selection = window.getSelection();
    const text = selection?.toString() || "";
    setSelectedText(text);
  };

  const handleInput = () => {
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
    }
  };

  const handleOpenAI = () => {
    const selection = window.getSelection();
    const text = selection?.toString() || "";
    
    if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
      selectionRangeRef.current = selection.getRangeAt(0).cloneRange();
    } else {
      selectionRangeRef.current = null;
    }
    
    setSelectedText(text);
    setIsPanelOpen(true);
  };

  const handleApplyText = (text: string, action: "replace" | "insert" | "append") => {
    if (!editorRef.current) return;

    const selection = window.getSelection();
    
    if (action === "replace" && selectionRangeRef.current) {
      const range = selectionRangeRef.current;
      range.deleteContents();
      const textNode = document.createTextNode(text);
      range.insertNode(textNode);
      range.setStartAfter(textNode);
      range.setEndAfter(textNode);
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
      selectionRangeRef.current = null;
    } else if (action === "insert") {
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        const textNode = document.createTextNode(text);
        range.insertNode(textNode);
        range.setStartAfter(textNode);
        range.setEndAfter(textNode);
        selection.removeAllRanges();
        selection.addRange(range);
      } else {
        editorRef.current.innerHTML += text;
      }
    } else if (action === "append") {
      const currentHTML = editorRef.current.innerHTML;
      editorRef.current.innerHTML = currentHTML + "<p>" + text + "</p>";
    }

    setContent(editorRef.current.innerHTML);
    editorRef.current.focus();
    toast({
      title: "Texte appliqué",
      description: "Le texte généré par l'IA a été inséré avec succès.",
    });
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <Sparkles className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-semibold" data-testid="text-app-title">
            Éditeur IA
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid="text-save-status">
            {isSaving ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" />
                Enregistrement...
              </>
            ) : (
              <>
                <Check className="h-3 w-3 text-chart-2" />
                Enregistré
              </>
            )}
          </div>
          <Button
            onClick={handleOpenAI}
            variant="default"
            size="sm"
            data-testid="button-open-ai"
            className="gap-2"
          >
            <Sparkles className="h-4 w-4" />
            Assistant IA
          </Button>
          <Button
            onClick={toggleTheme}
            variant="ghost"
            size="icon"
            data-testid="button-toggle-theme"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      <EditorToolbar onFormat={handleFormat} />

      <div className="relative flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto scroll-smooth">
          <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
            <div
              ref={editorRef}
              contentEditable
              onInput={handleInput}
              onMouseUp={handleSelectionChange}
              onKeyUp={handleSelectionChange}
              className="prose prose-lg min-h-[500px] max-w-none leading-relaxed focus:outline-none dark:prose-invert"
              data-placeholder="Commencez à écrire ou utilisez l'assistant IA..."
              data-testid="editor-content"
              style={{
                wordBreak: "break-word",
                overflowWrap: "break-word",
              }}
            />
          </div>
        </div>

        <AIAssistantPanel
          isOpen={isPanelOpen}
          onClose={() => setIsPanelOpen(false)}
          selectedText={selectedText}
          fullContent={content}
          onApplyText={handleApplyText}
        />
      </div>
    </div>
  );
}
