"use client";

import { useEffect, useRef, useState } from "react";

import { EditorLinkDialog } from "@/components/editor-link-dialog";
import { EditorToolbar } from "@/components/editor-toolbar";

type RichTextEditorProps = {
  value: string;
  onChange: (value: string) => void;
  labelledBy: string;
  placeholder?: string;
};

const emptyValues = ["", "<br>", "<p><br></p>"];

/** Editor teks dengan format dan link. */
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
      <EditorToolbar
        onCommand={run}
        onHeading={toggleHeading}
        onLink={openLinkDialog}
      />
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
