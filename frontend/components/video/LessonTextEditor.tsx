"use client";

/**
 * LessonTextEditor — TipTap rich-text editor for lesson text content.
 *
 * - Uses @tiptap/starter-kit (bold, italic, lists, headings, links, code, etc.)
 * - Outputs HTML, sanitized with DOMPurify before being emitted via onChange.
 * - Placeholder text when empty.
 */

import { useCallback, useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { sanitizeHtml, isEmptyHtml } from "@/lib/utils/sanitize-html";

interface LessonTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function LessonTextEditor({
  value,
  onChange,
  placeholder = "Write your lesson text here…",
  disabled = false,
  className = "",
}: LessonTextEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value || undefined,
    editorProps: {
      attributes: {
        class: "prose prose-ink max-w-none focus:outline-none",
      },
    },
    onUpdate: ({ editor: ed }) => {
      const html = ed.getHTML();
      onChange(sanitizeHtml(html));
    },
  });

  // Sync externally-provided value into the editor (e.g. initial load or prop change).
  const syncContent = useCallback(() => {
    if (!editor) return;
    if (isEmptyHtml(value)) {
      editor.commands.setContent("");
      return;
    }
    const current = editor.getHTML();
    if (current !== value) {
      editor.commands.setContent(value);
    }
  }, [editor, value]);

  useEffect(() => {
    syncContent();
  }, [syncContent]);

  if (!editor) return null;

  return (
    <div className={`rounded-[2px] border-2 border-line bg-cream ${className}`}>
      <EditorContent
        className="min-h-[200px] leading-relaxed"
        editor={editor}
        disabled={disabled}
      />
      {isEmptyHtml(value) && (
        <p
          className="absolute -inset-px flex items-center justify-center pointer-events-none text-ink-soft/50"
        >
          {placeholder}
        </p>
      )}
    </div>
  );
}
