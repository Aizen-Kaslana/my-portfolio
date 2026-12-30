"use client";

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
import { useEffect, useRef, useState } from "react";

import { EditorLinkDialog } from "@/components/editor-link-dialog";
import { cn } from "@/lib/utils";

type RichTextEditorProps = {
  value: string;
  onChange: (value: string) => void;
  labelledBy: string;
  placeholder?: string;
};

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

const emptyValues = ["", "<br>", "<p><br></p>"];

/** Editor teks dari Fabis, disesuaikan dengan token warna dan ditambah tombol link. */
export function RichTextEditor({
  value,
  onChange,
  labelledBy,
  placeholder,
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const savedRange = useRef<Range | null>(null);
  const [linkOpen, setLinkOpen] = useState(false);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  const handleInput = () => {
    const html = editorRef.current?.innerHTML.trim() ?? "";
    onChange(emptyValues.includes(html) ? "" : html);
  };

  const run = (command: string, argument?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, argument);
    handleInput();
  };

  const toggleHeading = () => {
    editorRef.current?.focus();
    const block = document.queryCommandValue("formatBlock").toLowerCase();
    run("formatBlock", block === "h2" ? "p" : "h2");
  };

  const openLinkDialog = () => {
    const selection = window.getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
    const inEditor =
      range && editorRef.current?.contains(range.commonAncestorContainer);
    savedRange.current = inEditor ? range.cloneRange() : null;
    setLinkOpen(true);
  };

  const insertLink = (url: string) => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();

    const range = savedRange.current ?? document.createRange();
    if (!savedRange.current) {
      range.selectNodeContents(editor);
      range.collapse(false);
    }
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);

    if (range.collapsed) {
      const link = document.createElement("a");
      link.href = url;
      link.textContent = url;
      range.insertNode(link);
      handleInput();
    } else {
      run("createLink", url);
    }
  };

  return (
    <div className="border-input focus-within:border-primary focus-within:ring-primary bg-surface overflow-hidden rounded-md border focus-within:ring-1">
      <div
        role="toolbar"
        aria-label="Format teks"
        className="bg-background flex flex-wrap items-center border-b px-1"
      >
        <ToolButton label="Judul" icon={Heading} onClick={toggleHeading} />
        {toolGroups.map((tools) => (
          <div key={tools[0]?.command} className="contents">
            <ToolDivider />
            {tools.map(({ label, icon, command }) => (
              <ToolButton
                key={command}
                label={label}
                icon={icon}
                onClick={() => run(command)}
              />
            ))}
          </div>
        ))}
        <ToolDivider />
        <ToolButton label="Link" icon={LinkIcon} onClick={openLinkDialog} />
      </div>
      <div className="relative">
        {!value && placeholder && (
          <span className="text-muted-foreground pointer-events-none absolute top-5 left-5">
            {placeholder}
          </span>
        )}
        <div
          ref={editorRef}
          role="textbox"
          aria-multiline="true"
          aria-labelledby={labelledBy}
          contentEditable
          suppressContentEditableWarning
          onInput={handleInput}
          className="rich-content rich-content-compact h-80 overflow-y-auto overscroll-contain p-5 outline-none"
        />
      </div>
      <EditorLinkDialog
        open={linkOpen}
        onOpenChange={setLinkOpen}
        onSubmit={insertLink}
      />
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
      // Supaya teks yang sedang dipilih tidak hilang saat tombol ditekan.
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
