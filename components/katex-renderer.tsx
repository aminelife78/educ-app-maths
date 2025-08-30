// components/katex-renderer.tsx
"use client"

import { useEffect, useRef } from 'react'

interface KatexRendererProps {
  latex: string
  displayMode?: boolean
  className?: string
}

export const KatexRenderer: React.FC<KatexRendererProps> = ({ 
  latex, 
  displayMode = false, 
  className = '' 
}) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const renderMath = async () => {
      if (containerRef.current && latex) {
        try {
          const katex = await import('katex')
          await import('katex/dist/katex.min.css')
          
          katex.render(latex, containerRef.current, {
            throwOnError: false,
            displayMode: displayMode,
            errorColor: '#cc0000',
            strict: false,
            trust: true,
          })
        } catch (error) {
          console.error('Erreur de rendu KaTeX:', error)
          if (containerRef.current) {
            containerRef.current.textContent = latex
          }
        }
      }
    }

    renderMath()
  }, [latex, displayMode])

  return (
    <span
      ref={containerRef}
      className={`katex-container ${className}`}
      title={`LaTeX: ${latex}`}
    />
  )
}