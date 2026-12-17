"use client";

/**
 * LessonTextEditor — TipTap rich-text editor for lesson text content.
 *
 * - Uses @tiptap/starter-kit (bold, italic, lists, headings, links, code, etc.)
 * - Outputs HTML, sanitized with DOMPurify before being emitted via onChange.
 * - Placeholder text when empty.
 * - Controlled externally via `value` prop, but the editor is only initialized
 *   once (content is not passed as a changing prop) so typing doesn't lose focus.
 */

import { useCallback, useEffect, useRef } from "react";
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
  const isMountedRef = useRef(false);

  const editor = useEditor({
    extensions: [StarterKit],
    onUpdate: ({ editor: ed }) => {
      const html = ed.getHTML();
      // Guard against update loops: only propagate if content actually differs
      if (html !== value) {
        onChange(sanitizeHtml(html));
      }
    },
  });

  // Set initial content on mount, and sync externally-provided value changes.
  // content is intentionally NOT passed to useEditor options so the editor
  // is not re-created on every keystroke (which would lose focus).
  const syncContent = useCallback(() => {
    if (!editor || !isMountedRef.current) return;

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
    isMountedRef.current = true;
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
