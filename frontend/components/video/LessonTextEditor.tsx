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

import { Fragment, useCallback, useEffect, useRef } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { sanitizeHtml, isEmptyHtml } from "@/lib/utils/sanitize-html";
import { Button } from "@/components/ui/Button";
import {
  Bold,
  Italic,
  Heading,
  List,
  ListOrdered,
  Link,
  Code,
  Quote,
  Undo,
  Redo,
  Strikethrough,
} from "lucide-react";

interface LessonTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

type ToolbarButton = {
  label: string;
  icon: React.ReactNode;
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
    icon: <Bold className="h-4 w-4" />,
    command: toggleBold,
    isActive: (editor) => editor.isActive("bold"),
  },
  {
    label: "Italic",
    icon: <Italic className="h-4 w-4" />,
    command: toggleItalic,
    isActive: (editor) => editor.isActive("italic"),
  },
  {
    label: "Strikethrough",
    icon: <Strikethrough className="h-4 w-4" />,
    command: (editor) => editor.chain().focus().toggleStrike().run(),
    isActive: (editor) => editor.isActive("strike"),
  },
  {
    label: "H1",
    icon: <Heading className="h-4 w-4" />,
    command: setHeading1,
    isActive: (editor) => editor.isActive("heading", { level: 1 }),
  },
  {
    label: "H2",
    icon: <Heading className="h-4 w-4" />,
    command: setHeading2,
    isActive: (editor) => editor.isActive("heading", { level: 2 }),
  },
  {
    label: "Bullet list",
    icon: <List className="h-4 w-4" />,
    command: toggleBulletList,
    isActive: (editor) => editor.isActive("bulletList"),
  },
  {
    label: "Ordered list",
    icon: <ListOrdered className="h-4 w-4" />,
    command: toggleOrderedList,
    isActive: (editor) => editor.isActive("orderedList"),
  },
  {
    label: "Link",
    icon: <Link className="h-4 w-4" />,
    command: (editor) => {
      const url = window.prompt("Enter URL");
      if (url) {
        editor.chain().focus().setLink({ href: url }).run();
      }
    },
    isActive: (editor) => editor.isActive("link"),
  },
  {
    label: "Code",
    icon: <Code className="h-4 w-4" />,
    command: toggleCode,
    isActive: (editor) => editor.isActive("code"),
  },
  {
    label: "Quote",
    icon: <Quote className="h-4 w-4" />,
    command: toggleBlockquote,
    isActive: (editor) => editor.isActive("blockquote"),
  },
  {
    label: "Undo",
    icon: <Undo className="h-4 w-4" />,
    command: undo,
    disabled: (editor) => !editor.can().undo(),
  },
  {
    label: "Redo",
    icon: <Redo className="h-4 w-4" />,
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
    <div className={`flex flex-col min-h-[320px] rounded-[2px] border border-border bg-bg-primary ${className}`}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-0.5 px-3 py-2 border-b border-border bg-bg-secondary/50">
        {TOOLBAR_BUTTONS.map((btn, idx) => {
          const active = btn.isActive ? btn.isActive(editor) : false;
          const btnDisabled =
            disabled || (btn.disabled ? btn.disabled(editor) : false);

          // Subtle separator between logical groups of controls.
          const showSeparator =
            idx > 0 && [3, 5, 7, 10].includes(idx); // after formatting, headings, lists, link/code/quote

          return (
            <Fragment key={btn.label}>
              {showSeparator && (
                <span className="h-4 w-px bg-border mx-1" aria-hidden="true" />
              )}
              <Button
                size="sm"
                variant="outline"
                onClick={() => btn.command(editor)}
                disabled={btnDisabled}
                className={`h-8 w-8 p-0 rounded-lg ${
                  active
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "text-text-secondary hover:bg-bg-tertiary hover:text-text-primary"
                }`}
                aria-pressed={active}
                title={btn.label}
              >
                <span className="h-4 w-4 flex items-center justify-center">
                  {btn.icon}
                </span>
              </Button>
            </Fragment>
          );
        })}
      </div>

      {/* Editor body — fills remaining height and scrolls internally */}
      <div className="flex-1 min-h-0 relative overflow-hidden">
        <EditorContent
          className="flex-1 min-h-0 leading-relaxed outline-none"
          editor={editor}
          disabled={disabled}
        />
        {isEmptyHtml(value) && (
          <p
            className="absolute inset-0 flex items-center justify-center pointer-events-none text-text-muted/60"
          >
            {placeholder}
          </p>
        )}
      </div>
    </div>
  );
}
