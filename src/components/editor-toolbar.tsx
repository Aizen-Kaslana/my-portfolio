import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Heading,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Underline,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

type Tool = { label: string; icon: LucideIcon; command: string };

const toolGroups: Tool[][] = [
  [
    { label: "Tebal", icon: Bold, command: "bold" },
    { label: "Miring", icon: Italic, command: "italic" },
    { label: "Garis bawah", icon: Underline, command: "underline" },
  ],
  [
    { label: "Daftar poin", icon: List, command: "insertUnorderedList" },
    {
      label: "Daftar bernomor",
      icon: ListOrdered,
      command: "insertOrderedList",
    },
    { label: "Rata kiri", icon: AlignLeft, command: "justifyLeft" },
    { label: "Rata tengah", icon: AlignCenter, command: "justifyCenter" },
    { label: "Rata kanan", icon: AlignRight, command: "justifyRight" },
  ],
];

type EditorToolbarProps = {
  onCommand: (command: string) => void;
  onHeading: () => void;
  onLink: () => void;
};

/** Toolbar format untuk editor teks. */
export function EditorToolbar({
  onCommand,
  onHeading,
  onLink,
}: EditorToolbarProps) {
  return (
    <div
      role="toolbar"
      aria-label="Format teks"
      className="bg-background flex flex-wrap items-center border-b px-1"
    >
      <ToolButton label="Judul" icon={Heading} onClick={onHeading} />
      {toolGroups.map((tools) => (
        <div key={tools[0]?.command} className="contents">
          <ToolDivider />
          {tools.map(({ label, icon, command }) => (
            <ToolButton
              key={command}
              label={label}
              icon={icon}
              onClick={() => onCommand(command)}
            />
          ))}
        </div>
      ))}
      <ToolDivider />
      <ToolButton label="Link" icon={LinkIcon} onClick={onLink} />
    </div>
  );
}

function ToolDivider() {
  return <span aria-hidden="true" className="bg-border mx-1 h-5 w-px" />;
}

type ToolButtonProps = { label: string; icon: LucideIcon; onClick: () => void };

function ToolButton({ label, icon: Icon, onClick }: ToolButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      // Mempertahankan teks yang sedang dipilih.
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={cn(
        "text-muted-foreground hover:text-primary flex h-11 w-9.5 cursor-pointer items-center justify-center rounded-sm",
        "focus-visible:outline-primary focus-visible:outline-2 focus-visible:-outline-offset-2",
      )}
    >
      <Icon aria-hidden="true" className="size-4.5" />
    </button>
  );
}
