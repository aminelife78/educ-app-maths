
// // // rich-text-editor.tsx
// import type React from "react";
// import { useEditor, EditorContent } from "@tiptap/react";
// import StarterKit from "@tiptap/starter-kit";
// import { Table } from "@tiptap/extension-table";
// import TableRow from "@tiptap/extension-table-row";
// import TableHeader from "@tiptap/extension-table-header";
// import TableCell from "@tiptap/extension-table-cell";
// import TextAlign from "@tiptap/extension-text-align";
// import Highlight from "@tiptap/extension-highlight";
// import Superscript from "@tiptap/extension-superscript";
// import Subscript from "@tiptap/extension-subscript";
// import { Button } from "@/components/ui/button";
// import { Separator } from "@/components/ui/separator";
// import Image from "@tiptap/extension-image";

// import {
//   DropdownMenu,
//   DropdownMenuTrigger,
//   DropdownMenuContent,
//   DropdownMenuItem,
// } from "@/components/ui/dropdown-menu";
// import { Sliders } from "lucide-react"; // une icône pour interligne

// import {
//   Bold,
//   Italic,
//   UnderlineIcon,
//   List,
//   ListOrdered,
//   Quote,
//   Undo,
//   Redo,
//   ImageIcon,
//   TableIcon,
//   AlignLeft,
//   AlignCenter,
//   AlignRight,
//   AlignJustify,
//   Heading1,
//   Heading2,
//   Heading3,
//   Upload,
//   Calculator,
//   Highlighter,
//   Superscript as SuperscriptIcon,
//   Subscript as SubscriptIcon,
// } from "lucide-react";
// import { useRef, useState, useEffect } from "react";
// import { MathInputDialog } from "./math-input-dialog";
// import { Math } from "./extension/math-extension";

// import "prosemirror-view/style/prosemirror.css";
// import "katex/dist/katex.min.css";
// import { TableControls } from "../table-controls";
// import { LineHeight } from "./extension/line-height";

// // Ajout du type pour setLineHeight à la chaîne de commandes Tiptap
// declare module "@tiptap/core" {
//   interface Commands<ReturnType> {
//     lineHeight: {
//       setLineHeight: (value: string) => ReturnType;
//     };
//   }
// }

// interface RichTextEditorProps {
//   content: string;
//   onChange: (content: string) => void;
//   placeholder?: string;
// }

// // 🔹 Extension Image personnalisée avec alignement
// const CustomImage = Image.extend({
//   addAttributes() {
//     return {
//       ...this.parent?.(),
//       align: {
//         default: "center",
//         parseHTML: (element) => element.getAttribute("data-align") || "center",
//         renderHTML: (attributes) => {
//           return {
//             "data-align": attributes.align,
//             class: `max-w-full h-auto rounded-lg shadow-sm my-4 ${
//               attributes.align === "left"
//                 ? "float-left mr-4"
//                 : attributes.align === "right"
//                   ? "float-right ml-4"
//                   : "block mx-auto float-none"
//             }`,
//           };
//         },
//       },
//     };
//   },
// });

// export function RichTextEditor({
//   content,
//   onChange,
//   placeholder,
// }: RichTextEditorProps) {
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [mathDialogOpen, setMathDialogOpen] = useState(false);
//   const [uploadingImage, setUploadingImage] = useState(false);
//   const [showHighlightColors, setShowHighlightColors] = useState(false);

//   // Couleurs de surlignage disponibles
//   const highlightColors = [
//     { name: "Jaune", color: "#fff59d" },
//     { name: "Vert", color: "#c8e6c9" },
//     { name: "Bleu", color: "#bbdefb" },
//     { name: "Rose", color: "#f8bbd9" },
//     { name: "Orange", color: "#ffcc80" },
//     { name: "Violet", color: "#d1c4e9" },
//     { name: "Rouge", color: "#ffcdd2" },
//     { name: "Gris", color: "#eeeeee" },
//   ];

//   const editor = useEditor({
//     extensions: [
//       StarterKit.configure({
//         heading: {
//           levels: [1, 2, 3],
//         },
//       }),
//       Math.configure({
//         HTMLAttributes: { class: "math-expression" },
//         inline: true,
//       }),
//       // 🔹 Extension Highlight avec couleurs multiples
//       Highlight.configure({
//         multicolor: true,
//         HTMLAttributes: {
//           class: "highlight-mark",
//         },
//       }),
//       // 🔹 Extension Superscript
//       Superscript.configure({
//         HTMLAttributes: {
//           class: "text-superscript",
//         },
//       }),
//       // 🔹 Extension Subscript
//       Subscript.configure({
//         HTMLAttributes: {
//           class: "text-subscript",
//         },
//       }),
//       Table.configure({
//         resizable: true,
//         HTMLAttributes: { class: "prose-table" },
//       }),
//       TableRow,
//       TableHeader,
//       TableCell,
//       // 🔹 Ici on utilise l'extension image personnalisée
//       CustomImage.configure({
//         inline: false,
//         allowBase64: true,
//       }),
//       TextAlign.configure({
//         types: ["heading", "paragraph"],
//       }),
//       LineHeight,
//     ],

//     content: content,

//     onUpdate: ({ editor }) => {
//       onChange(editor.getHTML());
//     },

//     editorProps: {
//       attributes: {
//         class:
//           "prose prose-sm sm:prose max-w-none focus:outline-none min-h-[200px] p-4 prose-ul:list-disc prose-ul:list-inside prose-ol:list-decimal prose-ol:list-inside",
//         style: "white-space: pre-wrap;",
//       },
//     },

//     immediatelyRender: false,
//   });

//   useEffect(() => {
//     if (editor && content !== editor.getHTML()) {
//       editor.commands.setContent(content, { emitUpdate: false });
//     }
//   }, [content, editor]);

//   useEffect(() => {
//     const renderMathInDOM = async () => {
//       const mathElements = document.querySelectorAll(
//         ".math-expression[data-latex]"
//       );
//       if (mathElements.length > 0) {
//         try {
//           const katex = await import("katex");
//           await import("katex/dist/katex.min.css");
//           mathElements.forEach((element) => {
//             const latex = element.getAttribute("data-latex");
//             const isInline = element.getAttribute("data-inline") !== "false";
//             if (latex && element instanceof HTMLElement) {
//               try {
//                 katex.render(latex, element, {
//                   throwOnError: false,
//                   displayMode: !isInline,
//                   errorColor: "#cc0000",
//                   strict: false,
//                   trust: true,
//                 });
//               } catch (error) {
//                 element.textContent = latex;
//               }
//             }
//           });
//         } catch (error) {
//           console.error("Erreur KaTeX:", error);
//         }
//       }
//     };
//     const timeout = setTimeout(renderMathInDOM, 100);
//     return () => clearTimeout(timeout);
//   }, [content]);

//   if (!editor) {
//     return (
//       <div className="border border-gray-300 rounded-lg bg-white">
//         <div className="h-12 bg-gray-50 border-b animate-pulse"></div>
//         <div className="min-h-[200px] p-4">
//           <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
//           <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
//         </div>
//       </div>
//     );
//   }

//   const insertImageFromUrl = () => {
//     const url = prompt("URL de l'image:");
//     if (url && url.trim()) {
//       editor.chain().focus().setImage({ src: url.trim() }).run();
//     }
//   };

//   const handleImageUpload = async (
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = event.target.files?.[0];
//     if (!file) return;
//     if (!file.type.startsWith("image/")) {
//       alert("Veuillez sélectionner une image valide.");
//       return;
//     }
//     if (file.size > 5 * 1024 * 1024) {
//       alert("Image trop volumineuse (max 5MB).");
//       return;
//     }
//     setUploadingImage(true);
//     try {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         const result = e.target?.result as string;
//         if (result) {
//           editor.chain().focus().setImage({ src: result }).run();
//           setUploadingImage(false);
//         }
//       };
//       reader.readAsDataURL(file);
//     } catch (error) {
//       alert("Erreur lors du traitement de l'image.");
//       setUploadingImage(false);
//     } finally {
//       if (fileInputRef.current) fileInputRef.current.value = "";
//     }
//   };

//   const insertTable = () => {
//     if (editor.can().insertTable({ rows: 3, cols: 3, withHeaderRow: true })) {
//       editor
//         .chain()
//         .focus()
//         .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
//         .run();
//     }
//   };

//   const insertMath = (latex: string, displayMode: boolean = false) => {
//     if (!latex.trim()) return;
//     editor
//       .chain()
//       .focus()
//       .insertMath({ latex: latex.trim(), inline: !displayMode })
//       .run();
//   };

//   const isAligned = (align: "left" | "center" | "right" | "justify") => {
//     return (
//       editor.isActive("paragraph", { textAlign: align }) ||
//       editor.isActive("heading", { textAlign: align })
//     );
//   };

//   // 🔹 Fonction pour appliquer un surlignage avec une couleur
//   const toggleHighlight = (color?: string) => {
//     if (color) {
//       editor.chain().focus().toggleHighlight({ color }).run();
//     } else {
//       editor.chain().focus().toggleHighlight().run();
//     }
//     setShowHighlightColors(false);
//   };

//   // 🔹 Fonction pour supprimer le surlignage
//   const removeHighlight = () => {
//     editor.chain().focus().unsetHighlight().run();
//     setShowHighlightColors(false);
//   };

//   return (
//     <div className="border border-gray-300 rounded-lg bg-white">
//       <input
//         aria-label="ajouter une image"
//         ref={fileInputRef}
//         type="file"
//         accept="image/*"
//         onChange={handleImageUpload}
//         className="hidden"
//       />

//       {/* Toolbar */}
//       <div className="border-b border-gray-200 p-3 flex flex-wrap items-center gap-1 bg-gray-50 relative">
//         {/* Formatage */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleBold().run()}
//             className={editor.isActive("bold") ? "bg-gray-200" : ""}
//           >
//             <Bold className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleItalic().run()}
//             className={editor.isActive("italic") ? "bg-gray-200" : ""}
//           >
//             <Italic className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleUnderline().run()}
//             className={editor.isActive("underline") ? "bg-gray-200" : ""}
//           >
//             <UnderlineIcon className="w-4 h-4" />
//           </Button>
          
//           {/* 🔹 Bouton Superscript */}
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleSuperscript().run()}
//             className={editor.isActive("superscript") ? "bg-gray-200" : ""}
//             title="Exposant"
//           >
//             <SuperscriptIcon className="w-4 h-4" />
//           </Button>

//           {/* 🔹 Bouton Subscript */}
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleSubscript().run()}
//             className={editor.isActive("subscript") ? "bg-gray-200" : ""}
//             title="Indice"
//           >
//             <SubscriptIcon className="w-4 h-4" />
//           </Button>

//           {/* 🔹 Bouton Surlignage avec menu déroulant */}
//           <div className="relative">
//             <Button
//               variant="ghost"
//               size="sm"
//               onClick={() => setShowHighlightColors(!showHighlightColors)}
//               className={`${editor.isActive("highlight") ? "bg-yellow-200" : ""} relative`}
//               title="Surligner"
//             >
//               <Highlighter className="w-4 h-4" />
//               {editor.isActive("highlight") && (
//                 <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-yellow-400 rounded-full"></div>
//               )}
//             </Button>

//             {/* Menu des couleurs de surlignage */}
//             {showHighlightColors && (
//               <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-50 min-w-[200px]">
//                 <div className="grid grid-cols-4 gap-1 mb-2">
//                   {highlightColors.map((highlight) => (
//                     <button
//                       key={highlight.color}
//                       onClick={() => toggleHighlight(highlight.color)}
//                       className="w-8 h-8 rounded border-2 border-gray-300 hover:border-gray-400 transition-colors"
//                       style={{ backgroundColor: highlight.color }}
//                       title={highlight.name}
//                     />
//                   ))}
//                 </div>
//                 <div className="border-t pt-2">
//                   <button
//                     onClick={() => toggleHighlight()}
//                     className="w-full text-left px-2 py-1 hover:bg-gray-100 rounded text-sm"
//                   >
//                     Surlignage par défaut
//                   </button>
//                   <button
//                     onClick={removeHighlight}
//                     className="w-full text-left px-2 py-1 hover:bg-gray-100 rounded text-sm text-red-600"
//                   >
//                     Supprimer le surlignage
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         <Separator orientation="vertical" className="h-6" />
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" size="sm" title="Interligne">
//               <Sliders className="w-4 h-4" />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent>
//             <DropdownMenuItem
//               onClick={() => editor.chain().focus().setLineHeight("1").run()}
//             >
//               Simple (1)
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               onClick={() => editor.chain().focus().setLineHeight("1.5").run()}
//             >
//               1.5
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               onClick={() => editor.chain().focus().setLineHeight("2").run()}
//             >
//               Double (2)
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               onClick={() =>
//                 editor.chain().focus().setLineHeight("normal").run()
//               }
//             >
//               Par défaut
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//         <Separator orientation="vertical" className="h-6" />

//         {/* Titres */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() =>
//               editor.chain().focus().toggleHeading({ level: 1 }).run()
//             }
//             className={
//               editor.isActive("heading", { level: 1 }) ? "bg-gray-200" : ""
//             }
//           >
//             <Heading1 className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() =>
//               editor.chain().focus().toggleHeading({ level: 2 }).run()
//             }
//             className={
//               editor.isActive("heading", { level: 2 }) ? "bg-gray-200" : ""
//             }
//           >
//             <Heading2 className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() =>
//               editor.chain().focus().toggleHeading({ level: 3 }).run()
//             }
//             className={
//               editor.isActive("heading", { level: 3 }) ? "bg-gray-200" : ""
//             }
//           >
//             <Heading3 className="w-4 h-4" />
//           </Button>
//         </div>

//         <Separator orientation="vertical" className="h-6" />

//         {/* Listes */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleBulletList().run()}
//             className={editor.isActive("bulletList") ? "bg-gray-200" : ""}
//             title="Liste à puces"
//           >
//             <List className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleOrderedList().run()}
//             className={editor.isActive("orderedList") ? "bg-gray-200" : ""}
//             title="Liste numérotée"
//           >
//             <ListOrdered className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleBlockquote().run()}
//             className={editor.isActive("blockquote") ? "bg-gray-200" : ""}
//             title="Citation"
//           >
//             <Quote className="w-4 h-4" />
//           </Button>
//         </div>

//         <Separator orientation="vertical" className="h-6" />

//         {/* Alignement texte */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().setTextAlign("left").run()}
//             className={isAligned("left") ? "bg-gray-200" : ""}
//           >
//             <AlignLeft className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().setTextAlign("center").run()}
//             className={isAligned("center") ? "bg-gray-200" : ""}
//           >
//             <AlignCenter className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().setTextAlign("right").run()}
//             className={isAligned("right") ? "bg-gray-200" : ""}
//           >
//             <AlignRight className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().setTextAlign("justify").run()}
//             className={isAligned("justify") ? "bg-gray-200" : ""}
//           >
//             <AlignJustify className="w-4 h-4" />
//           </Button>
//         </div>

//         {/* 🔹 Alignement des images quand une image est sélectionnée */}
//         {editor.isActive("image") && (
//           <>
//             <Separator orientation="vertical" className="h-6" />
//             <div className="flex items-center gap-1">
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={() =>
//                   editor
//                     .chain()
//                     .focus()
//                     .updateAttributes("image", { align: "left" })
//                     .run()
//                 }
//               >
//                 <AlignLeft className="w-4 h-4" />
//               </Button>
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={() =>
//                   editor
//                     .chain()
//                     .focus()
//                     .updateAttributes("image", { align: "center" })
//                     .run()
//                 }
//               >
//                 <AlignCenter className="w-4 h-4" />
//               </Button>
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={() =>
//                   editor
//                     .chain()
//                     .focus()
//                     .updateAttributes("image", { align: "right" })
//                     .run()
//                 }
//               >
//                 <AlignRight className="w-4 h-4" />
//               </Button>
//             </div>
//           </>
//         )}

//         <Separator orientation="vertical" className="h-6" />

//         {/* Médias */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => fileInputRef.current?.click()}
//           >
//             <Upload className="w-4 h-4" />
//           </Button>
//           <Button variant="ghost" size="sm" onClick={insertImageFromUrl}>
//             <ImageIcon className="w-4 h-4" />
//           </Button>
//           <TableControls editor={editor} />

//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => setMathDialogOpen(true)}
//             className="bg-blue-50 hover:bg-blue-100 text-blue-700"
//           >
//             <Calculator className="w-4 h-4" />
//           </Button>
//         </div>

//         <Separator orientation="vertical" className="h-6" />

//         {/* Historique */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().undo().run()}
//             disabled={!editor.can().undo()}
//           >
//             <Undo className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().redo().run()}
//             disabled={!editor.can().redo()}
//           >
//             <Redo className="w-4 h-4" />
//           </Button>
//         </div>
//       </div>

//       {/* Zone d'édition */}
//       <div className="relative">
//         <EditorContent
//           editor={editor}
//           className="min-h-[200px] max-h-[500px] overflow-y-auto focus-within:outline-none"
//         />
//         {editor.isEmpty && (
//           <div className="absolute top-4 left-4 text-gray-400 pointer-events-none">
//             {placeholder || "Commencez à écrire..."}
//           </div>
//         )}
//       </div>

//       {uploadingImage && (
//         <div className="p-2 text-sm text-gray-600 bg-blue-50 border-t flex items-center gap-2">
//           <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
//           📤 Traitement de l'image en cours...
//         </div>
//       )}

//       <MathInputDialog
//         open={mathDialogOpen}
//         onOpenChange={setMathDialogOpen}
//         onInsert={insertMath}
//       />
//     </div>
//   );
// }




// // rich-text-editor.tsx

// import type React from "react";
// import { useEditor, EditorContent } from "@tiptap/react";
// import StarterKit from "@tiptap/starter-kit";
// import { Table } from "@tiptap/extension-table";
// import TableRow from "@tiptap/extension-table-row";
// import TableHeader from "@tiptap/extension-table-header";
// import TableCell from "@tiptap/extension-table-cell";
// import TextAlign from "@tiptap/extension-text-align";
// import Highlight from "@tiptap/extension-highlight";
// import { Button } from "@/components/ui/button";
// import { Separator } from "@/components/ui/separator";
// import Image from "@tiptap/extension-image";

// import {
//   DropdownMenu,
//   DropdownMenuTrigger,
//   DropdownMenuContent,
//   DropdownMenuItem,
// } from "@/components/ui/dropdown-menu";
// import { Sliders } from "lucide-react"; // une icône pour interligne

// import {
//   Bold,
//   Italic,
//   UnderlineIcon,
//   List,
//   ListOrdered,
//   Quote,
//   Undo,
//   Redo,
//   ImageIcon,
//   TableIcon,
//   AlignLeft,
//   AlignCenter,
//   AlignRight,
//   AlignJustify,
//   Heading1,
//   Heading2,
//   Heading3,
//   Upload,
//   Calculator,
//   Highlighter,
// } from "lucide-react";
// import { useRef, useState, useEffect } from "react";
// import { MathInputDialog } from "./math-input-dialog";
// import { Math } from "./extension/math-extension";

// import "prosemirror-view/style/prosemirror.css";
// import "katex/dist/katex.min.css";
// import { TableControls } from "../table-controls";
// import { LineHeight } from "./extension/line-height";

// interface RichTextEditorProps {
//   content: string;
//   onChange: (content: string) => void;
//   placeholder?: string;
// }

// // 🔹 Extension Image personnalisée avec alignement
// const CustomImage = Image.extend({
//   addAttributes() {
//     return {
//       ...this.parent?.(),
//       align: {
//         default: "center",
//         parseHTML: (element) => element.getAttribute("data-align") || "center",
//         renderHTML: (attributes) => {
//           return {
//             "data-align": attributes.align,
//             class: `max-w-full h-auto rounded-lg shadow-sm my-4 ${
//               attributes.align === "left"
//                 ? "float-left mr-4"
//                 : attributes.align === "right"
//                   ? "float-right ml-4"
//                   : "block mx-auto float-none"
//             }`,
//           };
//         },
//       },
//     };
//   },
// });

// export function RichTextEditor({
//   content,
//   onChange,
//   placeholder,
// }: RichTextEditorProps) {
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [mathDialogOpen, setMathDialogOpen] = useState(false);
//   const [uploadingImage, setUploadingImage] = useState(false);
//   const [showHighlightColors, setShowHighlightColors] = useState(false);

//   // Couleurs de surlignage disponibles
//   const highlightColors = [
//     { name: "Jaune", color: "#fff59d" },
//     { name: "Vert", color: "#c8e6c9" },
//     { name: "Bleu", color: "#bbdefb" },
//     { name: "Rose", color: "#f8bbd9" },
//     { name: "Orange", color: "#ffcc80" },
//     { name: "Violet", color: "#d1c4e9" },
//     { name: "Rouge", color: "#ffcdd2" },
//     { name: "Gris", color: "#eeeeee" },
//   ];

//   const editor = useEditor({
//     extensions: [
//       StarterKit.configure({
//         heading: {
//           levels: [1, 2, 3],
//         },
//       }),
//       Math.configure({
//         HTMLAttributes: { class: "math-expression" },
//         inline: true,
//       }),
//       // 🔹 Extension Highlight avec couleurs multiples
//       Highlight.configure({
//         multicolor: true,
//         HTMLAttributes: {
//           class: "highlight-mark",
//         },
//       }),
//       Table.configure({
//         resizable: true,
//         HTMLAttributes: { class: "prose-table" },
//       }),
//       TableRow,
//       TableHeader,
//       TableCell,
//       // 🔹 Ici on utilise l'extension image personnalisée
//       CustomImage.configure({
//         inline: false,
//         allowBase64: true,
//       }),
//       TextAlign.configure({
//         types: ["heading", "paragraph"],
//       }),
//       LineHeight,
//     ],

//     content: content,

//     onUpdate: ({ editor }) => {
//       onChange(editor.getHTML());
//     },

//     editorProps: {
//       attributes: {
//         class:
//           "prose prose-sm sm:prose max-w-none focus:outline-none min-h-[200px] p-4 prose-ul:list-disc prose-ul:list-inside prose-ol:list-decimal prose-ol:list-inside",
//         style: "white-space: pre-wrap;",
//       },
//     },

//     immediatelyRender: false,
//   });

//   useEffect(() => {
//     if (editor && content !== editor.getHTML()) {
//       editor.commands.setContent(content, { emitUpdate: false });
//     }
//   }, [content, editor]);

//   useEffect(() => {
//     const renderMathInDOM = async () => {
//       const mathElements = document.querySelectorAll(
//         ".math-expression[data-latex]"
//       );
//       if (mathElements.length > 0) {
//         try {
//           const katex = await import("katex");
//           await import("katex/dist/katex.min.css");
//           mathElements.forEach((element) => {
//             const latex = element.getAttribute("data-latex");
//             const isInline = element.getAttribute("data-inline") !== "false";
//             if (latex && element instanceof HTMLElement) {
//               try {
//                 katex.render(latex, element, {
//                   throwOnError: false,
//                   displayMode: !isInline,
//                   errorColor: "#cc0000",
//                   strict: false,
//                   trust: true,
//                 });
//               } catch (error) {
//                 element.textContent = latex;
//               }
//             }
//           });
//         } catch (error) {
//           console.error("Erreur KaTeX:", error);
//         }
//       }
//     };
//     const timeout = setTimeout(renderMathInDOM, 100);
//     return () => clearTimeout(timeout);
//   }, [content]);

//   if (!editor) {
//     return (
//       <div className="border border-gray-300 rounded-lg bg-white">
//         <div className="h-12 bg-gray-50 border-b animate-pulse"></div>
//         <div className="min-h-[200px] p-4">
//           <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
//           <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
//         </div>
//       </div>
//     );
//   }

//   const insertImageFromUrl = () => {
//     const url = prompt("URL de l'image:");
//     if (url && url.trim()) {
//       editor.chain().focus().setImage({ src: url.trim() }).run();
//     }
//   };

//   const handleImageUpload = async (
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = event.target.files?.[0];
//     if (!file) return;
//     if (!file.type.startsWith("image/")) {
//       alert("Veuillez sélectionner une image valide.");
//       return;
//     }
//     if (file.size > 5 * 1024 * 1024) {
//       alert("Image trop volumineuse (max 5MB).");
//       return;
//     }
//     setUploadingImage(true);
//     try {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         const result = e.target?.result as string;
//         if (result) {
//           editor.chain().focus().setImage({ src: result }).run();
//           setUploadingImage(false);
//         }
//       };
//       reader.readAsDataURL(file);
//     } catch (error) {
//       alert("Erreur lors du traitement de l'image.");
//       setUploadingImage(false);
//     } finally {
//       if (fileInputRef.current) fileInputRef.current.value = "";
//     }
//   };

//   const insertTable = () => {
//     if (editor.can().insertTable({ rows: 3, cols: 3, withHeaderRow: true })) {
//       editor
//         .chain()
//         .focus()
//         .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
//         .run();
//     }
//   };

//   const insertMath = (latex: string, displayMode: boolean = false) => {
//     if (!latex.trim()) return;
//     editor
//       .chain()
//       .focus()
//       .insertMath({ latex: latex.trim(), inline: !displayMode })
//       .run();
//   };

//   const isAligned = (align: "left" | "center" | "right" | "justify") => {
//     return (
//       editor.isActive("paragraph", { textAlign: align }) ||
//       editor.isActive("heading", { textAlign: align })
//     );
//   };

//   // 🔹 Fonction pour appliquer un surlignage avec une couleur
//   const toggleHighlight = (color?: string) => {
//     if (color) {
//       editor.chain().focus().toggleHighlight({ color }).run();
//     } else {
//       editor.chain().focus().toggleHighlight().run();
//     }
//     setShowHighlightColors(false);
//   };

//   // 🔹 Fonction pour supprimer le surlignage
//   const removeHighlight = () => {
//     editor.chain().focus().unsetHighlight().run();
//     setShowHighlightColors(false);
//   };

//   return (
//     <div className="border border-gray-300 rounded-lg bg-white">
//       <input
//         aria-label="ajouter une image"
//         ref={fileInputRef}
//         type="file"
//         accept="image/*"
//         onChange={handleImageUpload}
//         className="hidden"
//       />

//       {/* Toolbar */}
//       <div className="border-b border-gray-200 p-3 flex flex-wrap items-center gap-1 bg-gray-50 relative">
//         {/* Formatage */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleBold().run()}
//             className={editor.isActive("bold") ? "bg-gray-200" : ""}
//           >
//             <Bold className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleItalic().run()}
//             className={editor.isActive("italic") ? "bg-gray-200" : ""}
//           >
//             <Italic className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleUnderline().run()}
//             className={editor.isActive("underline") ? "bg-gray-200" : ""}
//           >
//             <UnderlineIcon className="w-4 h-4" />
//           </Button>

//           {/* 🔹 Bouton Surlignage avec menu déroulant */}
//           <div className="relative">
//             <Button
//               variant="ghost"
//               size="sm"
//               onClick={() => setShowHighlightColors(!showHighlightColors)}
//               className={`${editor.isActive("highlight") ? "bg-yellow-200" : ""} relative`}
//               title="Surligner"
//             >
//               <Highlighter className="w-4 h-4" />
//               {editor.isActive("highlight") && (
//                 <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-yellow-400 rounded-full"></div>
//               )}
//             </Button>

//             {/* Menu des couleurs de surlignage */}
//             {showHighlightColors && (
//               <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-50 min-w-[200px]">
//                 <div className="grid grid-cols-4 gap-1 mb-2">
//                   {highlightColors.map((highlight) => (
//                     <button
//                       key={highlight.color}
//                       onClick={() => toggleHighlight(highlight.color)}
//                       className="w-8 h-8 rounded border-2 border-gray-300 hover:border-gray-400 transition-colors"
//                       style={{ backgroundColor: highlight.color }}
//                       title={highlight.name}
//                     />
//                   ))}
//                 </div>
//                 <div className="border-t pt-2">
//                   <button
//                     onClick={() => toggleHighlight()}
//                     className="w-full text-left px-2 py-1 hover:bg-gray-100 rounded text-sm"
//                   >
//                     Surlignage par défaut
//                   </button>
//                   <button
//                     onClick={removeHighlight}
//                     className="w-full text-left px-2 py-1 hover:bg-gray-100 rounded text-sm text-red-600"
//                   >
//                     Supprimer le surlignage
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         <Separator orientation="vertical" className="h-6" />
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" size="sm" title="Interligne">
//               <Sliders className="w-4 h-4" />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent>
//             <DropdownMenuItem
//               onClick={() => editor.chain().focus().setLineHeight("1").run()}
//             >
//               Simple (1)
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               onClick={() => editor.chain().focus().setLineHeight("1.5").run()}
//             >
//               1.5
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               onClick={() => editor.chain().focus().setLineHeight("2").run()}
//             >
//               Double (2)
//             </DropdownMenuItem>
//             <DropdownMenuItem
//               onClick={() =>
//                 editor.chain().focus().setLineHeight("normal").run()
//               }
//             >
//               Par défaut
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//         <Separator orientation="vertical" className="h-6" />

//         {/* Titres */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() =>
//               editor.chain().focus().toggleHeading({ level: 1 }).run()
//             }
//             className={
//               editor.isActive("heading", { level: 1 }) ? "bg-gray-200" : ""
//             }
//           >
//             <Heading1 className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() =>
//               editor.chain().focus().toggleHeading({ level: 2 }).run()
//             }
//             className={
//               editor.isActive("heading", { level: 2 }) ? "bg-gray-200" : ""
//             }
//           >
//             <Heading2 className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() =>
//               editor.chain().focus().toggleHeading({ level: 3 }).run()
//             }
//             className={
//               editor.isActive("heading", { level: 3 }) ? "bg-gray-200" : ""
//             }
//           >
//             <Heading3 className="w-4 h-4" />
//           </Button>
//         </div>

//         <Separator orientation="vertical" className="h-6" />

//         {/* Listes */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleBulletList().run()}
//             className={editor.isActive("bulletList") ? "bg-gray-200" : ""}
//             title="Liste à puces"
//           >
//             <List className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleOrderedList().run()}
//             className={editor.isActive("orderedList") ? "bg-gray-200" : ""}
//             title="Liste numérotée"
//           >
//             <ListOrdered className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().toggleBlockquote().run()}
//             className={editor.isActive("blockquote") ? "bg-gray-200" : ""}
//             title="Citation"
//           >
//             <Quote className="w-4 h-4" />
//           </Button>
//         </div>

//         <Separator orientation="vertical" className="h-6" />

//         {/* Alignement texte */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().setTextAlign("left").run()}
//             className={isAligned("left") ? "bg-gray-200" : ""}
//           >
//             <AlignLeft className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().setTextAlign("center").run()}
//             className={isAligned("center") ? "bg-gray-200" : ""}
//           >
//             <AlignCenter className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().setTextAlign("right").run()}
//             className={isAligned("right") ? "bg-gray-200" : ""}
//           >
//             <AlignRight className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().setTextAlign("justify").run()}
//             className={isAligned("justify") ? "bg-gray-200" : ""}
//           >
//             <AlignJustify className="w-4 h-4" />
//           </Button>
//         </div>

//         {/* 🔹 Alignement des images quand une image est sélectionnée */}
//         {editor.isActive("image") && (
//           <>
//             <Separator orientation="vertical" className="h-6" />
//             <div className="flex items-center gap-1">
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={() =>
//                   editor
//                     .chain()
//                     .focus()
//                     .updateAttributes("image", { align: "left" })
//                     .run()
//                 }
//               >
//                 <AlignLeft className="w-4 h-4" />
//               </Button>
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={() =>
//                   editor
//                     .chain()
//                     .focus()
//                     .updateAttributes("image", { align: "center" })
//                     .run()
//                 }
//               >
//                 <AlignCenter className="w-4 h-4" />
//               </Button>
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={() =>
//                   editor
//                     .chain()
//                     .focus()
//                     .updateAttributes("image", { align: "right" })
//                     .run()
//                 }
//               >
//                 <AlignRight className="w-4 h-4" />
//               </Button>
//             </div>
//           </>
//         )}

//         <Separator orientation="vertical" className="h-6" />

//         {/* Médias */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => fileInputRef.current?.click()}
//           >
//             <Upload className="w-4 h-4" />
//           </Button>
//           <Button variant="ghost" size="sm" onClick={insertImageFromUrl}>
//             <ImageIcon className="w-4 h-4" />
//           </Button>
//           <TableControls editor={editor} />

//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => setMathDialogOpen(true)}
//             className="bg-blue-50 hover:bg-blue-100 text-blue-700"
//           >
//             <Calculator className="w-4 h-4" />
//           </Button>
//         </div>

//         <Separator orientation="vertical" className="h-6" />

//         {/* Historique */}
//         <div className="flex items-center gap-1">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().undo().run()}
//             disabled={!editor.can().undo()}
//           >
//             <Undo className="w-4 h-4" />
//           </Button>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={() => editor.chain().focus().redo().run()}
//             disabled={!editor.can().redo()}
//           >
//             <Redo className="w-4 h-4" />
//           </Button>
//         </div>
//       </div>

//       {/* Zone d'édition */}
//       <div className="relative">
//         <EditorContent
//           editor={editor}
//           className="min-h-[200px] max-h-[500px] overflow-y-auto focus-within:outline-none"
//         />
//         {editor.isEmpty && (
//           <div className="absolute top-4 left-4 text-gray-400 pointer-events-none">
//             {placeholder || "Commencez à écrire..."}
//           </div>
//         )}
//       </div>

//       {uploadingImage && (
//         <div className="p-2 text-sm text-gray-600 bg-blue-50 border-t flex items-center gap-2">
//           <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
//           📤 Traitement de l'image en cours...
//         </div>
//       )}

//       <MathInputDialog
//         open={mathDialogOpen}
//         onOpenChange={setMathDialogOpen}
//         onInsert={insertMath}
//       />
//     </div>
//   );
// }







// //version clavier virtuel
// // rich-text-editor.tsx
import type React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableHeader from "@tiptap/extension-table-header";
import TableCell from "@tiptap/extension-table-cell";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import Superscript from "@tiptap/extension-superscript";
import Subscript from "@tiptap/extension-subscript";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Image from "@tiptap/extension-image";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Sliders } from "lucide-react"; // une icône pour interligne

import {
  Bold,
  Italic,
  UnderlineIcon,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  ImageIcon,
  TableIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Heading1,
  Heading2,
  Heading3,
  Upload,
  Calculator,
  Highlighter,
  Superscript as SuperscriptIcon,
  Subscript as SubscriptIcon,
} from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { MathVirtualKeyboard } from "../math-virtual-keyboard";
import { Math } from "./extension/math-extension";

import "prosemirror-view/style/prosemirror.css";
import "katex/dist/katex.min.css";
import { TableControls } from "../table-controls";
import { LineHeight } from "./extension/line-height";

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

// 🔹 Extension Image personnalisée avec alignement
const CustomImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      align: {
        default: "center",
        parseHTML: (element) => element.getAttribute("data-align") || "center",
        renderHTML: (attributes) => {
          return {
            "data-align": attributes.align,
            class: `max-w-full h-auto rounded-lg shadow-sm my-4 ${
              attributes.align === "left"
                ? "float-left mr-4"
                : attributes.align === "right"
                  ? "float-right ml-4"
                  : "block mx-auto float-none"
            }`,
          };
        },
      },
    };
  },
});

export function RichTextEditor({
  content,
  onChange,
  placeholder,
}: RichTextEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mathKeyboardOpen, setMathKeyboardOpen] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [showHighlightColors, setShowHighlightColors] = useState(false);

  // Couleurs de surlignage disponibles
  const highlightColors = [
    { name: "Jaune", color: "#fff59d" },
    { name: "Vert", color: "#c8e6c9" },
    { name: "Bleu", color: "#bbdefb" },
    { name: "Rose", color: "#f8bbd9" },
    { name: "Orange", color: "#ffcc80" },
    { name: "Violet", color: "#d1c4e9" },
    { name: "Rouge", color: "#ffcdd2" },
    { name: "Gris", color: "#eeeeee" },
  ];

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Math.configure({
        HTMLAttributes: { class: "math-expression" },
        inline: true,
      }),
      // 🔹 Extension Highlight avec couleurs multiples
      Highlight.configure({
        multicolor: true,
        HTMLAttributes: {
          class: "highlight-mark",
        },
      }),
      // 🔹 Extension Superscript
      Superscript.configure({
        HTMLAttributes: {
          class: "text-superscript",
        },
      }),
      // 🔹 Extension Subscript
      Subscript.configure({
        HTMLAttributes: {
          class: "text-subscript",
        },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: { class: "prose-table" },
      }),
      TableRow,
      TableHeader,
      TableCell,
      // 🔹 Ici on utilise l'extension image personnalisée
      CustomImage.configure({
        inline: false,
        allowBase64: true,
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      LineHeight,
    ],

    content: content,

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },

    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose max-w-none focus:outline-none min-h-[200px] p-4 prose-ul:list-disc prose-ul:list-inside prose-ol:list-decimal prose-ol:list-inside",
        style: "white-space: pre-wrap;",
      },
    },

    immediatelyRender: false,
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content, { emitUpdate: false });
    }
  }, [content, editor]);

  useEffect(() => {
    const renderMathInDOM = async () => {
      const mathElements = document.querySelectorAll(
        ".math-expression[data-latex]"
      );
      if (mathElements.length > 0) {
        try {
          const katex = await import("katex");
          await import("katex/dist/katex.min.css");
          mathElements.forEach((element) => {
            const latex = element.getAttribute("data-latex");
            const isInline = element.getAttribute("data-inline") !== "false";
            if (latex && element instanceof HTMLElement) {
              try {
                katex.render(latex, element, {
                  throwOnError: false,
                  displayMode: !isInline,
                  errorColor: "#cc0000",
                  strict: false,
                  trust: true,
                });
              } catch (error) {
                element.textContent = latex;
              }
            }
          });
        } catch (error) {
          console.error("Erreur KaTeX:", error);
        }
      }
    };
    const timeout = setTimeout(renderMathInDOM, 100);
    return () => clearTimeout(timeout);
  }, [content]);

  if (!editor) {
    return (
      <div className="border border-gray-300 rounded-lg bg-white">
        <div className="h-12 bg-gray-50 border-b animate-pulse"></div>
        <div className="min-h-[200px] p-4">
          <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
        </div>
      </div>
    );
  }

  const insertImageFromUrl = () => {
    const url = prompt("URL de l'image:");
    if (url && url.trim()) {
      editor.chain().focus().setImage({ src: url.trim() }).run();
    }
  };

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Veuillez sélectionner une image valide.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("Image trop volumineuse (max 5MB).");
      return;
    }
    setUploadingImage(true);
    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          editor.chain().focus().setImage({ src: result }).run();
          setUploadingImage(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      alert("Erreur lors du traitement de l'image.");
      setUploadingImage(false);
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const insertTable = () => {
    if (editor.can().insertTable({ rows: 3, cols: 3, withHeaderRow: true })) {
      editor
        .chain()
        .focus()
        .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
        .run();
    }
  };

  const insertMath = (latex: string, displayMode: boolean = false) => {
    if (!latex.trim()) return;
    editor
      .chain()
      .focus()
      .insertMath({ latex: latex.trim(), inline: !displayMode })
      .run();
  };

  const isAligned = (align: "left" | "center" | "right" | "justify") => {
    return (
      editor.isActive("paragraph", { textAlign: align }) ||
      editor.isActive("heading", { textAlign: align })
    );
  };

  // 🔹 Fonction pour appliquer un surlignage avec une couleur
  const toggleHighlight = (color?: string) => {
    if (color) {
      editor.chain().focus().toggleHighlight({ color }).run();
    } else {
      editor.chain().focus().toggleHighlight().run();
    }
    setShowHighlightColors(false);
  };

  // 🔹 Fonction pour supprimer le surlignage
  const removeHighlight = () => {
    editor.chain().focus().unsetHighlight().run();
    setShowHighlightColors(false);
  };

  return (
    <div className="border border-gray-300 rounded-lg bg-white">
      <input
        aria-label="ajouter une image"
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />

      {/* Toolbar */}
      <div className="border-b border-gray-200 p-3 flex flex-wrap items-center gap-1 bg-gray-50 relative">
        {/* Formatage */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={editor.isActive("bold") ? "bg-gray-200" : ""}
          >
            <Bold className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={editor.isActive("italic") ? "bg-gray-200" : ""}
          >
            <Italic className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={editor.isActive("underline") ? "bg-gray-200" : ""}
          >
            <UnderlineIcon className="w-4 h-4" />
          </Button>
          
          {/* 🔹 Bouton Superscript */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().toggleSuperscript().run()}
            className={editor.isActive("superscript") ? "bg-gray-200" : ""}
            title="Exposant"
          >
            <SuperscriptIcon className="w-4 h-4" />
          </Button>

          {/* 🔹 Bouton Subscript */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().toggleSubscript().run()}
            className={editor.isActive("subscript") ? "bg-gray-200" : ""}
            title="Indice"
          >
            <SubscriptIcon className="w-4 h-4" />
          </Button>

          {/* 🔹 Bouton Surlignage avec menu déroulant */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowHighlightColors(!showHighlightColors)}
              className={`${editor.isActive("highlight") ? "bg-yellow-200" : ""} relative`}
              title="Surligner"
            >
              <Highlighter className="w-4 h-4" />
              {editor.isActive("highlight") && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-yellow-400 rounded-full"></div>
              )}
            </Button>

            {/* Menu des couleurs de surlignage */}
            {showHighlightColors && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-50 min-w-[200px]">
                <div className="grid grid-cols-4 gap-1 mb-2">
                  {highlightColors.map((highlight) => (
                    <button
                      key={highlight.color}
                      onClick={() => toggleHighlight(highlight.color)}
                      className="w-8 h-8 rounded border-2 border-gray-300 hover:border-gray-400 transition-colors"
                      style={{ backgroundColor: highlight.color }}
                      title={highlight.name}
                    />
                  ))}
                </div>
                <div className="border-t pt-2">
                  <button
                    onClick={() => toggleHighlight()}
                    className="w-full text-left px-2 py-1 hover:bg-gray-100 rounded text-sm"
                  >
                    Surlignage par défaut
                  </button>
                  <button
                    onClick={removeHighlight}
                    className="w-full text-left px-2 py-1 hover:bg-gray-100 rounded text-sm text-red-600"
                  >
                    Supprimer le surlignage
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <Separator orientation="vertical" className="h-6" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" title="Interligne">
              <Sliders className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem
              onClick={() => editor.chain().focus().setLineHeight("1").run()}
            >
              Simple (1)
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => editor.chain().focus().setLineHeight("1.5").run()}
            >
              1.5
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => editor.chain().focus().setLineHeight("2").run()}
            >
              Double (2)
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                editor.chain().focus().setLineHeight("normal").run()
              }
            >
              Par défaut
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Separator orientation="vertical" className="h-6" />

        {/* Titres */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 1 }).run()
            }
            className={
              editor.isActive("heading", { level: 1 }) ? "bg-gray-200" : ""
            }
          >
            <Heading1 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
            className={
              editor.isActive("heading", { level: 2 }) ? "bg-gray-200" : ""
            }
          >
            <Heading2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 3 }).run()
            }
            className={
              editor.isActive("heading", { level: 3 }) ? "bg-gray-200" : ""
            }
          >
            <Heading3 className="w-4 h-4" />
          </Button>
        </div>

        <Separator orientation="vertical" className="h-6" />

        {/* Listes */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={editor.isActive("bulletList") ? "bg-gray-200" : ""}
            title="Liste à puces"
          >
            <List className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={editor.isActive("orderedList") ? "bg-gray-200" : ""}
            title="Liste numérotée"
          >
            <ListOrdered className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={editor.isActive("blockquote") ? "bg-gray-200" : ""}
            title="Citation"
          >
            <Quote className="w-4 h-4" />
          </Button>
        </div>

        <Separator orientation="vertical" className="h-6" />

        {/* Alignement texte */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().setTextAlign("left").run()}
            className={isAligned("left") ? "bg-gray-200" : ""}
          >
            <AlignLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().setTextAlign("center").run()}
            className={isAligned("center") ? "bg-gray-200" : ""}
          >
            <AlignCenter className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().setTextAlign("right").run()}
            className={isAligned("right") ? "bg-gray-200" : ""}
          >
            <AlignRight className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().setTextAlign("justify").run()}
            className={isAligned("justify") ? "bg-gray-200" : ""}
          >
            <AlignJustify className="w-4 h-4" />
          </Button>
        </div>

        {/* 🔹 Alignement des images quand une image est sélectionnée */}
        {editor.isActive("image") && (
          <>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  editor
                    .chain()
                    .focus()
                    .updateAttributes("image", { align: "left" })
                    .run()
                }
              >
                <AlignLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  editor
                    .chain()
                    .focus()
                    .updateAttributes("image", { align: "center" })
                    .run()
                }
              >
                <AlignCenter className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  editor
                    .chain()
                    .focus()
                    .updateAttributes("image", { align: "right" })
                    .run()
                }
              >
                <AlignRight className="w-4 h-4" />
              </Button>
            </div>
          </>
        )}

        <Separator orientation="vertical" className="h-6" />

        {/* Médias */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={insertImageFromUrl}>
            <ImageIcon className="w-4 h-4" />
          </Button>
          <TableControls editor={editor} />

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMathKeyboardOpen(true)}
            className="bg-blue-50 hover:bg-blue-100 text-blue-700"
            title="Clavier mathématique"
          >
            <Calculator className="w-4 h-4" />
          </Button>
        </div>

        <Separator orientation="vertical" className="h-6" />

        {/* Historique */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
          >
            <Undo className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
          >
            <Redo className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Zone d'édition */}
      <div className="relative">
        <EditorContent
          editor={editor}
          className="min-h-[200px] max-h-[500px] overflow-y-auto focus-within:outline-none"
        />
        {editor.isEmpty && (
          <div className="absolute top-4 left-4 text-gray-400 pointer-events-none">
            {placeholder || "Commencez à écrire..."}
          </div>
        )}
      </div>

      {uploadingImage && (
        <div className="p-2 text-sm text-gray-600 bg-blue-50 border-t flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          📤 Traitement de l'image en cours...
        </div>
      )}

      <MathVirtualKeyboard
        open={mathKeyboardOpen}
        onOpenChange={setMathKeyboardOpen}
        onInsert={insertMath}
      />
    </div>
  );
}