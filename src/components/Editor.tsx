import { useEffect, useRef } from 'react'
import { basicSetup, EditorView } from 'codemirror'
import { Compartment, EditorState } from '@codemirror/state'
import { keymap } from '@codemirror/view'
import { indentWithTab } from '@codemirror/commands'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'

export type EditorHandle = { insert: (t: string) => void }
export default function Editor({ value, onChange, theme, handle, readOnly }: { value: string; onChange: (v: string) => void; theme: 'dark' | 'light'; handle?: { current: EditorHandle | null }; readOnly?: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView | null>(null)
  const themeC = useRef(new Compartment())
  const cb = useRef(onChange); cb.current = onChange
  useEffect(() => {
    const v = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: value,
        extensions: [basicSetup, python(), EditorState.tabSize.of(4), keymap.of([indentWithTab]),
          EditorView.contentAttributes.of({ 'aria-label': 'Python code editor. Press Escape then Tab to leave the editor.', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' }),
          EditorView.theme({ '&': { fontSize: '16px' }, '.cm-scroller': { fontFamily: 'ui-monospace, Menlo, Consolas, monospace' } }),
          EditorState.readOnly.of(!!readOnly),
          themeC.current.of(theme === 'dark' ? oneDark : []),
          EditorView.updateListener.of((u) => { if (u.docChanged) cb.current(u.state.doc.toString()) })]
      })
    })
    view.current = v
    if (handle) handle.current = { insert: (t) => { v.dispatch(v.state.replaceSelection(t)); v.focus() } }
    return () => v.destroy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => { view.current?.dispatch({ effects: themeC.current.reconfigure(theme === 'dark' ? oneDark : []) }) }, [theme])
  useEffect(() => { const v = view.current; if (v && v.state.doc.toString() !== value) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value } }) }, [value])
  return <div className="editor" ref={host} />
}
