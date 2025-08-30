import { Extension } from "@tiptap/core"

export const LineHeight = Extension.create({
  name: "lineHeight",

  addGlobalAttributes() {
    return [
      {
        types: ["paragraph", "heading"],
        attributes: {
          lineHeight: {
            default: "normal",
            parseHTML: element => element.style.lineHeight || "normal",
            renderHTML: attributes => {
              if (!attributes.lineHeight || attributes.lineHeight === "normal") {
                return {}
              }
              return { style: `line-height: ${attributes.lineHeight}` }
            },
          },
        },
      },
    ]
  },

  addCommands() {
    return {
      setLineHeight:
        (value: string) =>
        ({ commands }) => {
          // 🔹 on met à jour au lieu de recréer
          return (
            commands.updateAttributes("paragraph", { lineHeight: value }) ||
            commands.updateAttributes("heading", { lineHeight: value })
          )
        },
    }
  },
})
