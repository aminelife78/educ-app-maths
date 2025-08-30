// math-virtual-keyboard.tsx
import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { X, Delete, Plus, Minus, Equal, Divide, Asterisk } from "lucide-react";

interface MathVirtualKeyboardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInsert: (latex: string, displayMode?: boolean) => void;
}

// Définition des boutons mathématiques par catégorie
const mathButtons = {
  fractions: [
    { label: "½", latex: "\\frac{1}{2}", display: "\\frac{1}{2}" },
    { label: "a/b", latex: "\\frac{a}{b}", display: "\\frac{a}{b}" },
    { label: "x/y", latex: "\\frac{x}{y}", display: "\\frac{x}{y}" },
    { label: "1/x", latex: "\\frac{1}{x}", display: "\\frac{1}{x}" },
    { label: "a+b/c", latex: "\\frac{a+b}{c}", display: "\\frac{a+b}{c}" },
    { label: "a/b+c", latex: "\\frac{a}{b+c}", display: "\\frac{a}{b+c}" },
    { label: "Complexe", latex: "\\frac{x+1}{x-1}", display: "\\frac{x+1}{x-1}" },
    { label: "Imbriquée", latex: "\\frac{\\frac{a}{b}}{c}", display: "\\frac{\\frac{a}{b}}{c}" },
  ],

  exposants: [
    { label: "x²", latex: "x^2", display: "x^2" },
    { label: "x³", latex: "x^3", display: "x^3" },
    { label: "xⁿ", latex: "x^n", display: "x^n" },
    { label: "x^a", latex: "x^a", display: "x^a" },
    { label: "a^b", latex: "a^b", display: "a^b" },
    { label: "2^x", latex: "2^x", display: "2^x" },
    { label: "e^x", latex: "e^x", display: "e^x" },
    { label: "10^x", latex: "10^x", display: "10^x" },
    { label: "a^{b^c}", latex: "a^{b^c}", display: "a^{b^c}" },
    { label: "x_i", latex: "x_{i}", display: "x_{i}" },
  ],

  racines: [
    { label: "√", latex: "\\sqrt{x}", display: "\\sqrt{x}" },
    { label: "∛", latex: "\\sqrt[3]{x}", display: "\\sqrt[3]{x}" },
    { label: "ⁿ√", latex: "\\sqrt[n]{x}", display: "\\sqrt[n]{x}" },
    { label: "√a+b", latex: "\\sqrt{a+b}", display: "\\sqrt{a+b}" },
  ],

  accents: [
    { label: "V̄", latex: "\\overline{V}", display: "\\overline{V}", description: "Barre (vecteur, segment)" },
    { label: "v⃗", latex: "\\vec{v}", display: "\\vec{v}", description: "Flèche vecteur" },
    { label: "AB⃗", latex: "\\overrightarrow{AB}", display: "\\overrightarrow{AB}", description: "Vecteur orienté" },
    { label: "BA⃖", latex: "\\overleftarrow{BA}", display: "\\overleftarrow{BA}", description: "Vecteur inverse" },
    { label: "û", latex: "\\hat{u}", display: "\\hat{u}", description: "Vecteur unitaire" },
    { label: "x̃", latex: "\\tilde{x}", display: "\\tilde{x}", description: "Approximation" },
    { label: "ẋ", latex: "\\dot{x}", display: "\\dot{x}", description: "Dérivée première" },
    { label: "ẍ", latex: "\\ddot{x}", display: "\\ddot{x}", description: "Dérivée seconde" },
    { label: "á", latex: "\\acute{a}", display: "\\acute{a}", description: "Accent aigu" },
    { label: "à", latex: "\\grave{a}", display: "\\grave{a}", description: "Accent grave" },
    { label: "ă", latex: "\\breve{a}", display: "\\breve{a}", description: "Brève" },
    { label: "ABĈ", latex: "\\widehat{ABC}", display: "\\widehat{ABC}", description: "Angle" },
  ],

  symboles: [
    { label: "±", latex: "\\pm", display: "\\pm" },
    { label: "∓", latex: "\\mp", display: "\\mp" },
    { label: "×", latex: "\\times", display: "\\times" },
    { label: "÷", latex: "\\div", display: "\\div" },
    { label: "∞", latex: "\\infty", display: "\\infty" },
    { label: "π", latex: "\\pi", display: "\\pi" },
    { label: "α", latex: "\\alpha", display: "\\alpha" },
    { label: "β", latex: "\\beta", display: "\\beta" },
    { label: "γ", latex: "\\gamma", display: "\\gamma" },
    { label: "Δ", latex: "\\Delta", display: "\\Delta" },
    { label: "δ", latex: "\\delta", display: "\\delta" },
    { label: "θ", latex: "\\theta", display: "\\theta" },
    { label: "λ", latex: "\\lambda", display: "\\lambda" },
    { label: "μ", latex: "\\mu", display: "\\mu" },
    { label: "σ", latex: "\\sigma", display: "\\sigma" },
    { label: "φ", latex: "\\phi", display: "\\phi" },
    { label: "ω", latex: "\\omega", display: "\\omega" },
    { label: "∪", latex: "\\cup", display: "\\cup" },
    { label: "∩", latex: "\\cap", display: "\\cap" },
  ],

  comparaisons: [
    { label: "≤", latex: "\\leq", display: "\\leq" },
    { label: "≥", latex: "\\geq", display: "\\geq" },
    { label: "≠", latex: "\\neq", display: "\\neq" },
    { label: "≈", latex: "\\approx", display: "\\approx" },
    { label: "≡", latex: "\\equiv", display: "\\equiv" },
  ],

  fonctions: [
    { label: "sin", latex: "\\sin", display: "\\sin" },
    { label: "cos", latex: "\\cos", display: "\\cos" },
    { label: "tan", latex: "\\tan", display: "\\tan" },
    { label: "log", latex: "\\log", display: "\\log" },
    { label: "ln", latex: "\\ln", display: "\\ln" },
    { label: "lim", latex: "\\lim_{x \\to \\infty}", display: "\\lim_{x \\to \\infty}" },
    { label: "∑", latex: "\\sum_{i=1}^{n}", display: "\\sum_{i=1}^{n}" },
    { label: "∏", latex: "\\prod_{i=1}^{n}", display: "\\prod_{i=1}^{n}" },
    { label: "∫", latex: "\\int_{a}^{b}", display: "\\int_{a}^{b}" },
    { label: "d/dx", latex: "\\frac{d}{dx}f(x)", display: "\\frac{d}{dx}f(x)" },
  ],

  geometrie: [
    { label: "∠ABC", latex: "\\angle ABC", display: "\\angle ABC" },
    { label: "△ABC", latex: "\\triangle ABC", display: "\\triangle ABC" },
    { label: "⊙O", latex: "\\odot O", display: "\\odot O" },
    { label: "AB∥CD", latex: "AB \\parallel CD", display: "AB \\parallel CD" },
    { label: "AB⊥CD", latex: "AB \\perp CD", display: "AB \\perp CD" },
    { label: "90°", latex: "90°", display: "90°" },
  ],

  parentheses: [
    { label: "()", latex: "()", display: "()" },
    { label: "[]", latex: "[]", display: "[]" },
    { label: "{}", latex: "\\{\\}", display: "\\{\\}" },
    { label: "||", latex: "|x|", display: "|x|" },
  ],
};

export function MathVirtualKeyboard({
  open,
  onOpenChange,
  onInsert,
}: MathVirtualKeyboardProps) {
  const [currentFormula, setCurrentFormula] = useState("");
  const [displayMode, setDisplayMode] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Fonction pour insérer du LaTeX dans la formule
  const insertLatex = (latex: string) => {
    const beforeCursor = currentFormula.substring(0, cursorPosition);
    const afterCursor = currentFormula.substring(cursorPosition);
    const newFormula = beforeCursor + latex + afterCursor;
    setCurrentFormula(newFormula);
    setCursorPosition(cursorPosition + latex.length);
  };

  // Fonction pour insérer des chiffres et caractères
  const insertCharacter = (char: string) => {
    insertLatex(char);
  };

  // Fonction pour effacer
  const backspace = () => {
    if (cursorPosition > 0) {
      const beforeCursor = currentFormula.substring(0, cursorPosition - 1);
      const afterCursor = currentFormula.substring(cursorPosition);
      setCurrentFormula(beforeCursor + afterCursor);
      setCursorPosition(cursorPosition - 1);
    }
  };

  // Fonction pour effacer tout
  const clear = () => {
    setCurrentFormula("");
    setCursorPosition(0);
  };

  // Fonction pour insérer la formule finale
  const handleInsert = () => {
    if (currentFormula.trim()) {
      onInsert(currentFormula.trim(), displayMode);
      setCurrentFormula("");
      setCursorPosition(0);
      setDisplayMode(false);
      onOpenChange(false);
    }
  };

  // Mise à jour de la position du curseur quand on clique dans l'input
  const handleInputClick = () => {
    if (inputRef.current) {
      setCursorPosition(inputRef.current.selectionStart || 0);
    }
  };

  // Rendu de la prévisualisation avec MathJax/KaTeX (simulation)
  useEffect(() => {
    if (previewRef.current) {
      if (currentFormula) {
        // Simulation du rendu LaTeX
        previewRef.current.innerHTML = `<span class="math-formula">${displayMode ? '$$' : '$'}${currentFormula}${displayMode ? '$$' : '$'}</span>`;
      } else {
        previewRef.current.innerHTML = '<span class="text-gray-400">Votre formule apparaîtra ici</span>';
      }
    }
  }, [currentFormula, displayMode]);

  // Boutons pour les chiffres et opérateurs de base
  const numberButtons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "=",
    "+",
  ];

  const renderMathButton = (button: {
    label: string;
    latex: string;
    display: string;
    description?: string;
  }) => (
    <Button
      key={button.label}
      variant="outline"
      size="sm"
      onClick={() => insertLatex(button.latex)}
      className="min-h-10 text-sm hover:bg-blue-50 hover:border-blue-200"
      title={button.description ? `${button.description} - ${button.latex}` : `Insérer: ${button.latex}`}
    >
      {button.label}
    </Button>
  );

  const renderAccentButtons = (buttons: typeof mathButtons.accents) => (
    <div className="grid grid-cols-1 gap-2">
      {buttons.map((button) => (
        <Button
          key={button.label}
          variant="outline"
          size="sm"
          onClick={() => insertLatex(button.latex)}
          className="justify-start text-left h-auto py-2 hover:bg-blue-50"
          title={`${button.description} - ${button.latex}`}
        >
          <div className="w-full">
            <div className="flex justify-between items-start">
              <div className="font-medium">{button.label}</div>
              <code className="text-xs text-gray-500 ml-2">
                {button.latex}
              </code>
            </div>
            {button.description && (
              <div className="text-xs text-gray-400 mt-1">
                {button.description}
              </div>
            )}
          </div>
        </Button>
      ))}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Clavier Mathématique</DialogTitle>
          <DialogDescription>
            Utilisez les boutons ci-dessous pour insérer des symboles ou des
            formules en LaTeX.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Zone de formule */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Formule LaTeX :</label>
            <input
              ref={inputRef}
              type="text"
              value={currentFormula}
              onChange={(e) => {
                setCurrentFormula(e.target.value);
                setCursorPosition(e.target.selectionStart || 0);
              }}
              onClick={handleInputClick}
              onKeyUp={handleInputClick}
              className="w-full p-2 border rounded-md font-mono text-sm"
              placeholder="Utilisez le clavier ci-dessous pour créer votre formule"
            />

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={displayMode}
                  onChange={(e) => setDisplayMode(e.target.checked)}
                />
                Mode bloc (centré)
              </label>
            </div>
          </div>

          {/* Prévisualisation améliorée */}
          <div className="border rounded-md p-4 bg-gray-50 min-h-[80px]">
            <div className="text-sm font-medium mb-2">Prévisualisation :</div>
            <div
              ref={previewRef}
              className={`math-preview ${displayMode ? "text-center" : ""} flex items-center justify-center min-h-[60px]`}
              style={{ minHeight: displayMode ? '80px' : '60px' }}
            />
          </div>

          {/* Clavier virtuel étendu */}
          <Tabs defaultValue="chiffres" className="w-full">
            <TabsList className="grid w-full grid-cols-8">
              <TabsTrigger value="chiffres">Chiffres</TabsTrigger>
              <TabsTrigger value="accents">Accents</TabsTrigger>
              <TabsTrigger value="fractions">Fractions</TabsTrigger>
              <TabsTrigger value="exposants">Exposants</TabsTrigger>
              <TabsTrigger value="symboles">Symboles</TabsTrigger>
              <TabsTrigger value="fonctions">Fonctions</TabsTrigger>
              <TabsTrigger value="geometrie">Géométrie</TabsTrigger>
              <TabsTrigger value="avance">Avancé</TabsTrigger>
            </TabsList>

            {/* Onglet Chiffres et opérateurs de base */}
            <TabsContent value="chiffres" className="space-y-4">
              <div className="grid grid-cols-4 gap-2">
                {numberButtons.map((btn) => (
                  <Button
                    key={btn}
                    variant="outline"
                    onClick={() => insertCharacter(btn)}
                    className="min-h-12 text-lg font-mono hover:bg-blue-50"
                  >
                    {btn}
                  </Button>
                ))}
              </div>

              <div className="flex gap-2 justify-center">
                <Button
                  variant="outline"
                  onClick={() => insertCharacter("(")}
                  className="min-h-10"
                >
                  (
                </Button>
                <Button
                  variant="outline"
                  onClick={() => insertCharacter(")")}
                  className="min-h-10"
                >
                  )
                </Button>
                <Button
                  variant="outline"
                  onClick={() => insertCharacter("x")}
                  className="min-h-10"
                >
                  x
                </Button>
                <Button
                  variant="outline"
                  onClick={() => insertCharacter("y")}
                  className="min-h-10"
                >
                  y
                </Button>
                <Button
                  variant="outline"
                  onClick={() => insertCharacter("a")}
                  className="min-h-10"
                >
                  a
                </Button>
                <Button
                  variant="outline"
                  onClick={() => insertCharacter("b")}
                  className="min-h-10"
                >
                  b
                </Button>
                <Button
                  variant="outline"
                  onClick={() => insertCharacter("n")}
                  className="min-h-10"
                >
                  n
                </Button>
              </div>
            </TabsContent>

            {/* Onglet Accents et notations spéciales */}
            <TabsContent value="accents" className="space-y-4">
              <h3 className="text-sm font-medium">Accents et notations spéciales :</h3>
              {renderAccentButtons(mathButtons.accents)}
            </TabsContent>

            {/* Onglet Fractions */}
            <TabsContent value="fractions">
              <div className="grid grid-cols-3 gap-3">
                {mathButtons.fractions.map(renderMathButton)}
              </div>
            </TabsContent>

            {/* Onglet Exposants et Racines */}
            <TabsContent value="exposants" className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Exposants et indices :</h3>
                <div className="grid grid-cols-4 gap-2">
                  {mathButtons.exposants.map(renderMathButton)}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Racines :</h3>
                <div className="grid grid-cols-4 gap-2">
                  {mathButtons.racines.map(renderMathButton)}
                </div>
              </div>
            </TabsContent>

            {/* Onglet Symboles */}
            <TabsContent value="symboles" className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">
                  Symboles mathématiques et lettres grecques :
                </h3>
                <div className="grid grid-cols-6 gap-2">
                  {mathButtons.symboles.map(renderMathButton)}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Comparaisons :</h3>
                <div className="grid grid-cols-5 gap-2">
                  {mathButtons.comparaisons.map(renderMathButton)}
                </div>
              </div>
            </TabsContent>

            {/* Onglet Fonctions */}
            <TabsContent value="fonctions" className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Fonctions et opérateurs :</h3>
                <div className="grid grid-cols-5 gap-2">
                  {mathButtons.fonctions.map(renderMathButton)}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Parenthèses :</h3>
                <div className="grid grid-cols-4 gap-2">
                  {mathButtons.parentheses.map(renderMathButton)}
                </div>
              </div>
            </TabsContent>

            {/* Onglet Géométrie */}
            <TabsContent value="geometrie" className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Géométrie :</h3>
                <div className="grid grid-cols-3 gap-2">
                  {mathButtons.geometrie.map(renderMathButton)}
                </div>
              </div>
            </TabsContent>

            {/* Onglet Avancé */}
            <TabsContent value="avance" className="space-y-4">
              <div className="text-sm text-gray-600 mb-4">
                Formules courantes et structures avancées :
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    label: "Matrice 2x2",
                    latex: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}",
                    display: "Matrice",
                  },
                  {
                    label: "Déterminant",
                    latex: "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}",
                    display: "Déterminant",
                  },
                  {
                    label: "Système",
                    latex:
                      "\\begin{cases} x + y = 1 \\\\ x - y = 0 \\end{cases}",
                    display: "Système",
                  },
                  {
                    label: "Limite complexe",
                    latex: "\\lim_{x \\to a} f(x)",
                    display: "\\lim_{x \\to a} f(x)",
                  },
                  {
                    label: "Somme avec bornes",
                    latex: "\\sum_{k=0}^{n} \\binom{n}{k}",
                    display: "\\sum_{k=0}^{n} \\binom{n}{k}",
                  },
                  {
                    label: "Intégrale définie",
                    latex: "\\int_{-\\infty}^{+\\infty} e^{-x^2} dx",
                    display: "\\int_{-\\infty}^{+\\infty} e^{-x^2} dx",
                  },
                ].map(renderMathButton)}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-sm mb-2">Guide rapide LaTeX :</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div><code>\\overline{"{V}"}</code> - Barre (vecteur)</div>
                  <div><code>\\vec{"{v}"}</code> - Flèche vecteur</div>
                  <div><code>\\hat{"{u}"}</code> - Chapeau (unitaire)</div>
                  <div><code>\\dot{"{x}"}</code> - Point (dérivée)</div>
                  <div><code>\\frac{"{a}"}{"{b}"}</code> - Fraction</div>
                  <div><code>x^{"{n}"}</code> - Exposant</div>
                  <div><code>x_{"{i}"}</code> - Indice</div>
                  <div><code>\\sqrt{"{x}"}</code> - Racine</div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Boutons de contrôle */}
          <div className="flex justify-between items-center pt-4 border-t">
            <div className="flex gap-2">
              <Button variant="outline" onClick={backspace} title="Effacer">
                <Delete className="w-4 h-4" />
              </Button>
              <Button variant="outline" onClick={clear} title="Tout effacer">
                Effacer tout
              </Button>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Annuler
              </Button>
              <Button
                onClick={handleInsert}
                disabled={!currentFormula.trim()}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Insérer la formule
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}