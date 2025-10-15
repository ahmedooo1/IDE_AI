import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Heading1,
  Heading2,
  Heading3,
  Undo,
  Redo,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface EditorToolbarProps {
  onFormat: (command: string, value?: string) => void;
}

export function EditorToolbar({ onFormat }: EditorToolbarProps) {
  const formatButtons = [
    { icon: Bold, command: "bold", tooltip: "Gras (Ctrl+B)" },
    { icon: Italic, command: "italic", tooltip: "Italique (Ctrl+I)" },
    { icon: Underline, command: "underline", tooltip: "Souligné (Ctrl+U)" },
  ];

  const headingButtons = [
    { icon: Heading1, command: "formatBlock", value: "h1", tooltip: "Titre 1" },
    { icon: Heading2, command: "formatBlock", value: "h2", tooltip: "Titre 2" },
    { icon: Heading3, command: "formatBlock", value: "h3", tooltip: "Titre 3" },
  ];

  const listButtons = [
    { icon: List, command: "insertUnorderedList", tooltip: "Liste à puces" },
    { icon: ListOrdered, command: "insertOrderedList", tooltip: "Liste numérotée" },
  ];

  const alignButtons = [
    { icon: AlignLeft, command: "justifyLeft", tooltip: "Aligner à gauche" },
    { icon: AlignCenter, command: "justifyCenter", tooltip: "Centrer" },
    { icon: AlignRight, command: "justifyRight", tooltip: "Aligner à droite" },
  ];

  const historyButtons = [
    { icon: Undo, command: "undo", tooltip: "Annuler (Ctrl+Z)" },
    { icon: Redo, command: "redo", tooltip: "Rétablir (Ctrl+Y)" },
  ];

  return (
    <div className="sticky top-0 z-10 flex items-center gap-1 border-b bg-background/95 px-4 py-2 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
      <div className="flex items-center gap-1">
        {formatButtons.map(({ icon: Icon, command, tooltip }) => (
          <Tooltip key={command}>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onFormat(command)}
                data-testid={`button-format-${command}`}
                className="h-8 w-8"
              >
                <Icon className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      <Separator orientation="vertical" className="mx-2 h-6" />

      <div className="flex items-center gap-1">
        {headingButtons.map(({ icon: Icon, command, value, tooltip }) => (
          <Tooltip key={value}>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onFormat(command, value)}
                data-testid={`button-heading-${value}`}
                className="h-8 w-8"
              >
                <Icon className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      <Separator orientation="vertical" className="mx-2 h-6" />

      <div className="flex items-center gap-1">
        {listButtons.map(({ icon: Icon, command, tooltip }) => (
          <Tooltip key={command}>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onFormat(command)}
                data-testid={`button-list-${command}`}
                className="h-8 w-8"
              >
                <Icon className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      <Separator orientation="vertical" className="mx-2 h-6" />

      <div className="flex items-center gap-1">
        {alignButtons.map(({ icon: Icon, command, tooltip }) => (
          <Tooltip key={command}>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onFormat(command)}
                data-testid={`button-align-${command}`}
                className="h-8 w-8"
              >
                <Icon className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      <Separator orientation="vertical" className="mx-2 h-6" />

      <div className="flex items-center gap-1">
        {historyButtons.map(({ icon: Icon, command, tooltip }) => (
          <Tooltip key={command}>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onFormat(command)}
                data-testid={`button-${command}`}
                className="h-8 w-8"
              >
                <Icon className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <span className="text-xs text-muted-foreground" data-testid="text-autosave-status">
          Enregistré automatiquement
        </span>
      </div>
    </div>
  );
}
