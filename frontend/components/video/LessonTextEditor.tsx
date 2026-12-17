"use client";

/**
 * LessonTextEditor — TipTap rich-text editor with formatting toolbar.
 *
 * - Uses @tiptap/starter-kit (bold, italic, lists, headings, links, code, etc.)
 * - Outputs HTML, sanitized with DOMPurify before being emitted via onChange.
 * - Toolbar sits on top of the editor with active-state highlighting.
 * - Controlled externally via `value` prop, but the editor is only initialized
 *   once (content is not passed as a changing prop) so typing doesn't lose focus.
 */

import { useCallback, useEffect, useRef } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { sanitizeHtml, isEmptyHtml } from "@/lib/utils/sanitize-html";
import { Button } from "@/components/ui/Button";

interface LessonTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

type ToolbarButton = {
  label: string;
  icon: string;
  command: (editor: ReturnType<typeof useEditor>) => void;
  isActive?: (editor: ReturnType<typeof useEditor>) => boolean;
  disabled?: (editor: ReturnType<typeof useEditor>) => boolean;
};

// TipTap chain command wrappers
const toggleBold = (editor: ReturnType<typeof useEditor>) =>
  editor.chain().focus().toggleBold().run();
const toggleItalic = (editor: ReturnType<typeof useEditor>) =>
  editor.chain().focus().toggleItalic().run();
const setHeading1 = (editor: ReturnType<typeof useEditor>) =>
  editor.chain().focus().setHeading({ level: 1 }).run();
const setHeading2 = (editor: ReturnType<typeof useEditor>) =>
  editor.chain().focus().setHeading({ level: 2 }).run();
const toggleBulletList = (editor: ReturnType<typeof useEditor>) =>
  editor.chain().focus().toggleBulletList().run();
const toggleOrderedList = (editor: ReturnType<typeof useEditor>) =>
  editor.chain().focus().toggleOrderedList().run();
const toggleCode = (editor: ReturnType<typeof useEditor>) =>
  editor.chain().focus().toggleCode().run();
const toggleBlockquote = (editor: ReturnType<typeof useEditor>) =>
  editor.chain().focus().toggleBlockquote().run();
const undo = (editor: ReturnType<typeof useEditor>) =>
  editor.chain().focus().undo().run();
const redo = (editor: ReturnType<typeof useEditor>) =>
  editor.chain().focus().redo().run();

const TOOLBAR_BUTTONS: ToolbarButton[] = [
  {
    label: "Bold",
    icon: "B",
    command: toggleBold,
    isActive: (editor) => editor.isActive("bold"),
  },
  {
    label: "Italic",
    icon: "I",
    command: toggleItalic,
    isActive: (editor) => editor.isActive("italic"),
  },
  {
    label: "H1",
    icon: "H1",
    command: setHeading1,
    isActive: (editor) => editor.isActive("heading", { level: 1 }),
  },
  {
    label: "H2",
    icon: "H2",
    command: setHeading2,
    isActive: (editor) => editor.isActive("heading", { level: 2 }),
  },
  {
    label: "List",
    icon: "☰",
    command: toggleBulletList,
    isActive: (editor) => editor.isActive("bulletList"),
  },
  {
    label: "1.",
    icon: "1.",
    command: toggleOrderedList,
    isActive: (editor) => editor.isActive("orderedList"),
  },
  {
    label: "Link",
    icon: "🔗",
    command: (editor) => {
      const url = window.prompt("Enter URL");
      if (url) {
        editor.chain().focus().setLink({ href: url }).run();
      }
    },
    isActive: (editor) => editor.isActive("link"),
  },
  {
    label: "</>",
    icon: "</>",
    command: toggleCode,
    isActive: (editor) => editor.isActive("code"),
  },
  {
    label: "❝",
    icon: "❝",
    command: toggleBlockquote,
    isActive: (editor) => editor.isActive("blockquote"),
  },
  {
    label: "↩",
    icon: "↩",
    command: undo,
    disabled: (editor) => !editor.can().undo(),
  },
  {
    label: "↪",
    icon: "↪",
    command: redo,
    disabled: (editor) => !editor.can().redo(),
  },
];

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
    <div className={`rounded-[2px] border border-border bg-bg-primary ${className}`}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 px-2 py-1.5 border-b border-border bg-bg-secondary">
        {TOOLBAR_BUTTONS.map((btn) => {
          const active = btn.isActive ? btn.isActive(editor) : false;
          const btnDisabled =
            disabled || (btn.disabled ? btn.disabled(editor) : false);
          return (
            <Button
              key={btn.label}
              size="sm"
              variant="outline"
              onClick={() => btn.command(editor)}
              disabled={btnDisabled}
              className={`h-7 w-7 p-0 ${
                active ? "bg-text-primary text-bg-primary border-border-strong" : ""
              }`}
              aria-pressed={active}
            >
              {btn.icon}
            </Button>
          );
        })}
      </div>

      <EditorContent
        className="min-h-[200px] leading-relaxed"
        editor={editor}
        disabled={disabled}
      />
      {isEmptyHtml(value) && (
        <p
          className="absolute -inset-px flex items-center justify-center pointer-events-none text-text-muted/60"
        >
          {placeholder}
        </p>
      )}
    </div>
  );
}
