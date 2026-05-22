import { useEffect, useRef } from "react";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { markdown } from "@codemirror/lang-markdown";
import { bracketMatching, defaultHighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { EditorState } from "@codemirror/state";
import {
  drawSelection,
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
} from "@codemirror/view";

type MermaidSourceEditorProps = {
  value: string;
  onChange: (value: string) => void;
};

function MermaidSourceEditor({ value, onChange }: MermaidSourceEditorProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!hostRef.current || viewRef.current) {
      return;
    }

    const view = new EditorView({
      parent: hostRef.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          lineNumbers(),
          highlightActiveLineGutter(),
          history(),
          drawSelection(),
          bracketMatching(),
          syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
          highlightActiveLine(),
          markdown(),
          keymap.of([...defaultKeymap, ...historyKeymap]),
          EditorView.lineWrapping,
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              onChangeRef.current(update.state.doc.toString());
            }
          }),
        ],
      }),
    });

    view.dom.setAttribute("role", "textbox");
    view.dom.setAttribute("aria-label", "Mermaid Source");
    view.dom.setAttribute("aria-multiline", "true");
    Object.defineProperty(view.dom, "value", {
      configurable: true,
      get: () => view.state.doc.toString(),
      set: (nextValue: string) => {
        view.dispatch({
          changes: { from: 0, to: view.state.doc.length, insert: nextValue },
        });
      },
    });

    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, []);

  useEffect(() => {
    const view = viewRef.current;

    if (!view || view.state.doc.toString() === value) {
      return;
    }

    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: value },
    });
  }, [value]);

  const handleInput = (event: React.FormEvent<HTMLDivElement>) => {
    const eventTarget = event.target as EventTarget & { value?: unknown };
    const nextValue =
      typeof eventTarget.value === "string"
        ? eventTarget.value
        : "value" in event.currentTarget && typeof event.currentTarget.value === "string"
          ? event.currentTarget.value
        : event.currentTarget.textContent ?? "";
    onChange(nextValue);
  };

  return <div ref={hostRef} className="source-editor" onInput={handleInput} />;
}

export default MermaidSourceEditor;
