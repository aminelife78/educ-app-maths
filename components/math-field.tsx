"use client"

import { useEffect, useRef } from "react"

// 👉 Déclare le custom element pour TypeScript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "math-field": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        virtualkeyboardmode?: string
        smartfence?: string
        smartsuperscript?: string
        readonly?: string
      }
    }
  }
}

interface MathFieldProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function MathField({ value, onChange, placeholder }: MathFieldProps) {
  const mathFieldRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const loadMathLive = async () => {
      if (typeof window !== "undefined") {
        try {
          const { MathfieldElement } = await import("mathlive")

          if (mathFieldRef.current) {
            const mf = mathFieldRef.current as unknown as InstanceType<
              typeof MathfieldElement
            >

            mf.addEventListener("input", (evt: any) => {
              onChange((evt.target as any).value)
            })
          }
        } catch (error) {
          console.error("Erreur lors du chargement de MathLive:", error)
        }
      }
    }

    loadMathLive()
  }, [onChange])

  useEffect(() => {
    if (mathFieldRef.current) {
      const mf = mathFieldRef.current as any
      if (mf.value !== undefined && mf.value !== value) {
        mf.value = value
      }
    }
  }, [value])

  return (
    <div className="relative">
      <math-field
        ref={mathFieldRef}
        className="block w-full min-h-[60px] rounded-lg border border-gray-300 p-3 text-lg leading-relaxed"
        virtualkeyboardmode="manual"
        smartfence="true"
        smartsuperscript="true"
        readonly="false"
      >
        {value}
      </math-field>
      {placeholder && !value && (
        <div className="absolute inset-0 flex items-center px-3 text-gray-400 pointer-events-none">
          {placeholder}
        </div>
      )}
    </div>
  )
}
