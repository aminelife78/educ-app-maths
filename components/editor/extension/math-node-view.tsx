// extensions/math-node-view.tsx
import React, { useEffect, useRef } from 'react'
import { NodeViewWrapper } from '@tiptap/react'

interface MathNodeViewProps {
  node: {
    attrs: {
      latex: string
      displayMode: boolean
    }
  }
  updateAttributes: (attrs: any) => void
  selected: boolean
}

export const MathNodeView: React.FC<MathNodeViewProps> = ({
  node,
  updateAttributes,
  selected,
}) => {
  const mathRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const renderMath = async () => {
      if (mathRef.current && node.attrs.latex) {
        try {
          // Import KaTeX dynamiquement
          const katex = await import('katex')
          await import('katex/dist/katex.min.css')
          
          katex.render(node.attrs.latex, mathRef.current, {
            throwOnError: false,
            displayMode: node.attrs.displayMode,
            errorColor: '#cc0000',
            strict: false,
          })
        } catch (error) {
          console.error('Erreur de rendu KaTeX:', error)
          if (mathRef.current) {
            mathRef.current.textContent = node.attrs.latex
          }
        }
      }
    }

    renderMath()
  }, [node.attrs.latex, node.attrs.displayMode])

  return (
    <NodeViewWrapper
      as="span"
      className={`math-node ${selected ? 'ProseMirror-selectednode' : ''} ${
        node.attrs.displayMode ? 'math-display' : 'math-inline'
      }`}
      style={{
        display: node.attrs.displayMode ? 'block' : 'inline-block',
        margin: node.attrs.displayMode ? '1em 0' : '0 2px',
        padding: '4px 6px',
        backgroundColor: selected ? '#b4d5ff' : 'transparent',
        borderRadius: '4px',
        cursor: 'pointer',
        border: selected ? '2px solid #4a90e2' : '1px solid transparent',
      }}
    >
      <span
        ref={mathRef}
        className="katex-container"
        title={`LaTeX: ${node.attrs.latex}`}
      />
    </NodeViewWrapper>
  )
}