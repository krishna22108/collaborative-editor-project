import React, { useCallback, useEffect, useState, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import { StarterKit } from '@tiptap/starter-kit';
import { Underline } from '@tiptap/extension-underline';
import { TextAlign } from '@tiptap/extension-text-align';
import { Link } from '@tiptap/extension-link';
import { Image } from '@tiptap/extension-image';
import { Highlight } from '@tiptap/extension-highlight';
import { Subscript } from '@tiptap/extension-subscript';
import { Superscript } from '@tiptap/extension-superscript';
import { TextStyle } from '@tiptap/extension-text-style';
import { FontFamily } from '@tiptap/extension-font-family';
import { Color } from '@tiptap/extension-color';
import { TaskList } from '@tiptap/extension-task-list';
import { TaskItem } from '@tiptap/extension-task-item';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import { Placeholder } from '@tiptap/extension-placeholder';
import { HardBreak } from '@tiptap/extension-hard-break';

import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, Highlighter,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Link as LinkIcon, Image as ImageIcon, List, ListOrdered,
  Heading1, Heading2, Heading3, Quote, Code, Undo, Redo,
  IndentDecrease, IndentIncrease, Subscript as SubscriptIcon,
  Superscript as SuperscriptIcon, CheckSquare, Table as TableIcon,
  Minus, Palette, FolderDown, MoreHorizontal, Copy,
  RotateCcw, Search, X, ChevronDown, ChevronLeft, Trash2, TableCellsMerge,
  Maximize2, Minimize2, FileText, Download,
  Printer, LayoutTemplate, ZoomIn, ZoomOut,
  Plus
} from 'lucide-react';
import { cn } from '../lib/utils';

const RichTextEditor = React.forwardRef(({
  content,
  onChange,
  placeholder = 'Start writing...',
  editable = true
}, ref) => {
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [wordCount, setWordCount] = useState({ words: 0, chars: 0 });
  const [zoom, setZoom] = useState(100);
  
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        hardBreak: false, // Disable default so we can use our own configuration if needed
      }),
      HardBreak.configure({
        keepMarks: true,
      }),
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Link.configure({ openOnClick: false }),
      Image,
      Highlight.configure({ multicolor: true }),
      Subscript,
      Superscript,
      TextStyle,
      FontFamily,
      Color,
      TaskList,
      TaskItem.configure({ nested: true }),
      Table.configure({ resizable: true }),
      TableRow,
      TableCell,
      TableHeader,
      Placeholder.configure({ placeholder }),
    ],
    content,
    editable,
    onUpdate: ({ editor }) => {
      onChangeRef.current(editor.getHTML());
      const text = editor.getText();
      setWordCount({
        words: text.trim() ? text.trim().split(/\s+/).length : 0,
        chars: text.length
      });
    },
  });

  React.useImperativeHandle(ref, () => editor);

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content, false);
    }
  }, [content, editor]);

  if (!editor) return null;

  const MenuButton = ({ onClick, isActive, disabled, title, children }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={cn(
        "p-1.5 rounded transition-colors text-slate-600 flex items-center justify-center",
        isActive && "bg-blue-100 text-blue-600",
        !isActive && "hover:bg-slate-100",
        disabled && "opacity-30 cursor-not-allowed"
      )}
    >
      {children}
    </button>
  );

  const Divider = () => <div className="w-px h-5 bg-slate-200 mx-1 shrink-0" />;

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      {/* Toolbar */}
      <div className="bg-white border-b border-slate-200 flex items-center gap-0.5 px-2 py-1 flex-wrap sticky top-0 z-30 shrink-0">
        <MenuButton onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Undo">
          <Undo className="w-4 h-4" />
        </MenuButton>
        <MenuButton onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Redo">
          <Redo className="w-4 h-4" />
        </MenuButton>
        
        <Divider />
        
        <MenuButton onClick={() => editor.chain().focus().toggleBold().run()} isActive={editor.isActive('bold')} title="Bold">
          <Bold className="w-4 h-4" />
        </MenuButton>
        <MenuButton onClick={() => editor.chain().focus().toggleItalic().run()} isActive={editor.isActive('italic')} title="Italic">
          <Italic className="w-4 h-4" />
        </MenuButton>
        <MenuButton onClick={() => editor.chain().focus().toggleUnderline().run()} isActive={editor.isActive('underline')} title="Underline">
          <UnderlineIcon className="w-4 h-4" />
        </MenuButton>
        
        <Divider />
        
        <MenuButton onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} isActive={editor.isActive('heading', { level: 1 })} title="H1">
          <Heading1 className="w-4 h-4" />
        </MenuButton>
        <MenuButton onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} isActive={editor.isActive('heading', { level: 2 })} title="H2">
          <Heading2 className="w-4 h-4" />
        </MenuButton>
        
        <Divider />
        
        <MenuButton onClick={() => editor.chain().focus().toggleBulletList().run()} isActive={editor.isActive('bulletList')} title="List">
          <List className="w-4 h-4" />
        </MenuButton>
        <MenuButton onClick={() => editor.chain().focus().toggleOrderedList().run()} isActive={editor.isActive('orderedList')} title="Numbers">
          <ListOrdered className="w-4 h-4" />
        </MenuButton>

        <Divider />

        <MenuButton onClick={() => editor.chain().focus().setTextAlign('left').run()} isActive={editor.isActive({ textAlign: 'left' })} title="Left">
          <AlignLeft className="w-4 h-4" />
        </MenuButton>
        <MenuButton onClick={() => editor.chain().focus().setTextAlign('center').run()} isActive={editor.isActive({ textAlign: 'center' })} title="Center">
          <AlignCenter className="w-4 h-4" />
        </MenuButton>
        
        <Divider />
        
        <MenuButton onClick={() => setShowLinkModal(true)} isActive={editor.isActive('link')} title="Link">
          <LinkIcon className="w-4 h-4" />
        </MenuButton>
        <MenuButton onClick={() => setShowImageModal(true)} title="Image">
          <ImageIcon className="w-4 h-4" />
        </MenuButton>

        <div className="ml-auto flex items-center gap-1">
            <button onClick={() => {}} className="p-1.5 hover:bg-slate-100 rounded text-slate-400" title="Print (Coming Soon)">
                <Printer className="w-4 h-4" />
            </button>
            <button onClick={() => {}} className="p-1.5 hover:bg-slate-100 rounded text-slate-400" title="Download (Coming Soon)">
                <Download className="w-4 h-4" />
            </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50 flex justify-center custom-scrollbar">
        <div 
          className="bg-white shadow-lg min-h-[1056px] w-full max-w-[816px] relative ring-1 ring-slate-200 p-8 md:p-16 lg:p-20 transition-transform duration-200"
          style={{
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'top center',
          }}
        >
          <style>{`
            .ProseMirror p { margin-bottom: 0.5em; }
            .ProseMirror:focus { outline: none; }
            .ProseMirror { min-height: 900px; }
          `}</style>
          <EditorContent editor={editor} className="prose prose-slate max-w-none" />
        </div>
      </div>

      {/* Footer */}
      <div className="h-8 bg-white border-t border-slate-200 px-4 flex items-center justify-between text-[10px] text-slate-500 shrink-0">
        <div className="flex items-center gap-4 font-medium">
          <span>{wordCount.words} words</span>
          <span>{wordCount.chars} characters</span>
        </div>
        <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
                <button onClick={() => setZoom(Math.max(50, zoom - 10))} className="p-1 hover:bg-slate-100 rounded"><ZoomOut className="w-3.5 h-3.5" /></button>
                <span className="w-8 text-center font-bold">{zoom}%</span>
                <button onClick={() => setZoom(Math.min(200, zoom + 10))} className="p-1 hover:bg-slate-100 rounded"><ZoomIn className="w-3.5 h-3.5" /></button>
            </div>
        </div>
      </div>

      {/* Modals */}
      {showLinkModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100]" onClick={() => setShowLinkModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl border border-slate-200" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-4 text-slate-900">Insert Link</h3>
            <input
              type="url"
              placeholder="https://example.com"
              value={linkUrl}
              onChange={e => setLinkUrl(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              autoFocus
            />
            <div className="flex gap-2 mt-6">
              <button onClick={() => { if(linkUrl) { editor.chain().focus().setLink({ href: linkUrl }).run(); setLinkUrl(''); setShowLinkModal(false); } }} className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 shadow-sm transition-all">Insert</button>
              <button onClick={() => setShowLinkModal(false)} className="flex-1 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-all">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showImageModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100]" onClick={() => setShowImageModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl border border-slate-200" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-4 text-slate-900">Insert Image URL</h3>
            <input
              type="url"
              placeholder="https://example.com/image.jpg"
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              autoFocus
            />
            <div className="flex gap-2 mt-6">
              <button onClick={() => { if(imageUrl) { editor.chain().focus().setImage({ src: imageUrl }).run(); setImageUrl(''); setShowImageModal(false); } }} className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 shadow-sm transition-all">Insert</button>
              <button onClick={() => setShowImageModal(false)} className="flex-1 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-all">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default RichTextEditor;
