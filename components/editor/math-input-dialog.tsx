// math-input-dialog.tsx
"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface MathInputDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onInsert: (latex: string, displayMode?: boolean) => void
}

export function MathInputDialog({ open, onOpenChange, onInsert }: MathInputDialogProps) {
  const [latex, setLatex] = useState("")
  const [displayMode, setDisplayMode] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  // Templates mathématiques prédéfinis
  const templates = {
    fractions: [
      { label: "Fraction simple", latex: "\\frac{a}{b}" },
      { label: "Fraction complexe", latex: "\\frac{x+1}{x-1}" },
      { label: "Fraction imbriquée", latex: "\\frac{\\frac{a}{b}}{c}" },
    ],
    algebra: [
      { label: "Racine carrée", latex: "\\sqrt{x}" },
      { label: "Racine nième", latex: "\\sqrt[n]{x}" },
      { label: "Puissance", latex: "x^{n}" },
      { label: "Exposant", latex: "a^{b^c}" },
      { label: "Indice", latex: "x_{i}" },
      { label: "Barre (vecteur)", latex: "\\overline{V}" },
      { label: "Flèche (vecteur)", latex: "\\vec{v}" },
      { label: "Chapeau", latex: "\\hat{x}" },
      { label: "Tilde", latex: "\\tilde{x}" },
      { label: "Point", latex: "\\dot{x}" },
      { label: "Double point", latex: "\\ddot{x}" },
    ],
    calculus: [
      { label: "Limite", latex: "\\lim_{x \\to \\infty}" },
      { label: "Dérivée", latex: "\\frac{d}{dx}f(x)" },
      { label: "Intégrale", latex: "\\int_{a}^{b} f(x) dx" },
      { label: "Somme", latex: "\\sum_{i=1}^{n} x_i" },
      { label: "Produit", latex: "\\prod_{i=1}^{n} x_i" },
    ],
    symbols: [
      { label: "Alpha", latex: "\\alpha" },
      { label: "Beta", latex: "\\beta" },
      { label: "Gamma", latex: "\\gamma" },
      { label: "Delta", latex: "\\Delta" },
      { label: "Pi", latex: "\\pi" },
      { label: "Sigma", latex: "\\sigma" },
      { label: "Infini", latex: "\\infty" },
      { label: "Plus ou moins", latex: "\\pm" },
      { label: "Différent", latex: "\\neq" },
      { label: "Approximativement", latex: "\\approx" },
      { label: "Inférieur égal", latex: "\\leq" },
      { label: "Supérieur égal", latex: "\\geq" },
    ],
    geometry: [
      { label: "Angle", latex: "\\angle ABC" },
      { label: "Triangle", latex: "\\triangle ABC" },
      { label: "Cercle", latex: "\\odot O" },
      { label: "Parallèle", latex: "AB \\parallel CD" },
      { label: "Perpendiculaire", latex: "AB \\perp CD" },
      { label: "Degré", latex: "90°" },
    ],
    accents: [
      { label: "Barre (vecteur)", latex: "\\overline{AB}", description: "Pour les vecteurs, segments" },
      { label: "Flèche vecteur", latex: "\\vec{v}", description: "Notation vectorielle classique" },
      { label: "Flèche droite", latex: "\\overrightarrow{AB}", description: "Vecteur orienté" },
      { label: "Flèche gauche", latex: "\\overleftarrow{BA}", description: "Vecteur inverse" },
      { label: "Chapeau", latex: "\\hat{u}", description: "Vecteur unitaire" },
      { label: "Tilde", latex: "\\tilde{x}", description: "Approximation" },
      { label: "Point", latex: "\\dot{x}", description: "Dérivée première" },
      { label: "Double point", latex: "\\ddot{x}", description: "Dérivée seconde" },
      { label: "Accent aigu", latex: "\\acute{a}", description: "Accent aigu" },
      { label: "Accent grave", latex: "\\grave{a}", description: "Accent grave" },
      { label: "Brève", latex: "\\breve{a}", description: "Brève" },
      { label: "Accent circonflexe", latex: "\\widehat{ABC}", description: "Pour les angles" },
    ]
  }

  // Fonction pour insérer un template dans l'input
  const insertTemplate = (template: string) => {
    setLatex(prev => prev + template)
  }

  // Rendu de la prévisualisation avec KaTeX
  useEffect(() => {
    const renderPreview = async () => {
      if (previewRef.current && latex) {
        try {
          const katex = await import('katex')
          katex.render(latex, previewRef.current, {
            throwOnError: false,
            displayMode: displayMode,
            errorColor: '#cc0000',
            strict: false,
          })
        } catch (error) {
          console.error('Erreur de rendu KaTeX:', error)
          if (previewRef.current) {
            previewRef.current.textContent = 'Erreur de syntaxe'
          }
        }
      } else if (previewRef.current && !latex) {
        previewRef.current.textContent = 'Tapez votre formule LaTeX...'
      }
    }

    renderPreview()
  }, [latex, displayMode])

  const handleInsert = () => {
    if (latex.trim()) {
      onInsert(latex.trim(), displayMode)
      setLatex("")
      onOpenChange(false)
    }
  }

  const renderTemplateButtons = (categoryTemplates: typeof templates.fractions) => (
    <div className="grid grid-cols-2 gap-2">
      {categoryTemplates.map((template, index) => (
        <Button
          key={index}
          variant="outline"
          size="sm"
          onClick={() => insertTemplate(template.latex)}
          className="justify-start text-left h-auto py-2"
        >
          <div>
            <div className="font-medium">{template.label}</div>
            <code className="text-xs text-gray-500">{template.latex}</code>
          </div>
        </Button>
      ))}
    </div>
  )

  const renderAccentButtons = (categoryTemplates: typeof templates.accents) => (
    <div className="grid grid-cols-1 gap-2">
      {categoryTemplates.map((template, index) => (
        <Button
          key={index}
          variant="outline"
          size="sm"
          onClick={() => insertTemplate(template.latex)}
          className="justify-start text-left h-auto py-2"
        >
          <div className="w-full">
            <div className="flex justify-between items-start">
              <div className="font-medium">{template.label}</div>
              <code className="text-xs text-gray-500 ml-2">{template.latex}</code>
            </div>
            {template.description && (
              <div className="text-xs text-gray-400 mt-1">{template.description}</div>
            )}
          </div>
        </Button>
      ))}
    </div>
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Insérer une formule mathématique</DialogTitle>
          <DialogDescription>
            Utilisez la syntaxe LaTeX pour créer des formules mathématiques
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="latex-input">Formule LaTeX</Label>
            <Input
              id="latex-input"
              value={latex}
              onChange={(e) => setLatex(e.target.value)}
              placeholder="Exemple: \\overline{V} ou \\vec{AB}"
              className="mt-1 font-mono"
            />
            <div className="flex items-center mt-2">
              <input
                aria-label="Mode d'affichage"
                type="checkbox"
                id="display-mode"
                checked={displayMode}
                onChange={(e) => setDisplayMode(e.target.checked)}
                className="mr-2"
              />
              <Label htmlFor="display-mode">Mode bloc (centré)</Label>
            </div>
          </div>

          <div>
            <Label>Prévisualisation</Label>
            <div 
              ref={previewRef}
              className="mt-2 p-4 border rounded-lg min-h-[60px] bg-gray-50 flex items-center justify-center text-gray-500"
              style={{ minHeight: displayMode ? '80px' : '60px' }}
            />
          </div>

          <Tabs defaultValue="accents" className="w-full">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="accents">Accents</TabsTrigger>
              <TabsTrigger value="fractions">Fractions</TabsTrigger>
              <TabsTrigger value="algebra">Algèbre</TabsTrigger>
              <TabsTrigger value="calculus">Analyse</TabsTrigger>
              <TabsTrigger value="symbols">Symboles</TabsTrigger>
              <TabsTrigger value="geometry">Géométrie</TabsTrigger>
              <TabsTrigger value="help">Aide</TabsTrigger>
            </TabsList>

            <TabsContent value="accents" className="space-y-3">
              <h4 className="font-medium">Accents et notations spéciales</h4>
              {renderAccentButtons(templates.accents)}
            </TabsContent>

            <TabsContent value="fractions" className="space-y-3">
              <h4 className="font-medium">Fractions et rapports</h4>
              {renderTemplateButtons(templates.fractions)}
            </TabsContent>

            <TabsContent value="algebra" className="space-y-3">
              <h4 className="font-medium">Algèbre</h4>
              {renderTemplateButtons(templates.algebra)}
            </TabsContent>

            <TabsContent value="calculus" className="space-y-3">
              <h4 className="font-medium">Analyse mathématique</h4>
              {renderTemplateButtons(templates.calculus)}
            </TabsContent>

            <TabsContent value="symbols" className="space-y-3">
              <h4 className="font-medium">Symboles et lettres grecques</h4>
              <div className="grid grid-cols-3 gap-2">
                {templates.symbols.map((template, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => insertTemplate(template.latex)}
                    className="justify-start text-left"
                  >
                    {template.label}
                  </Button>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="geometry" className="space-y-3">
              <h4 className="font-medium">Géométrie</h4>
              {renderTemplateButtons(templates.geometry)}
            </TabsContent>

            <TabsContent value="help" className="space-y-3">
              <h4 className="font-medium">Guide rapide LaTeX</h4>
              <div className="space-y-2 text-sm">
                <div><strong>Accents et barres :</strong></div>
                <div><code>\\overline{"{V}"}</code> - Barre au-dessus (vecteur, segment)</div>
                <div><code>\\vec{"{v}"}</code> - Flèche de vecteur</div>
                <div><code>\\hat{"{u}"}</code> - Chapeau (vecteur unitaire)</div>
                <div><code>\\dot{"{x}"}</code> - Point (dérivée)</div>
                <hr className="my-2" />
                <div><strong>Formules de base :</strong></div>
                <div><code>\\frac{"{a}"}{"{b}"}</code> - Fraction</div>
                <div><code>\\sqrt{"{x}"}</code> - Racine carrée</div>
                <div><code>x^{"{n}"}</code> - Exposant</div>
                <div><code>x_{"{i}"}</code> - Indice</div>
                <div><code>\\sum_{"{i=1}"}^{"{n}"}</code> - Somme</div>
                <div><code>\\int_{"{a}"}^{"{b}"}</code> - Intégrale</div>
                <div><code>\\alpha, \\beta, \\gamma</code> - Lettres grecques</div>
                <div><code>\\leq, \\geq, \\neq</code> - Inégalités</div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button onClick={handleInsert} disabled={!latex.trim()}>
            Insérer la formule
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}





// // math-input-dialog.tsx
// "use client"

// import { useState, useEffect, useRef } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"

// interface MathInputDialogProps {
//   open: boolean
//   onOpenChange: (open: boolean) => void
//   onInsert: (latex: string, displayMode?: boolean) => void
// }

// export function MathInputDialog({ open, onOpenChange, onInsert }: MathInputDialogProps) {
//   const [latex, setLatex] = useState("")
//   const [displayMode, setDisplayMode] = useState(false)
//   const previewRef = useRef<HTMLDivElement>(null)

//   // Templates mathématiques prédéfinis
//   const templates = {
//     fractions: [
//       { label: "Fraction simple", latex: "\\frac{a}{b}" },
//       { label: "Fraction complexe", latex: "\\frac{x+1}{x-1}" },
//       { label: "Fraction imbriquée", latex: "\\frac{\\frac{a}{b}}{c}" },
//     ],
//     algebra: [
//       { label: "Racine carrée", latex: "\\sqrt{x}" },
//       { label: "Racine nième", latex: "\\sqrt[n]{x}" },
//       { label: "Puissance", latex: "x^{n}" },
//       { label: "Exposant", latex: "a^{b^c}" },
//       { label: "Indice", latex: "x_{i}" },
//     ],
//     calculus: [
//       { label: "Limite", latex: "\\lim_{x \\to \\infty}" },
//       { label: "Dérivée", latex: "\\frac{d}{dx}f(x)" },
//       { label: "Intégrale", latex: "\\int_{a}^{b} f(x) dx" },
//       { label: "Somme", latex: "\\sum_{i=1}^{n} x_i" },
//       { label: "Produit", latex: "\\prod_{i=1}^{n} x_i" },
//     ],
//     symbols: [
//       { label: "Alpha", latex: "\\alpha" },
//       { label: "Beta", latex: "\\beta" },
//       { label: "Gamma", latex: "\\gamma" },
//       { label: "Delta", latex: "\\Delta" },
//       { label: "Pi", latex: "\\pi" },
//       { label: "Sigma", latex: "\\sigma" },
//       { label: "Infini", latex: "\\infty" },
//       { label: "Plus ou moins", latex: "\\pm" },
//       { label: "Différent", latex: "\\neq" },
//       { label: "Approximativement", latex: "\\approx" },
//       { label: "Inférieur égal", latex: "\\leq" },
//       { label: "Supérieur égal", latex: "\\geq" },
//     ],
//     geometry: [
//       { label: "Angle", latex: "\\angle ABC" },
//       { label: "Triangle", latex: "\\triangle ABC" },
//       { label: "Cercle", latex: "\\odot O" },
//       { label: "Parallèle", latex: "AB \\parallel CD" },
//       { label: "Perpendiculaire", latex: "AB \\perp CD" },
//       { label: "Degré", latex: "90°" },
//     ]
//   }

//   // Fonction pour insérer un template dans l'input
//   const insertTemplate = (template: string) => {
//     setLatex(prev => prev + template)
//   }

//   // Rendu de la prévisualisation avec KaTeX
//   useEffect(() => {
//     const renderPreview = async () => {
//       if (previewRef.current && latex) {
//         try {
//           const katex = await import('katex')
//           katex.render(latex, previewRef.current, {
//             throwOnError: false,
//             displayMode: displayMode,
//             errorColor: '#cc0000',
//             strict: false,
//           })
//         } catch (error) {
//           console.error('Erreur de rendu KaTeX:', error)
//           if (previewRef.current) {
//             previewRef.current.textContent = 'Erreur de syntaxe'
//           }
//         }
//       } else if (previewRef.current && !latex) {
//         previewRef.current.textContent = 'Tapez votre formule LaTeX...'
//       }
//     }

//     renderPreview()
//   }, [latex, displayMode])

//   const handleInsert = () => {
//     if (latex.trim()) {
//       onInsert(latex.trim(), displayMode)
//       setLatex("")
//       onOpenChange(false)
//     }
//   }

//   const renderTemplateButtons = (categoryTemplates: typeof templates.fractions) => (
//     <div className="grid grid-cols-2 gap-2">
//       {categoryTemplates.map((template, index) => (
//         <Button
//           key={index}
//           variant="outline"
//           size="sm"
//           onClick={() => insertTemplate(template.latex)}
//           className="justify-start text-left h-auto py-2"
//         >
//           <div>
//             <div className="font-medium">{template.label}</div>
//             <code className="text-xs text-gray-500">{template.latex}</code>
//           </div>
//         </Button>
//       ))}
//     </div>
//   )

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Insérer une formule mathématique</DialogTitle>
//           <DialogDescription>
//             Utilisez la syntaxe LaTeX pour créer des formules mathématiques
//           </DialogDescription>
//         </DialogHeader>

//         <div className="space-y-4">
//           <div>
//             <Label htmlFor="latex-input">Formule LaTeX</Label>
//             <Input
//               id="latex-input"
//               value={latex}
//               onChange={(e) => setLatex(e.target.value)}
//               placeholder="Exemple: \\frac{x+1}{2x-1}"
//               className="mt-1 font-mono"
//             />
//             <div className="flex items-center mt-2">
//               <input
//                 aria-label="Mode d'affichage"
//                 type="checkbox"
//                 id="display-mode"
//                 checked={displayMode}
//                 onChange={(e) => setDisplayMode(e.target.checked)}
//                 className="mr-2"
//               />
//               <Label htmlFor="display-mode">Mode bloc (centré)</Label>
//             </div>
//           </div>

//           <div>
//             <Label>Prévisualisation</Label>
//             <div 
//               ref={previewRef}
//               className="mt-2 p-4 border rounded-lg min-h-[60px] bg-gray-50 flex items-center justify-center text-gray-500"
//               style={{ minHeight: displayMode ? '80px' : '60px' }}
//             />
//           </div>

//           <Tabs defaultValue="fractions" className="w-full">
//             <TabsList className="grid w-full grid-cols-6">
//               <TabsTrigger value="fractions">Fractions</TabsTrigger>
//               <TabsTrigger value="algebra">Algèbre</TabsTrigger>
//               <TabsTrigger value="calculus">Analyse</TabsTrigger>
//               <TabsTrigger value="symbols">Symboles</TabsTrigger>
//               <TabsTrigger value="geometry">Géométrie</TabsTrigger>
//               <TabsTrigger value="help">Aide</TabsTrigger>
//             </TabsList>

//             <TabsContent value="fractions" className="space-y-3">
//               <h4 className="font-medium">Fractions et rapports</h4>
//               {renderTemplateButtons(templates.fractions)}
//             </TabsContent>

//             <TabsContent value="algebra" className="space-y-3">
//               <h4 className="font-medium">Algèbre</h4>
//               {renderTemplateButtons(templates.algebra)}
//             </TabsContent>

//             <TabsContent value="calculus" className="space-y-3">
//               <h4 className="font-medium">Analyse mathématique</h4>
//               {renderTemplateButtons(templates.calculus)}
//             </TabsContent>

//             <TabsContent value="symbols" className="space-y-3">
//               <h4 className="font-medium">Symboles et lettres grecques</h4>
//               <div className="grid grid-cols-3 gap-2">
//                 {templates.symbols.map((template, index) => (
//                   <Button
//                     key={index}
//                     variant="outline"
//                     size="sm"
//                     onClick={() => insertTemplate(template.latex)}
//                     className="justify-start text-left"
//                   >
//                     {template.label}
//                   </Button>
//                 ))}
//               </div>
//             </TabsContent>

//             <TabsContent value="geometry" className="space-y-3">
//               <h4 className="font-medium">Géométrie</h4>
//               {renderTemplateButtons(templates.geometry)}
//             </TabsContent>

//             <TabsContent value="help" className="space-y-3">
//               <h4 className="font-medium">Guide rapide LaTeX</h4>
//               <div className="space-y-2 text-sm">
//                 <div><code>\\frac{"{a}"}{"{b}"}</code> - Fraction</div>
//                 <div><code>\\sqrt{"{x}"}</code> - Racine carrée</div>
//                 <div><code>x^{"{n}"}</code> - Exposant</div>
//                 <div><code>x_{"{i}"}</code> - Indice</div>
//                 <div><code>\\sum_{"{i=1}"}^{"{n}"}</code> - Somme</div>
//                 <div><code>\\int_{"{a}"}^{"{b}"}</code> - Intégrale</div>
//                 <div><code>\\alpha, \\beta, \\gamma</code> - Lettres grecques</div>
//                 <div><code>\\leq, \\geq, \\neq</code> - Inégalités</div>
//               </div>
//             </TabsContent>
//           </Tabs>
//         </div>

//         <DialogFooter>
//           <Button variant="outline" onClick={() => onOpenChange(false)}>
//             Annuler
//           </Button>
//           <Button onClick={handleInsert} disabled={!latex.trim()}>
//             Insérer la formule
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   )
// }