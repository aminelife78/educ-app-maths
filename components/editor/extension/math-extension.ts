// extensions/math-extension.ts
import { Node, mergeAttributes } from '@tiptap/core'

export interface MathOptions {
  HTMLAttributes: Record<string, any>,
  inline: boolean
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    math: {
      insertMath: (options: { latex: string, inline?: boolean }) => ReturnType
    }
  }
}

export const Math = Node.create<MathOptions>({
  name: 'math',

  addOptions() {
    return {
      HTMLAttributes: {},
      inline: true
    }
  },

  atom: true,

  group() {
    if (this.options.inline) {
      return 'inline'
    }
    return 'block'
  },

  inline() {
    return this.options.inline
  },

  addAttributes() {
    return {
      latex: {
        default: '',
        parseHTML: element => element.getAttribute('data-latex'),
        renderHTML: attributes => ({
          'data-latex': attributes.latex,
        }),
      },
      inline: {
        default: true,
        parseHTML: element => element.getAttribute('data-inline') === 'true',
        renderHTML: attributes => ({
          'data-inline': attributes.inline,
        }),
      }
    }
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-latex]',
        getAttrs: element => ({
          latex: element.getAttribute('data-latex'),
          inline: element.getAttribute('data-inline') !== 'false'
        })
      }
    ]
  },

  renderHTML({ node, HTMLAttributes }) {
    const { latex, inline } = node.attrs
    
    return [
      inline ? 'span' : 'div',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        'data-latex': latex,
        'data-inline': inline,
        class: `math-expression ${inline ? 'math-inline' : 'math-block'}`,
        style: inline 
          ? 'display: inline-block; margin: 0 2px; padding: 2px 4px;' 
          : 'display: block; margin: 1em 0; text-align: center; padding: 8px;'
      }),
      // Rendu HTML simple en attendant que KaTeX soit chargé
      `\\(${latex}\\)`
    ]
  },

  addCommands() {
    return {
      insertMath: (options) => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          attrs: {
            latex: options.latex,
            inline: options.inline ?? true
          }
        })
      }
    }
  }
})